var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var O=/\/+/g;function k(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function A(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function j(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,j(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+k(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(O,`$&/`)+`/`),j(o,r,i,``,function(e){return e})):o!=null&&(D(o)&&(o=function(e,t){return E(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(O,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+k(a,u),c+=j(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+k(a,u++),c+=j(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return j(A(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function M(e,t,n){if(e==null)return e;var r=[],i=0;return j(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function N(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var P=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ee(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,P)}catch(e){P(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function te(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ee(te.bind(null,e))}var F={map:M,forEach:function(e,t,n){M(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return M(e,function(){t++}),t},toArray:function(e){return M(e,function(e){return e})||[]},only:function(e){if(!D(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=F,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=te,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=D,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:N}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ee,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`),l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,n)},e.flushSync=function(e){var t=l.T,n=a.p;try{if(l.T=null,a.p=2,e)return e()}finally{l.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function l(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function u(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function d(e){if(c(e)!==e)throw Error(s(188))}function f(e){var t=e.alternate;if(!t){if((t=c(e))===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if((r=i.return)!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return d(i),e;if(a===r)return d(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,r=a;break}if(l===r){o=!0,r=i,n=a;break}l=l.sibling}if(!o){for(l=a.child;l;){if(l===n){o=!0,n=a,r=i;break}if(l===r){o=!0,r=a,n=i;break}l=l.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=p(e))!==null)return t;e=e.sibling}return null}function m(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function h(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function g(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function _(e){var t=[null,null],n=h(e);return n===null||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var b=null,x=null;function S(e,t,n){return e===n||e===t&&(b=e,!0)}function C(e,t,n){return e===n?(x=e,!1):e===t&&(x!==null&&(b=e),!0)}function w(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function T(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var E=Object.assign,D=Symbol.for(`react.element`),O=Symbol.for(`react.transitional.element`),k=Symbol.for(`react.portal`),A=Symbol.for(`react.fragment`),j=Symbol.for(`react.strict_mode`),M=Symbol.for(`react.profiler`),N=Symbol.for(`react.consumer`),P=Symbol.for(`react.context`),ee=Symbol.for(`react.forward_ref`),te=Symbol.for(`react.suspense`),F=Symbol.for(`react.suspense_list`),ne=Symbol.for(`react.memo`),re=Symbol.for(`react.lazy`),ie=Symbol.for(`react.activity`),ae=Symbol.for(`react.legacy_hidden`),oe=Symbol.for(`react.memo_cache_sentinel`),se=Symbol.for(`react.view_transition`),ce=Symbol.for(`react.recoverable`),le=Symbol.iterator;function ue(e){return typeof e!=`object`||!e?null:typeof(e=le&&e[le]||e[`@@iterator`])==`function`?e:null}var de=Symbol.for(`react.client.reference`);function fe(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===de?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case A:return`Fragment`;case M:return`Profiler`;case j:return`StrictMode`;case te:return`Suspense`;case F:return`SuspenseList`;case ie:return`Activity`;case se:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case k:return`Portal`;case P:return e.displayName||`Context`;case N:return(e._context.displayName||`Context`)+`.Consumer`;case ee:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case ne:return(t=e.displayName||null)===null?fe(e.type)||`Memo`:t;case re:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}var pe=Array.isArray,I=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me={pending:!1,data:null,method:null,action:null},he=[],R=-1;function z(e){return{current:e}}function B(e){0>R||(e.current=he[R],he[R]=null,R--)}function V(e,t){R++,he[R]=e.current,e.current=t}var H=z(null),U=z(null),ge=z(null),_e=z(null);function ve(e,t){switch(V(ge,t),V(U,e),V(H,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}B(H),V(H,e)}function ye(){B(H),B(U),B(ge)}function be(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,V(_e,e)),t=H.current;var n=ab(t,e.type);t!==n&&(V(U,e),V(H,n))}function xe(e){U.current===e&&(B(H),B(U)),_e.current===e&&(B(_e),_5._currentValue=me)}var Se,W;function Ce(e){if(Se===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Se=t&&t[1]||``,W=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Se+e+W}var we=!1;function Te(e,t){if(!e||we)return``;we=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{we=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ce(n):``}function Ee(e,t){switch(e.tag){case 26:case 27:case 5:return Ce(e.type);case 16:return Ce(`Lazy`);case 13:return e.child!==t&&t!==null?Ce(`Suspense Fallback`):Ce(`Suspense`);case 19:return Ce(`SuspenseList`);case 0:case 15:return Te(e.type,!1);case 11:return Te(e.type.render,!1);case 1:return Te(e.type,!0);case 31:return Ce(`Activity`);case 30:return Ce(`ViewTransition`);default:return``}}function et(e){try{var t=``,n=null;do t+=Ee(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var tt=Object.prototype.hasOwnProperty,nt=t.unstable_scheduleCallback,rt=t.unstable_cancelCallback,it=t.unstable_shouldYield,at=t.unstable_requestPaint,ot=t.unstable_now,G=t.unstable_getCurrentPriorityLevel,st=t.unstable_ImmediatePriority,ct=t.unstable_UserBlockingPriority,lt=t.unstable_NormalPriority,ut=t.unstable_LowPriority,dt=t.unstable_IdlePriority,ft=t.log,pt=t.unstable_setDisableYieldValue,mt=null,ht=null;function gt(e){if(typeof ft==`function`&&pt(e),ht&&typeof ht.setStrictMode==`function`)try{ht.setStrictMode(mt,e)}catch{}}var _t=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(vt(e)/yt|0)|0},vt=Math.log,yt=Math.LN2,bt=256,xt=262144,St=4194304;function Ct(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function wt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=Ct(n)):i=Ct(o):i=Ct(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=Ct(n)):i=Ct(o):i=Ct(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function Tt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Et(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-_t(n),i=1<<r;t|=e[r],n&=~i}return t}function en(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function tn(){var e=St;return!((St<<=1)&62914560)&&(St=4194304),e}function nn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function rn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function an(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-_t(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&on(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function on(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-_t(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function sn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-_t(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function cn(e,t){var n=t&-t;return((n=n&42?1:ln(n))&(e.suspendedLanes|t))===0?n:0}function ln(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function un(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function dn(){var e=L.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function fn(e,t){var n=L.p;try{return L.p=e,t()}finally{L.p=n}}var K=Math.random().toString(36).slice(2),pn=`__reactFiber$`+K,mn=`__reactProps$`+K,hn=`__reactContainer$`+K,gn=`__reactEvents$`+K,_n=`__reactListeners$`+K,vn=`__reactHandles$`+K,yn=`__reactResources$`+K,bn=`__reactMarker$`+K,xn=`__reactLoad$`+K;function Sn(e){delete e[pn],delete e[mn],delete e[_n],delete e[vn]}function Cn(e){var t;if(t=e[pn])return t;for(var n=e.parentNode;n;){if(t=n[hn]||n[pn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[pn])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function wn(e){if(e=e[pn]||e[hn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Tn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function En(e){var t=e[yn];return t||=e[yn]={hoistableStyles:new Map,hoistableScripts:new Map}}function er(e){e[bn]=!0}function tr(e){e[xn]=void 0}var nr=new Set,rr={};function ir(e,t){ar(e,t),ar(e+`Capture`,t)}function ar(e,t){for(rr[e]=t,e=0;e<t.length;e++)nr.add(t[e])}var or=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),sr={},cr={};function lr(e){return tt.call(cr,e)?!0:tt.call(sr,e)?!1:or.test(e)?cr[e]=!0:(sr[e]=!0,!1)}var q=!1;function ur(){var e=q;return q=!1,e}function dr(e,t,n){if(lr(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function fr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function pr(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function mr(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function hr(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function gr(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function _r(e){if(!e._valueTracker){var t=hr(e)?`checked`:`value`;e._valueTracker=gr(e,t,``+e[t])}}function vr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=hr(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var yr=/[\n"\\]/g;function br(e){return e.replace(yr,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function xr(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+mr(t)):e.value!==``+mr(t)&&(e.value=``+mr(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Cr(e,mr(n)):o===`number`&&e.value==t?Cr(e,mr(e.value)):Cr(e,mr(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+mr(s):e.removeAttribute(`name`)}function Sr(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){_r(e);return}n=n==null?``:``+mr(n),t=t==null?n:``+mr(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),_r(e)}function Cr(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function wr(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+mr(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Tr(e,t,n){t!=null&&((t=``+mr(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+mr(n)}function Er(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(pe(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}t=n??=``}n=mr(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),_r(e)}function ei(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ti=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function ni(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||ti.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function ri(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,q=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(ni(e,i,r),q=!0)}else for(var a in t)t.hasOwnProperty(a)&&ni(e,a,t[a])}function ii(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var ai=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),oi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function si(e){return oi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function ci(){}var li=null;function ui(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var di=null,fi=null;function pi(e){var t=wn(e);if(t&&(e=t.stateNode)){var n=e[mn]||null;switch(e=t.stateNode,t.type){case`input`:if(xr(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+br(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[mn]||null;if(!i)throw Error(s(90));xr(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&vr(r)}break;case`textarea`:Tr(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&wr(e,!!n.multiple,t,!1)}}}var mi=!1;function hi(e,t,n){if(mi)return e(t,n);mi=!0;try{return e(t)}finally{if(mi=!1,(di!==null||fi!==null)&&(s4(),di&&(t=di,e=fi,fi=di=null,pi(t),e)))for(t=0;t<e.length;t++)pi(e[t])}}function gi(e,t){var n=e.stateNode;if(n===null)return null;var r=n[mn]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var _i=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,vi=!1;if(_i)try{var yi={};Object.defineProperty(yi,"passive",{get:function(){vi=!0}}),window.addEventListener(`test`,yi,yi),window.removeEventListener(`test`,yi,yi)}catch{vi=!1}var bi=null,xi=null,Si=null;function Ci(){if(Si)return Si;var e,t=xi,n=t.length,r,i=`value`in bi?bi.value:bi.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Si=i.slice(e,1<r?1-r:void 0)}function wi(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ti(){return!0}function Ei(){return!1}function ea(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Ti:Ei,this.isPropagationStopped=Ei,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Ti)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Ti)},persist:function(){},isPersistent:Ti}),t}var ta={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},na=ea(ta),ra=E({},ta,{view:0,detail:0}),ia=ea(ra),aa,oa,sa,ca=E({},ra,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ya,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==sa&&(sa&&e.type===`mousemove`?(aa=e.screenX-sa.screenX,oa=e.screenY-sa.screenY):oa=aa=0,sa=e),aa)},movementY:function(e){return`movementY`in e?e.movementY:oa}}),la=ea(ca),ua=ea(E({},ca,{dataTransfer:0})),da=ea(E({},ra,{relatedTarget:0})),fa=ea(E({},ta,{animationName:0,elapsedTime:0,pseudoElement:0})),pa=ea(E({},ta,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ma=ea(E({},ta,{data:0})),ha={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ga={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},_a={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function va(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=_a[e])?!!t[e]:!1}function ya(){return va}var ba=ea(E({},ra,{key:function(e){if(e.key){var t=ha[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=wi(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?ga[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ya,charCode:function(e){return e.type===`keypress`?wi(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?wi(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),xa=ea(E({},ca,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Sa=ea(E({},ta,{submitter:0})),Ca=ea(E({},ra,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ya})),wa=ea(E({},ta,{propertyName:0,elapsedTime:0,pseudoElement:0})),Ta=ea(E({},ca,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Ea=ea(E({},ta,{newState:0,oldState:0,source:0})),eo=[9,13,27,32],to=_i&&`CompositionEvent`in window,no=null;_i&&`documentMode`in document&&(no=document.documentMode);var ro=_i&&`TextEvent`in window&&!no,io=_i&&(!to||no&&8<no&&11>=no),ao=` `,oo=!1;function so(e,t){switch(e){case`keyup`:return eo.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function co(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var lo=!1;function uo(e,t){switch(e){case`compositionend`:return co(t);case`keypress`:return t.which===32?(oo=!0,ao):null;case`textInput`:return(e=t.data)===ao&&oo?null:e;default:return null}}function fo(e,t){if(lo)return e===`compositionend`||!to&&so(e,t)?(e=Ci(),Si=xi=bi=null,lo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return io&&t.locale!==`ko`?null:t.data;default:return null}}var po={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!po[e.type]:t===`textarea`}function ho(e,t,n,r){di?fi?fi.push(r):fi=[r]:di=r,t=m6(t,`onChange`),0<t.length&&(n=new na(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var go=null,_o=null;function vo(e){s6(e,0)}function yo(e){if(vr(Tn(e)))return e}function bo(e,t){if(e===`change`)return t}var xo=!1;if(_i){var So;if(_i){var Co=`oninput`in document;if(!Co){var wo=document.createElement(`div`);wo.setAttribute(`oninput`,`return;`),Co=typeof wo.oninput==`function`}So=Co}else So=!1;xo=So&&(!document.documentMode||9<document.documentMode)}function To(){go&&(go.detachEvent(`onpropertychange`,Eo),_o=go=null)}function Eo(e){if(e.propertyName===`value`&&yo(_o)){var t=[];ho(t,_o,e,ui(e)),hi(vo,t)}}function es(e,t,n){e===`focusin`?(To(),go=t,_o=n,go.attachEvent(`onpropertychange`,Eo)):e===`focusout`&&To()}function ts(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yo(_o)}function ns(e,t){if(e===`click`)return yo(t)}function rs(e,t){if(e===`input`||e===`change`)return yo(t)}var is=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function as(e,t){if(is(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!tt.call(t,i)||!is(e[i],t[i]))return!1}return!0}function os(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ss(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cs(e,t){var n=ss(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ss(n)}}function ls(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ls(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function us(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=os(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=os(e.document)}return t}function ds(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var fs=_i&&`documentMode`in document&&11>=document.documentMode,ps=null,ms=null,hs=null,gs=!1;function _s(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;gs||ps==null||ps!==os(r)||(r=ps,`selectionStart`in r&&ds(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),hs&&as(hs,r)||(hs=r,r=m6(ms,`onSelect`),0<r.length&&(t=new na(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ps)))}function vs(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ys={animationend:vs(`Animation`,`AnimationEnd`),animationiteration:vs(`Animation`,`AnimationIteration`),animationstart:vs(`Animation`,`AnimationStart`),transitionrun:vs(`Transition`,`TransitionRun`),transitionstart:vs(`Transition`,`TransitionStart`),transitioncancel:vs(`Transition`,`TransitionCancel`),transitionend:vs(`Transition`,`TransitionEnd`)},bs={},xs={};_i&&(xs=document.createElement(`div`).style,`AnimationEvent`in window||(delete ys.animationend.animation,delete ys.animationiteration.animation,delete ys.animationstart.animation),`TransitionEvent`in window||delete ys.transitionend.transition);function Ss(e){if(bs[e])return bs[e];if(!ys[e])return e;var t=ys[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in xs)return bs[e]=t[n];return e}var Cs=Ss(`animationend`),ws=Ss(`animationiteration`),Ts=Ss(`animationstart`),Es=Ss(`transitionrun`),ec=Ss(`transitionstart`),tc=Ss(`transitioncancel`),nc=Ss(`transitionend`),rc=new Map,ic=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ic.push(`scrollEnd`);function ac(e,t){rc.set(e,t),ir(t,[e])}var oc=0;function sc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=h2.identifierPrefix;var n=oc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function cc(e){if(e==null||typeof e==`string`)return e;var t=null,n=C2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function lc(e,t){return e=cc(e),(t=cc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var uc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},dc=[],fc=0,pc=0;function mc(){for(var e=fc,t=pc=fc=0;t<e;){var n=dc[t];dc[t++]=null;var r=dc[t];dc[t++]=null;var i=dc[t];dc[t++]=null;var a=dc[t];if(dc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&vc(n,i,a)}}function hc(e,t,n,r){dc[fc++]=e,dc[fc++]=t,dc[fc++]=n,dc[fc++]=r,pc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function gc(e,t,n,r){return hc(e,t,n,r),yc(e)}function _c(e,t){return hc(e,null,null,t),yc(e)}function vc(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-_t(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function yc(e){if(50<w2)throw w2=0,T2=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var bc={};function xc(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Sc(e,t,n,r){return new xc(e,t,n,r)}function Cc(e){return!(!(e=e.prototype)||!e.isReactComponent)}function wc(e,t){var n=e.alternate;return n===null?(n=Sc(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Tc(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ec(e,t,n,r,i,a){var o=0;if(typeof(r=e)==`function`)Cc(r)&&(o=1);else if(typeof r==`string`)o=r5(e,n,H.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ie:return e=Sc(31,n,t,i),e.elementType=ie,e.lanes=a,e;case A:return el(n.children,i,a,t);case j:o=8,i|=24;break;case M:return e=Sc(12,n,t,i|2),e.elementType=M,e.lanes=a,e;case te:return e=Sc(13,n,t,i),e.elementType=te,e.lanes=a,e;case F:return e=Sc(19,n,t,i),e.elementType=F,e.lanes=a,e;case ae:case se:return e=i|32,e=Sc(30,n,t,e),e.elementType=se,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case P:o=10;break e;case N:o=9;break e;case ee:o=11;break e;case ne:o=14;break e;case re:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Sc(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function el(e,t,n,r){return e=Sc(7,e,r,t),e.lanes=n,e}function tl(e,t,n){return e=Sc(6,e,null,t),e.lanes=n,e}function nl(e){var t=Sc(18,null,null,0);return t.stateNode=e,t}function rl(e,t,n){return t=Sc(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var il=new WeakMap;function al(e,t){if(typeof e==`object`&&e){var n=il.get(e);return n===void 0?(t={value:e,source:t,stack:et(t)},il.set(e,t),t):n}return{value:e,source:t,stack:et(t)}}var ol=[],sl=0,cl=null,ll=0,ul=[],J=0,dl=null,fl=1,pl=``;function ml(e,t){ol[sl++]=ll,ol[sl++]=cl,cl=e,ll=t}function hl(e,t,n){ul[J++]=fl,ul[J++]=pl,ul[J++]=dl,dl=e;var r=fl;e=pl;var i=32-_t(r)-1;r&=~(1<<i),n+=1;var a=32-_t(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,fl=1<<32-_t(t)+i|n<<i|r,pl=a+e}else fl=1<<a|n<<i|r,pl=e}function gl(e){e.return!==null&&(ml(e,1),hl(e,1,0))}function _l(e){for(;e===cl;)cl=ol[--sl],ol[sl]=null,ll=ol[--sl],ol[sl]=null;for(;e===dl;)dl=ul[--J],ul[J]=null,pl=ul[--J],ul[J]=null,fl=ul[--J],ul[J]=null}function vl(e,t){ul[J++]=fl,ul[J++]=pl,ul[J++]=dl,fl=t.id,pl=t.overflow,dl=e}var yl=null,bl=null,Y=!1,xl=null,Sl=!1,Cl=Error(s(519));function wl(e){throw ru(al(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Cl}function Tl(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[pn]=e,t[mn]=r,n){case`dialog`:$(`cancel`,t),$(`close`,t);break;case`iframe`:case`object`:case`embed`:$(`load`,t);break;case`video`:case`audio`:for(n=0;n<a6.length;n++)$(a6[n],t);break;case`source`:$(`error`,t);break;case`img`:case`image`:case`link`:$(`error`,t),$(`load`,t);break;case`details`:$(`toggle`,t);break;case`input`:$(`invalid`,t),Sr(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:$(`invalid`,t);break;case`textarea`:$(`invalid`,t),Er(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||b6(t.textContent,n)?(r.popover!=null&&($(`beforetoggle`,t),$(`toggle`,t)),r.onScroll!=null&&$(`scroll`,t),r.onScrollEnd!=null&&$(`scrollend`,t),r.onClick!=null&&(t.onclick=ci),t=!0):t=!1,t||wl(e,!0)}function El(e){for(yl=e.return;yl;)switch(yl.tag){case 5:case 31:case 13:Sl=!1;return;case 27:case 3:Sl=!0;return;default:yl=yl.return}}function eu(e){if(e!==yl)return!1;if(!Y)return El(e),Y=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&bl&&wl(e),El(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(s(317));bl=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(s(317));bl=ix(e)}else t===27?(t=bl,hb(e.type)?(e=rx,rx=null,bl=e):bl=t):bl=yl?nx(e.stateNode.nextSibling):null;return!0}function tu(){bl=yl=null,Y=!1}function nu(){var e=xl;return e!==null&&(s2===null?s2=e:s2.push.apply(s2,e),xl=null),e}function ru(e){xl===null?xl=[e]:xl.push(e)}var iu=z(null),au=null,ou=null;function su(e,t,n){V(iu,t._currentValue),t._currentValue=n}function cu(e){e._currentValue=iu.current,B(iu)}function lu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function uu(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,(c=a.alternate)!==null&&(c.lanes|=n),lu(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if((o=i.return)===null)throw Error(s(341));o.lanes|=n,(a=o.alternate)!==null&&(a.lanes|=n),lu(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,(o=i.alternate)!==null&&(o.lanes|=n),lu(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if((i=o.sibling)!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function du(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if((o=o.memoizedProps)!==null){var c=i.type;is(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===_e.current){if((o=i.alternate)===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}i=i.return}return e!==null&&uu(t,e,n,r),t.flags|=262144,e!==null}function fu(e){for(e=e.firstContext;e!==null;){if(!is(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function pu(e){au=e,ou=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function mu(e){return gu(au,e)}function hu(e,t){return au===null&&pu(e),gu(e,t)}function gu(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ou===null){if(e===null)throw Error(s(308));ou=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ou=ou.next=t;return n}var _u=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},vu=t.unstable_scheduleCallback,yu=t.unstable_NormalPriority,bu={$$typeof:P,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xu(){return{controller:new _u,data:new Map,refCount:0}}function Su(e){e.refCount--,e.refCount===0&&vu(yu,function(){e.controller.abort()})}function Cu(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var wu=null,Tu=null,Eu=0,ed=0,td=null;function nd(e,t){if(Tu===null){var n=Tu=[];Eu=0,ed=e6(),td={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Eu++,t.then(rd,rd),t}function rd(){if(--Eu===0&&(wu=null,Tu!==null)){td!==null&&(td.status=`fulfilled`);var e=Tu;Tu=null,ed=0,td=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function id(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ad=I.S;I.S=function(e,t){if(u2=ot(),typeof t==`object`&&t&&typeof t.then==`function`&&nd(e,t),wu!==null)for(var n=m3;n!==null;)Cu(n,wu),n=n.next;if((n=e.types)!==null){for(var r=m3;r!==null;)Cu(r,n),r=r.next;if(ed!==0){(r=wu)===null&&(r=wu=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}ad!==null&&ad(e,t)};var od=z(null);function sd(){var e=od.current;return e===null?by.pooledCache:e}function cd(e,t){t===null?V(od,od.current):V(od,t.pool)}function ld(){var e=sd();return e===null?null:{parent:bu._currentValue,pool:e}}var ud=Error(s(460)),dd=Error(s(474)),fd=Error(s(542)),pd={then:function(){}};function md(e){return(e=e.status)===`fulfilled`||e===`rejected`}function hd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(ci,ci),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,yd(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(ci,ci);else{if((e=by)!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,yd(e),e}throw _d=t,ud}}function gd(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(_d=e,ud):e}}var _d=null;function vd(){if(_d===null)throw Error(s(459));var e=_d;return _d=null,e}function yd(e){if(e===ud||e===fd)throw Error(s(483))}var bd=null,xd=0;function Sd(e){var t=xd;return xd+=1,bd===null&&(bd=[]),hd(bd,e,t)}function Cd(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function wd(e,t){throw t.$$typeof===D?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Td(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=wc(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=tl(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===A?(e=d(e,t,n.props.children,r,n.key),Cd(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===re&&gd(a)===t.type)?(t=i(t,n.props),Cd(t,n),t.return=e,t):(t=Ec(n.type,n.key,n.props,null,e.mode,r),Cd(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=rl(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=el(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=tl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case O:return n=Ec(t.type,t.key,t.props,null,e.mode,n),Cd(n,t),n.return=e,n;case k:return t=rl(t,e.mode,n),t.return=e,t;case re:return t=gd(t),f(e,t,n)}if(pe(t)||ue(t))return t=el(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Sd(t),n);if(t.$$typeof===P)return f(e,hu(e,t),n);wd(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case O:return n.key===i?l(e,t,n,r):null;case k:return n.key===i?u(e,t,n,r):null;case re:return n=gd(n),p(e,t,n,r)}if(pe(n)||ue(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Sd(n),r);if(n.$$typeof===P)return p(e,t,hu(e,n),r);wd(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case O:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case k:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case re:return r=gd(r),m(e,t,n,r,i)}if(pe(r)||ue(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Sd(r),i);if(r.$$typeof===P)return m(e,t,n,hu(t,r),i);wd(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),Y&&ml(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return Y&&ml(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),Y&&ml(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),Y&&ml(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(i,v.value,l))!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return Y&&ml(i,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,i,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),Y&&ml(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===A&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case O:e:{for(var l=a.key;r!==null;){if(r.key===l){if((l=a.type)===A){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),Cd(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===re&&gd(l)===r.type){n(e,r.sibling),c=i(r,a.props),Cd(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===A?(c=el(a.props.children,e.mode,c,a.key),Cd(c,a),c.return=e,e=c):(c=Ec(a.type,a.key,a.props,null,e.mode,c),Cd(c,a),c.return=e,e=c)}return o(e);case k:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=rl(a,e.mode,c),c.return=e,e=c}return o(e);case re:return a=gd(a),_(e,r,a,c)}if(pe(a))return h(e,r,a,c);if(ue(a)){if(typeof(l=ue(a))!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,Sd(a),c);if(a.$$typeof===P)return _(e,r,hu(e,a),c);wd(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=tl(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{xd=0;var i=_(e,t,n,r);return bd=null,i}catch(t){if(t===ud||t===fd)throw t;var a=Sc(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ed=Td(!0),ef=Td(!1),tf=!1;function nf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function af(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function of(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,yy&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=yc(e),vc(e,null,n),t}return hc(e,r,t,n),yc(e)}function sf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,sn(e,n)}}function cf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var lf=!1;function uf(){if(lf){var e=td;if(e!==null)throw e}}function df(e,t,n,r){lf=!1;var i=e.updateQueue;tf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Q&f)===f:(r&f)===f){f!==0&&f===ed&&(lf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=E({},d,f);break e;case 2:tf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),t2|=o,e.lanes=o,e.memoizedState=d}}function ff(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function pf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ff(n[e],t)}var mf=z(null),hf=z(0);function gf(e,t){e=Ey,V(hf,e),V(mf,t),Ey=e|t.baseLanes}function _f(){V(hf,Ey),V(mf,mf.current)}function vf(){Ey=hf.current,B(mf),B(hf)}var yf=z(null),bf=null;function xf(e){var t=e.alternate;V(Ef,Ef.current&1),V(yf,e),bf===null&&(t===null||mf.current!==null||t.memoizedState!==null)&&(bf=e)}function Sf(e){V(Ef,Ef.current),V(yf,e),bf===null&&(bf=e)}function Cf(e){e.tag===22?(V(Ef,Ef.current),V(yf,e),bf===null&&(bf=e)):wf()}function wf(){V(Ef,Ef.current),V(yf,yf.current)}function Tf(e){B(yf),bf===e&&(bf=null),B(Ef)}var Ef=z(0);function ep(e,t){V(yf,yf.current),V(Ef,t)}function tp(e){B(Ef),B(yf),bf===e&&(bf=null)}function np(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var rp=0,X=null,ip=null,ap=null,op=!1,sp=!1,cp=!1,lp=0,up=0,dp=null,fp=0;function pp(){throw Error(s(321))}function mp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!is(e[n],t[n]))return!1;return!0}function hp(e,t,n,r,i,a){return rp=a,X=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,I.H=e===null||e.memoizedState===null?ag:og,cp=!1,a=n(r,i),cp=!1,sp&&(a=_p(t,n,r,i)),gp(e),a}function gp(e){I.H=ig;var t=ip!==null&&ip.next!==null;if(rp=0,ap=ip=X=null,op=!1,up=0,dp=null,t)throw Error(s(300));e===null||Cg||(e=e.dependencies)!==null&&fu(e)&&(Cg=!0)}function _p(e,t,n,r){X=e;var i=0;do{if(sp&&(dp=null),up=0,sp=!1,25<=i)throw Error(s(301));if(i+=1,ap=ip=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}I.H=sg,a=t(n,r)}while(sp);return a}function vp(){var e=I.H,t=e.useState()[0];return t=typeof t.then==`function`?Tp(t):t,e=e.useState()[0],(ip===null?null:ip.memoizedState)!==e&&(X.flags|=1024),t}function yp(){var e=lp!==0;return lp=0,e}function bp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function xp(e){if(op){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}op=!1}rp=0,ap=ip=X=null,sp=!1,up=lp=0,dp=null}function Sp(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ap===null?X.memoizedState=ap=e:ap=ap.next=e,ap}function Cp(){if(ip===null){var e=X.alternate;e=e===null?null:e.memoizedState}else e=ip.next;var t=ap===null?X.memoizedState:ap.next;if(t!==null)ap=t,ip=e;else{if(e===null)throw X.alternate===null?Error(s(467)):Error(s(310));ip=e,e={memoizedState:ip.memoizedState,baseState:ip.baseState,baseQueue:ip.baseQueue,queue:ip.queue,next:null},ap===null?X.memoizedState=ap=e:ap=ap.next=e}return ap}function wp(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Tp(e){var t=up;return up+=1,dp===null&&(dp=[]),e=hd(dp,e,t),t=X,(ap===null?t.memoizedState:ap.next)===null&&(t=t.alternate,I.H=t===null||t.memoizedState===null?ag:og),e}function Ep(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Tp(e);if(e.$$typeof===ce)return;if(e.$$typeof===P)return mu(e)}throw Error(s(438,String(e)))}function em(e){var t=null,n=X.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=X.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=wp(),X.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=oe;return t.index++,n}function tm(e,t){return typeof t==`function`?t(e):t}function nm(e){return rm(Cp(),ip,e)}function rm(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(rp&f)===f:(Q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ed&&(d=!0);else if((rp&p)===p){u=u.next,p===ed&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,X.lanes|=p,t2|=p;f=u.action,cp&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,X.lanes|=f,t2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!is(a,e.memoizedState)&&(Cg=!0,d&&(n=td)!==null))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function im(e){var t=Cp(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);is(a,t.memoizedState)||(Cg=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function am(e,t,n){var r=X,i=Cp(),a=Y;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!is((ip||i).memoizedState,n);if(o&&(i.memoizedState=n,Cg=!0),i=i.queue,rh(cm.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||ap!==null&&!!(ap.memoizedState.tag&1),Tm(e?9:8,{destroy:void 0},sm.bind(null,r,i,n,t),null),e){if(r.flags|=2048,by===null)throw Error(s(349));a||rp&127||om(r,t,n)}return n}function om(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=X.updateQueue)===null?(t=wp(),X.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function sm(e,t,n,r){t.value=n,t.getSnapshot=r,lm(t)&&um(e)}function cm(e,t,n){return n(function(){lm(t)&&um(e)})}function lm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!is(e,n)}catch{return!0}}function um(e){var t=_c(e,2);t!==null&&n4(t,e,2)}function dm(e){var t=Sp();if(typeof e==`function`){var n=e;if(e=n(),cp){gt(!0);try{n()}finally{gt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tm,lastRenderedState:e},t}function fm(e,t,n,r){return e.baseState=n,rm(e,ip,typeof r==`function`?r:tm)}function pm(e,t,n,r,i){if(tg(e))throw Error(s(485));if((e=t.action)!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};I.T===null?a.isTransition=!1:n(!0),r(a),(n=t.pending)===null?(a.next=t.pending=a,mm(t,a)):(a.next=n.next,t.pending=n.next=a)}}function mm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=I.T,o={};o.types=a===null?null:a.types,I.T=o;try{var s=n(i,r),c=I.S;c!==null&&c(o,s),hm(e,t,s)}catch(n){_m(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),I.T=a}}else try{a=n(i,r),hm(e,t,a)}catch(n){_m(e,t,n)}}function hm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){gm(e,t,n)},function(n){return _m(e,t,n)}):gm(e,t,n)}function gm(e,t,n){t.status=`fulfilled`,t.value=n,vm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,mm(e,n)))}function _m(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,vm(t),t=t.next;while(t!==r)}e.action=null}function vm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ym(e,t){return t}function bm(e,t){if(Y){var n=by.formState;if(n!==null){e:{var r=X;if(Y){if(bl){t:{for(var i=bl,a=Sl;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){bl=nx(i.nextSibling),r=i.data===`F!`;break e}}wl(r)}r=!1}r&&(t=n[0])}}return n=Sp(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ym,lastRenderedState:t},n.queue=r,n=Th.bind(null,X,r),r.dispatch=n,r=dm(!1),a=eg.bind(null,X,!1,r.queue),r=Sp(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=pm.bind(null,X,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function xm(e){return Sm(Cp(),ip,e)}function Sm(e,t,n){if(t=rm(e,t,ym)[0],e=nm(tm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Tp(t)}catch(e){throw e===ud?fd:e}else r=t;t=Cp();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(X.flags|=2048,Tm(9,{destroy:void 0},Cm.bind(null,i,n),null)),[r,a,e]}function Cm(e,t){e.action=t}function wm(e){var t=Cp(),n=ip;if(n!==null)return Sm(t,n,e);Cp(),t=t.memoizedState,n=Cp();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Tm(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=X.updateQueue)===null&&(t=wp(),X.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Em(){return Cp().memoizedState}function eh(e,t,n,r){var i=Sp();X.flags|=e,i.memoizedState=Tm(1|t,{destroy:void 0},n,r===void 0?null:r)}function th(e,t,n,r){var i=Cp();r=r===void 0?null:r;var a=i.memoizedState.inst;ip!==null&&r!==null&&mp(r,ip.memoizedState.deps)?i.memoizedState=Tm(t,a,n,r):(X.flags|=e,i.memoizedState=Tm(1|t,a,n,r))}function nh(e,t){eh(8390656,8,e,t)}function rh(e,t){th(2048,8,e,t)}function ih(e){X.flags|=4;var t=X.updateQueue;if(t===null)t=wp(),X.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ah(e){var t=Cp().memoizedState;return ih({ref:t,nextImpl:e}),function(){if(yy&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function oh(e,t){return th(4,2,e,t)}function sh(e,t){return th(4,4,e,t)}function ch(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function lh(e,t,n){n=n==null?null:n.concat([e]),th(4,4,ch.bind(null,t,e),n)}function uh(){}function dh(e,t){var n=Cp();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&mp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function fh(e,t){var n=Cp();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&mp(t,r[1]))return r[0];if(r=e(),cp){gt(!0);try{e()}finally{gt(!1)}}return n.memoizedState=[r,t],r}function ph(e,t,n){return n===void 0||rp&0x40000000&&!(Q&261930)?e.memoizedState=t:(e.memoizedState=n,e=e4(),X.lanes|=e,t2|=e,n)}function mh(e,t,n,r){return is(n,t)?n:mf.current===null?!(rp&106)||rp&0x40000000&&!(Q&261930)?(Cg=!0,e.memoizedState=n):(e=e4(),X.lanes|=e,t2|=e,t):(e=ph(e,n,r),is(e,t)||(Cg=!0),e)}function hh(e,t,n,r,i){var a=L.p;L.p=a!==0&&8>a?a:8;var o=I.T,s={};s.types=o===null?null:o.types,I.T=s,eg(e,!1,t,n);try{var c=i(),l=I.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Eh(e,t,id(c,r),E2(e)):Eh(e,t,r,E2(e))}catch(n){Eh(e,t,{then:function(){},status:`rejected`,reason:n},E2())}finally{L.p=a,o!==null&&s.types!==null&&(o.types=s.types),I.T=o}}function gh(){}function _h(e,t,n,r){if(e.tag!==5)throw Error(s(476));hh(e,vh(e).queue,t,me,n===null?gh:function(){return yh(e),n(r)})}function vh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:me,baseState:me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:tm,lastRenderedState:me},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:tm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function yh(e){var t=vh(e);t.next===null&&(t=e.alternate.memoizedState),Eh(e,t.next.queue,{},E2())}function bh(){return mu(_5)}function xh(){return Cp().memoizedState}function Sh(){return Cp().memoizedState}function Ch(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=E2();e=af(n);var r=of(t,e,n);r!==null&&(n4(r,t,n),sf(r,t,n)),t={cache:xu()},e.payload=t;return}t=t.return}}function wh(e,t,n){var r=E2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},tg(e)?ng(t,n):(n=gc(e,t,n,r))!==null&&(n4(n,e,r),rg(n,t,r))}function Th(e,t,n){Eh(e,t,n,E2())}function Eh(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(tg(e))ng(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,is(s,o))return hc(e,t,i,0),by===null&&mc(),!1}catch{}if((n=gc(e,t,i,r))!==null)return n4(n,e,r),rg(n,t,r),!0}return!1}function eg(e,t,n,r){if(r={lane:2,revertLane:e6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},tg(e)){if(t)throw Error(s(479))}else(t=gc(e,n,r,2))!==null&&n4(t,e,2)}function tg(e){var t=e.alternate;return e===X||t!==null&&t===X}function ng(e,t){sp=op=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function rg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,sn(e,n)}}var ig={readContext:mu,use:Ep,useCallback:pp,useContext:pp,useEffect:pp,useImperativeHandle:pp,useLayoutEffect:pp,useInsertionEffect:pp,useMemo:pp,useReducer:pp,useRef:pp,useState:pp,useDebugValue:pp,useDeferredValue:pp,useTransition:pp,useSyncExternalStore:pp,useId:pp,useHostTransitionStatus:pp,useFormState:pp,useActionState:pp,useOptimistic:pp,useMemoCache:pp,useCacheRefresh:pp,useEffectEvent:pp},ag={readContext:mu,use:Ep,useCallback:function(e,t){return Sp().memoizedState=[e,t===void 0?null:t],e},useContext:mu,useEffect:nh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),eh(4194308,4,ch.bind(null,t,e),n)},useLayoutEffect:function(e,t){return eh(4194308,4,e,t)},useInsertionEffect:function(e,t){eh(4,2,e,t)},useMemo:function(e,t){var n=Sp();t=t===void 0?null:t;var r=e();if(cp){gt(!0);try{e()}finally{gt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Sp();if(n!==void 0){var i=n(t);if(cp){gt(!0);try{n(t)}finally{gt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=wh.bind(null,X,e),[r.memoizedState,e]},useRef:function(e){var t=Sp();return e={current:e},t.memoizedState=e},useState:function(e){e=dm(e);var t=e.queue,n=Th.bind(null,X,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:uh,useDeferredValue:function(e,t){return ph(Sp(),e,t)},useTransition:function(){var e=dm(!1);return e=hh.bind(null,X,e.queue,!0,!1),Sp().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=X,i=Sp();if(Y){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),by===null)throw Error(s(349));Q&127||om(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,nh(cm.bind(null,r,a,e),[e]),r.flags|=2048,Tm(9,{destroy:void 0},sm.bind(null,r,a,n,t),null),n},useId:function(){var e=Sp(),t=by.identifierPrefix;if(Y){var n=pl,r=fl;n=(r&~(1<<32-_t(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=lp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=fp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:bh,useFormState:bm,useActionState:bm,useOptimistic:function(e){var t=Sp();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=eg.bind(null,X,!0,n),n.dispatch=t,[e,t]},useMemoCache:em,useCacheRefresh:function(){return Sp().memoizedState=Ch.bind(null,X)},useEffectEvent:function(e){var t=Sp(),n={impl:e};return t.memoizedState=n,function(){if(yy&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},og={readContext:mu,use:Ep,useCallback:dh,useContext:mu,useEffect:rh,useImperativeHandle:lh,useInsertionEffect:oh,useLayoutEffect:sh,useMemo:fh,useReducer:nm,useRef:Em,useState:function(){return nm(tm)},useDebugValue:uh,useDeferredValue:function(e,t){return mh(Cp(),ip.memoizedState,e,t)},useTransition:function(){var e=nm(tm)[0],t=Cp().memoizedState;return[typeof e==`boolean`?e:Tp(e),t]},useSyncExternalStore:am,useId:xh,useHostTransitionStatus:bh,useFormState:xm,useActionState:xm,useOptimistic:function(e,t){return fm(Cp(),ip,e,t)},useMemoCache:em,useCacheRefresh:Sh,useEffectEvent:ah},sg={readContext:mu,use:Ep,useCallback:dh,useContext:mu,useEffect:rh,useImperativeHandle:lh,useInsertionEffect:oh,useLayoutEffect:sh,useMemo:fh,useReducer:im,useRef:Em,useState:function(){return im(tm)},useDebugValue:uh,useDeferredValue:function(e,t){var n=Cp();return ip===null?ph(n,e,t):mh(n,ip.memoizedState,e,t)},useTransition:function(){var e=im(tm)[0],t=Cp().memoizedState;return[typeof e==`boolean`?e:Tp(e),t]},useSyncExternalStore:am,useId:xh,useHostTransitionStatus:bh,useFormState:wm,useActionState:wm,useOptimistic:function(e,t){var n=Cp();return ip===null?(n.baseState=e,[e,n.queue.dispatch]):fm(n,ip,e,t)},useMemoCache:em,useCacheRefresh:Sh,useEffectEvent:ah};function cg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var lg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=E2(),i=af(r);i.payload=t,n!=null&&(i.callback=n),(t=of(e,i,r))!==null&&(n4(t,e,r),sf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=E2(),i=af(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=of(e,i,r))!==null&&(n4(t,e,r),sf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=E2(),r=af(n);r.tag=2,t!=null&&(r.callback=t),(t=of(e,r,n))!==null&&(n4(t,e,n),sf(t,e,n))}};function ug(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!as(n,r)||!as(i,a):!0}function dg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&lg.enqueueReplaceState(t,t.state,null)}function fg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=E({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function pg(e){uc(e)}function mg(e){console.error(e)}function hg(e){uc(e)}function gg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function _g(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function vg(e,t,n){return n=af(n),n.tag=3,n.payload={element:null},n.callback=function(){gg(e,t)},n}function yg(e){return e=af(e),e.tag=3,e}function bg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){_g(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){_g(t,n,r),typeof i!=`function`&&(p2===null?p2=new Set([this]):p2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function xg(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&du(t,n,i,!0),(n=yf.current)!==null){switch(n.tag){case 31:case 13:case 19:return bf===null?m4():n.alternate===null&&e2===0&&(e2=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===pd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),l3(e,r,i)),!1;case 22:return n.flags|=65536,r===pd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),l3(e,r,i)),!1}throw Error(s(435,n.tag))}return l3(e,r,i),m4(),!1}if(Y)return(t=yf.current)===null?(r!==Cl&&(t=Error(s(423),{cause:r}),ru(al(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=al(r,n),i=vg(e.stateNode,r,i),cf(e,i),e2!==4&&(e2=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==Cl&&(e=Error(s(422),{cause:r}),ru(al(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=al(a,n),o2===null?o2=[a]:o2.push(a),e2!==4&&(e2=2),t===null)return!0;r=al(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=vg(n.stateNode,r,e),cf(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(p2===null||!p2.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=yg(i),bg(i,e,n,r),cf(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Sg=Error(s(461)),Cg=!1;function wg(e,t,n,r){t.child=e===null?ef(t,null,n,r):Ed(t,e.child,n,r)}function Tg(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return pu(t),r=hp(e,t,n,o,a,i),s=yp(),e!==null&&!Cg?(bp(e,t,i),E_(e,t,i)):(Y&&s&&gl(t),t.flags|=1,wg(e,t,r,i),t.child)}function Eg(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Cc(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,e_(e,t,a,r,i)):(e=Ec(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!e1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?as:n,n(o,r)&&e.ref===t.ref)return E_(e,t,i)}return t.flags|=1,e=wc(a,r),e.ref=t.ref,e.return=t,t.child=e}function e_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(as(a,r)&&e.ref===t.ref){if(Cg=!1,t.pendingProps=r=a,e1(e,i))e.flags&131072&&(Cg=!0);else return t.lanes=e.lanes,E_(e,t,i)}}return c_(e,t,n,r,i)}function t_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return r_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&cd(t,a===null?null:a.cachePool),a===null?_f():gf(t,a),Cf(t);else return r=t.lanes=536870912,r_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&cd(t,null),_f(),wf()):(cd(t,a.cachePool),gf(t,a),wf(),t.memoizedState=null);return wg(e,t,i,n),t.child}function n_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function r_(e,t,n,r,i){var a=sd();return a=a===null?null:{parent:bu._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&cd(t,null),_f(),Cf(t),e!==null&&du(e,t,r,!0),t.childLanes=i,null}function i_(e,t){return t=__({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function a_(e,t,n){return Ed(t,e.child,null,n),e=i_(t,t.pendingProps),e.flags|=2,Tf(t),t.memoizedState=null,e}function o_(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(Y){if(r.mode===`hidden`)return e=i_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},n_(null,e);if(Sf(t),(e=bl)?(e=T8(e,Sl),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:dl===null?null:{id:fl,overflow:pl},retryLane:536870912,hydrationErrors:null},n=nl(e),n.return=t,t.child=n,yl=t,bl=null)):e=null,e===null)throw wl(t);return t.lanes=536870912,null}return i_(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Sf(t),i){if(t.flags&256)t.flags&=-257,t=a_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(Cg||du(e,t,n,!1),i=(n&e.childLanes)!==0,Cg||i){if(mf.current===null){if((r=by)!==null&&(o=cn(r,n))!==0&&o!==a.retryLane)throw a.retryLane=o,_c(e,o),n4(r,e,o),Sg;m4()}t=a_(e,t,n)}else e=a.treeContext,bl=nx(o.nextSibling),yl=t,Y=!0,xl=null,Sl=!1,e!==null&&vl(t,e),t=i_(t,r),t.flags|=0x8001000;return t}return e=wc(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function s_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function c_(e,t,n,r,i){return pu(t),n=hp(e,t,n,r,void 0,i),r=yp(),e!==null&&!Cg?(bp(e,t,i),E_(e,t,i)):(Y&&r&&gl(t),t.flags|=1,wg(e,t,n,i),t.child)}function l_(e,t,n,r,i,a){return pu(t),t.updateQueue=null,n=_p(t,r,n,i),gp(e),r=yp(),e!==null&&!Cg?(bp(e,t,a),E_(e,t,a)):(Y&&r&&gl(t),t.flags|=1,wg(e,t,n,a),t.child)}function u_(e,t,n,r,i){if(pu(t),t.stateNode===null){var a=bc,o=n.contextType;typeof o==`object`&&o&&(a=mu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=lg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},nf(t),o=n.contextType,a.context=typeof o==`object`&&o?mu(o):bc,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(cg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&lg.enqueueReplaceState(a,a.state,null),df(t,r,a,i),uf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=fg(n,s);a.props=c;var l=a.context,u=n.contextType;o=bc,typeof u==`object`&&u&&(o=mu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&dg(t,a,r,o),tf=!1;var f=t.memoizedState;a.state=f,df(t,r,a,i),uf(),l=t.memoizedState,s||f!==l||tf?(typeof d==`function`&&(cg(t,n,d,r),l=t.memoizedState),(c=tf||ug(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,rf(e,t),o=t.memoizedProps,u=fg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=bc,typeof l==`object`&&l&&(c=mu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&dg(t,a,r,c),tf=!1,f=t.memoizedState,a.state=f,df(t,r,a,i),uf();var p=t.memoizedState;o!==d||f!==p||tf||e!==null&&e.dependencies!==null&&fu(e.dependencies)?(typeof s==`function`&&(cg(t,n,s,r),p=t.memoizedState),(u=tf||ug(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&fu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,s_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ed(t,e.child,null,i),t.child=Ed(t,null,n,i)):wg(e,t,n,i),t.memoizedState=a.state,e=t.child):e=E_(e,t,i),e}function d_(e,t,n,r){return tu(),t.flags|=256,wg(e,t,n,r),t.child}var f_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function p_(e){return{baseLanes:e,cachePool:ld()}}function m_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=i2),e}function h_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Ef.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(Y){if(i?xf(t):wf(),(e=bl)?(e=T8(e,Sl),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:dl===null?null:{id:fl,overflow:pl},retryLane:536870912,hydrationErrors:null},n=nl(e),n.return=t,t.child=n,yl=t,bl=null)):e=null,e===null)throw wl(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(wf(),i=t.mode,a=__({mode:`hidden`,children:a},i),r=el(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=p_(n),r.childLanes=m_(e,o,n),t.memoizedState=f_,n_(null,r)):(xf(t),g_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return y_(e,t,a,o,r,c,s,n)}return i?(wf(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=wc(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=el(i,a,n,null),i.flags|=2):i=wc(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,n_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=p_(n):((a=i.cachePool)===null?a=ld():(s=bu._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=m_(e,o,n),t.memoizedState=f_,n_(e.child,r)):(xf(t),n=e.child,e=n.sibling,n=wc(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function g_(e,t){return t=__({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function __(e,t){return e=Sc(22,e,null,t),e.lanes=0,e}function v_(e,t,n){return Ed(t,e.child,null,n),e=g_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function y_(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(xf(t),t.flags&=-257,v_(e,t,c)):t.memoizedState===null?(wf(),a=i.fallback,o=t.mode,i=__({mode:`visible`,children:i.children},o),a=el(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,Ed(t,e.child,null,c),i=t.child,i.memoizedState=p_(c),i.childLanes=m_(e,r,c),t.memoizedState=f_,n_(null,i)):(wf(),t.child=e.child,t.flags|=128,null);if(xf(t),ex(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,ru({value:i,source:null,stack:null})),v_(e,t,c)}if(Cg||du(e,t,c,!1),r=(c&e.childLanes)!==0,Cg||r){if(mf.current!==null)return v_(e,t,c);if((r=by)!==null&&(i=cn(r,c))!==0&&i!==o.retryLane)throw o.retryLane=i,_c(e,i),n4(r,e,i),Sg;return E8(a)||m4(),v_(e,t,c)}return E8(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,bl=nx(a.nextSibling),yl=t,Y=!0,xl=null,Sl=!1,e!==null&&vl(t,e),t=g_(t,i.children),t.flags|=0x8001000,t)}function b_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),lu(e.return,t,n)}function x_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&np(n)===null&&(t=e),e=e.sibling}return t}function S_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function C_(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function w_(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ef.current;if(t.flags&128)return ep(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,ep(t,o),i===`backwards`&&e!==null?(C_(e),wg(e,t,r,n),C_(e)):wg(e,t,r,n),r=Y?ll:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&b_(e,n,t);else if(e.tag===19)b_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=x_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,C_(t)),S_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&np(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}S_(t,!0,n,null,a,r);break;case`together`:S_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=x_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),S_(t,!1,i,n,a,r)}return t.child}function T_(e,t,n){var r=t.pendingProps;return su(t,t.type,r.value),wg(e,t,r.children,n),t.child}function E_(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),t2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(du(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=wc(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=wc(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function e1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&fu(e))}function t1(e,t,n){switch(t.tag){case 3:ve(t,t.stateNode.containerInfo),su(t,bu,e.memoizedState.cache),tu();break;case 27:case 5:be(t);break;case 4:ve(t,t.stateNode.containerInfo);break;case 10:su(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Sf(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return xf(t),t.flags|=128,null;r=du(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?h_(e,t,n):(xf(t),(e=E_(e,t,n))===null?null:e.sibling)}xf(t);break;case 19:if(t.flags&128)return w_(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(du(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return w_(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ep(t,Ef.current),r)break;return null;case 22:return t.lanes=0,t_(e,t,n,t.pendingProps);case 24:su(t,bu,e.memoizedState.cache)}return E_(e,t,n)}function n1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Cg=!0;else{if(!e1(e,n)&&!(t.flags&128))return Cg=!1,t1(e,t,n);Cg=!!(e.flags&131072)}}else Cg=!1,Y&&t.flags&1048576&&hl(t,ll,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=gd(t.elementType),t.type=e,typeof e==`function`)Cc(e)?(r=fg(e,r),t.tag=1,t=u_(null,t,e,r,n)):(t.tag=0,t=c_(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===ee){t.tag=11,t=Tg(null,t,e,r,n);break e}if(i===ne){t.tag=14,t=Eg(null,t,e,r,n);break e}if(i===P){t.tag=10,t.type=e,t=T_(null,t,n);break e}}throw t=fe(e)||e,Error(s(306,t,``))}}return t;case 0:return c_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=fg(r,t.pendingProps),u_(e,t,r,i,n);case 3:e:{if(ve(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,rf(e,t),df(t,r,null,n);var o=t.memoizedState;if(r=o.cache,su(t,bu,r),r!==a.cache&&uu(t,[bu],n,!0),uf(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=d_(e,t,r,n);break e}if(r!==i){i=al(Error(s(424)),t),ru(i),t=d_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,bl=nx(e.firstChild),yl=t,Y=!0,xl=null,Sl=!0,n=ef(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(tu(),r===i){t=E_(e,t,n);break e}wg(e,t,r,n)}t=t.child}return t;case 26:return s_(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:Y||(t.stateNode=ob(t.type,t.pendingProps,ge.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return be(t),e===null&&Y&&(r=t.stateNode=sx(t.type,t.pendingProps,ge.current),yl=t,Sl=!0,i=bl,hb(t.type)?(rx=i,bl=nx(r.firstChild)):bl=i),wg(e,t,t.pendingProps.children,n),s_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Y&&((i=r=bl)&&((r=C8(r,t.type,t.pendingProps,Sl))===null?i=!1:(t.stateNode=r,yl=t,bl=nx(r.firstChild),Sl=!1,i=!0)),i||wl(t)),be(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,sb(i,a)?r=null:o!==null&&sb(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=hp(e,t,vp,null,null,n),_5._currentValue=i),s_(e,t),wg(e,t,r,n),t.child;case 6:return e===null&&Y&&((e=n=bl)&&((n=w8(n,t.pendingProps,Sl))===null?e=!1:(t.stateNode=n,yl=t,bl=null,e=!0)),e||wl(t)),null;case 13:return h_(e,t,n);case 4:return ve(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ed(t,null,r,n):wg(e,t,r,n),t.child;case 11:return Tg(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,s_(e,t),wg(e,t,r,n),t.child;case 8:case 12:return wg(e,t,t.pendingProps.children,n),t.child;case 10:return T_(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,pu(t),i=mu(i),r=r(i),t.flags|=1,wg(e,t,r,n),t.child;case 14:return Eg(e,t,t.type,t.pendingProps,n);case 15:return e_(e,t,t.type,t.pendingProps,n);case 19:return w_(e,t,n);case 31:return o_(e,t,n);case 22:return t_(e,t,n,t.pendingProps);case 24:return pu(t),r=mu(bu),e===null?((i=sd())===null&&(i=by,a=xu(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},nf(t),su(t,bu,i)):((e.lanes&n)!==0&&(rf(e,t),df(t,null,null,n),uf()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,su(t,bu,r),r!==i.cache&&uu(t,[bu],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),su(t,bu,r))),wg(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:Y&&gl(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:s_(e,t),wg(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function r1(e){e.flags|=4}function i1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(d4())e.flags|=8192;else throw _d=pd,dd}}else e.flags&=-16777217}function a1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(d4())e.flags|=8192;else throw _d=pd,dd}}function o1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:tn(),e.lanes|=t,a2|=t)}function s1(e,t){if(!Y)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function c1(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function l1(e,t,n){var r=t.pendingProps;switch(_l(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return c1(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),cu(bu),ye(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(eu(t)?r1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,nu())),c1(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(r1(t),a===null?(c1(t),i1(t,i,null,r,n)):(c1(t),a1(t,a))):a?a===e.memoizedState?(c1(t),t.flags&=-16777217):(r1(t),c1(t),a1(t,a)):((e=e.memoizedProps)!==r&&r1(t),c1(t),i1(t,i,e,r,n)),null;case 27:if(xe(t),n=ge.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&r1(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return c1(t),t.subtreeFlags&=-33554433,null}e=H.current,eu(t)?Tl(t,e):(e=sx(i,r,n),t.stateNode=e,r1(t))}return c1(t),t.subtreeFlags&=-33554433,null;case 5:if(xe(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&r1(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return c1(t),t.subtreeFlags&=-33554433,null}if(a=H.current,eu(t))Tl(t,a);else{var o=rb(ge.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[pn]=t,a[mn]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,C6(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&r1(t)}}return c1(t),t.subtreeFlags&=-33554433,i1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&r1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=ge.current,eu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(i=yl)!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[pn]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||b6(e.nodeValue,n)))||wl(t,!0)}else e=rb(e).createTextNode(r),e[pn]=t,t.stateNode=e}return c1(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=eu(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(s(557));e[pn]=t}else tu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;c1(t),e=!1}else n=nu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Tf(t),t):(Tf(t),null);if(t.flags&128)throw Error(s(558))}return c1(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=eu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,!(i=i===null?null:i.dehydrated))throw Error(s(317));i[pn]=t}else tu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;c1(t),i=!1}else i=nu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Tf(t),t):(Tf(t),null)}return Tf(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),o1(t,t.updateQueue),c1(t),null);case 4:return ye(),e===null&&u6(t.stateNode.containerInfo),t.flags|=67108864,c1(t),null;case 10:return cu(t.type),c1(t),null;case 19:if(tp(t),(r=t.memoizedState)===null)return c1(t),null;if(i=!!(t.flags&128),(a=r.rendering)===null){if(i)s1(r,!1);else{if(e2!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((a=np(e))!==null){for(t.flags|=128,s1(r,!1),e=a.updateQueue,t.updateQueue=e,o1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Tc(n,e),n=n.sibling;return ep(t,Ef.current&1|2),Y&&ml(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&ot()>d2&&(t.flags|=128,i=!0,s1(r,!1),t.lanes=4194304)}}else{if(!i){if((e=np(a))!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,o1(t,e),s1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!Y)return c1(t),null}else 2*ot()-r.renderingStartTime>d2&&n!==536870912&&(t.flags|=128,i=!0,s1(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):((e=r.last)===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ot(),e.sibling=null,a=Ef.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||Y?ep(t,a):(n=a,V(yf,t),V(Ef,n),bf===null&&(bf=t)),Y&&ml(t,r.treeForkCount),e}return c1(t),null;case 22:case 23:return Tf(t),vf(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(c1(t),t.subtreeFlags&6&&(t.flags|=8192)):c1(t),(n=t.updateQueue)!==null&&o1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&B(od),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),cu(bu),c1(t),null;case 25:return null;case 30:return t.flags|=33554432,c1(t),null}throw Error(s(156,t.tag))}function u1(e,t){switch(_l(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return cu(bu),ye(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return xe(t),null;case 31:if(t.memoizedState!==null){if(Tf(t),t.alternate===null)throw Error(s(340));tu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(Tf(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));tu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return tp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ye(),null;case 10:return cu(t.type),null;case 22:case 23:return Tf(t),vf(),e!==null&&B(od),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return cu(bu),null;default:return null}}function d1(e,t){switch(_l(t),t.tag){case 3:cu(bu),ye();break;case 26:case 27:case 5:xe(t);break;case 4:ye();break;case 31:t.memoizedState!==null&&Tf(t);break;case 13:Tf(t);break;case 19:tp(t);break;case 10:cu(t.type);break;case 22:case 23:Tf(t),vf(),e!==null&&B(od);break;case 24:cu(bu)}}function f1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){c3(t,t.return,e)}}function p1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){c3(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){c3(t,t.return,e)}}function m1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{pf(t,n)}catch(t){c3(e,e.return,t)}}}function h1(e,t,n){n.props=fg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){c3(e,t,n)}}function g1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=sc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);m(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){c3(e,t,n)}}function _1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){c3(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){c3(e,t,n)}else n.current=null}}function v1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function y1(e){for(var t=e.return;t!==null&&(S1(t)&&b8(e.stateNode,t.stateNode),!x1(t));)t=t.return}function b1(e){for(var t=e.return;t!==null&&(S1(t)&&x8(e.stateNode,t.stateNode),!x1(t));)t=t.return}function x1(e){return e.tag===5||e.tag===3||e.tag===27}function S1(e){return e&&e.tag===7&&e.stateNode!==null}function C1(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){c3(e,e.return,t)}}function w1(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[mn]=t}catch(t){c3(e,e.return,t)}}function T1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function E1(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||T1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function e0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=ci)),v1(e,r),q=!0;else if(i!==4&&(i===27&&(v1(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(e0(e,t,n,r),e=e.sibling;e!==null;)e0(e,t,n,r),e=e.sibling}function t0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),v1(e,r),q=!0;else if(i!==4&&(i===27&&(v1(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(t0(e,t,n,r),e=e.sibling;e!==null;)t0(e,t,n,r),e=e.sibling}function n0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[pn]=e,t[mn]=n}catch(t){c3(e,e.return,t)}}var r0=!1,i0=null;function a0(e){(e.tag===30||e.subtreeFlags&33554432)&&(r0=!0)}var o0=null;function s0(){var e=o0;return o0=null,e}var c0=0;function l0(e,t,n,r,i){return c0=0,u0(e.child,t,n,r,i)}function u0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);r0=!0,vb(o,c0===0?t:t+`_`+c0,n),c0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||u0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function d0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||d0(e.child,t),e=e.sibling}function f0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(f0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;(t=lc(t.default,t.share))!==`none`&&(l0(e,n,t,null,!1)||d0(e.child,!1))}e=e.sibling}}function p0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=sc(r,n),a=lc(r.default,n.paired?r.share:r.enter);a===`none`?f0(e):l0(e,i,a,null,!1)?(f0(e),n.paired||t||t4(e,r.onEnter)):d0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)p0(e,t),e=e.sibling;else f0(e)}function m0(e){if(i0!==null&&i0.size!==0){var t=i0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=lc(n.default,n.share);if(a!==`none`&&(l0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,t4(e,n.onShare)):d0(e.child,!1)),t.delete(r),t.size===0)break}}}m0(e)}e=e.sibling}}}function h0(e){if(e.tag===30){var t=e.memoizedProps,n=sc(t,e.stateNode),r=i0===null?void 0:i0.get(n),i=lc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(l0(e,n,i,null,!1)?r===void 0?t4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,i0.delete(n),t4(e,t.onShare)):d0(e.child,!1)),i0!==null&&m0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)h0(e),e=e.sibling;else i0!==null&&m0(e)}function g0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=sc(t,e.stateNode);t=lc(t.default,t.update),e.flags&=-5,t!==`none`&&l0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&g0(e);e=e.sibling}}function _0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,d0(e.child,!1))}_0(e)}e=e.sibling}}function v0(e){if(e.tag===30)e.stateNode.paired=null,d0(e.child,!1),_0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)v0(e),e=e.sibling;else _0(e)}function y0(e){for(e=e.child;e!==null;)e.tag===30?d0(e.child,!1):e.subtreeFlags&33554432&&y0(e),e=e.sibling}function b0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&c0<a.length){var l=a[c0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,c0===0?n:n+`_`+c0,i),s&&e.flags&4||(o0===null&&(o0=[]),o0.push(c,c0===0?r:r+`_`+c0,t.memoizedProps)),c0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:b0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function x0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=sc(n,r),a=lc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;c0=0,i=b0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||t4(e,n.onUpdate))}else e.subtreeFlags&33554432&&x0(e,t);e=e.sibling}}var S0=!1,C0=!1,w0=!1,T0=!1,E0=typeof WeakSet==`function`?WeakSet:Set,ev=null,tv=!1,nv=!1,rv=!1,iv=!1;function av(e,t,n){if(e=e.containerInfo,tb=T5,e=us(e),ds(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,ev=t,t=n?9270:1024;ev!==null;){if(e=ev,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&h0(r[a]);if(e.alternate===null&&e.flags&2)n&&a0(e),ov(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&h0(r),ov(n);continue}if(r!==null&&r.memoizedState!==null){n&&a0(e),ov(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,ev=r):(n&&g0(e),ov(n))}}i0=null}function ov(e){for(;ev!==null;){var t=ev,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=fg(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){c3(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=sc(r.memoizedProps,r.stateNode),i=t.memoizedProps,(i=lc(i.default,i.update))!==`none`&&l0(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if((r=t.sibling)!==null){r.return=t.return,ev=r;break}ev=t.return}}function sv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ey(e,n),r&4&&f1(5,n);break;case 1:if(ey(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){c3(n,n.return,e)}else{var i=fg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){c3(n,n.return,e)}}}r&64&&m1(n),r&512&&g1(n,n.return);break;case 3:if(ey(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{pf(e,t)}catch(e){c3(n,n.return,e)}}break;case 27:t===null&&r&4&&n0(n);case 26:case 5:ey(e,n),t===null&&r&4&&C1(n),r&512&&g1(n,n.return);break;case 12:ey(e,n);break;case 31:ey(e,n),r&4&&gv(e,n);break;case 13:ey(e,n),r&4&&_v(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=f3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||S0)){var a=t!==null&&t.memoizedState!==null||C0;t=S0,i=C0,S0=r,(C0=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),ny(e,n,r)):ey(e,n),S0=t,C0=i}break;case 30:ey(e,n),r&512&&g1(n,n.return);break;case 7:r&512&&g1(n,n.return);default:ey(e,n)}}function cv(e,t){for(e=e.child;e!==null;)lv(e,t),e=e.sibling}function lv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){c3(e,e.return,t)}uv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,q=!0}catch(t){c3(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){c3(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&cv(e,t);break;default:cv(e,t)}}function uv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:lv(n,r);break e;case 22:n.memoizedState===null&&uv(n,r);break e;default:uv(n,r)}}e=e.sibling}}function dv(e){var t=e.alternate;t!==null&&(e.alternate=null,dv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&Sn(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var fv=null,pv=!1;function mv(e,t,n){for(n=n.child;n!==null;)hv(e,t,n),n=n.sibling}function hv(e,t,n){if(ht&&typeof ht.onCommitFiberUnmount==`function`)try{ht.onCommitFiberUnmount(mt,n)}catch{}switch(n.tag){case 26:C0||_1(n,t),mv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!C0&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:C0||_1(n,t),b1(n);var r=fv,i=pv;hb(n.type)&&(fv=n.stateNode,pv=!1),mv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),fv=r,pv=i;break;case 5:C0||_1(n,t),b1(n);case 6:if(n.tag===6&&b1(n),r=fv,i=pv,fv=null,mv(e,t,n),fv=r,pv=i,fv!==null){if(pv)try{(fv.nodeType===9?fv.body:fv.nodeName===`HTML`?fv.ownerDocument.body:fv).removeChild(n.stateNode),q=!0}catch(e){c3(n,t,e)}else try{fv.removeChild(n.stateNode),q=!0}catch(e){c3(n,t,e)}}break;case 18:fv!==null&&(pv?(e=fv,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(fv,n.stateNode));break;case 4:r=fv,i=pv,fv=n.stateNode.containerInfo,pv=!0,mv(e,t,n),fv=r,pv=i;break;case 0:case 11:case 14:case 15:p1(2,n,t),C0||p1(4,n,t),mv(e,t,n);break;case 1:C0||(_1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&h1(n,t,r)),mv(e,t,n);break;case 21:mv(e,t,n);break;case 22:C0=(r=C0)||n.memoizedState!==null,mv(e,t,n),C0=r;break;case 30:_1(n,t),mv(e,t,n);break;case 7:C0||_1(n,t),mv(e,t,n);break;default:mv(e,t,n)}}function gv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){c3(t,t.return,e)}}}function _v(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){c3(t,t.return,e)}}function vv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new E0),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new E0),t;default:throw Error(s(435,e.tag))}}function yv(e,t){var n=vv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=p3.bind(null,e,t);t.then(r,r)}})}function bv(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){fv=l.stateNode,pv=!1;break e}break;case 5:fv=l.stateNode,pv=!1;break e;case 3:case 4:fv=l.stateNode.containerInfo,pv=!0;break e}l=l.return}if(fv===null)throw Error(s(160));hv(o,c,a),fv=null,pv=!1,(o=a.alternate)!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Sv(t,e,n),t=t.sibling}var xv=null;function Sv(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}bv(t,e,n),Cv(e),i&4&&(p1(3,e,e.return),f1(3,e),p1(5,e,e.return));break;case 1:bv(t,e,n),Cv(e),i&512&&(C0||r===null||_1(r,r.return)),i&64&&S0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(a=xv,bv(t,e,n),Cv(e),i&512&&(C0||r===null||_1(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(S0)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:(!(r=i.getElementsByTagName(`title`)[0])||r[bn]||r[pn]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),C6(r,t,n),r[pn]=e,er(r),t=r;break e;case`link`:if(a=t5(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if((r=a[o]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),C6(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=t5(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if((r=a[o]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),C6(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[pn]=e,er(r),t=r}e.stateNode=t}}else S0||n5(a,e.type,e.stateNode)}else e.stateNode=Cx(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&w1(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode)===null||C0||t.parentNode.removeChild(t):i.count--,n===null?S0||n5(a,e.type,e.stateNode):Cx(a,n,e.memoizedProps))}break;case 27:bv(t,e,n),Cv(e),i&512&&(C0||r===null||_1(r,r.return)),r!==null&&i&4&&w1(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=w0,w0=!1,bv(t,e,n),w0=a,Cv(e),i&512&&(C0||r===null||_1(r,r.return)),e.flags&32){t=e.stateNode;try{ei(t,``),q=!0}catch(t){c3(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,w1(e,t,r===null?t:r.memoizedProps)),i&1024&&(T0=!0);break;case 6:if(bv(t,e,n),Cv(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,q=!0}catch(t){c3(e,e.return,t)}}break;case 3:if(q=!1,e5=null,a=xv,xv=fx(t.containerInfo),bv(t,e,n),xv=a,Cv(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){c3(e,e.return,t)}T0&&(T0=!1,wv(e)),q=!1;break;case 4:i=w0,w0=S0,r=ur(),a=xv,xv=fx(e.stateNode.containerInfo),bv(t,e,n),Cv(e),xv=a,q&&nv&&(rv=!0),q=r,w0=i;break;case 12:bv(t,e,n),Cv(e);break;case 31:bv(t,e,n),Cv(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,yv(e,t));break;case 13:bv(t,e,n),Cv(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(l2=ot()),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,yv(e,t));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=S0,l=C0,u=w0;S0=c||a,w0=u||a,C0=l||o,bv(t,e,n),C0=l,w0=u,S0=c,Cv(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||S0||C0||(t=o||C0,n=S0,r=C0,S0=a||S0,C0=t,ty(e,2),S0=n,C0=r),!a&&w0||cv(e,a)),i&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,yv(e,n));break;case 19:bv(t,e,n),Cv(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,yv(e,t));break;case 30:i&512&&(C0||r===null||_1(r,r.return)),i=ur(),a=nv,o=(n&335544064)===n,c=e.memoizedProps,nv=o&&lc(c.default,c.update)!==`none`,bv(t,e,n),Cv(e),o&&r!==null&&q&&(e.flags|=4),nv=a,q=i;break;case 21:break;case 7:i&512&&(C0||r===null||_1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:bv(t,e,n),Cv(e)}}function Cv(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(T1(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(S1(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(x1(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;t0(e,E1(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(ei(l,``),n.flags&=-33),t0(e,E1(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;e0(e,E1(e),u,o);break;default:throw Error(s(161))}}catch(t){c3(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function wv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;wv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function Tv(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Ev(t,e),t=t.sibling;else x0(t,!1)}function Ev(e,t){var n=e.alternate;if(n===null)p0(e,!1);else switch(e.tag){case 3:if(iv=tv=!1,s0(),Tv(t,e),!tv&&!rv){if((e=o0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),iv=!0}o0=null;break;case 5:Tv(t,e);break;case 4:r=tv,tv=!1,Tv(t,e),tv&&(rv=!0),tv=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Tv(t,e):p0(e,!1));break;case 30:r=tv,i=s0(),tv=!1,Tv(t,e),tv&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=sc(a,o),o=sc(n.memoizedProps,o);var s=lc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,c0=0,t=b0(e,n,t,o,s,a,!0),c0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(t4(e,e.memoizedProps.onUpdate),o0=i):i!==null&&(i.push.apply(i,o0),o0=i),tv=e.flags&32?!0:r;break;default:Tv(t,e)}}function ey(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sv(e,t.alternate,t),t=t.sibling}function ty(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:p1(4,n,n.return),ty(n,r);break;case 1:_1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&h1(n,n.return,i),ty(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:_1(n,n.return),n.tag!==5&&n.tag!==27||b1(n),ty(n,r);break;case 6:b1(n);break;case 26:_1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||C0||i.parentNode.removeChild(i),ty(n,r);break;case 22:n.memoizedState===null&&ty(n,r);break;case 30:_1(n,n.return),ty(n,r);break;case 7:_1(n,n.return);default:ty(n,r)}e=e.sibling}}function ny(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ny(i,a,n),f1(4,a);break;case 1:if(ny(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){c3(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)ff(l[i],c)}catch(e){c3(r,r.return,e)}}s&&o&64&&m1(a),g1(a,a.return);break;case 27:n&2&&n0(a);case 5:a.tag!==5&&a.tag!==27||y1(a),ny(i,a,n),s&&r===null&&o&4&&C1(a),g1(a,a.return);break;case 6:y1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||S0||n5(fx(c.ownerDocument),a.type,c),ny(i,a,n),s&&r===null&&o&4&&C1(a),g1(a,a.return);break;case 12:ny(i,a,n);break;case 31:ny(i,a,n),s&&o&4&&gv(i,a);break;case 13:ny(i,a,n),s&&o&4&&_v(i,a);break;case 22:a.memoizedState===null&&ny(i,a,n),g1(a,a.return);break;case 30:ny(i,a,n),g1(a,a.return);break;case 7:g1(a,a.return);default:ny(i,a,n)}t=t.sibling}}function ry(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Su(n))}function iy(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&Su(e))}function ay(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)oy(e,t,n,r),t=t.sibling;else i&&y0(t)}function oy(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&v0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:ay(e,t,n,r),a&2048&&f1(9,t);break;case 1:ay(e,t,n,r);break;case 3:ay(e,t,n,r),i&&iv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&Su(a)));break;case 12:if(a&2048){ay(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){c3(t,t.return,e)}}else ay(e,t,n,r);break;case 31:case 13:ay(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&v0(t),o._visibility&2?ay(e,t,n,r):(o._visibility|=2,sy(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&v0(s),o._visibility&2?ay(e,t,n,r):cy(e,t)),a&2048&&ry(s,t);break;case 24:ay(e,t,n,r),a&2048&&iy(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(d0(a.child,!0),d0(t.child,!0)),ay(e,t,n,r);break;default:ay(e,t,n,r)}}function sy(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:sy(a,o,s,c,i),f1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,sy(a,o,s,c,i)):u._visibility&2?sy(a,o,s,c,i):cy(a,o),i&&l&2048&&ry(o.alternate,o);break;case 24:sy(a,o,s,c,i),i&&l&2048&&iy(o.alternate,o);break;default:sy(a,o,s,c,i)}t=t.sibling}}function cy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:cy(n,r),i&2048&&ry(r.alternate,r);break;case 24:cy(n,r),i&2048&&iy(r.alternate,r);break;default:cy(n,r)}t=t.sibling}}var ly=8192;function uy(e,t,n){if(e.subtreeFlags&ly)for(e=e.child;e!==null;)dy(e,t,n),e=e.sibling}function dy(e,t,n){switch(e.tag){case 26:uy(e,t,n),e.flags&ly&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,xv,e.memoizedState,e.memoizedProps));break;case 5:uy(e,t,n),e.flags&ly&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=xv;xv=fx(e.stateNode.containerInfo),uy(e,t,n),xv=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=ly,ly=16777216,uy(e,t,n),ly=r):uy(e,t,n));break;case 30:if((e.flags&ly)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,i0===null&&(i0=new Map),i0.set(r,i)}uy(e,t,n);break;default:uy(e,t,n)}}function fy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function py(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ev=r,gy(r,e)}fy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)my(e),e=e.sibling}function my(e){switch(e.tag){case 0:case 11:case 15:py(e),e.flags&2048&&p1(9,e,e.return);break;case 3:case 12:py(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,hy(e)):py(e);break;default:py(e)}}function hy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ev=r,gy(r,e)}fy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:p1(8,t,t.return),hy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,hy(t));break;default:hy(t)}e=e.sibling}}function gy(e,t){for(;ev!==null;){var n=ev;switch(n.tag){case 0:case 11:case 15:p1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Su(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,ev=r;else for(n=e;ev!==null;){r=ev;var i=r.sibling,a=r.return;if(dv(r),r===n){ev=null;break}if(i!==null){i.return=a,ev=i;break}ev=a}}}var _y={getCacheForType:function(e){var t=mu(bu),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return mu(bu).controller.signal}},vy=typeof WeakMap==`function`?WeakMap:Map,yy=0,by=null,Z=null,Q=0,xy=0,Sy=null,Cy=!1,wy=!1,Ty=!1,Ey=0,e2=0,t2=0,n2=0,r2=0,i2=0,a2=0,o2=null,s2=null,c2=!1,l2=0,u2=0,d2=1/0,f2=null,p2=null,m2=0,h2=null,g2=null,_2=0,v2=0,y2=null,b2=null,x2=null,S2=null,C2=null,w2=0,T2=null;function E2(){return yy&2&&Q!==0?Q&-Q:I.T===null?dn():e6()}function e4(){if(i2===0){if(!(Q&536870912)||Y){var e=xt;!((xt<<=1)&3932160)&&(xt=262144),i2=e}else i2=536870912}return(e=yf.current)!==null&&(e.flags|=32),i2}function t4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(sc(e.memoizedProps,n))),S2===null&&(S2=[]),S2.push(t.bind(null,r))}}function n4(e,t,n){(e===by&&(xy===2||xy===9)||e.cancelPendingCommit!==null)&&(l4(e,0),o4(e,Q,i2,!1)),rn(e,n),yy&2&&e===by||(e===by&&(!(yy&2)&&(n2|=n),e2===4&&o4(e,Q,i2,!1)),b3(e))}function r4(e,t,n){if(yy&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||Tt(e,t),i=r?_4(e,t):h4(e,t,!0),a=r;do{if(i===0){wy&&!r&&o4(e,t,0,!1);break}if(n=e.current.alternate,a&&!a4(n))i=h4(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=o2;var l=c.current.memoizedState.isDehydrated;if(l&&(l4(c,o).flags|=256),(o=h4(c,o,!1))!==2&&o!==6){if(Ty&&!l){c.errorRecoveryDisabledLanes|=a,n2|=a,i=4;break e}a=s2,s2=i,a!==null&&(s2===null?s2=a:s2.push.apply(s2,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){l4(e,0),o4(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:o4(r,t,i2,!Cy);break e;case 2:s2=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=l2+300-ot(),10<i)){if(o4(r,t,i2,!Cy),wt(r,0,!0)!==0)break e;_2=t,r.timeoutHandle=lb(i4.bind(null,r,n,s2,f2,c2,t,i2,n2,a2,Cy,a,`Throttled`,-0,0),i);break e}i4(r,n,s2,f2,c2,t,i2,n2,a2,Cy,a,null,-0,0)}break}}while(1);b3(e)}function i4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ci},i0=null,dy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?l2-ot():(a&4194048)===a?u2-ot():0,(m=u5(d,m))!==null)?(_2=a,e.cancelPendingCommit=m(w4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),o4(e,a,o,!l)):w4(e,t,a,n,r,i,o,s,c,l,u,d)}function a4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!is(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function o4(e,t,n,r){t=Et(e,t),t&=~r2,t&=~n2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-_t(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&on(e,n,t)}function s4(){return yy&6?!0:(x3(0,!1),!1)}function c4(){if(Z!==null){if(xy===0)var e=Z.return;else e=Z,ou=au=null,xp(e),bd=null,xd=0,e=Z;for(;e!==null;)d1(e.alternate,e),e=e.return;Z=null}}function l4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),_2=0,c4(),by=e,Z=n=wc(e.current,null),Q=t,xy=0,Sy=null,Cy=!1,wy=Tt(e,t),Ty=!1,a2=i2=r2=n2=t2=e2=0,s2=o2=null,c2=!1,Ey=Et(e,t),mc(),n}function u4(e,t){X=null,I.H=ig,t===ud||t===fd?(t=vd(),xy=3):t===dd?(t=vd(),xy=4):xy=t===Sg?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Sy=t,Z===null&&(e2=1,gg(e,al(t,e.current)))}function d4(){var e=yf.current;return e===null?!0:(Q&4194048)===Q?bf===null:(Q&62914560)===Q||Q&536870912?e===bf:!1}function f4(){var e=I.H;return I.H=ig,e===null?ig:e}function p4(){var e=I.A;return I.A=_y,e}function m4(){e2=4,Cy||(Q&4194048)!==Q&&yf.current!==null||(wy=!0),!(t2&0x7ffffff)&&!(n2&0x7ffffff)||by===null||o4(by,Q,i2,!1)}function h4(e,t,n){var r=yy;yy|=2;var i=f4(),a=p4();(by!==e||Q!==t)&&(f2=null,l4(e,t)),t=!1;var o=e2;e:do try{if(xy!==0&&Z!==null){var s=Z,c=Sy;switch(xy){case 8:c4(),o=6;break e;case 3:case 2:case 9:case 6:yf.current===null&&(t=!0);var l=xy;if(xy=0,Sy=null,x4(e,s,c,l),n&&wy){o=0;break e}break;default:l=xy,xy=0,Sy=null,x4(e,s,c,l)}}g4(),o=e2;break}catch(t){u4(e,t)}while(1);return t&&e.shellSuspendCounter++,ou=au=null,yy=r,I.H=i,I.A=a,Z===null&&(by=null,Q=0,mc()),o}function g4(){for(;Z!==null;)y4(Z)}function _4(e,t){var n=yy;yy|=2;var r=f4(),i=p4();by!==e||Q!==t?(f2=null,d2=ot()+500,l4(e,t)):wy=Tt(e,t);e:do try{if(xy!==0&&Z!==null){t=Z;var a=Sy;t:switch(xy){case 1:xy=0,Sy=null,x4(e,t,a,1);break;case 2:case 9:if(md(a)){xy=0,Sy=null,b4(t);break}t=function(){xy!==2&&xy!==9||by!==e||(xy=7),b3(e)},a.then(t,t);break e;case 3:xy=7;break e;case 4:xy=5;break e;case 7:md(a)?(xy=0,Sy=null,b4(t)):(xy=0,Sy=null,x4(e,t,a,7));break;case 5:var o=null;switch(Z.tag){case 26:o=Z.memoizedState;case 5:case 27:var c=Z;if(o?a5(o):c.stateNode.complete){xy=0,Sy=null;var l=c.sibling;if(l!==null)Z=l;else{var u=c.return;u===null?Z=null:(Z=u,S4(u))}break t}}xy=0,Sy=null,x4(e,t,a,5);break;case 6:xy=0,Sy=null,x4(e,t,a,6);break;case 8:c4(),e2=6;break e;default:throw Error(s(462))}}v4();break}catch(t){u4(e,t)}while(1);return ou=au=null,I.H=r,I.A=i,yy=n,Z===null?(by=null,Q=0,mc(),e2):0}function v4(){for(;Z!==null&&!it();)y4(Z)}function y4(e){var t=n1(e.alternate,e,Ey);e.memoizedProps=e.pendingProps,t===null?S4(e):Z=t}function b4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=l_(n,t,t.pendingProps,t.type,void 0,Q);break;case 11:t=l_(n,t,t.pendingProps,t.type.render,t.ref,Q);break;case 5:xp(t);var r=t;r===yl&&(Y?(El(r),r.tag===5&&r.stateNode!=null&&(bl=r.stateNode)):(El(r),Y=!0));default:d1(n,t),t=Z=Tc(t,Ey),t=n1(n,t,Ey)}e.memoizedProps=e.pendingProps,t===null?S4(e):Z=t}function x4(e,t,n,r){ou=au=null,xp(t),bd=null,xd=0;var i=t.return;try{if(xg(e,i,t,n,Q)){e2=1,gg(e,al(n,e.current)),Z=null;return}}catch(t){if(i!==null)throw Z=i,t;e2=1,gg(e,al(n,e.current)),Z=null;return}t.flags&32768?(Y||r===1?e=!0:wy||Q&536870912?e=!1:(Cy=e=!0,(r===2||r===9||r===3||r===6)&&(r=yf.current)!==null&&r.tag===13&&(r.flags|=16384)),C4(t,e)):S4(t)}function S4(e){var t=e;do{if(t.flags&32768){C4(t,Cy);return}e=t.return;var n=l1(t.alternate,t,Ey);if(n!==null){Z=n;return}if((t=t.sibling)!==null){Z=t;return}Z=t=e}while(t!==null);e2===0&&(e2=5)}function C4(e,t){do{var n=u1(e.alternate,e);if(n!==null){n.flags&=32767,Z=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){Z=e;return}Z=e=n}while(e!==null);e2=6,Z=null}function w4(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do a3();while(m2!==0);if(yy&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===by&&(Z=by=null,Q=0),g2=t,h2=e,_2=n,y2=i,b2=r,T4(e,t,n,o,c,l,f)}}function T4(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(v2=s,s|=pc,an(e,n,s,r,i,a),S2=null,(n&335544064)===n?(C2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(C2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return nt(e,t)}(lt,function(){return o3(),null})):(e.callbackNode=null,e.callbackPriority=0),r0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=I.T,I.T=null,i=L.p,L.p=2,a=yy,yy|=4;try{av(e,t,n)}finally{yy=a,L.p=i,I.T=r}}m2=1,r0?x2=Tb(o,e.containerInfo,C2,t3,n3,e3,r3,o3,E4,null,null):(t3(),n3(),r3())}function E4(e){m2!==0&&(0,h2.onRecoverableError)(e,{componentStack:null})}function e3(){m2===3&&(m2=0,Ev(g2,h2),m2=4)}function t3(){if(m2===1){m2=0;var e=h2,t=g2,n=_2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=I.T,I.T=null;var i=L.p;L.p=2;var a=yy;yy|=4;try{nv=rv=!1,Sv(t,e,n),n=nb;var o=us(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ls(s.ownerDocument.documentElement,s)){if(c!==null&&ds(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=cs(s,h),v=cs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{yy=a,L.p=i,I.T=r}}e.current=t,m2=2}}function n3(){if(m2===2){m2=0;var e=h2,t=g2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=I.T,I.T=null;var r=L.p;L.p=2;var i=yy;yy|=4;try{sv(e,t.alternate,t)}finally{yy=i,L.p=r,I.T=n}}m2=3}}function r3(){if(m2===4||m2===3){m2=0;var e=x2;x2=null,at();var t=h2,n=g2,r=_2,i=b2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?m2=5:(m2=0,g2=h2=null,i3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(p2=null),un(r),n=n.stateNode,ht&&typeof ht.onCommitFiberRoot==`function`)try{ht.onCommitFiberRoot(mt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=I.T,a=L.p,L.p=2,I.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{I.T=n,L.p=a}}if(i=S2,o=C2,C2=null,i!==null&&(S2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);_2&3&&a3(),b3(t),a=t.pendingLanes,r&261930&&a&42?t===T2?w2++:(w2=0,T2=t):(w2=0,T2=null),x3(0,!1)}}function i3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,Su(t))}function a3(){return x2!==null&&(x2.skipTransition(),x2=null),t3(),n3(),r3(),o3()}function o3(){if(m2!==5)return!1;var e=h2,t=v2;v2=0;var n=un(_2),r=I.T,i=L.p;try{L.p=32>n?32:n,I.T=null,n=y2,y2=null;var a=h2,o=_2;if(m2=0,g2=h2=null,_2=0,yy&6)throw Error(s(331));var c=yy;if(yy|=4,my(a.current),oy(a,a.current,o,n),yy=c,x3(0,!1),ht&&typeof ht.onPostCommitFiberRoot==`function`)try{ht.onPostCommitFiberRoot(mt,a)}catch{}return!0}finally{L.p=i,I.T=r,i3(e,t)}}function s3(e,t,n){t=al(n,t),t=vg(e.stateNode,t,2),(e=of(e,t,2))!==null&&(rn(e,2),b3(e))}function c3(e,t,n){if(e.tag===3)s3(e,e,n);else for(;t!==null;){if(t.tag===3){s3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(p2===null||!p2.has(r))){e=al(n,e),n=yg(2),(r=of(t,n,2))!==null&&(bg(n,r,t,e),rn(r,2),b3(r));break}}t=t.return}}function l3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new vy;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ty=!0,i.add(n),e=u3.bind(null,e,t,n),t.then(e,e))}function u3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,by===e&&(Q&n)===n&&(e2===4||e2===3&&(Q&62914560)===Q&&300>ot()-l2?yy&2?r2|=n:l4(e,0):r2|=n,a2===Q&&(a2=0)),b3(e)}function d3(e,t){t===0&&(t=tn()),(e=_c(e,t))!==null&&(rn(e,t),b3(e))}function f3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),d3(e,n)}function p3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),d3(e,n)}var m3=null,h3=null,g3=!1,_3=!1,v3=!1,y3=0;function b3(e){e!==h3&&e.next===null&&(h3===null?m3=h3=e:h3=h3.next=e),_3=!0,g3||(g3=!0,pb(function(){yy&6?nt(st,S3):C3()}))}function x3(e,t){if(!v3&&_3){v3=!0;do for(var n=!1,r=m3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-_t(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,E3(r,a))}else a=Q,!((a=wt(r,r===by?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||Tt(r,a)||(n=!0,E3(r,a))}r=r.next}while(n);v3=!1}}function S3(){C3()}function C3(){_3=g3=!1;var e=0;y3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=y3);for(var t=ot(),n=null,r=m3;r!==null;){var i=r.next,a=w3(r,t);a===0?(r.next=null,n===null?m3=i:n.next=i,i===null&&(h3=n)):(n=r,(e!==0||a&3)&&(_3=!0)),r=i}m2!==0&&m2!==5||x3(e,!1),y3!==0&&(y3=0)}function w3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-_t(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=en(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=by,n=Q,n=wt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(xy===2||xy===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&rt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Tt(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&rt(r),un(n)){case 2:case 8:n=ct;break;case 32:n=lt;break;case 268435456:n=dt;break;default:n=lt}return r=T3.bind(null,e),n=nt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&rt(r),e.callbackPriority=2,e.callbackNode=null,2}function T3(e,t){if(m2!==0&&m2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(a3()&&e.callbackNode!==n)return null;var r=Q;return(r=wt(e,e===by?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(r4(e,r,t),w3(e,ot()),e.callbackNode!=null&&e.callbackNode===n?T3.bind(null,e):null)}function E3(e,t){if(a3())return null;r4(e,t,!0)}function e6(){if(y3===0){var e=ed;e===0&&(e=bt,!((bt<<=1)&261888)&&(bt=256)),y3=e}return y3}function t6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:si(e)}function n6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=t6((i[mn]||null).action),o=r.submitter;o&&(t=(t=o[mn]||null)?t6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new na(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(y3!==0){var e=new FormData(i,o);_h(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),_h(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var r6=0;r6<ic.length;r6++){var i6=ic[r6];ac(i6.toLowerCase(),`on`+(i6[0].toUpperCase()+i6.slice(1)))}ac(Cs,`onAnimationEnd`),ac(ws,`onAnimationIteration`),ac(Ts,`onAnimationStart`),ac(`dblclick`,`onDoubleClick`),ac(`focusin`,`onFocus`),ac(`focusout`,`onBlur`),ac(Es,`onTransitionRun`),ac(ec,`onTransitionStart`),ac(tc,`onTransitionCancel`),ac(nc,`onTransitionEnd`),ar(`onMouseEnter`,[`mouseout`,`mouseover`]),ar(`onMouseLeave`,[`mouseout`,`mouseover`]),ar(`onPointerEnter`,[`pointerout`,`pointerover`]),ar(`onPointerLeave`,[`pointerout`,`pointerover`]),ir(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),ir(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),ir(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),ir(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),ir(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),ir(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var a6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),o6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(a6));function s6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){uc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){uc(e)}i.currentTarget=null,a=c}}}}function $(e,t){var n=t[gn];n===void 0&&(n=t[gn]=new Set);var r=e+`__bubble`;n.has(r)||(d6(t,e,2,!1),n.add(r))}function c6(e,t,n){var r=0;t&&(r|=4),d6(n,e,r,t)}var l6=`_reactListening`+Math.random().toString(36).slice(2);function u6(e){if(!e[l6]){e[l6]=!0,nr.forEach(function(t){t!==`selectionchange`&&(o6.has(t)||c6(t,!1,e),c6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[l6]||(t[l6]=!0,c6(`selectionchange`,!1,t))}}function d6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!vi||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function f6(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if((o=Cn(s))===null)return;if((l=o.tag)===5||l===6||l===26||l===27){r=a=o;continue e}s=s.parentNode}}r=r.return}hi(function(){var r=a,i=ui(n),o=[];e:{var s=rc.get(e);if(s!==void 0){var l=na,u=e;switch(e){case`keypress`:if(wi(n)===0)break e;case`keydown`:case`keyup`:l=ba;break;case`focusin`:u=`focus`,l=da;break;case`focusout`:u=`blur`,l=da;break;case`beforeblur`:case`afterblur`:l=da;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=la;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=ua;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Ca;break;case Cs:case ws:case Ts:l=fa;break;case nc:l=wa;break;case`scroll`:case`scrollend`:l=ia;break;case`wheel`:l=Ta;break;case`copy`:case`cut`:case`paste`:l=pa;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=xa;break;case`submit`:l=Sa;break;case`toggle`:case`beforetoggle`:l=Ea}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=gi(m,p))!=null&&d.push(p6(m,g,h)),f)break;m=m.return}0<d.length&&(s=new l(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,l&&n!==li&&(u=n.relatedTarget||n.fromElement)&&(Cn(u)||u[hn]))break e;(s||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,s?(l=n.relatedTarget||n.toElement,s=r,(l=l?Cn(l):null)!==null&&(f=c(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(s=null,l=r),s!==l&&(d=la,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=xa,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Tn(s),h=l==null?u:Tn(l),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Cn(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&l?T(s,l,h6):null,s!==null&&g6(o,u,s,d,!1),l!==null&&f!==null&&g6(o,f,l,d,!0)))}e:{if(s=r?Tn(r):window,(l=s.nodeName&&s.nodeName.toLowerCase())===`select`||l===`input`&&s.type===`file`)var _=bo;else if(mo(s)){if(xo)_=rs;else{_=ts;var v=es}}else!(l=s.nodeName)||l.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&ii(r.elementType)&&(_=bo):_=ns;if(_&&=_(e,r)){ho(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Tn(r):window,e){case`focusin`:(mo(v)||v.contentEditable===`true`)&&(ps=v,ms=r,hs=null);break;case`focusout`:hs=ms=ps=null;break;case`mousedown`:gs=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:gs=!1,_s(o,n,i);break;case`selectionchange`:if(fs)break;case`keydown`:case`keyup`:_s(o,n,i)}var y;if(to)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else lo?so(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(io&&n.locale!==`ko`&&(lo||b!==`onCompositionStart`?b===`onCompositionEnd`&&lo&&(y=Ci()):(bi=i,xi=`value`in bi?bi.value:bi.textContent,lo=!0)),v=m6(r,b),0<v.length&&(b=new ma(b,e,null,n,i),o.push({event:b,listeners:v}),(y||(y=co(n))!==null)&&(b.data=y))),(y=ro?uo(e,n):fo(e,n))&&(b=m6(r,`onBeforeInput`),0<b.length&&(v=new ma(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),n6(o,e,r,n,i)}s6(o,t)})}function p6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function m6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=gi(e,n))!=null&&r.unshift(p6(e,i,a)),(i=gi(e,t))!=null&&r.push(p6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function h6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function g6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=gi(n,a))!=null&&o.unshift(p6(n,l,c)):i||(l=gi(n,a))!=null&&o.push(p6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var _6=/\r\n?/g,v6=/\u0000|\uFFFD/g;function y6(e){return(typeof e==`string`?e:``+e).replace(_6,`
`).replace(v6,``)}function b6(e,t){return t=y6(t),y6(e)===t}function x6(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||ei(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&ei(e,``+r);else return;break;case`className`:fr(e,`class`,r);break;case`tabIndex`:fr(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:fr(e,n,r);break;case`style`:ri(e,r,a);return;case`data`:if(t!==`object`){fr(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=si(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&x6(e,t,`name`,i.name,i,null),x6(e,t,`formEncType`,i.formEncType,i,null),x6(e,t,`formMethod`,i.formMethod,i,null),x6(e,t,`formTarget`,i.formTarget,i,null)):(x6(e,t,`encType`,i.encType,i,null),x6(e,t,`method`,i.method,i,null),x6(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=si(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=ci);return;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=si(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:$(`beforetoggle`,e),$(`toggle`,e),dr(e,`popover`,r);break;case`xlinkActuate`:pr(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:pr(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:pr(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:pr(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:pr(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:pr(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:pr(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:pr(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:pr(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:dr(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=ai.get(n)||n,dr(e,n,r);else return}q=!0}function S6(e,t,n,r,i,a){switch(n){case`style`:ri(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)ei(e,r);else if(typeof r==`number`||typeof r==`bigint`)ei(e,``+r);else return;break;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=ci);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!rr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[mn]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}q=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):dr(e,n,r)}return}q=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:$(`error`,e),$(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:x6(e,t,a,o,n,null)}}i&&x6(e,t,`srcSet`,n.srcSet,n,null),r&&x6(e,t,`src`,n.src,n,null);return;case`input`:$(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:x6(e,t,r,d,n,null)}}Sr(e,a,c,l,u,o,i,!1);return;case`select`:for(i in $(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i])!=null)switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:x6(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&wr(e,!!r,n,!0):wr(e,!!r,t,!1);return;case`textarea`:for(o in $(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o])!=null)switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:x6(e,t,o,c,n,null)}Er(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:x6(e,t,l,r,n,null));return;case`dialog`:$(`beforetoggle`,e),$(`toggle`,e),$(`cancel`,e),$(`close`,e);break;case`iframe`:case`object`:$(`load`,e);break;case`video`:case`audio`:for(r=0;r<a6.length;r++)$(a6[r],e);break;case`image`:$(`error`,e),$(`load`,e);break;case`details`:$(`toggle`,e);break;case`embed`:case`source`:case`link`:$(`error`,e),$(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:x6(e,t,u,r,n,null)}return;default:if(ii(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&x6(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||x6(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(q=!0),a=m;break;case`name`:m!==f&&(q=!0),i=m;break;case`checked`:m!==f&&(q=!0),u=m;break;case`defaultChecked`:m!==f&&(q=!0),d=m;break;case`value`:m!==f&&(q=!0),o=m;break;case`defaultValue`:m!==f&&(q=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&x6(e,t,p,m,r,f)}}xr(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||x6(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(q=!0),p=a;break;case`defaultValue`:a!==l&&(q=!0),c=a;break;case`multiple`:a!==l&&(q=!0),o=a;default:a!==l&&x6(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?wr(e,!!n,n?[]:``,!1):wr(e,!!n,t,!0)):wr(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:x6(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(q=!0),p=i;break;case`defaultValue`:i!==a&&(q=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&x6(e,t,o,i,r,a)}Tr(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:x6(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(q=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):x6(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&x6(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:x6(e,t,u,p,r,m)}return;default:if(ii(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&x6(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||x6(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[pn]=r,n[mn]=t,C6(n,e,t),er(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[bn]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:E({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),m(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return y(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),m(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return y(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=h(this._fragmentFiber);if(t===null)return!0;t=y(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){m(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=y(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=h(this._fragmentFiber);e!==null&&(e=y(e),(e=rb(e).activeElement)!==null&&m(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=y(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=h(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=h(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=y(t);if(n.length===0){if(n=r,g(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=_(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=y(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(n[0]),i=y(n[n.length-1]);var a=g(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=Cn(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=h(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=T(n,a,w))===null?t=!1:(m(t,!0,S,a,n),a=b,b=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=T(r,a,w))===null?t=!1:(m(t,!0,C,a,r),a=b,x=b=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];m(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=_(this._fragmentFiber);if((r=n?r[1]||r[0]||h(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=y(r),_8(e,n);return}if((r=y(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=y(i),_8(i,n)):y(i).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=y(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),Sn(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[bn])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(s(452));return e;case`head`:if(!(e=t.head))throw Error(s(453));return e;case`body`:if(!(e=t.body))throw Error(s(454));return e;default:throw Error(s(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&x6(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===ci&&(e.onclick=null),Sn(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Sn(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=L.d;L.d={f:function(){var e=px.f(),t=s4();return e||t},r:function(e){var t=wn(e);t!==null&&t.tag===5&&t.type===`form`?yh(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+br(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+br(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+br(n.imageSizes)+`"]`)):i+=`[href="`+br(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=E({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[xn]=!0,o.onload=o.onerror=function(){tr(o)}),er(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+br(r)+`"][href="`+br(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=E({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),er(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=En(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=E({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),er(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=En(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=E({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);er(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=En(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=E({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),er(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=br(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),er(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var i=(i=ge.current)?fx(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=En(i).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var a=En(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(vx(e)))?a._p||(o.instance=a,o.state.loading=5):((a=ux.get(e))||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,a)),bx(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=En(i).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function _x(e){return`href="`+br(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[xn]){r.loading=1;return}}else t=e.createElement(`link`),t[xn]=!0,t.onload=t.onerror=tr.bind(null,t),C6(t,`link`,n),er(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+br(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+br(n.href)+`"]`);if(r)return t.instance=r,er(r),r;var i=E({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),er(r),C6(r,`style`,i),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:i=_x(n.href);var a=e.querySelector(vx(i));if(a)return t.state.loading|=4,t.instance=a,er(a),a;r=yx(n),(i=ux.get(i))&&Tx(r,i),a=(e.ownerDocument||e).createElement(`link`),er(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),t.state.loading|=4,wx(a,n.precedence,e),t.instance=a;case`script`:return a=xx(n.src),(i=e.querySelector(Sx(a)))?(t.instance=i,er(i),i):(r=n,(i=ux.get(a))&&(r=E({},n),Ex(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),er(i),C6(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[bn]||a[pn]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,er(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),er(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:P,Provider:null,Consumer:null,_currentValue:me,_currentValue2:me,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=nn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nn(0),this.hiddenUpdates=nn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Sc(3,null,null,t),e.current=a,a.stateNode=e,t=xu(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},nf(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=bc:bc}(i),r.context===null?r.context=i:r.pendingContext=i,r=af(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=of(e,r,t))!==null&&(n4(n,e,t),sf(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=_c(e,67108864);t!==null&&n4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=E2();t=ln(t);var n=_c(e,t);n!==null&&n4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=I.T;I.T=null;var a=L.p;try{L.p=2,t7(e,t,n,r)}finally{L.p=a,I.T=i}}function e7(e,t,n,r){var i=I.T;I.T=null;var a=L.p;try{L.p=8,t7(e,t,n,r)}finally{L.p=a,I.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)f6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=wn(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=Ct(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-_t(o);s.entanglements[1]|=c,o&=~c}b3(a),!(yy&6)&&(d2=ot()+500,x3(0,!1))}}break;case 31:case 13:(s=_c(a,2))!==null&&n4(s,a,2),s4(),S5(a,2)}if((a=n7(r))===null&&f6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else f6(e,t,r,null,n)}}function n7(e){return e=ui(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=Cn(e))!==null){var t=c(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=l(t))!==null)return e;e=null}else if(n===31){if((e=u(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(G()){case st:return 2;case ct:return 8;case lt:case ut:return 32;case dt:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=wn(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=Cn(e.target);if(t!==null){var n=c(t);if(n!==null){if((t=n.tag)===13){if((t=l(n))!==null){e.blockedOn=t,fn(e.priority,function(){w5(n)});return}}else if(t===31){if((t=u(n))!==null){e.blockedOn=t,fn(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);li=r,n.target.dispatchEvent(r),li=null}else return(t=wn(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=wn(n);a!==null&&(e.splice(t,3),t-=3,_h(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[mn]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[mn]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));b5(t.current,E2(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),s4(),t[hn]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=dn();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=r.version;if(t9!==`19.3.1`)throw Error(s(527,t9,`19.3.1`));L.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=f(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:I,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{mt=r9.inject(n9),ht=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(s(299));var n=!1,r=``,i=pg,a=mg,o=hg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,i,a,o,T7),e[hn]=t.current,u6(e),new E7(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=n(),u=c(),d=`0.12.2`;function f(e){let[t,n,r]=[e[0],e[1],e[2]];if(t===239&&n===187&&r===191)return new TextDecoder(`utf-8`).decode(e);if(t===255&&n===254||t===60&&n===0)return new TextDecoder(`utf-16le`).decode(e);if(t===254&&n===255||t===0&&n===60)return new TextDecoder(`utf-16be`).decode(e);let i=``;for(let t=0;t<Math.min(e.length,200);t+=1)i+=String.fromCharCode(e[t]);let a=/^\s*<\?xml[^>]*?encoding\s*=\s*["']([A-Za-z0-9._-]+)["']/.exec(i)?.[1]??`utf-8`;try{return new TextDecoder(a).decode(e)}catch{return new TextDecoder(`utf-8`).decode(e)}}var p={LineExtensionAmount:`total:lineNet`,AllowanceTotalAmount:`total:allowanceTotal`,ChargeTotalAmount:`total:chargeTotal`,TaxExclusiveAmount:`total:taxExclusive`,TaxInclusiveAmount:`total:taxInclusive`,PrepaidAmount:`total:prepaid`,PayableRoundingAmount:`total:rounding`,PayableAmount:`total:payable`},m={"cbc:ID":`number`,"cbc:IssueDate":`issueDate`,"cbc:DueDate":`dueDate`,"cbc:InvoiceTypeCode":`type`,"cbc:CreditNoteTypeCode":`type`,"cbc:DocumentCurrencyCode":`currency`,"cbc:TaxCurrencyCode":`currency`,"cbc:BuyerReference":`reference`,"cac:OrderReference":`reference`,"cbc:Note":`notes`,"cac:AccountingSupplierParty":`seller`,"cac:AccountingCustomerParty":`buyer`,"cac:PaymentMeans":`payment`,"cac:PaymentTerms":`payment`,"cac:PayeeParty":`payment`};function h(e){let t=/^([^[]*)(?:\[(\d+)\])?$/.exec(e??``);return{name:t?.[1]??``,index:Number(t?.[2]??1)}}function g(e){let t=e.split(`/`).filter(e=>e!==``),n=h(t[1]),r=h(t[2]);return n.name===`cac:InvoiceLine`||n.name===`cac:CreditNoteLine`?`line:${n.index}`:n.name===`cac:AllowanceCharge`?`allowance:${n.index}`:n.name===`cac:TaxTotal`?n.index===1&&r.name===`cac:TaxSubtotal`?`vat:${r.index}`:`total:tax`:n.name===`cac:LegalMonetaryTotal`?p[r.name.replace(`cbc:`,``)]??`totals`:m[n.name]??``}function _(e,t){let[n,r]=e.split(`:`),i=Number(r);return n===`line`?i<=t.lines.length?e:``:n===`allowance`?i<=t.allowanceCharges.length?e:``:n===`vat`?i<=t.vat.length?e:`total:tax`:e}var v=/^BR-(S|Z|E|AE|IC|G)-0[234]$/;function y(e,t){return v.test(e)?t.seller.vatId===``?`sellerVat`:/^BR-(AE|IC)-/.test(e)&&t.buyer.vatId===``?`buyerVat`:null:null}function b(e){return e.length>256?e.trim():e.replace(/\s+/g,``).toUpperCase()}function x(e){if(e.length>256)return`not-iban`;let t=b(e);if(!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(t))return`not-iban`;let n=0;for(let e of t.slice(4)+t.slice(0,4)){let t=e.charCodeAt(0),r=t>=65?t-55:t-48;n=(n*(r>9?100:10)+r)%97}return n===1?`ok`:`bad`}var S=200,C=2e6,w=/^\d{4}-\d{2}-\d{2}$/,T=12;function E(e){if(!e)return``;let t=e.seller;return(t.vatId||t.registrationId||t.name||t.tradingName).replace(/\s+/g,``).toUpperCase()}var D={А:`A`,В:`B`,Е:`E`,К:`K`,М:`M`,Н:`H`,О:`O`,Р:`P`,С:`C`,Т:`T`,Х:`X`,У:`Y`,І:`I`,Ј:`J`,Ѕ:`S`,Ӏ:`I`,Ү:`Y`,Һ:`H`,Ԁ:`D`,Ԛ:`Q`,Ԝ:`W`,Ѵ:`V`,Α:`A`,Β:`B`,Ε:`E`,Ζ:`Z`,Η:`H`,Ι:`I`,Κ:`K`,Μ:`M`,Ν:`N`,Ο:`O`,Ρ:`P`,Τ:`T`,Υ:`Y`,Χ:`X`,Օ:`O`,Ս:`U`,Լ:`L`,Տ:`S`},O=/[\p{Default_Ignorable_Code_Point}\p{Cf}]+/gu;function k(e){return e.replace(O,``).replace(/[^\p{L}\p{N}]+/gu,``).slice(0,400).normalize(`NFKD`).replace(O,``).replace(/[^\p{L}\p{N}]+/gu,``).toUpperCase().replace(/[\u0370-\u03ff\u0400-\u052f\u0530-\u058f]/g,e=>D[e]??e).slice(0,S)}function A(e){if(!e)return[];let t=e.seller,n=[[`vat`,k(t.vatId)],[`reg`,k(t.registrationId)],[`name`,k(t.name)],[`name`,k(t.tradingName)]].filter(([,e])=>e!==``).map(([e,t])=>`${e}:${t}`);return[...new Set(n)]}function j(e){if(!e)return[];let t=e.payment;return[...new Set([t.account,...t.moreAccounts].map(b).filter(e=>e!==``))].sort()}function M(e,t){if(t.length===0||e.size===0)return[];let n=N.get(e);if(!n){n=new Map;for(let[t,r]of e)for(let e of r.ids){let r=n.get(e);r?r.push(t):n.set(e,[t])}N.set(e,n)}return[...new Set(t.flatMap(e=>n.get(e)??[]))].map(t=>{let n=e.get(t);return n?[t,n]:null}).filter(e=>e!==null)}var N=new WeakMap;function P(e,t){let n=A(t),r=j(t),i={state:`none`,key:``,strange:[],newIds:[],matched:[],confirmed:[],since:``};if(!t||n.length===0||r.length===0)return i;let a=M(e,n);if(a.length===0)return{...i,state:`unknown`,strange:r};let o=r.filter(e=>!a.every(([,t])=>t.accounts.has(e))),s=new Set(n.filter(e=>!a.every(([,t])=>t.ids.includes(e)))),c=t.seller,l=[[`vat`,c.vatId],[`reg`,c.registrationId],[`name`,c.name],[`name`,c.tradingName]],u=[...new Set(l.filter(([e,t])=>s.has(`${e}:${k(t)}`)).map(([,e])=>ne(e.trim())))],d=[...new Set(a.flatMap(([,e])=>[...e.accounts.keys()]))].sort(),f=a.flatMap(([,e])=>[...e.accounts.values()]).sort()[0]??``;return{state:o.length>0?`changed`:s.size>0?`identity`:`confirmed`,key:a[0]?.[0]??``,strange:o,newIds:u,matched:a.map(([,e])=>e.name),confirmed:d,since:f}}function ee(e,t,n){let r=A(t),i=j(t);if(!t||r.length===0||i.length===0)return{register:e,full:!1};let a=M(e,r);if(a.length===0&&e.size>=2e3)return{register:e,full:!0};let o=new Map(e),s=!1,c=a.length>0?a:[[r[0]??``,{name:ne(t.seller.name||t.seller.tradingName),ids:[],accounts:new Map}]];for(let[e,t]of c){let a={name:t.name,ids:[...new Set([...t.ids,...r])].slice(0,T),accounts:new Map(t.accounts)};for(let e of i)a.accounts.has(e)||(a.accounts.size>=20||e.length>S?s=!0:a.accounts.set(e,n));a.accounts.size>0&&o.set(e,a)}return{register:o,full:s}}function te(e,t){if(!e.has(t))return e;let n=new Map(e);return n.delete(t),n}function F(e,t){let n=new Map(e);for(let[e,r]of t){let t=n.get(e);if(!t&&n.size>=2e3)continue;let i=new Map(t?.accounts);for(let[e,t]of r.accounts){let n=i.get(e);n===void 0?i.size<20&&i.set(e,t):i.set(e,n<t?n:t)}n.set(e,{name:t?.name??r.name,ids:[...new Set([...t?.ids??[],...r.ids])].slice(0,T),accounts:i})}return n}var ne=e=>e.length>S?e.slice(0,S):e;function re(e){let t=[...e].map(([e,t])=>({key:e,name:t.name,ids:t.ids,accounts:[...t.accounts].map(([e,t])=>({account:e,since:t}))}));return JSON.stringify({format:`invoice-intelligence/known-sellers`,version:1,sellers:t},null,1)}function ie(e){let t=new Map,n;if(typeof e!=`string`||e===``)return{register:t,skipped:0,readable:e==null||e===``};if(e.length>C)return{register:t,skipped:0,readable:!1};try{n=JSON.parse(e)}catch{return{register:t,skipped:0,readable:!1}}let r=ae(n)&&n.format===`invoice-intelligence/known-sellers`&&n.version===1&&Array.isArray(n.sellers)?n.sellers:null;if(!r)return{register:t,skipped:0,readable:!1};let i=0;for(let e of r){let n=ae(e)&&typeof e.key==`string`?e.key:``,r=ae(e)&&Array.isArray(e.ids)?e.ids:[],a=[...new Set(r.filter(e=>typeof e==`string`&&e.length<=800).map(e=>/^(vat|reg|name):(.*)$/su.exec(e)).map(e=>e&&k(e[2]??``)!==``?`${e[1]}:${k(e[2]??``)}`:``))].filter(e=>e!==``).slice(0,T);if(!ae(e)||n===``||n.length>205||a.length===0||!Array.isArray(e.accounts)||!t.has(n)&&t.size>=2e3){i+=1;continue}let o=new Map(t.get(n)?.accounts);for(let t of e.accounts){let e=ae(t)&&typeof t.account==`string`&&t.account.length<=S?b(t.account):``,n=ae(t)&&typeof t.since==`string`&&w.test(t.since)?t.since:``;e===``||n===``||!o.has(e)&&o.size>=20?i+=1:o.set(e,n)}o.size===0?i+=1:t.set(n,{name:typeof e.name==`string`?ne(e.name):``,ids:[...new Set([...t.get(n)?.ids??[],...a])].slice(0,T),accounts:o})}return{register:t,skipped:i,readable:!0}}function ae(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var oe=`held`;function se(e){return e.copy?`copy`:e.item?e.news?`review`:e.choice===`accepted`?`ready`:e.choice===`returned`?`returned`:e.choice===null&&e.item.result.verdict===`pass`?`ready`:`review`:`pending`}function ce(e,t){return e.map((e,n)=>{let r=se(e),i=e.item?.result.view??null,a=e.item?.result.findings??[],o=r===`review`&&e.item?[...new Set(a.filter(e=>e.severity!==`info`).map(n=>t(n,e.item)))]:[];return{id:e.id,index:n,file:e.name,standing:r,held:e.choice===`held`,number:i?.number??``,credit:i?.kind===`credit-note`,seller:i?.seller.name??``,sellerKey:i?E(i)||`name:${i.seller.name}`:``,issued:i?.issueDate??``,amount:i?.totals.payable??``,currency:i?.currency??``,findings:a.length,kinds:r===`review`&&o.length===0?[oe]:o}})}function le(e){let t={all:0,ready:0,review:0,returned:0,pending:0,copy:0};for(let n of e)t[n.standing]+=1,n.standing!==`copy`&&(t.all+=1);return t}function ue(e){let t=new Map;for(let n of e)for(let e of n.kinds)t.set(e,(t.get(e)??0)+1);return[...t].map(([e,t])=>({kind:e,n:t})).sort((e,t)=>t.n-e.n||(e.kind<t.kind?-1:1))}function de(e){let t=new Map;for(let n of e){let e=t.get(n.sellerKey);e?e.push(n):t.set(n.sellerKey,[n])}return[...t].map(([e,t])=>({key:e,seller:t.find(e=>e.seller!==``)?.seller??``,entries:t,...le(t)})).sort((e,t)=>t.review-e.review||t.all-e.all||e.seller.localeCompare(t.seller))}function fe(e,t){return e.filter(e=>e.standing===`review`&&(t.withHeld||!e.held)&&(t.sellerKey===null||e.sellerKey===t.sellerKey)&&e.kinds.some(e=>!t.off.has(e)))}function pe(e,t){let n=t.toLocaleLowerCase().split(/\s+/).filter(e=>e!==``);return n.length===0?[...e]:e.filter(e=>{let t=`${e.number}
${e.seller}
${e.file}`.toLocaleLowerCase();return n.every(e=>t.includes(e))})}var I=(e,t)=>e.filter(e=>t===`ready`?e.standing===`ready`:e.standing!==`copy`),L=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/,me={v:0n,s:0},he={v:1n,s:0};function R(e){return 10n**BigInt(e)}function z(e){if(e.length>1e3)return null;let t=e.trim();if(!L.test(t))return null;let n=t.startsWith(`-`),r=t.replace(/^[+-]/,``),i=r.indexOf(`.`),a=i<0?r:r.slice(0,i),o=i<0?``:r.slice(i+1);if(a.replace(/^0+/,``).length+o.length>40)return null;let s=BigInt((a===``?`0`:a)+o);return{v:n?-s:s,s:o.length}}function B(e){let t=z(e);if(t===null)throw RangeError(`not a decimal number: "${e}"`);return t}function V(e,t){let n=Math.max(e.s,t.s);return[e.v*R(n-e.s),t.v*R(n-t.s),n]}function H(e,t){let[n,r,i]=V(e,t);return{v:n+r,s:i}}function U(e,t){let[n,r,i]=V(e,t);return{v:n-r,s:i}}function ge(e,t){return{v:e.v*t.v,s:e.s+t.s}}function _e(e){return{v:-e.v,s:e.s}}function ve(e){return e.v<0n?_e(e):e}function ye(e,t){let[n,r]=V(e,t);return n<r?-1:+(n>r)}function be(e,t){return ye(e,t)===0}function xe(e){let{v:t,s:n}=e;for(;n>0&&t%10n==0n;)t/=10n,--n;return{v:t,s:n}}function Se(e,t,n){if(t.v===0n)throw RangeError(`division by zero`);let r=e.v*R(t.s)*R(n),i=t.v*R(e.s);return i<0n&&(r=-r,i=-i),{v:function(e,t){let n=e/t;return e%t!==0n&&e<0n?n-1n:n}(2n*r+i,2n*i),s:n}}function W(e,t=0){let n=Math.max(e.s,t),r=e.v*R(n-e.s),i=(r<0n?-r:r).toString().padStart(n+1,`0`),a=i.slice(0,i.length-n),o=n>0?`.`+i.slice(i.length-n):``;return(r<0n?`-`:``)+a+o}var Ce={inv:`urn:oasis:names:specification:ubl:schema:xsd:Invoice-2`,cn:`urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2`,order:`urn:oasis:names:specification:ubl:schema:xsd:Order-2`,despatch:`urn:oasis:names:specification:ubl:schema:xsd:DespatchAdvice-2`,cac:`urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2`,cbc:`urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2`};Object.freeze([]),Ce.cac,Ce.cbc;var we=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);function Te(e){let t=new TextEncoder().encode(e),n=t.length,r=new Uint8Array((n+8>>6)+1<<6);r.set(t),r[n]=128;let i=new DataView(r.buffer);i.setUint32(r.length-8,Math.floor(n/536870912)),i.setUint32(r.length-4,n<<3>>>0);let a=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19]),o=new Uint32Array(64),s=(e,t)=>e>>>t|e<<32-t;for(let e=0;e<r.length;e+=64){for(let t=0;t<16;t+=1)o[t]=i.getUint32(e+4*t);for(let e=16;e<64;e+=1){let t=o[e-15]??0,n=o[e-2]??0;o[e]=(o[e-16]??0)+(s(t,7)^s(t,18)^t>>>3)+(o[e-7]??0)+(s(n,17)^s(n,19)^n>>>10)>>>0}let[t,n,r,c,l,u,d,f]=a;for(let e=0;e<64;e+=1){let i=f+(s(l,6)^s(l,11)^s(l,25))+(l&u^~l&d)+(we[e]??0)+(o[e]??0)>>>0,a=(s(t,2)^s(t,13)^s(t,22))+(t&n^t&r^n&r)>>>0;f=d,d=u,u=l,l=c+i>>>0,c=r,r=n,n=t,t=i+a>>>0}a[0]=(a[0]??0)+t,a[1]=(a[1]??0)+n,a[2]=(a[2]??0)+r,a[3]=(a[3]??0)+c,a[4]=(a[4]??0)+l,a[5]=(a[5]??0)+u,a[6]=(a[6]??0)+d,a[7]=(a[7]??0)+f}return[...a].map(e=>e.toString(16).padStart(8,`0`)).join(``)}var Ee=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CHAR=`	
\r -퟿-�𐀀-􏿿`,e.S=` 	\r
`,e.NAME_START_CHAR=`:A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿`,e.NAME_CHAR=`-`+e.NAME_START_CHAR+`.0-9·̀-ͯ‿-⁀`,e.CHAR_RE=RegExp(`^[`+e.CHAR+`]$`,`u`),e.S_RE=RegExp(`^[`+e.S+`]+$`,`u`),e.NAME_START_CHAR_RE=RegExp(`^[`+e.NAME_START_CHAR+`]$`,`u`),e.NAME_CHAR_RE=RegExp(`^[`+e.NAME_CHAR+`]$`,`u`),e.NAME_RE=RegExp(`^[`+e.NAME_START_CHAR+`][`+e.NAME_CHAR+`]*$`,`u`),e.NMTOKEN_RE=RegExp(`^[`+e.NAME_CHAR+`]+$`,`u`);var t=9,n=10,r=13,i=32;e.S_LIST=[i,n,r,t],e.isChar=function(e){return e>=i&&e<=55295||e===n||e===r||e===t||e>=57344&&e<=65533||e>=65536&&e<=1114111},e.isS=function(e){return e===i||e===n||e===r||e===t};function a(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}e.isNameStartChar=a,e.isNameChar=function(e){return a(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}})),et=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CHAR=`-퟿-�𐀀-􏿿`,e.RESTRICTED_CHAR=`-\b\v\f---`,e.S=` 	\r
`,e.NAME_START_CHAR=`:A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿`,e.NAME_CHAR=`-`+e.NAME_START_CHAR+`.0-9·̀-ͯ‿-⁀`,e.CHAR_RE=RegExp(`^[`+e.CHAR+`]$`,`u`),e.RESTRICTED_CHAR_RE=RegExp(`^[`+e.RESTRICTED_CHAR+`]$`,`u`),e.S_RE=RegExp(`^[`+e.S+`]+$`,`u`),e.NAME_START_CHAR_RE=RegExp(`^[`+e.NAME_START_CHAR+`]$`,`u`),e.NAME_CHAR_RE=RegExp(`^[`+e.NAME_CHAR+`]$`,`u`),e.NAME_RE=RegExp(`^[`+e.NAME_START_CHAR+`][`+e.NAME_CHAR+`]*$`,`u`),e.NMTOKEN_RE=RegExp(`^[`+e.NAME_CHAR+`]+$`,`u`);var t=9,n=10,r=13,i=32;e.S_LIST=[i,n,r,t],e.isChar=function(e){return e>=1&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111},e.isRestrictedChar=function(e){return e>=1&&e<=8||e===11||e===12||e>=14&&e<=31||e>=127&&e<=132||e>=134&&e<=159},e.isCharAndNotRestricted=function(e){return e===9||e===10||e===13||e>31&&e<127||e===133||e>159&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111},e.isS=function(e){return e===i||e===n||e===r||e===t};function a(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}e.isNameStartChar=a,e.isNameChar=function(e){return a(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}})),tt=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.NC_NAME_START_CHAR=`A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿`,e.NC_NAME_CHAR=`-`+e.NC_NAME_START_CHAR+`.0-9·̀-ͯ‿-⁀`,e.NC_NAME_START_CHAR_RE=RegExp(`^[`+e.NC_NAME_START_CHAR+`]$`,`u`),e.NC_NAME_CHAR_RE=RegExp(`^[`+e.NC_NAME_CHAR+`]$`,`u`),e.NC_NAME_RE=RegExp(`^[`+e.NC_NAME_START_CHAR+`][`+e.NC_NAME_CHAR+`]*$`,`u`);function t(e){return e>=65&&e<=90||e===95||e>=97&&e<=122||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8204&&e<=8205||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}e.isNCNameStartChar=t,e.isNCNameChar=function(e){return t(e)||e===45||e===46||e>=48&&e<=57||e===183||e>=768&&e<=879||e>=8255&&e<=8256}})),nt=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.SaxesParser=e.EVENTS=void 0;var t=Ee(),n=et(),r=tt(),i=t.isS,a=t.isChar,o=t.isNameStartChar,s=t.isNameChar,c=t.S_LIST,l=t.NAME_RE,u=n.isChar,d=r.isNCNameStartChar,f=r.isNCNameChar,p=r.NC_NAME_RE,m=`http://www.w3.org/XML/1998/namespace`,h=`http://www.w3.org/2000/xmlns/`,g={__proto__:null,xml:m,xmlns:h},_={__proto__:null,amp:`&`,gt:`>`,lt:`<`,quot:`"`,apos:`'`},v=-1,y=-2,b=0,x=1,S=2,C=3,w=4,T=5,E=6,D=7,O=8,k=9,A=10,j=11,M=12,N=13,P=14,ee=15,te=16,F=17,ne=18,re=19,ie=20,ae=21,oe=22,se=23,ce=24,le=25,ue=26,de=27,fe=28,pe=29,I=30,L=31,me=32,he=33,R=34,z=35,B=36,V=37,H=38,U=39,ge=40,_e=41,ve=42,ye=43,be=44,xe=9,Se=10,W=13,Ce=32,we=33,Te=34,nt=38,rt=39,it=45,at=47,ot=59,G=60,st=61,ct=62,lt=63,ut=91,dt=93,ft=133,pt=8232,mt=e=>e===Te||e===rt,ht=[Te,rt],gt=[...ht,ut,ct],_t=[...ht,G,dt],vt=[st,lt,...c],yt=[...c,ct,nt,G];function bt(e,t,n){switch(t){case`xml`:n!==m&&e.fail(`xml prefix must be bound to ${m}.`);break;case`xmlns`:n!==h&&e.fail(`xmlns prefix must be bound to ${h}.`)}switch(n){case h:e.fail(t===``?`the default namespace may not be set to ${n}.`:`may not assign a prefix (even "xmlns") to the URI ${h}.`);break;case m:switch(t){case`xml`:break;case``:e.fail(`the default namespace may not be set to ${n}.`);break;default:e.fail(`may not assign the xml namespace to another prefix.`)}}}function xt(e,t){for(let n of Object.keys(t))bt(e,n,t[n])}var St=e=>p.test(e),Ct=e=>l.test(e),wt=0,Tt=1,Et=2;e.EVENTS=[`xmldecl`,`text`,`processinginstruction`,`doctype`,`comment`,`opentagstart`,`attribute`,`opentag`,`closetag`,`cdata`,`error`,`end`,`ready`];var en={xmldecl:`xmldeclHandler`,text:`textHandler`,processinginstruction:`piHandler`,doctype:`doctypeHandler`,comment:`commentHandler`,opentagstart:`openTagStartHandler`,attribute:`attributeHandler`,opentag:`openTagHandler`,closetag:`closeTagHandler`,cdata:`cdataHandler`,error:`errorHandler`,end:`endHandler`,ready:`readyHandler`};e.SaxesParser=class{constructor(e){this.opt=e??{},this.fragmentOpt=!!this.opt.fragment;let t=this.xmlnsOpt=!!this.opt.xmlns;if(this.trackPosition=this.opt.position!==!1,this.fileName=this.opt.fileName,t){this.nameStartCheck=d,this.nameCheck=f,this.isName=St,this.processAttribs=this.processAttribsNS,this.pushAttrib=this.pushAttribNS,this.ns=Object.assign({__proto__:null},g);let e=this.opt.additionalNamespaces;e!=null&&(xt(this,e),Object.assign(this.ns,e))}else this.nameStartCheck=o,this.nameCheck=s,this.isName=Ct,this.processAttribs=this.processAttribsPlain,this.pushAttrib=this.pushAttribPlain;this.stateTable=[this.sBegin,this.sBeginWhitespace,this.sDoctype,this.sDoctypeQuote,this.sDTD,this.sDTDQuoted,this.sDTDOpenWaka,this.sDTDOpenWakaBang,this.sDTDComment,this.sDTDCommentEnding,this.sDTDCommentEnded,this.sDTDPI,this.sDTDPIEnding,this.sText,this.sEntity,this.sOpenWaka,this.sOpenWakaBang,this.sComment,this.sCommentEnding,this.sCommentEnded,this.sCData,this.sCDataEnding,this.sCDataEnding2,this.sPIFirstChar,this.sPIRest,this.sPIBody,this.sPIEnding,this.sXMLDeclNameStart,this.sXMLDeclName,this.sXMLDeclEq,this.sXMLDeclValueStart,this.sXMLDeclValue,this.sXMLDeclSeparator,this.sXMLDeclEnding,this.sOpenTag,this.sOpenTagSlash,this.sAttrib,this.sAttribName,this.sAttribNameSawWhite,this.sAttribValue,this.sAttribValueQuoted,this.sAttribValueClosed,this.sAttribValueUnquoted,this.sCloseTag,this.sCloseTagSawWhite],this._init()}get closed(){return this._closed}_init(){var e;this.openWakaBang=``,this.text=``,this.name=``,this.piTarget=``,this.entity=``,this.q=null,this.tags=[],this.tag=null,this.topNS=null,this.chunk=``,this.chunkPosition=0,this.i=0,this.prevI=0,this.carriedFromPrevious=void 0,this.forbiddenState=wt,this.attribList=[];let{fragmentOpt:t}=this;this.state=t?N:b,this.reportedTextBeforeRoot=this.reportedTextAfterRoot=this.closedRoot=this.sawRoot=t,this.xmlDeclPossible=!t,this.xmlDeclExpects=[`version`],this.entityReturnState=void 0;let{defaultXMLVersion:n}=this.opt;if(n===void 0){if(this.opt.forceXMLVersion===!0)throw Error(`forceXMLVersion set but defaultXMLVersion is not set`);n=`1.0`}this.setXMLVersion(n),this.positionAtNewLine=0,this.doctype=!1,this._closed=!1,this.xmlDecl={version:void 0,encoding:void 0,standalone:void 0},this.line=1,this.column=0,this.ENTITIES=Object.create(_),(e=this.readyHandler)==null||e.call(this)}get position(){return this.chunkPosition+this.i}get columnIndex(){return this.position-this.positionAtNewLine}on(e,t){this[en[e]]=t}off(e){this[en[e]]=void 0}makeError(e){let t=this.fileName??``;return this.trackPosition&&(t.length>0&&(t+=`:`),t+=`${this.line}:${this.column}`),t.length>0&&(t+=`: `),Error(t+e)}fail(e){let t=this.makeError(e),n=this.errorHandler;if(n===void 0)throw t;return n(t),this}write(e){if(this.closed)return this.fail(`cannot write after close; assign an onready handler.`);let t=!1;e===null?(t=!0,e=``):typeof e==`object`&&(e=e.toString()),this.carriedFromPrevious!==void 0&&(e=`${this.carriedFromPrevious}${e}`,this.carriedFromPrevious=void 0);let n=e.length,r=e.charCodeAt(n-1);!t&&(r===W||r>=55296&&r<=56319)&&(this.carriedFromPrevious=e[n-1],n--,e=e.slice(0,n));let{stateTable:i}=this;for(this.chunk=e,this.i=0;this.i<n;)i[this.state].call(this);return this.chunkPosition+=n,t?this.end():this}close(){return this.write(null)}getCode10(){let{chunk:e,i:t}=this;if(this.prevI=t,this.i=t+1,t>=e.length)return v;let n=e.charCodeAt(t);if(this.column++,n<55296){if(n>=Ce||n===xe)return n;switch(n){case Se:return this.line++,this.column=0,this.positionAtNewLine=this.position,Se;case W:return e.charCodeAt(t+1)===Se&&(this.i=t+2),this.line++,this.column=0,this.positionAtNewLine=this.position,y;default:return this.fail(`disallowed character.`),n}}if(n>56319)return n>=57344&&n<=65533||this.fail(`disallowed character.`),n;let r=65536+(n-55296)*1024+(e.charCodeAt(t+1)-56320);return this.i=t+2,r>1114111&&this.fail(`disallowed character.`),r}getCode11(){let{chunk:e,i:t}=this;if(this.prevI=t,this.i=t+1,t>=e.length)return v;let n=e.charCodeAt(t);if(this.column++,n<55296){if(n>31&&n<127||n>159&&n!==pt||n===xe)return n;switch(n){case Se:return this.line++,this.column=0,this.positionAtNewLine=this.position,Se;case W:{let n=e.charCodeAt(t+1);(n===Se||n===ft)&&(this.i=t+2)}case ft:case pt:return this.line++,this.column=0,this.positionAtNewLine=this.position,y;default:return this.fail(`disallowed character.`),n}}if(n>56319)return n>=57344&&n<=65533||this.fail(`disallowed character.`),n;let r=65536+(n-55296)*1024+(e.charCodeAt(t+1)-56320);return this.i=t+2,r>1114111&&this.fail(`disallowed character.`),r}getCodeNorm(){let e=this.getCode();return e===y?Se:e}unget(){this.i=this.prevI,this.column--}captureTo(e){let{i:t}=this,{chunk:n}=this;for(;;){let r=this.getCode(),i=r===y,a=i?Se:r;if(a===v||e.includes(a))return this.text+=n.slice(t,this.prevI),a;i&&(this.text+=`${n.slice(t,this.prevI)}
`,t=this.i)}}captureToChar(e){let{i:t}=this,{chunk:n}=this;for(;;){let r=this.getCode();switch(r){case y:this.text+=`${n.slice(t,this.prevI)}
`,t=this.i,r=Se;break;case v:return this.text+=n.slice(t),!1}if(r===e)return this.text+=n.slice(t,this.prevI),!0}}captureNameChars(){let{chunk:e,i:t}=this;for(;;){let n=this.getCode();if(n===v)return this.name+=e.slice(t),v;if(!s(n))return this.name+=e.slice(t,this.prevI),n===y?Se:n}}skipSpaces(){for(;;){let e=this.getCodeNorm();if(e===v||!i(e))return e}}setXMLVersion(e){this.currentXMLVersion=e,e===`1.0`?(this.isChar=a,this.getCode=this.getCode10):(this.isChar=u,this.getCode=this.getCode11)}sBegin(){this.chunk.charCodeAt(0)===65279&&(this.i++,this.column++),this.state=x}sBeginWhitespace(){let e=this.i,t=this.skipSpaces();switch(this.prevI!==e&&(this.xmlDeclPossible=!1),t){case G:if(this.state=ee,this.text.length!==0)throw Error(`no-empty text at start`);break;case v:break;default:this.unget(),this.state=N,this.xmlDeclPossible=!1}}sDoctype(){var e;let t=this.captureTo(gt);switch(t){case ct:(e=this.doctypeHandler)==null||e.call(this,this.text),this.text=``,this.state=N,this.doctype=!0;break;case v:break;default:this.text+=String.fromCodePoint(t),t===ut?this.state=w:mt(t)&&(this.state=C,this.q=t)}}sDoctypeQuote(){let e=this.q;this.captureToChar(e)&&(this.text+=String.fromCodePoint(e),this.q=null,this.state=S)}sDTD(){let e=this.captureTo(_t);e!==v&&(this.text+=String.fromCodePoint(e),e===dt?this.state=S:e===G?this.state=E:mt(e)&&(this.state=T,this.q=e))}sDTDQuoted(){let e=this.q;this.captureToChar(e)&&(this.text+=String.fromCodePoint(e),this.state=w,this.q=null)}sDTDOpenWaka(){let e=this.getCodeNorm();switch(this.text+=String.fromCodePoint(e),e){case we:this.state=D,this.openWakaBang=``;break;case lt:this.state=j;break;default:this.state=w}}sDTDOpenWakaBang(){let e=String.fromCodePoint(this.getCodeNorm()),t=this.openWakaBang+=e;this.text+=e,t!==`-`&&(this.state=t===`--`?O:w,this.openWakaBang=``)}sDTDComment(){this.captureToChar(it)&&(this.text+=`-`,this.state=k)}sDTDCommentEnding(){let e=this.getCodeNorm();this.text+=String.fromCodePoint(e),this.state=e===it?A:O}sDTDCommentEnded(){let e=this.getCodeNorm();this.text+=String.fromCodePoint(e),e===ct?this.state=w:(this.fail(`malformed comment.`),this.state=O)}sDTDPI(){this.captureToChar(lt)&&(this.text+=`?`,this.state=M)}sDTDPIEnding(){let e=this.getCodeNorm();this.text+=String.fromCodePoint(e),e===ct&&(this.state=w)}sText(){this.tags.length===0?this.handleTextOutsideRoot():this.handleTextInRoot()}sEntity(){let{i:e}=this,{chunk:t}=this;e:for(;;)switch(this.getCode()){case y:this.entity+=`${t.slice(e,this.prevI)}
`,e=this.i;break;case ot:{let{entityReturnState:n}=this,r=this.entity+t.slice(e,this.prevI),i;this.state=n,r===``?(this.fail(`empty entity name.`),i=`&;`):(i=this.parseEntity(r),this.entity=``),(n!==N||this.textHandler!==void 0)&&(this.text+=i);break e}case v:this.entity+=t.slice(e);break e}}sOpenWaka(){let e=this.getCode();if(o(e))this.state=R,this.unget(),this.xmlDeclPossible=!1;else switch(e){case at:this.state=ye,this.xmlDeclPossible=!1;break;case we:this.state=te,this.openWakaBang=``,this.xmlDeclPossible=!1;break;case lt:this.state=se;break;default:this.fail(`disallowed character in tag name`),this.state=N,this.xmlDeclPossible=!1}}sOpenWakaBang(){switch(this.openWakaBang+=String.fromCodePoint(this.getCodeNorm()),this.openWakaBang){case`[CDATA[`:!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail(`text data outside of root node.`),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail(`text data outside of root node.`),this.reportedTextAfterRoot=!0),this.state=ie,this.openWakaBang=``;break;case`--`:this.state=F,this.openWakaBang=``;break;case`DOCTYPE`:this.state=S,(this.doctype||this.sawRoot)&&this.fail(`inappropriately located doctype declaration.`),this.openWakaBang=``;break;default:this.openWakaBang.length>=7&&this.fail(`incorrect syntax.`)}}sComment(){this.captureToChar(it)&&(this.state=ne)}sCommentEnding(){var e;let t=this.getCodeNorm();t===it?(this.state=re,(e=this.commentHandler)==null||e.call(this,this.text),this.text=``):(this.text+=`-${String.fromCodePoint(t)}`,this.state=F)}sCommentEnded(){let e=this.getCodeNorm();e===ct?this.state=N:(this.fail(`malformed comment.`),this.text+=`--${String.fromCodePoint(e)}`,this.state=F)}sCData(){this.captureToChar(dt)&&(this.state=ae)}sCDataEnding(){let e=this.getCodeNorm();e===dt?this.state=oe:(this.text+=`]${String.fromCodePoint(e)}`,this.state=ie)}sCDataEnding2(){var e;let t=this.getCodeNorm();switch(t){case ct:(e=this.cdataHandler)==null||e.call(this,this.text),this.text=``,this.state=N;break;case dt:this.text+=`]`;break;default:this.text+=`]]${String.fromCodePoint(t)}`,this.state=ie}}sPIFirstChar(){let e=this.getCodeNorm();this.nameStartCheck(e)?(this.piTarget+=String.fromCodePoint(e),this.state=ce):e===lt||i(e)?(this.fail(`processing instruction without a target.`),this.state=e===lt?ue:le):(this.fail(`disallowed character in processing instruction name.`),this.piTarget+=String.fromCodePoint(e),this.state=ce)}sPIRest(){let{chunk:e,i:t}=this;for(;;){let n=this.getCodeNorm();if(n===v){this.piTarget+=e.slice(t);return}if(!this.nameCheck(n)){this.piTarget+=e.slice(t,this.prevI);let r=n===lt;r||i(n)?this.piTarget===`xml`?(this.xmlDeclPossible||this.fail(`an XML declaration must be at the start of the document.`),this.state=r?he:de):this.state=r?ue:le:(this.fail(`disallowed character in processing instruction name.`),this.piTarget+=String.fromCodePoint(n));break}}}sPIBody(){if(this.text.length===0){let e=this.getCodeNorm();e===lt?this.state=ue:i(e)||(this.text=String.fromCodePoint(e))}else this.captureToChar(lt)&&(this.state=ue)}sPIEnding(){var e;let t=this.getCodeNorm();if(t===ct){let{piTarget:t}=this;t.toLowerCase()===`xml`&&this.fail(`the XML declaration must appear at the start of the document.`),(e=this.piHandler)==null||e.call(this,{target:t,body:this.text}),this.piTarget=this.text=``,this.state=N}else t===lt?this.text+=`?`:(this.text+=`?${String.fromCodePoint(t)}`,this.state=le);this.xmlDeclPossible=!1}sXMLDeclNameStart(){let e=this.skipSpaces();e===lt?this.state=he:e!==v&&(this.state=fe,this.name=String.fromCodePoint(e))}sXMLDeclName(){let e=this.captureTo(vt);if(e===lt)this.state=he,this.name+=this.text,this.text=``,this.fail(`XML declaration is incomplete.`);else if(i(e)||e===st){if(this.name+=this.text,this.text=``,!this.xmlDeclExpects.includes(this.name))switch(this.name.length){case 0:this.fail(`did not expect any more name/value pairs.`);break;case 1:this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);break;default:this.fail(`expected one of ${this.xmlDeclExpects.join(`, `)}`)}this.state=e===st?I:pe}}sXMLDeclEq(){let e=this.getCodeNorm();e===lt?(this.state=he,this.fail(`XML declaration is incomplete.`)):i(e)||(e!==st&&this.fail(`value required.`),this.state=I)}sXMLDeclValueStart(){let e=this.getCodeNorm();e===lt?(this.state=he,this.fail(`XML declaration is incomplete.`)):i(e)||(mt(e)?this.q=e:(this.fail(`value must be quoted.`),this.q=Ce),this.state=L)}sXMLDeclValue(){let e=this.captureTo([this.q,lt]);if(e===lt){this.state=he,this.text=``,this.fail(`XML declaration is incomplete.`);return}if(e===v)return;let t=this.text;switch(this.text=``,this.name){case`version`:{this.xmlDeclExpects=[`encoding`,`standalone`];let e=t;this.xmlDecl.version=e,/^1\.[0-9]+$/.test(e)?this.opt.forceXMLVersion||this.setXMLVersion(e):this.fail(`version number must match /^1\\.[0-9]+$/.`);break}case`encoding`:/^[A-Za-z][A-Za-z0-9._-]*$/.test(t)||this.fail(`encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/.`),this.xmlDeclExpects=[`standalone`],this.xmlDecl.encoding=t;break;case`standalone`:t!==`yes`&&t!==`no`&&this.fail(`standalone value must match "yes" or "no".`),this.xmlDeclExpects=[],this.xmlDecl.standalone=t}this.name=``,this.state=me}sXMLDeclSeparator(){let e=this.getCodeNorm();e===lt?this.state=he:(i(e)||(this.fail(`whitespace required.`),this.unget()),this.state=de)}sXMLDeclEnding(){var e;this.getCodeNorm()===ct?(this.piTarget===`xml`?this.name!==`version`&&this.xmlDeclExpects.includes(`version`)&&this.fail(`XML declaration must contain a version.`):this.fail(`processing instructions are not allowed before root.`),(e=this.xmldeclHandler)==null||e.call(this,this.xmlDecl),this.name=``,this.piTarget=this.text=``,this.state=N):this.fail(`The character ? is disallowed anywhere in XML declarations.`),this.xmlDeclPossible=!1}sOpenTag(){var e;let t=this.captureNameChars();if(t===v)return;let n=this.tag={name:this.name,attributes:Object.create(null)};switch(this.name=``,this.xmlnsOpt&&(this.topNS=n.ns=Object.create(null)),(e=this.openTagStartHandler)==null||e.call(this,n),this.sawRoot=!0,!this.fragmentOpt&&this.closedRoot&&this.fail(`documents may contain only one root.`),t){case ct:this.openTag();break;case at:this.state=z;break;default:i(t)||this.fail(`disallowed character in tag name.`),this.state=B}}sOpenTagSlash(){this.getCode()===ct?this.openSelfClosingTag():(this.fail(`forward-slash in opening tag not followed by >.`),this.state=B)}sAttrib(){let e=this.skipSpaces();e!==v&&(o(e)?(this.unget(),this.state=V):e===ct?this.openTag():e===at?this.state=z:this.fail(`disallowed character in attribute name.`))}sAttribName(){let e=this.captureNameChars();e===st?this.state=U:i(e)?this.state=H:e===ct?(this.fail(`attribute without value.`),this.pushAttrib(this.name,this.name),this.name=this.text=``,this.openTag()):e!==v&&this.fail(`disallowed character in attribute name.`)}sAttribNameSawWhite(){let e=this.skipSpaces();switch(e){case v:return;case st:this.state=U;break;default:this.fail(`attribute without value.`),this.text=``,this.name=``,e===ct?this.openTag():o(e)?(this.unget(),this.state=V):(this.fail(`disallowed character in attribute name.`),this.state=B)}}sAttribValue(){let e=this.getCodeNorm();mt(e)?(this.q=e,this.state=ge):i(e)||(this.fail(`unquoted attribute value.`),this.state=ve,this.unget())}sAttribValueQuoted(){let{q:e,chunk:t}=this,{i:n}=this;for(;;)switch(this.getCode()){case e:this.pushAttrib(this.name,this.text+t.slice(n,this.prevI)),this.name=this.text=``,this.q=null,this.state=_e;return;case nt:this.text+=t.slice(n,this.prevI),this.state=P,this.entityReturnState=ge;return;case Se:case y:case xe:this.text+=`${t.slice(n,this.prevI)} `,n=this.i;break;case G:this.text+=t.slice(n,this.prevI),this.fail(`disallowed character.`);return;case v:this.text+=t.slice(n);return}}sAttribValueClosed(){let e=this.getCodeNorm();i(e)?this.state=B:e===ct?this.openTag():e===at?this.state=z:o(e)?(this.fail(`no whitespace between attributes.`),this.unget(),this.state=V):this.fail(`disallowed character in attribute name.`)}sAttribValueUnquoted(){let e=this.captureTo(yt);switch(e){case nt:this.state=P,this.entityReturnState=ve;break;case G:this.fail(`disallowed character.`);break;case v:break;default:this.text.includes(`]]>`)&&this.fail(`the string "]]>" is disallowed in char data.`),this.pushAttrib(this.name,this.text),this.name=this.text=``,e===ct?this.openTag():this.state=B}}sCloseTag(){let e=this.captureNameChars();e===ct?this.closeTag():i(e)?this.state=be:e!==v&&this.fail(`disallowed character in closing tag.`)}sCloseTagSawWhite(){switch(this.skipSpaces()){case ct:this.closeTag();break;case v:break;default:this.fail(`disallowed character in closing tag.`)}}handleTextInRoot(){let{i:e,forbiddenState:t}=this,{chunk:n,textHandler:r}=this;e:for(;;)switch(this.getCode()){case G:if(this.state=ee,r!==void 0){let{text:t}=this,i=n.slice(e,this.prevI);t.length===0?i.length!==0&&r(i):(r(t+i),this.text=``)}t=wt;break e;case nt:this.state=P,this.entityReturnState=N,r!==void 0&&(this.text+=n.slice(e,this.prevI)),t=wt;break e;case dt:switch(t){case wt:t=Tt;break;case Tt:t=Et;break;case Et:break;default:throw Error(`impossible state`)}break;case ct:t===Et&&this.fail(`the string "]]>" is disallowed in char data.`),t=wt;break;case y:r!==void 0&&(this.text+=`${n.slice(e,this.prevI)}
`),e=this.i,t=wt;break;case v:r!==void 0&&(this.text+=n.slice(e));break e;default:t=wt}this.forbiddenState=t}handleTextOutsideRoot(){let{i:e}=this,{chunk:t,textHandler:n}=this,r=!1;e:for(;;){let a=this.getCode();switch(a){case G:if(this.state=ee,n!==void 0){let{text:r}=this,i=t.slice(e,this.prevI);r.length===0?i.length!==0&&n(i):(n(r+i),this.text=``)}break e;case nt:this.state=P,this.entityReturnState=N,n!==void 0&&(this.text+=t.slice(e,this.prevI)),r=!0;break e;case y:n!==void 0&&(this.text+=`${t.slice(e,this.prevI)}
`),e=this.i;break;case v:n!==void 0&&(this.text+=t.slice(e));break e;default:i(a)||(r=!0)}}r&&(!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail(`text data outside of root node.`),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail(`text data outside of root node.`),this.reportedTextAfterRoot=!0))}pushAttribNS(e,t){var n;let{prefix:r,local:i}=this.qname(e),a={name:e,prefix:r,local:i,value:t};if(this.attribList.push(a),(n=this.attributeHandler)==null||n.call(this,a),r===`xmlns`){let e=t.trim();this.currentXMLVersion===`1.0`&&e===``&&this.fail(`invalid attempt to undefine prefix in XML 1.0`),this.topNS[i]=e,bt(this,i,e)}else if(e===`xmlns`){let e=t.trim();this.topNS[``]=e,bt(this,``,e)}}pushAttribPlain(e,t){var n;let r={name:e,value:t};this.attribList.push(r),(n=this.attributeHandler)==null||n.call(this,r)}end(){var e,t;this.sawRoot||this.fail(`document must contain a root element.`);let{tags:n}=this;for(;n.length>0;){let e=n.pop();this.fail(`unclosed tag: ${e.name}`)}this.state!==b&&this.state!==N&&this.fail(`unexpected end.`);let{text:r}=this;return r.length!==0&&((e=this.textHandler)==null||e.call(this,r),this.text=``),this._closed=!0,(t=this.endHandler)==null||t.call(this),this._init(),this}resolve(e){var t;let n=this.topNS[e];if(n!==void 0)return n;let{tags:r}=this;for(let t=r.length-1;t>=0;t--)if((n=r[t].ns[e])!==void 0)return n;return(n=this.ns[e])===void 0?(t=this.opt).resolvePrefix?.call(t,e):n}qname(e){let t=e.indexOf(`:`);if(t===-1)return{prefix:``,local:e};let n=e.slice(t+1),r=e.slice(0,t);return(r===``||n===``||n.includes(`:`))&&this.fail(`malformed name: ${e}.`),{prefix:r,local:n}}processAttribsNS(){let{attribList:e}=this,t=this.tag;{let{prefix:e,local:n}=this.qname(t.name);t.prefix=e,t.local=n;let r=t.uri=this.resolve(e)??``;e!==``&&(e===`xmlns`&&this.fail(`tags may not have "xmlns" as prefix.`),r===``&&(this.fail(`unbound namespace prefix: ${JSON.stringify(e)}.`),t.uri=e))}if(e.length===0)return;let{attributes:n}=t,r=new Set;for(let t of e){let{name:e,prefix:i,local:a}=t,o,s;i===``?(o=e===`xmlns`?h:``,s=e):((o=this.resolve(i))===void 0&&(this.fail(`unbound namespace prefix: ${JSON.stringify(i)}.`),o=i),s=`{${o}}${a}`),r.has(s)&&this.fail(`duplicate attribute: ${s}.`),r.add(s),t.uri=o,n[e]=t}this.attribList=[]}processAttribsPlain(){let{attribList:e}=this,t=this.tag.attributes;for(let{name:n,value:r}of e)t[n]!==void 0&&this.fail(`duplicate attribute: ${n}.`),t[n]=r;this.attribList=[]}openTag(){var e;this.processAttribs();let{tags:t}=this,n=this.tag;n.isSelfClosing=!1,(e=this.openTagHandler)==null||e.call(this,n),t.push(n),this.state=N,this.name=``}openSelfClosingTag(){var e,t;this.processAttribs();let{tags:n}=this,r=this.tag;r.isSelfClosing=!0,(e=this.openTagHandler)==null||e.call(this,r),(t=this.closeTagHandler)==null||t.call(this,r),(this.tag=n[n.length-1]??null)===null&&(this.closedRoot=!0),this.state=N,this.name=``}closeTag(){let{tags:e,name:t}=this;if(this.state=N,this.name=``,t===``){this.fail(`weird empty close tag.`),this.text+=`</>`;return}let n=this.closeTagHandler,r=e.length;for(;r-->0;){let r=this.tag=e.pop();if(this.topNS=r.ns,n?.(r),r.name===t)break;this.fail(`unexpected close tag.`)}r===0?this.closedRoot=!0:r<0&&(this.fail(`unmatched closing tag: ${t}.`),this.text+=`</${t}>`)}parseEntity(e){if(e[0]!==`#`){let t=this.ENTITIES[e];return t===void 0?(this.fail(this.isName(e)?`undefined entity.`:`disallowed character in entity name.`),`&${e};`):t}let t=NaN;return e[1]===`x`&&/^#x[0-9a-f]+$/i.test(e)?t=parseInt(e.slice(2),16):/^#[0-9]+$/.test(e)&&(t=parseInt(e.slice(1),10)),this.isChar(t)?String.fromCodePoint(t):(this.fail(`malformed character entity.`),`&${e};`)}}}))(),rt={xmlns:!0,position:!0,defaultXMLVersion:`1.0`,forceXMLVersion:!0};function it(e){let t=new nt.SaxesParser(rt),n=null,r=Error(`stop`);t.on(`error`,()=>{throw n??=`unreadable`,r}),t.on(`doctype`,()=>{throw n??=`doctype`,r}),t.on(`opentag`,e=>{throw n??={local:e.local},r});let i=e.charCodeAt(0)===65279?e.slice(1):e;try{for(let e=0;e<i.length&&n===null;e+=65536)t.write(i.slice(e,e+65536));n===null&&t.close()}catch{}return n??`unreadable`}var at=e=>/[\p{L}\p{N}]/u.test(e)&&!/^(?:n\.?\s?[/\\-]?\s?a\.?|0+)$/iu.test(e.trim());function ot(e){let t=it(e);return typeof t==`object`&&(t.local===`Order`||t.local===`DespatchAdvice`)}var G=e=>at(e)?e.replace(/\s+/g,` `).trim().normalize(`NFC`).toUpperCase():``,st=e=>k(e).replace(/^0+(?=.)/,``),ct=e=>at(e)||/^\s*0+\s*$/.test(e)?e.replace(/\s+/g,` `).trim().toUpperCase().replace(/^0+(?=\d+$)/,``):``,lt=new WeakMap;function ut(e){let t=lt.get(e);if(t)return t;let n=e=>at(e)?k(e):``,r=/^[A-Z]{2}(?=\d)/,i=e=>new Set(e.filter(e=>e!==``)),a=n(e.vatId),o=n(e.registrationId),s=n(e.endpoint),c={vat:a,reg:o,at:s,regScheme:e.registrationScheme.trim(),atScheme:e.endpointScheme.trim(),official:i([a,o,s]),plain:i([a,o,s].filter(e=>!r.test(e))),bare:i([a,s].filter(e=>r.test(e)).map(e=>e.replace(r,``))),own:i(e.identifiers.map(n)),names:i([k(e.name),k(e.tradingName)])};return lt.set(e,c),c}var dt=(e,t)=>{for(let n of e)if(t.has(n))return!0;return!1};function ft(e,t){let n=ut(e),r=ut(t);if(dt(n.official,r.official)||dt(n.plain,r.bare)||dt(n.bare,r.plain)||dt(n.official,r.own)||dt(n.own,r.official))return`same`;let i=(e,t)=>e!==``&&t!==``,a=(e,t)=>e===t||!i(e,t);return i(n.vat,r.vat)||i(n.reg,r.reg)&&a(n.regScheme,r.regScheme)||i(n.at,r.at)&&a(n.atScheme,r.atScheme)?`other`:dt(n.own,r.own)||dt(n.names,r.names)?`same`:`unknown`}function pt(e){let t=[],n=(e,n)=>{n!==``&&t.push({kind:e,key:`${e}
${n}`,near:`${e}
${st(n)}`})};n(`S`,G(e.seller)),n(`B`,G(e.buyer));let r=e.standard.indexOf(`:`),i=r<0?``:e.standard.slice(0,r),a=G(e.standard.slice(r+1));return n(`G${i}`,i===`0160`?a.replace(/^0+/,``):a),t}var mt=(e,t,n)=>({order:t,line:ct(n),items:pt(e.ids),name:k(e.name)}),ht=64,gt=e=>`${e.order}
${e.line}`;function _t(e,t,n){let r={references:new Map,orderLines:new Map,items:new Map,near:new Set,names:new Set,kinds:new Set,allNamed:!0},i=(e,t,n)=>void e.set(t,e.has(t)?-1:n);return n.forEach((e,t)=>{(e.line===``||e.order===``)&&(r.allNamed=!1),e.line!==``&&(i(r.references,gt(e),t),i(r.orderLines,e.line,t));for(let{key:n,near:a}of e.items)i(r.items,n,t),r.near.add(a);e.name!==``&&r.names.add(e.name),r.kinds?.add(e.items.map(({kind:e})=>e).join(`
`)),r.kinds&&r.kinds.size>ht&&(r.kinds=null)}),{file:e,order:t,lines:n,index:r}}var vt=new WeakMap;function yt(e,t){let n=!1,r=!1;for(let i of e)for(let e of t)i.kind===e.kind&&(i.key===e.key?n=!0:i.near!==e.near&&(r=!0));return{equal:n,differ:r}}function bt(e,t,{whole:n=!1,billed:r=!1,doubt:i=!1}){let a=e=>t.find(t=>t.file===e.file).lines[e.line],o=e.items.filter(({key:e})=>t.some(t=>t.index.items.has(e))),s=e.line!==``&&(e.order!==``||n),c=0,l=null;if(e.line!==``){for(let n of t){let t=e.order===``?n.index.orderLines.get(e.line):n.index.references.get(gt(e));t===void 0||!s&&t>=0||(c+=t<0?2:1,l={file:n.file,line:t})}if(c===1&&l){let t=a(l),{equal:n,differ:r}=yt(e.items,t.items),i=e.name!==``&&e.name===t.name;return(r||o.length>0)&&!n&&!i?{why:`clash`}:{at:l,by:`reference`}}if(c===0&&r&&e.order!==``&&t.every(e=>e.index.allNamed))return`none`}l=null;let u=!1,d=!1;for(let n of t)for(let{key:t}of e.items){let e=n.index.items.get(t);e!==void 0&&(e<0?u=!0:l===null?l={file:n.file,line:e}:(l.file!==n.file||l.line!==e)&&(d=!0))}if(d)return{why:`clash`};if(l){let t=a(l).items;return yt(e.items,t).differ||!o.every(({key:e})=>t.some(t=>t.key===e))?{why:`clash`}:i?{why:`either`}:{at:l,by:`item`}}if(u)return{why:`several`};let f=new Set(e.items.map(({kind:e})=>e)),p=e=>e.split(`
`).some(e=>f.has(e));return f.size>0&&t.every(e=>e.index.kinds!==null&&[...e.index.kinds].every(p))?t.some(t=>t.index.names.has(e.name)||e.items.some(e=>t.index.near.has(e.near)))?{why:`near`}:c>0?{why:`clash`}:`none`:{why:c>1?`several`:s?`absent`:`nothing`}}function xt(e){let t={trade:e,byNumber:new Map,notesByOrder:new Map,copies:new Set},n=new Set,r=(e,t,n)=>{let r=e.get(t);r?r.push(n):e.set(t,[n])};return e.forEach(({doc:e},i)=>{if(n.has(e.facts)){t.copies.add(i);return}n.add(e.facts);let a=G(e.number);a!==``&&r(t.byNumber,`${e.kind}
${a}`,i);for(let n of new Set(e.orders.map(G)))r(t.notesByOrder,n,i)}),t}function St(e){let t=new Map;for(let n of e){let e=G(n);e!==``&&!t.has(e)&&t.set(e,n)}return t}function Ct(e,t,n){let{trade:r}=t,i=[],a=new Set,o=(e,t)=>a.has(`${e}
${t}`),s=e=>{i.push(e),a.add(`${e.kind}
${G(e.number)}`)},c=(e,n)=>t.byNumber.get(`${e}
${n}`)??[];for(let e of n){let{kind:t,number:i}=r[e].doc;s({kind:t,number:i,state:`here`,by:`reader`,file:e,passed:c(t,G(i)).filter(e=>!n.includes(e))})}let l=(t,n,i,a,o)=>{let c=i.map(t=>({file:t,seller:ft(e.seller,r[t].doc.seller),buyer:ft(e.buyer,r[t].doc.buyer)})).filter(e=>o(e.seller,e.buyer,r[e.file].doc)),l=[`same`,`unknown`,`other`].map(e=>c.filter(t=>t.seller===e)).find(e=>e.length>0)??[],u=i.length===0?`missing`:l.length===0?`other`:l.length>1?`several`:`here`,d=u===`here`?l[0].file:-1;s({kind:t,number:n,state:u,by:a,file:d,passed:i.filter(e=>e!==d)})},u=(e,t,n)=>{o(`order`,e)||l(`order`,t,c(`order`,e),n,(e,t)=>t!==`other`)},d=St([e.orderReference,...e.lines.map(e=>e.orderId)]);for(let[e,t]of d)u(e,t,`invoice`);let f=St(e.despatchReferences),p=e=>e.orders.some(e=>d.has(G(e)));for(let[e,t]of f)o(`despatch`,e)||l(`despatch`,t,c(`despatch`,e),`invoice`,(e,t,n)=>e!==`other`||t!==`other`&&p(n));if(f.size===0){let a=new Map;for(let e of i.filter(e=>e.kind===`order`))for(let i of t.notesByOrder.get(G(e.number))??[]){if(n.includes(i))continue;let e=G(r[i].doc.number)||`
${i}`,t=a.get(e);t?t.includes(i)||t.push(i):a.set(e,[i])}let s=(e,t)=>t!==`other`&&(e!==`other`||t===`same`);for(let[t,n]of a){let i=n.filter(t=>s(ft(e.seller,r[t].doc.seller),ft(e.buyer,r[t].doc.buyer)));i.length>0&&!o(`despatch`,t)&&l(`despatch`,r[i[0]].doc.number,i,`order`,s)}}if(d.size===0&&n.every(e=>r[e].doc.kind!==`order`)){let e=St(i.filter(e=>e.kind===`despatch`&&e.state===`here`).flatMap(e=>r[e.file].doc.orders));for(let[t,n]of e)u(t,n,`note`)}return[...i.filter(e=>e.kind===`order`),...i.filter(e=>e.kind===`despatch`)]}function wt(e,t){let n=t.trade.map(({doc:e},n)=>({invoices:[],alone:t.copies.has(n)?`copy`:G(e.number)===``?`no-number`:`not-named`}));return e.forEach((e,t)=>{for(let r of e?.named??[]){let e=n[r.file];if(e&&(e.invoices.push(t),e.alone=null),r.state!==`missing`)for(let e of r.passed){let t=n[e];!t||t.invoices.length>0||(r.state===`here`?t.alone===`not-named`&&(t.alone=`passed`):t.alone=r.state)}}}),n}var Tt={C62:{en:`pcs`,lv:`gab.`,ru:`шт.`},H87:{en:`pcs`,lv:`gab.`,ru:`шт.`},HUR:{en:`h`,lv:`h`,ru:`ч`},DAY:{en:`days`,lv:`d.`,ru:`дн.`},MON:{en:`months`,lv:`mēn.`,ru:`мес.`},MTR:{en:`m`,lv:`m`,ru:`м`},MTK:{en:`m²`,lv:`m²`,ru:`м²`},MTQ:{en:`m³`,lv:`m³`,ru:`м³`},KMT:{en:`km`,lv:`km`,ru:`км`},KGM:{en:`kg`,lv:`kg`,ru:`кг`},TNE:{en:`t`,lv:`t`,ru:`т`},LTR:{en:`l`,lv:`l`,ru:`л`},SET:{en:`sets`,lv:`kompl.`,ru:`компл.`},PR:{en:`pairs`,lv:`pār.`,ru:`пар.`},XBX:{en:`boxes`,lv:`kast.`,ru:`кор.`},XPK:{en:`packs`,lv:`iepak.`,ru:`упак.`},XCT:{en:`cartons`,lv:`kart. kast.`,ru:`карт. кор.`},XPX:{en:`pallets`,lv:`pal.`,ru:`пал.`},XRO:{en:`rolls`,lv:`rul.`,ru:`рул.`},XBG:{en:`bags`,lv:`mais.`,ru:`меш.`},XBO:{en:`bottles`,lv:`pud.`,ru:`бут.`}},Et={C62:`H87`},en=e=>e.trim().toUpperCase();function tn(e){let t=en(e);return Object.hasOwn(Et,t)?Et[t]:t}var nn=(e,t)=>Object.hasOwn(Tt,e)?Tt[e][t]:e,rn=e=>nn(e,`en`)===e?e:`${nn(e,`en`)} (${e})`,an=(e,t)=>ye(e,t)<0,on=(e,t)=>an(t,e)?t:e;function sn(e,t){let n=Se(e,t,e.s+t.s+12);return be(ge(n,t),e)?{value:xe(n),rounded:!1}:{value:xe(Se(e,t,2)),rounded:!0}}function cn(e){if(e.price===``)return null;let t=z(e.price);if(t===null)return{bad:e.price};let n=e.baseQuantity===``?he:z(e.baseQuantity);return n===null||n.v<=0n?{bad:e.baseQuantity}:{value:t,base:n}}var ln=(e,t)=>Se(ge(e,t.value),t.base,2),un=B(`0.02`),dn=(e,t)=>!an(un,ve(U(e,t))),fn=e=>tn(e.baseUnit)||tn(e.unit);function K(e){let t=e.baseQuantity===``?he:z(e.baseQuantity);return t===null||!be(t,he)?{quantity:e.baseQuantity,unit:e.baseUnit||e.unit}:e.baseUnit.trim()!==``&&tn(e.baseUnit)!==tn(e.unit)?{quantity:``,unit:e.baseUnit}:null}var pn=(e,t)=>be(ge(e.value,t.base),ge(t.value,e.base)),mn=(e,t,n={})=>({kind:e,lines:t,quantity:null,money:null,rounded:!1,unlike:[],others:[],otherCount:0,parties:``,limit:null,most:null,due:null,...n});function hn(e,t,n){let r=e[0]?.unit??``,i=me;for(let a of e){if(tn(a.unit)!==tn(r))return{unlike:{what:`unit`,side:t,here:r,there:a.unit}};let e=z(a.quantity);if(e===null||!n&&e.v<0n)return{unlike:{what:`number`,side:t,here:``,there:a.quantity}};i=H(i,e)}return{amount:{value:xe(i),unit:r}}}function gn(e,t){let n=e.lines.map(e=>t.view.lines[e]),r=e.order?t.order(e.order):null,i=[],a=hn(n,`invoice`,!0);`amount`in a&&(e.invoiced=a.amount);let o=r?hn([r],`order`,!1):null;o&&`amount`in o&&(e.ordered=o.amount);let s=t.delivery(e),c=s?hn(e.notes.map(t.note),`despatch`,!1):null;if(c&&`amount`in c&&(e.delivered=e.notes.length>0?c.amount:{value:me,unit:e.invoiced?.unit??``}),e.open!==null)return;if(e.unordered){let r=n.map(e=>z(e.net)),i=r.every(e=>e!==null)?xe(r.reduce((e,t)=>H(e,t),me)):null;e.differences.push(mn(`unordered`,e.lines,{money:i})),t.incomplete&&e.delivered&&e.invoiced&&tn(e.delivered.unit)===tn(e.invoiced.unit)&&an(e.delivered.value,e.invoiced.value)&&(e.held=t.incomplete);return}if(!(`amount`in a)){(r||s)&&e.differences.push(mn(`unlike`,e.lines,{unlike:[a.unlike]}));return}let l=a.amount,u=(t,n)=>n===null?null:`unlike`in n?(i.push(n.unlike.what===`unit`?{...n.unlike,here:l.unit,there:[n.unlike.here,n.unlike.there].find(e=>tn(e)!==tn(l.unit))??``}:n.unlike),null):t===`despatch`&&e.notes.length===0?me:tn(n.amount.unit)===tn(l.unit)?n.amount.value:(i.push({what:`unit`,side:t,here:l.unit,there:n.amount.unit}),null),d=u(`order`,o),f=i.length===0,p=u(`despatch`,c);p!==null&&t.incomplete&&an(p,d===null?l.value:on(d,l.value))&&(e.held=t.incomplete,p=null);let m=en(t.view.currency),h=e=>en(e.priceCurrency)||m,g=r?cn(r):null,_=n.map(e=>cn(e)),v=null;if(r&&f){let a=en(r.priceCurrency)||en(t.orderCurrency(e.order)),o=[...n.filter(e=>e.price!==``).map(h),...m===``?[]:[m]].find(e=>e!==a),s=_.find(e=>e!==null&&`bad`in e),c=n.find(e=>e.price!==``&&fn(e)!==fn(r));g===null?e.unpriced=`no-price`:`bad`in g?i.push({what:`number`,side:`order`,here:``,there:g.bad}):o===void 0?s&&`bad`in s?i.push({what:`number`,side:`invoice`,here:``,there:s.bad}):c?i.push({what:`price-unit`,side:`order`,here:c.baseUnit||c.unit,there:r.baseUnit||r.unit}):v=g:i.push({what:`currency`,side:`order`,here:o,there:a})}let y=r!==null&&fn(r)===tn(l.unit),b=_.filter(e=>e!==null&&!(`bad`in e)),x=b.length===n.length&&b.every(e=>pn(e,b[0]))&&n.every(e=>fn(e)===tn(e.unit)&&h(e)===m)?b[0]:null,S=v&&y?v:x,C=d===null?p:p===null?d:on(d,p);if(C!==null&&an(C,l.value)){let t=xe(U(l.value,C)),n=S?sn(ge(t,S.value),S.base):null,r=p!==null&&(d===null||an(p,d));e.differences.push(mn(r?`delivered`:`ordered`,e.lines,{quantity:t,money:n?.value??null,rounded:n?.rounded??!1}))}if(v&&r){let t=y&&!r.adjusted;e.unpriced=t?null:y?`extra`:`unit`;for(let[r,i]of n.entries()){let n=z(i.quantity),a=_[r],o=z(i.net),s=a!==null&&i.allowanceCharges.length===0&&(o===null||dn(o,ln(n,a)));if(t&&!s&&o!==null){let t=ln(n,v);dn(o,t)||e.differences.push(mn(an(t,o)?`higher`:`lower`,[e.lines[r]],{money:xe(U(o,t)),due:t}))}else if(a===null)e.unpriced??=`no-price`;else{i.allowanceCharges.length>0&&(e.unpriced??=`extra`);let t=ge(n,U(ge(a.value,v.base),ge(v.value,a.base))),o=y?sn(t,ge(a.base,v.base)):null;t.v!==0n&&e.differences.push(mn(t.v>0n?`higher`:`lower`,[e.lines[r]],{money:o?.value??null,rounded:o?.rounded??!1}))}}}i.length>0&&e.differences.push(mn(`unlike`,e.lines,{unlike:i}))}function _n(e){let t={charges:me,discounts:me};for(let{charge:n,amount:r}of e){let e=z(r);if(e===null)return null;n===e.v<0n?t.discounts=H(t.discounts,ve(e)):t.charges=H(t.charges,ve(e))}return t}function vn(e,t,n){if(t.length===0)return null;let r=t.flatMap(e=>e.allowanceCharges);if(e.allowanceCharges.length===0&&r.length===0)return null;let[i,a]=[e.allowanceCharges,r].map(_n),o=t.every(t=>t.allowanceCharges.length===0||en(t.currency)===en(e.currency)),s=i?xe(U(i.charges,i.discounts)):null,c=e=>({money:s,agreed:e,beyond:null});if(!a||!o)return c(null);let l=xe(U(a.charges,a.discounts));if(s===null||n)return c(l);let u=e=>({money:s,agreed:xe(e),beyond:xe(U(s,e))});return an(a.charges,s)?u(a.charges):an(s,_e(a.discounts))?u(_e(a.discounts)):an(l,s)?c(l):null}var yn=({agreed:e,beyond:t})=>t!==null&&t.v<0n?`lower`:e===null||e.v===0n?`unordered`:`higher`,bn=5;function xn(e,t,n,r){let i=new Map;for(let e of t)for(let t of e?.named??[])t.file>=0&&i.set(t.file,(i.get(t.file)??0)+1);let a=e=>(i.get(e.file)??0)>1;if(![...i.values()].some(e=>e>1))return[...t];let o=t.map((t,n)=>{let r=e[n]?G(e[n].number):``,i=E(e[n]??null);return r===``||i===``?`#${n}`:`${i}
${r}`}),s=t.map(e=>e!==null&&e.loose.length===0&&e.named.every(e=>e.kind!==`despatch`||e.state===`here`)),c=e=>e.invoiced!==null&&e.open===null&&!e.unordered,l=(e,t)=>t!==null&&tn(t.unit)===tn(e.invoiced.unit),u=({file:e,line:t})=>`${e}#${t}`,d=(e,t)=>s[e]&&c(t)&&l(t,t.delivered)&&t.notes.some(a)?t.notes:[],f=new Map,p=e=>{let t=e;for(;f.get(t)!==t;)f.set(t,f.get(f.get(t))),t=f.get(t);return t},m=new Map;t.forEach((e,t)=>{for(let n of e?.rows??[]){let e=d(t,n);for(let t of e){let n=u(t);f.has(n)||f.set(n,n),m.set(n,t),f.set(p(n),p(u(e[0])))}}});let h=new Map;for(let[e,{file:t,line:r}]of m)h.set(p(e),H(h.get(p(e))??me,z(n[t].doc.lines[r].quantity)??me));let g=(e,t)=>{if(!c(t))return[];let n=[];t.order&&a(t.order)&&l(t,t.ordered)&&n.push([`o${u(t.order)}`,`ordered`,t.ordered.value]);let r=d(e,t);if(r.length>0){let e=p(u(r[0]));n.push([`d${r.map(u).sort().join()}`,`delivered`,t.delivered.value],[`a${e}`,`delivered`,h.get(e)])}return n},_=t.map((e,t)=>{let n=new Map;if(e?.state===`compared`)for(let r of e.rows)for(let[e]of g(t,r))n.set(e,H(n.get(e)??me,r.invoiced.value));return n}),v=new Map;t.forEach((e,t)=>{if(e?.state===`compared`)for(let n of e.rows)for(let[e,r,i]of g(t,n)){let n=v.get(e)??{limit:r,most:i,by:new Map,sum:me,parties:``};v.set(e,n);let a=n.by.get(o[t]),s=_[t].get(e);(!a||an(s,a.value))&&n.by.set(o[t],{value:s,invoice:t})}});for(let e of v.values())for(let{value:t}of e.by.values())e.sum=H(e.sum,t);let y=t=>{if(t.parties===``){let n=[...t.by].map(([t,{value:n,invoice:i}])=>`${t===`#${i}`?r(e[i]):t}
${W(xe(n))}`);t.parties=Te(JSON.stringify(n.sort()))}return t.parties};return t.map((e,t)=>{if(e?.state!==`compared`)return e;let n=!1,r=e.rows.map(e=>{if(e.differences.some(e=>e.kind===`ordered`||e.kind===`delivered`))return e;let r=null;for(let[n]of g(t,e)){let e=v.get(n);if(e.by.size<2)continue;let i=xe(U(H(U(e.sum,e.by.get(o[t]).value),_[t].get(n)),e.most));i.v>0n&&(r===null||an(r.quantity,i))&&(r={quantity:i,of:e})}if(r===null)return e;n=!0;let{quantity:i,of:a}=r,s=[];for(let[e,{invoice:n}]of a.by)if(e!==o[t]&&s.push(n),s.length===bn)break;return{...e,differences:[...e.differences,mn(`together`,e.lines,{quantity:i,limit:a.limit,most:xe(a.most),others:s,otherCount:a.by.size-1,parties:y(a)})]}});return n?{...e,rows:r}:e})}var Sn=new WeakMap;function Cn(e){let t=Sn.get(e);if(t!==void 0)return t;let n=e.lines.map(e=>[e.id,e.name,e.quantity,e.unit,e.price,e.priceCurrency,e.baseQuantity,e.baseUnit,e.net,e.ids,e.orderLine,e.orderId,e.orderLines,e.allowanceCharges]),r=Te(JSON.stringify([e.kind,e.number,e.issueDate,e.currency,e.orderReference,e.despatchReferences,e.seller,e.buyer,e.allowanceCharges,n]));return Sn.set(e,r),r}var wn=(e,t)=>`${e}#${t}`,Tn=(e,t)=>`${Cn(e)}+${t.facts}`,En=`none`;function er(e,t,n,r){let i=new Map(e),{doc:a}=n[r],o=G(a.number);for(let{doc:e}of n)o!==``&&e.kind===a.kind&&G(e.number)===o&&i.delete(Tn(t,e));return i.set(Tn(t,a),`yes`)}var tr=(e,t={})=>({lines:[e],order:null,notes:[],by:null,open:null,unordered:!1,elsewhere:!1,ordered:null,delivered:null,invoiced:null,held:null,unpriced:null,differences:[],...t}),nr={state:`credit`,named:[],rows:[],loose:[],forOthers:0,otherSeller:-1,extra:null,money:null,rounded:!1};function rr(e,t,n,r){let i=e=>n[e].doc,a=t.filter(e=>e.state===`here`),o=a.filter(e=>e.kind===`order`),s=o.map(e=>function(e,t){let n=G(t.number),r=vt.get(t)??_t(e,n,t.lines.map(e=>mt(e,n,e.id)));return vt.set(t,r),r.file===e?r:{...r,file:e}}(e.file,i(e.file))),c=new Map;for(let e of s)e.order!==``&&c.set(e.order,[...c.get(e.order)??[],e]);let l=G(e.orderReference),u=o.filter(e=>e.by===`reader`).map(e=>s.find(t=>t.file===e.file)),d=new Map(a.map(e=>[i(e.file).facts,e.file])),f=r.size>0?Cn(e):``;return{view:e,docOf:i,orders:o,notes:a.filter(e=>e.kind===`despatch`),scopes:s,byNumber:c,heading:l,added:u,headed:c.get(l)??u,wanted:new Set(t.filter(e=>e.kind===`order`).map(e=>G(e.number)).filter(e=>e!==``)),missingOrder:t.some(e=>e.kind===`order`&&e.state!==`here`),facts:f,answered:(t,n)=>{let a=r.size===0?void 0:r.get(wn(t,n));if(a===void 0)return null;if(a===`none`)return`none`;let o=a.lastIndexOf(`#`),s=a.slice(0,o),c=Number(a.slice(o+1));if(!Number.isInteger(c)||c<0)return null;if(s===f)return c<e.lines.length?{invoice:c}:null;let l=d.get(s);return l!==void 0&&i(l).kind===`order`&&c<i(l).lines.length?{order:{file:l,line:c}}:null}}}var ir=e=>`o${e.file}#${e.line}`,ar=(e,t)=>mt(t,G(t.orderId)||e.heading,t.orderLine),or=e=>e.length===1?e[0].order:``;function sr(e){let{view:t,orders:n,scopes:r,byNumber:i,heading:a,added:o,headed:s,wanted:c,missingOrder:l}=e,u=new Map,d=(e,t,n)=>{let r=u.get(e);r?(r.lines.push(t),n.by===`reader`&&(r.by=`reader`)):u.set(e,tr(t,n))},f=(t,n,r)=>{let{order:i,line:a,items:o,name:s}=ar(e,t),c=a===``&&o.length===0?`l${n}`:JSON.stringify([i,a,s,o.map(e=>e.key)]);d(`${r.unordered?`u`:`e`}${c}`,n,r)},p=e=>{let t=i.get(e);return t?{among:t,whole:!0}:e===``&&a===``&&o.length===0?{among:r,whole:!l}:{among:e===``||e===a?s:[],whole:!0}};return t.lines.forEach((t,i)=>{let a=e.answered(e.facts,i);if(a===`none`)return f(t,i,{unordered:n.length>0,by:`reader`});if(a!==null&&`order`in a)return d(ir(a.order),i,{order:a.order,by:`reader`});if(n.length===0)return f(t,i,{elsewhere:c.size>0});let s=G(t.orderId),{among:u,whole:m}=p(s);if(u.length===0)return f(t,i,{elsewhere:!0});if(t.orderLines===`several`)return d(`p${i}`,i,{open:`several`});let h=bt(mt(t,m?or(u):``,t.orderLine),u,{whole:m,doubt:!m});if(h!==`none`)return`why`in h?d(`p${i}`,i,{open:h.why}):d(ir(h.at),i,{order:h.at,by:h.by});let g=r.filter(e=>!u.includes(e)),_=g.length===0?`none`:bt(mt(t,``,``),g,{});return _===`none`?f(t,i,l&&s===``&&o.length===0?{elsewhere:!0}:{unordered:!0}):d(`p${i}`,i,{open:`why`in _&&_.why===`nothing`?`nothing`:`clash`})}),u}function cr(e,t){let n=t.filter(e=>e.order===null&&e.open===null),r=n.map(t=>ar(e,e.view.lines[t.lines[0]])),i=(e,t)=>({scope:_t(e,``,t.map(e=>r[e])),rows:t.map(e=>n[e])}),a=new Map;r.forEach(({order:e},t)=>{let n=a.get(e);n?n.push(t):a.set(e,[t])});let o=new Map;return{all:n.length>0?[i(-1,[...r.keys()])]:[],forOrder:e=>{let t=a.get(e);if(!t)return[];let n=o.get(e)??i(-2-o.size,t);return o.set(e,n),[n]}}}function lr(e,t){let{view:n,docOf:r,notes:i,scopes:a,byNumber:o,heading:s,added:c,wanted:l}=e,u=[...t.values()],d=new Map(u.flatMap(e=>e.lines.map(t=>[t,e]))),f=cr(e,u),p=new Set([...l].map(st)),m=[],h=0;for(let n of i){let i=r(n.file),u=i.orders.length>0&&i.orders.every(e=>o.has(G(e))),g=!u&&i.orders.length>0,_=l.size>0&&i.orders.some(e=>!l.has(G(e)));i.lines.forEach((r,v)=>{let y={file:n.file,line:v},b=e.answered(i.facts,v);if(b===`none`)return;if(b!==null){(`invoice`in b?d.get(b.invoice):t.get(ir(b.order)))?.notes.push(y);return}let x=G(r.orderId),S=x===``||l.has(x);if(!S&&l.size>0&&n.by!==`reader`){p.has(st(x))?m.push({at:y,why:`near`}):h+=1;return}let C=x!==``&&x===s&&!o.has(x)&&c.length>0,w=o.get(x)??(C?c:x===``||!S?a:[]),T=S&&x!==``?[...f.forOrder(x),...f.forOrder(``)]:f.all;if(r.orderLines===`several`){(w.length>0||T.length>0)&&m.push({at:y,why:`several`});return}let E=`none`;if(w.length>0){let e=mt(r,C?or(c):x,r.orderLine);if((E=bt(e,w,{whole:u||C,doubt:g&&x===``}))!==`none`&&`at`in E){let{at:n}=E,r=t.get(ir(n)),i=a.find(e=>e.file===n.file).lines[n.line].items;r?r.notes.push(y):m.push({at:y,why:`clash`,items:e.items.filter(({key:e})=>!i.some(t=>t.key===e))});return}}let D=mt(r,x,r.orderLine);if(E===`none`&&T.length>0&&(E=bt(D,T.map(e=>e.scope),{billed:!0,doubt:_&&x===``}))!==`none`&&`at`in E){let{at:e}=E;T.find(t=>t.scope.file===e.file).rows[e.line].notes.push(y)}else E===`none`?m.push({at:y,why:`clash`,items:D.items}):`why`in E&&m.push({at:y,why:E.why})})}let g=m.some(({items:e})=>e&&e.length>0)?u.filter(e=>e.open===null&&e.notes.length===0).flatMap(e=>e.lines):[],_=new Set(g.flatMap(t=>ar(e,n.lines[t]).items.map(e=>e.key)));return{loose:m.filter(({items:e})=>!e||e.some(({key:e})=>_.has(e))).map(({at:e,why:t})=>({at:e,why:t})),forOthers:h}}function q({view:e,docOf:t,notes:n,heading:r,wanted:i}){let a=n.some(e=>e.by!==`order`),o=new Set(n.flatMap(e=>t(e.file).orders.map(G)));return s=>{if(n.length===0)return!1;if(a||s.notes.length>0)return!0;let c=new Set(s.lines.map(t=>G(e.lines[t].orderId)||r));return s.order&&c.add(G(t(s.order.file).number)),c.delete(``),c.size>0?[...c].some(e=>o.has(e)):[...i].every(e=>o.has(e))}}function ur(e,t,n,r){let i={...nr,state:`compared`,named:t};if(t.length===0)return{...i,state:`unnamed`};if(t.every(e=>e.state!==`here`))return{...i,state:`missing`};let a=rr(e,t,n,r),{docOf:o,orders:s}=a,c=sr(a),{loose:l,forOthers:u}=lr(a,c),d=[...c.values()],f={view:e,order:e=>o(e.file).lines[e.line],note:e=>o(e.file).lines[e.line],orderCurrency:e=>o(e.file).currency,delivery:q(a),incomplete:t.some(e=>e.kind===`despatch`&&e.state!==`here`)?`missing`:l.length>0?`loose`:null};for(let e of d)gn(e,f);let p=s.find(t=>ft(e.seller,o(t.file).seller)===`other`)?.file??-1,m=vn(e,s.map(e=>o(e.file)),a.missingOrder);return{...i,rows:d,loose:l,forOthers:u,otherSeller:p,extra:m,...dr(d,m)}}function dr(e,t){let n=e.flatMap(e=>e.differences),r=[...n.map(e=>e.money),t?.beyond??null].filter(e=>e!==null);if(r.length>0)return{money:xe(r.reduce((e,t)=>H(e,t),me)),rounded:n.some(e=>e.rounded)};let i=e.some(e=>e.open===null&&(e.ordered!==null||e.delivered!==null)&&!e.held);return{money:n.length===0&&i&&t===null&&e.every(e=>e.unpriced===null)?me:null,rounded:!1}}var fr=new WeakMap;function pr(e,t,n=new Map){if(t.length===0&&n.size===0)return{matches:e.map(e=>e?hr(e):null),documents:[]};let r=xt(t),i=new Map;for(let[e,t]of n){let n=e.slice(0,Math.max(e.indexOf(`#`),0));n!==``&&i.set(n,`${i.get(n)??``}${e}=${t};`)}let a=e.map(e=>{if(!e)return null;if(e.kind===`credit-note`)return hr(e);let a=n.size===0?[]:t.flatMap(({doc:t},i)=>!r.copies.has(i)&&n.get(Tn(e,t))===`yes`?[i]:[]),o=Ct(e,r,a),s=o.filter(e=>e.file>=0).map(e=>t[e.file].doc.facts),c=JSON.stringify([o,s,i.size>0?[Cn(e),...s].map(e=>i.get(e)??``):``]),l=fr.get(e);if(l?.key===c)return l.match;let u=ur(e,o,t,n);return fr.set(e,{key:c,match:u}),u});return{matches:xn(e,a,t,Cn),documents:wt(a,r)}}var mr=new WeakMap;function hr(e){let t=mr.get(e);if(t)return t;let n=e.kind===`credit-note`?nr:ur(e,Ct(e,xt([]),[]),[],new Map);return mr.set(e,n),n}function gr(e){return e.open===null?e.differences.some(e=>e.kind!==`unlike`)?`differs`:e.differences.length>0?`unlike`:e.held?e.held===`missing`?`held`:`waits`:e.unpriced?`quantity`:e.ordered&&e.delivered?`agrees`:e.ordered?`order-only`:e.delivered?`note-only`:e.elsewhere?`no-order`:`alone`:`open`}function _r(e){let t=e.named.some(e=>e.state===`several`);if(e.state!==`compared`)return t?`open`:e.state;let n=new Set(e.rows.map(gr));return e.otherSeller>=0||e.extra?.beyond||n.has(`differs`)?`differs`:t||e.loose.length>0||n.has(`open`)||n.has(`unlike`)?`open`:e.rows.length===0||e.extra||e.named.some(e=>e.state!==`here`)||[`held`,`quantity`,`no-order`,`alone`].some(e=>n.has(e))?`partly`:`agrees`}var vr=20,yr=e=>new Set(e.split(/[^\p{L}\p{N}]+/u).filter(e=>e.length>2&&/\p{L}/u.test(e)).map(k));function br(e){let t=e.map(e=>({...mt(e,``,``),words:yr(e.name)}));return e=>{let n=mt(e,``,``),r=yr(e.name),i=t.flatMap((e,t)=>{let i=e.items.some(e=>n.items.some(t=>e.key===t.key)),a=e.items.some(e=>n.items.some(t=>e.near===t.near)),o=0;for(let t of e.words)r.has(t)&&(o+=1);let s=(i?4e3:0)+(a?2e3:0)+(e.name!==``&&e.name===n.name?1e3:0)+Math.min(o,900);return s>0?[{i:t,score:s}]:[]}).sort((e,t)=>t.score-e.score||e.i-t.i).slice(0,vr).map(e=>e.i),a=new Set(i);return{likely:i,others:[...t.keys()].filter(e=>!a.has(e))}}}var xr=20,Sr=300,Cr=(e,{id:t,name:n,quantity:r,unit:i})=>({doc:e,id:t,name:n,quantity:r,unit:i}),wr=(e,t)=>e.named.filter(e=>e.state===`here`&&e.kind===t).map(e=>e.file);function Tr(e,t,n,r=xr,i){let a=i?wr(t,`order`).length===0?[]:i.lines.map(e=>({line:e,why:`again`})):t.rows.flatMap(e=>e.open===null?[]:e.lines.map(t=>({line:t,why:e.open}))),o=i?i.notes.map(e=>({at:e,why:`again`})):t.loose,s=a.length+o.length;if(s===0)return{asked:[],left:0};let c=Cn(e),l=(e,t,n,r,i)=>({i,line:r,offer:{key:wn(n,i),of:e,...Cr(t,r)}}),u=t=>l(`invoice`,e.number,c,e.lines[t],t),d=wr(t,`order`).flatMap(e=>n[e].doc.lines.map((t,r)=>l(`order`,n[e].doc.number,n[e].doc.facts,t,r))),f=t.rows.filter(e=>e.order===null&&e.open===null).flatMap(e=>e.lines.map(u)),p=new Set(i?[...i.lines.map(e=>wn(c,e)),...i.order?[wn(n[i.order.file].doc.facts,i.order.line)]:[]]:[]),m=e=>p.size===0?e:e.filter(e=>!p.has(e.offer.key)),h=m([...d,...f]),g=m(d),[_,v]=[br(g.map(e=>e.line)),br(h.map(e=>e.line))],y=(e,t)=>{let n=e.offer.of===`despatch`,r=n?h:g,{likely:i,others:a}=(n?v:_)(e.line),o=Math.max(Sr-i.length,0);return{...e.offer,of:n?`despatch`:`invoice`,line:e.i,why:t,likely:i.map(e=>r[e].offer),others:a.slice(0,o).map(e=>r[e].offer),more:Math.max(a.length-o,0)}},b=[...a.slice(0,r).map(({line:e,why:t})=>y(u(e),t)),...o.slice(0,Math.max(r-a.length,0)).map(({at:e,why:t})=>y(l(`despatch`,n[e.file].doc.number,n[e.file].doc.facts,n[e.file].doc.lines[e.line],e.line),t))];return{asked:b,left:s-b.length}}function Er(e,t,n,r){if(r.size===0)return[];let i=Cn(e),a=t.named.flatMap(t=>{let r=t.by===`reader`?n[t.file]:void 0;return r?[{key:Tn(e,r.doc),of:`document`,doc:r.doc.number,id:``,name:r.name,quantity:``,unit:``,to:null}]:[]}),[o,s]=[wr(t,`order`),wr(t,`despatch`)].map(e=>new Map(e.map(e=>[n[e].doc.facts,n[e].doc]))),c=(t,n)=>{let r=t.lastIndexOf(`#`),[a,o]=[t.slice(0,Math.max(r,0)),Number(t.slice(r+1))],s=a===i?e.lines[o]:n?.get(a)?.lines[o];return s?{...Cr(a===i?e.number:n.get(a).number,s),mine:a===i}:null},l=[...r].flatMap(([e,n])=>{let r=c(e,s),i=n===`none`?null:c(n,o);return!r||i===null&&n!==`none`||t.state!==`compared`?[]:[{key:e,of:r.mine?`invoice`:`despatch`,...Cr(r.doc,r),to:i&&{of:i.mine?`invoice`:`order`,...Cr(i.doc,i)}}]});return[...a,...l]}var ei={reference:`order line`,item:`item number`,reader:`hand`},ti={ordered:`more invoiced than ordered`,delivered:`more invoiced than the delivery note shows`,higher:`costs more than in the order`,lower:`costs less than in the order`,unordered:`not in the order`,unlike:`cannot be compared`,together:`too much together with other invoices`},ni={open:`to be paired`,held:`fewer on the delivery notes here, but not all of them are here`,waits:`fewer on the delivery note, where a line is still to be paired`,quantity:`quantity agrees`,agrees:`agrees`,"order-only":`agrees with the order`,"note-only":`agrees with the delivery note`,"no-order":`its order is not here`,alone:`nothing to compare with`},ri={accepted:`accepted`,returned:`to be corrected`},ii=`charges and discounts for the whole invoice`,ai={"no-price":`no price to compare`,extra:`discounts and charges not compared`,unit:`amount not compared (the price is for another unit)`},oi=e=>[e.held===null?``:ni[e.held===`missing`?`held`:`waits`],e.unpriced===null?``:ai[e.unpriced]],si={copy:`the same document is here twice`,"no-number":`it states no number`,several:`another document here has the same number`,other:`an invoice names this number, but the firms are others`,passed:`another document with this number is compared`,"not-named":`no invoice here goes with it`},ci={order:`order`,despatch:`delivery note`},li=e=>[...new Set(e.filter(e=>e!==``))].join(`, `);function ui(e,{differences:t},n){let r=t.map(n),[i]=r;return i&&r.every(e=>e===i)?ri[i]:li(t.flatMap((n,i)=>{let[a,o]=[r[i],t.filter(e=>e.kind===n.kind).length>1];return a?[`${ti[n.kind]}${o?` (line ${n.lines.map(t=>e.lines[t].id).join(`, `)})`:``}: ${ri[a]}`]:[]}))}function di(e){let t=new Map;for(let n of e){let e=nn(n,`en`);t.set(e,(t.get(e)??new Set).add(tn(n)))}return e=>t.get(nn(e,`en`)).size>1?rn(e):nn(e,`en`)}function fi(e,t,n,r=()=>null){let i=t.rows.map(i=>{let a=i.lines.map(t=>e.lines[t]),o=i.order?n[i.order.file].doc:null,s=i.order&&o?o.lines[i.order.line]:null,c=i.invoiced?.unit??a[0].unit,l=[i.ordered,i.delivered,i.invoiced].flatMap(e=>e?[e.unit]:[]),u=di([...[...a,...s?[s]:[]].flatMap(e=>[e.unit,e.baseUnit]),...l]),d=e=>e===null?``:tn(e.unit)===tn(c)?W(e.value):`${W(e.value)} ${u(e.unit)}`.trim(),f=(t,n)=>{if(t.price===``)return``;let r=K(t),i=t.priceCurrency||n;return[t.price,en(i)===en(e.currency)?``:i,r?`per ${`${r.quantity} ${u(r.unit)}`.trim()}`:``].filter(e=>e!==``).join(` `)},p=i.differences.filter(e=>e.money!==null),m=gr(i);return{lines:li(a.map(e=>e.id)),item:li(a.map(e=>e.name)),order:o?.number??``,orderLine:s?.id??``,notes:li(i.notes.map(e=>n[e.file].doc.number)),ordered:d(i.ordered),delivered:i.notes.length===0&&(i.open!==null||t.loose.length>0)?``:d(i.delivered),invoiced:i.invoiced?d(i.invoiced):a.map(e=>`${e.quantity} ${u(e.unit)}`.trim()).join(` + `),unit:u(c),agreed:s&&o?f(s,o.currency):``,charged:li(a.map(t=>f(t,e.currency))),currency:e.currency,difference:p.length>0?W(p.reduce((e,t)=>H(e,t.money),me),2):``,result:li(m===`differs`||m===`unlike`?[...i.differences.map(e=>ti[e.kind]),...oi(i)]:[ni[m],...m===`quantity`?oi(i):[]]),answer:ui(e,i,r),by:i.by===null?``:ei[i.by]}}),{extra:a}=t;if(a===null)return i;let o=e=>e===null||e.v===0n?``:W(e,2),s=a.beyond===null?null:r(`extras`),c={lines:``,orderLine:``,notes:``,ordered:``,delivered:``,invoiced:``,unit:``,by:``};return[...i,{...c,item:[ii,pi(e)].filter(e=>e!==``).join(`: `),order:li(wr(t,`order`).map(e=>n[e].doc.number)),agreed:o(a.agreed),charged:o(a.money),currency:e.currency,difference:o(a.beyond),result:a.beyond===null?`not compared: the order has others, or is not here`:ti[yn(a)],answer:s===null?``:ri[s]}]}var pi=e=>li(e.allowanceCharges.slice(0,3).map(e=>e.reason)),mi=e=>e.kind===null?`cannot be read: ${e.problem}`:e.alone===null?``:si[e.alone];function hi(e){return new Set(e.split(` `))}hi(`71 80 81 82 84 102 130 202 203 204 211 218 219 295 325 326 331 380 382 383 384 385 386 387 388 389 390 393 394 395 456 457 471 472 473 500 501 527 553 575 623 633 751 780 817 870 875 876 877 935`),hi(`81 83 261 262 296 308 381 396 420 458 502 503 532`),hi(`AED AFN ALL AMD AOA ARS AUD AWG AZN BAM BBD BDT BHD BIF BMD BND BOB BOV BRL BSD BTN BWP BYN BZD CAD CDF CHE CHF CHW CLF CLP CNH CNY COP COU CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MXV MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SLE SOS SRD SSP STN SVC SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD USN UYI UYU UYW UZS VES VED VND VUV WST XAF XAG XAU XBA XBB XBC XBD XCD XCG XDR XOF XPD XPF XPT XSU XTS XUA XXX YER ZAR ZMW ZWG`),hi(`3 35 432`),hi(`AAA AAB AAC AAD AAE AAF AAG AAH AAI AAJ AAK AAL AAM AAN AAO AAP AAQ AAR AAS AAT AAU AAV AAW AAX AAY AAZ ABA ABB ABC ABD ABE ABF ABG ABH ABI ABJ ABK ABL ABM ABN ABO ABP ABQ ABR ABS ABT ABU ABV ABW ABX ABY ABZ AC ACA ACB ACC ACD ACE ACF ACG ACH ACI ACJ ACK ACL ACN ACO ACP ACQ ACR ACT ACU ACV ACW ACX ACY ACZ ADA ADB ADC ADD ADE ADF ADG ADI ADJ ADK ADL ADM ADN ADO ADP ADQ ADT ADU ADV ADW ADX ADY ADZ AE AEA AEB AEC AED AEE AEF AEG AEH AEI AEJ AEK AEL AEM AEN AEO AEP AEQ AER AES AET AEU AEV AEW AEX AEY AEZ AF AFA AFB AFC AFD AFE AFF AFG AFH AFI AFJ AFK AFL AFM AFN AFO AFP AFQ AFR AFS AFT AFU AFV AFW AFX AFY AFZ AGA AGB AGC AGD AGE AGF AGG AGH AGI AGJ AGK AGL AGM AGN AGO AGP AGQ AGR AGS AGT AGU AGV AGW AGX AGY AGZ AHA AHB AHC AHD AHE AHF AHG AHH AHI AHJ AHK AHL AHM AHN AHO AHP AHQ AHR AHS AHT AHU AHV AHX AHY AHZ AIA AIB AIC AID AIE AIF AIG AIH AII AIJ AIK AIL AIM AIN AIO AIP AIQ AIR AIS AIT AIU AIV AIW AIX AIY AIZ AJA AJB AJC AJD AJE AJF AJG AJH AJI AJJ AJK AJL AJM AJN AJO AJP AJQ AJR AJS AJT AJU AJV AJW AJX AJY AJZ AKA AKB AKC AKD AKE AKF AKG AKH AKI AKJ AKK AKL AKM AKN AKO AKP AKQ AKR AKS AKT AKU AKV AKW AKX AKY AKZ ALA ALB ALC ALD ALE ALF ALG ALH ALI ALJ ALK ALL ALM ALN ALO ALP ALQ ALR ALS ALT ALU ALV ALW ALX ALY ALZ AMA AMB AMC AMD AME AMF AMG AMH AMI AMJ AMK AML AMM AMN AMO AMP AMQ AMR AMS AMT AMU AMV AMW AMX AMY AMZ ANA ANB ANC AND ANE ANF ANG ANH ANI ANJ ANK ANL ANM ANN ANO ANP ANQ ANR ANS ANT ANU ANV ANW ANX ANY AOA AOD AOE AOF AOG AOH AOI AOJ AOK AOL AOM AON AOO AOP AOQ AOR AOS AOT AOU AOV AOW AOX AOY AOZ AP APA APB APC APD APE APF APG APH API APJ APK APL APM APN APO APP APQ APR APS APT APU APV APW APX APY APZ AQA AQB AQC AQD AQE AQF AQG AQH AQI AQJ AQK AQL AQM AQN AQO AQP AQQ AQR AQS AQT AQU AQV AQW AQX AQY AQZ ARA ARB ARC ARD ARE ARF ARG ARH ARI ARJ ARK ARL ARM ARN ARO ARP ARQ ARR ARS ART ARU ARV ARW ARX ARY ARZ ASA ASB ASC ASD ASE ASF ASG ASH ASI ASJ ASK ASL ASM ASN ASO ASP ASQ ASR ASS AST ASU ASV ASW ASX ASY ASZ ATA ATB ATC ATD ATE ATF ATG ATH ATI ATJ ATK ATL ATM ATN ATO ATP ATQ ATR ATS ATT ATU ATV ATW ATX ATY ATZ AU AUA AUB AUC AUD AUE AUF AUG AUH AUI AUJ AUK AUL AUM AUN AUO AUP AUQ AUR AUS AUT AUU AUV AUW AUX AUY AUZ AV AVA AVB AVC AVD AVE AVF AVG AVH AVI AVJ AVK AVL AVM AVN AVO AVP AVQ AVR AVS AVT AVU AVV AVW AVX AVY AVZ AWA AWB AWC AWD AWE AWF AWG AWH AWI AWJ AWK AWL AWM AWN AWO AWP AWQ AWR AWS AWT AWU AWV AWW AWX AWY AWZ AXA AXB AXC AXD AXE AXF AXG AXH AXI AXJ AXK AXL AXM AXN AXO AXP AXQ AXR AXS AXU BA BC BD BE BH BM BN BO BR BT BTP BW CAS CAT CAU CAV CAW CAX CAY CAZ CBA CBB CD CEC CED CFE CFF CFO CG CH CK CKN CM CMR CN CNO COF CP CR CRN CS CST CT CU CV CW CZ DA DAN DB DI DL DM DQ DR EA EB ED EE EEP EI EN EQ ER ERN ET EX FC FF FI FLW FN FO FS FT FV FX GA GC GD GDN GN HS HWB IA IB ICA ICE ICO II IL INB INN INO IP IS IT IV JB JE LA LAN LAR LB LC LI LO LRC LS MA MB MF MG MH MR MRN MS MSS MWB NA NF OH OI ON OP OR PB PC PD PE PF PI PK PL POR PP PQ PR PS PW PY RA RC RCN RE REN RF RR RT SA SB SD SE SEA SF SH SI SM SN SP SQ SRN SS STA SW SZ TB TCR TE TF TI TIN TL TN TP UAR UC UCN UN UO URI VA VC VGR VM VN VON VOR VP VR VS VT VV WE WM WN WR WS WY XA XC XP ZZZ`),hi(`0002 0003 0004 0005 0006 0007 0008 0009 0010 0011 0012 0013 0014 0015 0016 0017 0018 0019 0020 0021 0022 0023 0024 0025 0026 0027 0028 0029 0030 0031 0032 0033 0034 0035 0036 0037 0038 0039 0040 0041 0042 0043 0044 0045 0046 0047 0048 0049 0050 0051 0052 0053 0054 0055 0056 0057 0058 0059 0060 0061 0062 0063 0064 0065 0066 0067 0068 0069 0070 0071 0072 0073 0074 0075 0076 0077 0078 0079 0080 0081 0082 0083 0084 0085 0086 0087 0088 0089 0090 0091 0093 0094 0095 0096 0097 0098 0099 0100 0101 0102 0104 0105 0106 0107 0108 0109 0110 0111 0112 0113 0114 0115 0116 0117 0118 0119 0120 0121 0122 0123 0124 0125 0126 0127 0128 0129 0130 0131 0132 0133 0134 0135 0136 0137 0138 0139 0140 0141 0142 0143 0144 0145 0146 0147 0148 0149 0150 0151 0152 0153 0154 0155 0156 0157 0158 0159 0160 0161 0162 0163 0164 0165 0166 0167 0168 0169 0170 0171 0172 0173 0174 0175 0176 0177 0178 0179 0180 0183 0184 0185 0186 0187 0188 0189 0190 0191 0192 0193 0194 0195 0196 0197 0198 0199 0200 0201 0202 0203 0204 0205 0206 0207 0208 0209 0210 0211 0212 0213 0214 0215 0216 0217 0218 0219 0220 0221 0222 0223 0224 0225 0226 0227 0228 0229 0230 0231 0232 0233 0234 0235 0236 0237 0238 0239 0240 0241 0242 0243 0244 0245 0246 0247 0248 0249 0250 0251`),hi(`AA AB AC AD AE AF AG AH AI AJ AK AL AM AN AO AP AQ AR AS AT AU AV AW AX AY AZ BA BB BC BD BE BF BG BH BI BJ BK BL BM BN BO BP BQ BR BS BT BU BV BW BX BY BZ CC CG CL CR CV DR DW EC EF EMD EN FS GB GN GMN GS HS IB IN IS IT IZ MA MF MN MP NB ON PD PL PO PPI PV QS RC RN RU RY SA SG SK SN SRS SRT SRU SRV SRW SRX SRY SRZ SS SSA SSB SSC SSD SSE SSF SSG SSH SSI SSJ SSK SSL SSM SSN SSO SSP SSQ SSR SSS SST SSU SSV SSW SSX SSY SSZ ST STA STB STC STD STE STF STG STH STI STJ STK STL STM STN STO STP STQ STR STS STT STU STV STW STX STY STZ SUA SUB SUC SUD SUE SUF SUG SUH SUI SUJ SUK SUL SUM TG TSN TSO TSP TSQ TSR TSS TST TSU UA UP VN VP VS VX ZZZ`),hi(`1A AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XI YE YT ZA ZM ZW`),hi(`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 74 75 76 77 78 91 92 93 94 95 96 97 98 ZZZ`),hi(`AE L M E S Z G O K B`),hi(`41 42 60 62 63 64 65 66 67 68 70 71 88 95 100 102 103 104 105`),hi(`AA AAA AAC AAD AAE AAF AAH AAI AAS AAT AAV AAY AAZ ABA ABB ABC ABD ABF ABK ABL ABN ABR ABS ABT ABU ACF ACG ACH ACI ACJ ACK ACL ACM ACS ADC ADE ADJ ADK ADL ADM ADN ADO ADP ADQ ADR ADT ADW ADY ADZ AEA AEB AEC AED AEF AEH AEI AEJ AEK AEL AEM AEN AEO AEP AES AET AEU AEV AEW AEX AEY AEZ AJ AU CA CAB CAD CAE CAF CAI CAJ CAK CAL CAM CAN CAO CAP CAQ CAR CAS CAT CAU CAV CAW CAX CAY CAZ CD CG CS CT DAB DAD DAC DAF DAG DAH DAI DAJ DAK DAL DAM DAN DAO DAP DAQ DL EG EP ER FAA FAB FAC FC FH FI GAA HAA HD HH IAA IAB ID IF IR IS KO L1 LA LAA LAB LF MAE MI ML NAA OA PA PAA PC PL PRV RAB RAC RAD RAF RE RF RH RV SA SAA SAD SAE SAI SG SH SM SU TAB TAC TT TV V1 V2 WH XAA YY ZZZ`),hi(`VATEX-EU-79-C VATEX-EU-132 VATEX-EU-132-1A VATEX-EU-132-1B VATEX-EU-132-1C VATEX-EU-132-1D VATEX-EU-132-1E VATEX-EU-132-1F VATEX-EU-132-1G VATEX-EU-132-1H VATEX-EU-132-1I VATEX-EU-132-1J VATEX-EU-132-1K VATEX-EU-132-1L VATEX-EU-132-1M VATEX-EU-132-1N VATEX-EU-132-1O VATEX-EU-132-1P VATEX-EU-132-1Q VATEX-EU-135-1 VATEX-EU-143 VATEX-EU-143-1A VATEX-EU-143-1B VATEX-EU-143-1C VATEX-EU-143-1D VATEX-EU-143-1E VATEX-EU-143-1F VATEX-EU-143-1FA VATEX-EU-143-1G VATEX-EU-143-1H VATEX-EU-143-1I VATEX-EU-143-1J VATEX-EU-143-1K VATEX-EU-143-1L VATEX-EU-144 VATEX-EU-146-1E VATEX-EU-159 VATEX-EU-309 VATEX-EU-148 VATEX-EU-148-A VATEX-EU-148-B VATEX-EU-148-C VATEX-EU-148-D VATEX-EU-148-E VATEX-EU-148-F VATEX-EU-148-G VATEX-EU-151 VATEX-EU-151-1A VATEX-EU-151-1AA VATEX-EU-151-1B VATEX-EU-151-1C VATEX-EU-151-1D VATEX-EU-151-1E VATEX-EU-G VATEX-EU-O VATEX-EU-IC VATEX-EU-AE VATEX-EU-D VATEX-EU-F VATEX-EU-I VATEX-EU-J VATEX-FR-FRANCHISE VATEX-FR-CNWVAT VATEX-EU-153 VATEX-FR-CGI261-1 VATEX-FR-CGI261-2 VATEX-FR-CGI261-3 VATEX-FR-CGI261-4 VATEX-FR-CGI261-5 VATEX-FR-CGI261-7 VATEX-FR-CGI261-8 VATEX-FR-CGI261A VATEX-FR-CGI261B VATEX-FR-CGI261C-1 VATEX-FR-CGI261C-2 VATEX-FR-CGI261C-3 VATEX-FR-CGI261D-1 VATEX-FR-CGI261D-1BIS VATEX-FR-CGI261D-2 VATEX-FR-CGI261D-3 VATEX-FR-CGI261D-4 VATEX-FR-CGI261E-1 VATEX-FR-CGI261E-2 VATEX-FR-CGI277A VATEX-FR-CGI275 VATEX-FR-298SEXDECIESA VATEX-FR-CGI295 VATEX-FR-AE VATEX-ES-N1 VATEX-ES-N2 VATEX-ES-IVA20 VATEX-ES-IVA21 VATEX-ES-IVA22 VATEX-ES-IVA23/24 VATEX-ES-IVA25 VATEX-ES-IVA140BIS VATEX-ES-OTROS VATEX-ES-IGIC1TR VATEX-ES-IGIC11 VATEX-ES-IGIC12 VATEX-ES-IGIC13 VATEX-ES-IGIC25 VATEX-ES-IGIC47 VATEX-ES-IGIC90 VATEX-ES-IPSI7 VATEX-ES-IPSI8`),hi(`10 11 13 14 15 20 21 22 23 24 25 27 28 33 34 35 37 38 40 41 56 57 58 59 60 61 74 77 80 81 85 87 89 91 1I 2A 2B 2C 2G 2H 2I 2J 2K 2L 2M 2N 2P 2Q 2R 2U 2X 2Y 2Z 3B 3C 4C 4G 4H 4K 4L 4M 4N 4O 4P 4Q 4R 4T 4U 4W 4X 5A 5B 5E 5J A10 A11 A12 A13 A14 A15 A16 A17 A18 A19 A2 A20 A21 A22 A23 A24 A26 A27 A28 A29 A3 A30 A31 A32 A33 A34 A35 A36 A37 A38 A39 A4 A40 A41 A42 A43 A44 A45 A47 A48 A49 A5 A53 A54 A55 A56 A59 A6 A68 A69 A7 A70 A71 A73 A74 A75 A76 A8 A84 A85 A86 A87 A88 A89 A9 A90 A91 A93 A94 A95 A96 A97 A98 A99 AA AB ACR ACT AD AE AH AI AK AL AMH AMP ANN APZ AQ AS ASM ASU ATM AWG AY AZ B1 B10 B11 B12 B13 B14 B15 B16 B17 B18 B19 B20 B21 B22 B23 B24 B25 B26 B27 B28 B29 B3 B30 B31 B32 B33 B34 B35 B4 B41 B42 B43 B44 B45 B46 B47 B48 B49 B50 B52 B53 B54 B55 B56 B57 B58 B59 B60 B61 B62 B63 B64 B66 B67 B68 B69 B7 B70 B71 B72 B73 B74 B75 B76 B77 B78 B79 B8 B80 B81 B82 B83 B84 B85 B86 B87 B88 B89 B90 B91 B92 B93 B94 B95 B96 B97 B98 B99 BAR BB BFT BHP BIL BLD BLL BP BPM BQL BTU BUA BUI C0 C10 C11 C12 C13 C14 C15 C16 C17 C18 C19 C20 C21 C22 C23 C24 C25 C26 C27 C28 C29 C3 C30 C31 C32 C33 C34 C35 C36 C37 C38 C39 C40 C41 C42 C43 C44 C45 C46 C47 C48 C49 C50 C51 C52 C53 C54 C55 C56 C57 C58 C59 C60 C61 C62 C63 C64 C65 C66 C67 C68 C69 C7 C70 C71 C72 C73 C74 C75 C76 C78 C79 C8 C80 C81 C82 C83 C84 C85 C86 C87 C88 C89 C9 C90 C91 C92 C93 C94 C95 C96 C97 C99 CCT CDL CEL CEN CG CGM CKG CLF CLT CMK CMQ CMT CNP CNT COU CTG CTM CTN CUR CWA CWI D03 D04 D1 D10 D11 D12 D13 D15 D16 D17 D18 D19 D2 D20 D21 D22 D23 D24 D25 D26 D27 D29 D30 D31 D32 D33 D34 D36 D41 D42 D43 D44 D45 D46 D47 D48 D49 D5 D50 D51 D52 D53 D54 D55 D56 D57 D58 D59 D6 D60 D61 D62 D63 D65 D68 D69 D73 D74 D77 D78 D80 D81 D82 D83 D85 D86 D87 D88 D89 D91 D93 D94 D95 DAA DAD DAY DB DBM DBW DD DEC DG DJ DLT DMA DMK DMO DMQ DMT DN DPC DPR DPT DRA DRI DRL DT DTN DWT DZN DZP E01 E07 E08 E09 E10 E12 E14 E15 E16 E17 E18 E19 E20 E21 E22 E23 E25 E27 E28 E30 E31 E32 E33 E34 E35 E36 E37 E38 E39 E4 E40 E41 E42 E43 E44 E45 E46 E47 E48 E49 E50 E51 E52 E53 E54 E55 E56 E57 E58 E59 E60 E61 E62 E63 E64 E65 E66 E67 E68 E69 E70 E71 E72 E73 E74 E75 E76 E77 E78 E79 E80 E81 E82 E83 E84 E85 E86 E87 E88 E89 E90 E91 E92 E93 E94 E95 E96 E97 E98 E99 EA EB EQ F01 F02 F03 F04 F05 F06 F07 F08 F10 F11 F12 F13 F14 F15 F16 F17 F18 F19 F20 F21 F22 F23 F24 F25 F26 F27 F28 F29 F30 F31 F32 F33 F34 F35 F36 F37 F38 F39 F40 F41 F42 F43 F44 F45 F46 F47 F48 F49 F50 F51 F52 F53 F54 F55 F56 F57 F58 F59 F60 F61 F62 F63 F64 F65 F66 F67 F68 F69 F70 F71 F72 F73 F74 F75 F76 F77 F78 F79 F80 F81 F82 F83 F84 F85 F86 F87 F88 F89 F90 F91 F92 F93 F94 F95 F96 F97 F98 F99 FAH FAR FBM FC FF FH FIT FL FNU FOT FP FR FS FTK FTQ G01 G04 G05 G06 G08 G09 G10 G11 G12 G13 G14 G15 G16 G17 G18 G19 G2 G20 G21 G23 G24 G25 G26 G27 G28 G29 G3 G30 G31 G32 G33 G34 G35 G36 G37 G38 G39 G40 G41 G42 G43 G44 G45 G46 G47 G48 G49 G50 G51 G52 G53 G54 G55 G56 G57 G58 G59 G60 G61 G62 G63 G64 G65 G66 G67 G68 G69 G70 G71 G72 G73 G74 G75 G76 G77 G78 G79 G80 G81 G82 G83 G84 G85 G86 G87 G88 G89 G90 G91 G92 G93 G94 G95 G96 G97 G98 G99 GB GBQ GDW GE GF GFI GGR GIA GIC GII GIP GJ GL GLD GLI GLL GM GO GP GQ GRM GRN GRO GV GWH H03 H04 H05 H06 H07 H08 H09 H10 H11 H12 H13 H14 H15 H16 H18 H19 H20 H21 H22 H23 H24 H25 H26 H27 H28 H29 H30 H31 H32 H33 H34 H35 H36 H37 H38 H39 H40 H41 H42 H43 H44 H45 H46 H47 H48 H49 H50 H51 H52 H53 H54 H55 H56 H57 H58 H59 H60 H61 H62 H63 H64 H65 H66 H67 H68 H69 H70 H71 H72 H73 H74 H75 H76 H77 H79 H80 H81 H82 H83 H84 H85 H87 H88 H89 H90 H91 H92 H93 H94 H95 H96 H98 H99 HA HAD HBA HBX HC HDW HEA HGM HH HIU HKM HLT HM HMO HMQ HMT HPA HTZ HUR HWE IA IE INH INK INQ ISD IU IUG IV J10 J12 J13 J14 J15 J16 J17 J18 J19 J2 J20 J21 J22 J23 J24 J25 J26 J27 J28 J29 J30 J31 J32 J33 J34 J35 J36 J38 J39 J40 J41 J42 J43 J44 J45 J46 J47 J48 J49 J50 J51 J52 J53 J54 J55 J56 J57 J58 J59 J60 J61 J62 J63 J64 J65 J66 J67 J68 J69 J70 J71 J72 J73 J74 J75 J76 J78 J79 J81 J82 J83 J84 J85 J87 J90 J91 J92 J93 J95 J96 J97 J98 J99 JE JK JM JNT JOU JPS JWL K1 K10 K11 K12 K13 K14 K15 K16 K17 K18 K19 K2 K20 K21 K22 K23 K26 K27 K28 K3 K30 K31 K32 K33 K34 K35 K36 K37 K38 K39 K40 K41 K42 K43 K45 K46 K47 K48 K49 K50 K51 K52 K53 K54 K55 K58 K59 K6 K60 K61 K62 K63 K64 K65 K66 K67 K68 K69 K70 K71 K73 K74 K75 K76 K77 K78 K79 K80 K81 K82 K83 K84 K85 K86 K87 K88 K89 K90 K91 K92 K93 K94 K95 K96 K97 K98 K99 KA KAT KB KBA KCC KDW KEL KGM KGS KHY KHZ KI KIC KIP KJ KJO KL KLK KLX KMA KMH KMK KMQ KMT KNI KNM KNS KNT KO KPA KPH KPO KPP KR KSD KSH KT KTN KUR KVA KVR KVT KW KWH KWN KWO KWS KWT KWY KX L10 L11 L12 L13 L14 L15 L16 L17 L18 L19 L2 L20 L21 L23 L24 L25 L26 L27 L28 L29 L30 L31 L32 L33 L34 L35 L36 L37 L38 L39 L40 L41 L42 L43 L44 L45 L46 L47 L48 L49 L50 L51 L52 L53 L54 L55 L56 L57 L58 L59 L60 L63 L64 L65 L66 L67 L68 L69 L70 L71 L72 L73 L74 L75 L76 L77 L78 L79 L80 L81 L82 L83 L84 L85 L86 L87 L88 L89 L90 L91 L92 L93 L94 L95 L96 L98 L99 LA LAC LBR LBT LD LEF LF LH LK LM LN LO LP LPA LR LS LTN LTR LUB LUM LUX LY M1 M10 M11 M12 M13 M14 M15 M16 M17 M18 M19 M20 M21 M22 M23 M24 M25 M26 M27 M29 M30 M31 M32 M33 M34 M35 M36 M37 M38 M39 M4 M40 M41 M42 M43 M44 M45 M46 M47 M48 M49 M5 M50 M51 M52 M53 M55 M56 M57 M58 M59 M60 M61 M62 M63 M64 M65 M66 M67 M68 M69 M7 M70 M71 M72 M73 M74 M75 M76 M77 M78 M79 M80 M81 M82 M83 M84 M85 M86 M87 M88 M89 M9 M90 M91 M92 M93 M94 M95 M96 M97 M98 M99 MAH MAL MAM MAR MAW MBE MBF MBR MC MCU MD MGM MHZ MIK MIL MIN MIO MIU MKD MKM MKW MLD MLT MMK MMQ MMT MND MNJ MON MPA MQD MQH MQM MQS MQW MRD MRM MRW MSK MTK MTQ MTR MTS MTZ MVA MWH N1 N10 N11 N12 N13 N14 N15 N16 N17 N18 N19 N20 N21 N22 N23 N24 N25 N26 N27 N28 N29 N3 N30 N31 N32 N33 N34 N35 N36 N37 N38 N39 N40 N41 N42 N43 N44 N45 N46 N47 N48 N49 N50 N51 N52 N53 N54 N55 N56 N57 N58 N59 N60 N61 N62 N63 N64 N65 N66 N67 N68 N69 N70 N71 N72 N73 N74 N75 N76 N77 N78 N79 N80 N81 N82 N83 N84 N85 N86 N87 N88 N89 N90 N91 N92 N93 N94 N95 N96 N97 N98 N99 NA NAR NCL NEW NF NIL NIU NL NM3 NMI NMP NPT NT NTU NU NX OA ODE ODG ODK ODM OHM ON ONZ OPM OT OZA OZI P1 P10 P11 P12 P13 P14 P15 P16 P17 P18 P19 P2 P20 P21 P22 P23 P24 P25 P26 P27 P28 P29 P30 P31 P32 P33 P34 P35 P36 P37 P38 P39 P40 P41 P42 P43 P44 P45 P46 P47 P48 P49 P5 P50 P51 P52 P53 P54 P55 P56 P57 P58 P59 P60 P61 P62 P63 P64 P65 P66 P67 P68 P69 P70 P71 P72 P73 P74 P75 P76 P77 P78 P79 P80 P81 P82 P83 P84 P85 P86 P87 P88 P89 P90 P91 P92 P93 P94 P95 P96 P97 P98 P99 PAL PD PFL PGL PI PLA PO PQ PR PS PTD PTI PTL PTN Q10 Q11 Q12 Q13 Q14 Q15 Q16 Q17 Q18 Q19 Q20 Q21 Q22 Q23 Q24 Q25 Q26 Q27 Q28 Q29 Q3 Q30 Q31 Q32 Q33 Q34 Q35 Q36 Q37 Q38 Q39 Q40 Q41 Q42 QA QAN QB QR QTD QTI QTL QTR R1 R9 RH RM ROM RP RPM RPS RT S3 S4 SAN SCO SCR SEC SET SG SIE SM3 SMI SQ SQR SR STC STI STK STL STN STW SW SX SYR T0 T3 TAH TAN TI TIC TIP TKM TMS TNE TP TPI TPR TQD TRL TST TTS U1 U2 UB UC VA VLT VP W2 WA WB WCD WE WEB WEE WG WHR WM WSD WTT X1 YDK YDQ YRD Z11 Z9 ZP ZZ X1A X1B X1D X1F X1G X1W X2C X3A X3H X43 X44 X4A X4B X4C X4D X4F X4G X4H X5H X5L X5M X6H X6P X7A X7B X8A X8B X8C XAA XAB XAC XAD XAE XAF XAG XAH XAI XAJ XAL XAM XAP XAT XAV XB4 XBA XBB XBC XBD XBE XBF XBG XBH XBI XBJ XBK XBL XBM XBN XBO XBP XBQ XBR XBS XBT XBU XBV XBW XBX XBY XBZ XCA XCB XCC XCD XCE XCF XCG XCH XCI XCJ XCK XCL XCM XCN XCO XCP XCQ XCR XCS XCT XCU XCV XCW XCX XCY XCZ XDA XDB XDC XDG XDH XDI XDJ XDK XDL XDM XDN XDP XDR XDS XDT XDU XDV XDW XDX XDY XEC XED XEE XEF XEG XEH XEI XEN XFB XFC XFD XFE XFI XFL XFO XFP XFR XFT XFW XFX XGB XGI XGL XGR XGU XGY XGZ XHA XHB XHC XHG XHN XHR XIA XIB XIC XID XIE XIF XIG XIH XIK XIL XIN XIZ XJB XJC XJG XJR XJT XJY XKG XKI XLE XLG XLT XLU XLV XLZ XMA XMB XMC XME XMR XMS XMT XMW XMX XNA XNE XNF XNG XNS XNT XNU XNV XO1 XO2 XO3 XO4 XO5 XO6 XO7 XO8 XO9 XOA XOB XOC XOD XOE XOF XOG XOH XOI XOJ XOK XOL XOM XON XOP XOQ XOR XOS XOT XOU XOV XOW XOX XOY XOZ XP1 XP2 XP3 XP4 XPA XPB XPC XPD XPE XPF XPG XPH XPI XPJ XPK XPL XPN XPO XPP XPR XPT XPU XPV XPX XPY XPZ XQA XQB XQC XQD XQF XQG XQH XQJ XQK XQL XQM XQN XQP XQQ XQR XQS XRD XRG XRJ XRK XRL XRO XRT XRZ XSA XSB XSC XSD XSE XSH XSI XSK XSL XSM XSO XSP XSS XST XSU XSV XSW XSX XSY XSZ XT1 XTB XTC XTD XTE XTG XTI XTK XTL XTN XTO XTR XTS XTT XTU XTV XTW XTY XTZ XUC XUN XVA XVG XVI XVK XVL XVN XVO XVP XVQ XVR XVS XVY XWA XWB XWC XWD XWF XWG XWH XWJ XWK XWL XWM XWN XWP XWQ XWR XWS XWT XWU XWV XWW XWX XWY XWZ XXA XXB XXC XXD XXF XXG XXH XXJ XXK XYA XYB XYC XYD XYF XYG XYH XYJ XYK XYL XYM XYN XYP XYQ XYR XYS XYT XYV XYW XYX XYY XYZ XZA XZB XZC XZD XZF XZG XZH XZJ XZK XZL XZM XZN XZP XZQ XZR XZS XZT XZU XZV XZW XZX XZY XZZ`),hi(`0002 0007 0009 0037 0060 0088 0096 0097 0106 0130 0135 0142 0147 0151 0154 0158 0170 0177 0183 0184 0188 0190 0191 0192 0193 0194 0195 0196 0198 0199 0200 0201 0202 0203 0204 0205 0208 0209 0210 0211 0212 0213 0215 0216 0217 0218 0221 0225 0230 0235 0240 0244 0242 0245 0246 0248 9910 9913 9914 9915 9918 9919 9920 9922 9923 9924 9925 9926 9927 9928 9929 9930 9931 9932 9933 9934 9935 9936 9937 9938 9939 9940 9941 9942 9943 9944 9945 9946 9947 9948 9949 9950 9951 9952 9953 9957 9959 9960 AN AQ AS AU EM`),hi(`1A AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BL BJ BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH EL ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XI YE YT ZA ZM ZW`),hi(`0002 0007 0009 0060 0088 0096 0097 0106 0130 0135 0142 0151 0158 0183 0184 0188 0190 0191 0192 0195 0196 0198 0199 0200 0201 0204 0208 0209 0210 0211 0216 0218 0221 0225 0230 0235 0240 0242 0244 0245 0246 0248 9910 9913 9914 9915 9918 9919 9920 9922 9923 9924 9925 9926 9927 9928 9929 9930 9931 9932 9933 9934 9935 9936 9937 9938 9939 9940 9941 9942 9943 9944 9945 9946 9947 9948 9949 9950 9951 9952 9953 9957 9959`),hi(`application/pdf image/png image/jpeg text/csv application/vnd.openxmlformats-officedocument.spreadsheetml.sheet application/vnd.oasis.opendocument.spreadsheet`);var gi=[[141,`CreditNote`,`cac:AccountingCustomerParty`,`cac:Party`],[142,`CreditNote`,`cac:AccountingCustomerParty/cac:Party`,`cac:PartyLegalEntity`],[143,`CreditNote`,`cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity`,`cbc:RegistrationName`],[144,`CreditNote`,`cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[145,`CreditNote`,`cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme`,`cbc:CompanyID`],[146,`CreditNote`,`cac:AccountingCustomerParty/cac:Party`,`cac:PostalAddress`],[148,`CreditNote`,`cac:AccountingCustomerParty/cac:Party/cac:PostalAddress`,`cac:Country`],[149,`CreditNote`,`cac:AccountingCustomerParty/cac:Party/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[150,`CreditNote`,`cac:AccountingCustomerParty/cac:Party`,`cbc:EndpointID`],[151,`CreditNote`,`cac:AccountingSupplierParty`,`cac:Party`],[152,`CreditNote`,`cac:AccountingSupplierParty/cac:Party`,`cac:PartyLegalEntity`],[153,`CreditNote`,`cac:AccountingSupplierParty/cac:Party/cac:PartyLegalEntity`,`cbc:RegistrationName`],[154,`CreditNote`,`cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[155,`CreditNote`,`cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme`,`cbc:CompanyID`],[156,`CreditNote`,`cac:AccountingSupplierParty/cac:Party`,`cac:PostalAddress`],[158,`CreditNote`,`cac:AccountingSupplierParty/cac:Party/cac:PostalAddress`,`cac:Country`],[159,`CreditNote`,`cac:AccountingSupplierParty/cac:Party/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[160,`CreditNote`,`cac:AccountingSupplierParty/cac:Party`,`cbc:EndpointID`],[161,`CreditNote`,`cac:AdditionalDocumentReference/cac:Attachment/cac:ExternalReference`,`cbc:URI`],[162,`CreditNote`,`cac:AllowanceCharge`,`cac:TaxCategory`],[164,`CreditNote`,`cac:AllowanceCharge/cac:TaxCategory/cac:TaxScheme`,`cbc:ID`],[165,`CreditNote`,`cac:AllowanceCharge/cac:TaxCategory`,`cbc:ID`],[166,`CreditNote`,`cac:BillingReference`,`cac:InvoiceDocumentReference`],[167,`CreditNote`,`cac:CreditNoteLine/cac:DocumentReference`,`cbc:DocumentTypeCode`],[168,`CreditNote`,`cac:CreditNoteLine`,`cac:Item`],[169,`CreditNote`,`cac:CreditNoteLine/cac:Item/cac:AdditionalItemProperty`,`cbc:Value`],[170,`CreditNote`,`cac:CreditNoteLine/cac:Item`,`cac:ClassifiedTaxCategory`],[172,`CreditNote`,`cac:CreditNoteLine/cac:Item/cac:ClassifiedTaxCategory/cac:TaxScheme`,`cbc:ID`],[173,`CreditNote`,`cac:CreditNoteLine/cac:Item/cac:ClassifiedTaxCategory`,`cbc:ID`],[174,`CreditNote`,`cac:CreditNoteLine/cac:Item/cac:CommodityClassification`,`cbc:ItemClassificationCode`],[175,`CreditNote`,`cac:CreditNoteLine/cac:Item/cac:OriginCountry`,`cbc:IdentificationCode`],[176,`CreditNote`,`cac:CreditNoteLine/cac:Item`,`cbc:Name`],[177,`CreditNote`,`cac:CreditNoteLine`,`cac:Price`],[178,`CreditNote`,`cac:CreditNoteLine`,`cbc:CreditedQuantity`],[179,`CreditNote`,`cac:CreditNoteLine`,`cbc:LineExtensionAmount`],[181,`CreditNote`,`cac:Delivery/cac:DeliveryLocation/cac:Address`,`cac:Country`],[182,`CreditNote`,`cac:Delivery/cac:DeliveryLocation/cac:Address/cac:Country`,`cbc:IdentificationCode`],[183,`CreditNote`,`cac:Delivery/cac:DeliveryParty`,`cac:PartyName`],[184,`CreditNote`,`cac:LegalMonetaryTotal`,`cbc:LineExtensionAmount`],[185,`CreditNote`,`cac:LegalMonetaryTotal`,`cbc:TaxExclusiveAmount`],[186,`CreditNote`,`cac:LegalMonetaryTotal`,`cbc:TaxInclusiveAmount`],[187,`CreditNote`,`cac:PayeeParty/cac:PartyLegalEntity`,`cbc:CompanyID`],[188,`CreditNote`,`cac:PayeeParty`,`cac:PartyName`],[189,`CreditNote`,`cac:PaymentMeans/cac:PayeeFinancialAccount/cac:FinancialInstitutionBranch`,`cbc:ID`],[190,`CreditNote`,`cac:PaymentMeans/cac:PayeeFinancialAccount`,`cbc:ID`],[191,`CreditNote`,`cac:PaymentMeans/cac:PaymentMandate/cac:PayerFinancialAccount`,`cbc:ID`],[192,`CreditNote`,`cac:PaymentTerms`,`cbc:Note`],[193,`CreditNote`,`cac:TaxRepresentativeParty`,`cac:PartyName`],[194,`CreditNote`,`cac:TaxRepresentativeParty`,`cac:PartyTaxScheme`],[195,`CreditNote`,`cac:TaxRepresentativeParty/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[196,`CreditNote`,`cac:TaxRepresentativeParty/cac:PartyTaxScheme`,`cbc:CompanyID`],[197,`CreditNote`,`cac:TaxRepresentativeParty`,`cac:PostalAddress`],[199,`CreditNote`,`cac:TaxRepresentativeParty/cac:PostalAddress`,`cac:Country`],[200,`CreditNote`,`cac:TaxRepresentativeParty/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[202,`CreditNote`,`cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme`,`cbc:ID`],[203,`CreditNote`,`cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory`,`cbc:ID`],[204,`CreditNote`,`cac:TaxTotal/cac:TaxSubtotal`,`cbc:TaxableAmount`],[205,`CreditNote`,``,`cbc:CreditNoteTypeCode`],[206,`CreditNote`,``,`cbc:CustomizationID`],[207,`CreditNote`,``,`cbc:DocumentCurrencyCode`],[208,`CreditNote`,``,`cbc:ProfileID`],[210,`Invoice`,`cac:AccountingCustomerParty`,`cac:Party`],[211,`Invoice`,`cac:AccountingCustomerParty/cac:Party`,`cac:PartyLegalEntity`],[212,`Invoice`,`cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity`,`cbc:RegistrationName`],[213,`Invoice`,`cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[214,`Invoice`,`cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme`,`cbc:CompanyID`],[215,`Invoice`,`cac:AccountingCustomerParty/cac:Party`,`cac:PostalAddress`],[217,`Invoice`,`cac:AccountingCustomerParty/cac:Party/cac:PostalAddress`,`cac:Country`],[218,`Invoice`,`cac:AccountingCustomerParty/cac:Party/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[219,`Invoice`,`cac:AccountingCustomerParty/cac:Party`,`cbc:EndpointID`],[220,`Invoice`,`cac:AccountingSupplierParty`,`cac:Party`],[221,`Invoice`,`cac:AccountingSupplierParty/cac:Party`,`cac:PartyLegalEntity`],[222,`Invoice`,`cac:AccountingSupplierParty/cac:Party/cac:PartyLegalEntity`,`cbc:RegistrationName`],[223,`Invoice`,`cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[224,`Invoice`,`cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme`,`cbc:CompanyID`],[225,`Invoice`,`cac:AccountingSupplierParty/cac:Party`,`cac:PostalAddress`],[227,`Invoice`,`cac:AccountingSupplierParty/cac:Party/cac:PostalAddress`,`cac:Country`],[228,`Invoice`,`cac:AccountingSupplierParty/cac:Party/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[229,`Invoice`,`cac:AccountingSupplierParty/cac:Party`,`cbc:EndpointID`],[230,`Invoice`,`cac:AdditionalDocumentReference/cac:Attachment/cac:ExternalReference`,`cbc:URI`],[231,`Invoice`,`cac:AllowanceCharge`,`cac:TaxCategory`],[233,`Invoice`,`cac:AllowanceCharge/cac:TaxCategory/cac:TaxScheme`,`cbc:ID`],[234,`Invoice`,`cac:AllowanceCharge/cac:TaxCategory`,`cbc:ID`],[235,`Invoice`,`cac:BillingReference`,`cac:InvoiceDocumentReference`],[237,`Invoice`,`cac:Delivery/cac:DeliveryLocation/cac:Address`,`cac:Country`],[238,`Invoice`,`cac:Delivery/cac:DeliveryLocation/cac:Address/cac:Country`,`cbc:IdentificationCode`],[239,`Invoice`,`cac:Delivery/cac:DeliveryParty`,`cac:PartyName`],[240,`Invoice`,`cac:InvoiceLine/cac:DocumentReference`,`cbc:DocumentTypeCode`],[241,`Invoice`,`cac:InvoiceLine/cac:Item/cac:AdditionalItemProperty`,`cbc:Value`],[242,`Invoice`,`cac:InvoiceLine/cac:Item`,`cac:ClassifiedTaxCategory`],[244,`Invoice`,`cac:InvoiceLine/cac:Item/cac:ClassifiedTaxCategory/cac:TaxScheme`,`cbc:ID`],[245,`Invoice`,`cac:InvoiceLine/cac:Item/cac:ClassifiedTaxCategory`,`cbc:ID`],[246,`Invoice`,`cac:InvoiceLine/cac:Item/cac:CommodityClassification`,`cbc:ItemClassificationCode`],[247,`Invoice`,`cac:InvoiceLine/cac:Item/cac:OriginCountry`,`cbc:IdentificationCode`],[248,`Invoice`,`cac:InvoiceLine/cac:Item`,`cbc:Name`],[249,`Invoice`,`cac:InvoiceLine`,`cac:Price`],[250,`Invoice`,`cac:InvoiceLine`,`cbc:InvoicedQuantity`],[252,`Invoice`,`cac:LegalMonetaryTotal`,`cbc:LineExtensionAmount`],[253,`Invoice`,`cac:LegalMonetaryTotal`,`cbc:TaxExclusiveAmount`],[254,`Invoice`,`cac:LegalMonetaryTotal`,`cbc:TaxInclusiveAmount`],[255,`Invoice`,`cac:PayeeParty/cac:PartyLegalEntity`,`cbc:CompanyID`],[256,`Invoice`,`cac:PayeeParty`,`cac:PartyName`],[257,`Invoice`,`cac:PaymentMeans/cac:PayeeFinancialAccount/cac:FinancialInstitutionBranch`,`cbc:ID`],[258,`Invoice`,`cac:PaymentMeans/cac:PayeeFinancialAccount`,`cbc:ID`],[259,`Invoice`,`cac:PaymentMeans/cac:PaymentMandate/cac:PayerFinancialAccount`,`cbc:ID`],[260,`Invoice`,`cac:PaymentTerms`,`cbc:Note`],[261,`Invoice`,`cac:TaxRepresentativeParty`,`cac:PartyName`],[262,`Invoice`,`cac:TaxRepresentativeParty`,`cac:PartyTaxScheme`],[263,`Invoice`,`cac:TaxRepresentativeParty/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[264,`Invoice`,`cac:TaxRepresentativeParty/cac:PartyTaxScheme`,`cbc:CompanyID`],[265,`Invoice`,`cac:TaxRepresentativeParty`,`cac:PostalAddress`],[267,`Invoice`,`cac:TaxRepresentativeParty/cac:PostalAddress`,`cac:Country`],[268,`Invoice`,`cac:TaxRepresentativeParty/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[270,`Invoice`,`cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme`,`cbc:ID`],[271,`Invoice`,`cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory`,`cbc:ID`],[272,`Invoice`,`cac:TaxTotal/cac:TaxSubtotal`,`cbc:TaxableAmount`],[273,`Invoice`,``,`cbc:CustomizationID`],[274,`Invoice`,``,`cbc:DocumentCurrencyCode`],[275,`Invoice`,``,`cbc:InvoiceTypeCode`],[276,`Invoice`,``,`cbc:ProfileID`]],_i=e=>[...e].map(e=>e.charCodeAt(0)-48),vi=e=>/^[ \t\r\n]*[+-]?[0-9]+[ \t\r\n]*$/.test(e),yi=e=>e!==void 0&&/^[A-Za-z]$/.test(e);function bi(e){return(10-_i(e.slice(0,-1)).reverse().reduce((e,t,n)=>e+t*(n%2==0?3:1),0)%10)%10===Number(e.slice(-1))}var xi=e=>Number(e.slice(8,10))===97-Number(e.slice(0,8))%97;function Si(e){let t=[...e];return t.length===11?vi(e):t.length===16&&t.slice(0,6).every(yi)&&vi(t.slice(6,8).join(``))&&yi(t[8])&&vi(t.slice(9,11).join(``))&&vi(t[14]??``)&&yi(t[15])}var Ci=e=>String(Number(e.slice(2,8))%89).padStart(2,`0`)===e.slice(8,10),wi=[{rule:`R040`,severity:`fatal`,scheme:`0088`,text:`A GLN (scheme 0088) has 13 digits and a valid check digit.`,ok:e=>/^[0-9]{13}$/.test(e)&&bi(e)},{rule:`R041`,severity:`fatal`,scheme:`0192`,text:`A Norwegian organisation number (scheme 0192) has 9 digits and a valid check digit.`,ok:e=>/^[0-9]{9}$/.test(e)&&function(e){let t=_i(e.slice(0,-1)).reverse().reduce((e,t,n)=>e+t*(n%6+2),0);return Number(e)>0&&(11-t%11)%11===Number(e.slice(-1))}(e)},{rule:`R042`,severity:`fatal`,scheme:`0184`,text:`A Danish CVR number (scheme 0184) has 8 digits, with or without DK in front.`,ok:(e,t)=>/^(DK)?[0-9]{8}$/.test(t)},{rule:`R052`,severity:`fatal`,scheme:`0096`,text:`A Danish P number (scheme 0096) has 10 digits.`,ok:(e,t)=>/^[0-9]{10}$/.test(t)},{rule:`R053`,severity:`fatal`,scheme:`0198`,text:`A Danish SE number (scheme 0198) is DK followed by 8 digits.`,ok:(e,t)=>/^DK[0-9]{8}$/.test(t)},{rule:`R043`,severity:`fatal`,scheme:`0208`,text:`A Belgian enterprise number (scheme 0208) has 10 digits, starts with 0 or 1 and has valid check digits.`,ok:e=>/^[01][0-9]{9}$/.test(e)&&xi(e)},{rule:`R062`,severity:`warning`,vatPrefix:`BE`,text:`A Belgian VAT number is BE and 10 digits, the first 0 or 1, with valid check digits.`,ok:e=>/^BE[01][0-9]{9}$/.test(e.toUpperCase())&&xi(e.slice(2))},{rule:`R044`,severity:`warning`,scheme:`0201`,text:`An Italian IPA code (scheme 0201) has 6 letters or digits.`,ok:e=>/^[A-Za-z0-9]{6}$/.test(e)},{rule:`R045`,severity:`warning`,scheme:`0210`,text:`An Italian tax code (scheme 0210) has 11 digits, or 16 letters and digits in the usual places.`,ok:Si},{rule:`R046`,severity:`warning`,scheme:`9907`,endpointOnly:!0,text:`An Italian tax code as electronic address (scheme 9907) has 11 digits, or 16 letters and digits in the usual places.`,ok:Si},{rule:`R047`,severity:`warning`,scheme:`0211`,text:`An Italian VAT number (scheme 0211) that starts with IT has 11 digits and a valid check digit.`,ok:function(e){let t=e.slice(0,2);if(t!==`IT`&&t!==`it`)return!0;let n=e.slice(2);return/^[0-9]{11}$/.test(n)?_i(n).reduce((e,t,n)=>e+(n%2==0?t:Number(`0246813579`[t])),0)%10==0:!1}},{rule:`R049`,severity:`fatal`,scheme:`0007`,text:`A Swedish organisation number (scheme 0007) has 10 digits and a valid check digit.`,ok:function(e){return/^[0-9]{10}$/.test(e)?(10-_i(e.slice(0,9)).reverse().reduce((e,t,n)=>e+(n%2==0?t*2%10+Math.floor(t*2/10):t),0)%10)%10===Number(e[9]):!1}},{rule:`R050`,severity:`fatal`,scheme:`0151`,text:`An Australian business number (scheme 0151) has 11 digits and a valid checksum.`,ok:e=>/^[0-9]{11}$/.test(e)&&function(e){let t=[10,1,3,5,7,9,11,13,15,17,19];return _i(e).reduce((e,n,r)=>e+(r===0?n-1:n)*(t[r]??0),0)%89==0}(e)},{rule:`R054`,severity:`fatal`,scheme:`0106`,text:`A Dutch chamber of commerce number (scheme 0106) has 8 digits.`,ok:e=>/^[0-9]{8}$/.test(e)},{rule:`R055`,severity:`fatal`,scheme:`0190`,text:`A Dutch organisation identification number (scheme 0190) has 20 digits.`,ok:e=>/^[0-9]{20}$/.test(e)},{rule:`R056-1`,severity:`fatal`,scheme:`9944`,text:`A Dutch VAT number (scheme 9944) is NL, 9 digits, B and 2 digits.`,ok:e=>/^NL[0-9]{9}B[0-9]{2}$/.test(e)},{rule:`R056-2`,severity:`fatal`,vatPrefix:`NL`,text:`A Dutch VAT number of a tax registration is NL, 9 digits, B and 2 digits.`,ok:e=>/^NL[0-9]{9}B[0-9]{2}$/.test(e)},{rule:`R057`,severity:`fatal`,scheme:`0217`,text:`A Dutch chamber of commerce establishment number (scheme 0217) has 12 digits.`,ok:e=>/^[0-9]{12}$/.test(e)},{rule:`R058`,severity:`warning`,vatPrefix:`LU`,text:`A Luxembourg VAT number is LU and 8 digits with valid check digits.`,ok:e=>/^LU[0-9]{8}$/.test(e.toUpperCase())&&Ci(e)},{rule:`R059`,severity:`warning`,scheme:`0240`,text:`A Luxembourg register number of a legal person (scheme 0240) has 11 digits, a type from 20 to 99 and a valid check digit.`,ok:function(e){if(!/^[0-9]{11}$/.test(e))return!1;let t=Number(e.slice(4,6));if(t<20)return!1;let n=_i(e),r=[5,4,3,2,7,6,5,4,3,2].reduce((e,t,r)=>e+t*(n[r]??0),0)%11,i=r===0?0:11-r,a=r===0?1:r===1?0:12-r;return n[10]===i||t===24&&n[10]===a}}],Ti={CL001:`The media type of an attached file must be one Peppol allows (PDF, PNG, JPEG, CSV, XLSX, ODS).`,CL002:`The reason code of a discount must be on the Peppol list (a part of UNCL 5189).`,CL003:`The reason code of a charge must be on the list (UNCL 7161).`,CL006:`The code that says when VAT becomes due (InvoicePeriod/DescriptionCode) must be 3, 35 or 432.`,CL007:`Every amount needs a currency code from ISO 4217 (the currencyID attribute).`,CL008:`The scheme of an electronic address must be on the Peppol list of address schemes.`},Ei=`cac:AccountingSupplierParty/cac:Party`,ea=`cac:AccountingCustomerParty/cac:Party`,ta=[[`01`,`cac:ContractDocumentReference/cbc:ID`],[`02`,`cac:ReceiptDocumentReference/cbc:ID`],[`03`,`cac:DespatchDocumentReference/cbc:ID`],[`05`,`cac:PaymentTerms/cbc:Note`],[`08`,`cac:InvoicePeriod`],[`09`,`${Ei}/cac:PartyLegalEntity/cbc:RegistrationName`],[`10`,`${Ei}/cac:PartyName/cbc:Name`],[`11`,`${Ei}/cac:PartyLegalEntity/cbc:CompanyID`],[`14`,`${Ei}/cac:PartyLegalEntity/cbc:CompanyLegalForm`],[`15`,`${ea}/cac:PartyLegalEntity/cbc:RegistrationName`],[`16`,`${ea}/cac:PartyIdentification/cbc:ID`],[`17`,`${ea}/cac:PartyLegalEntity/cbc:CompanyID`],[`24`,`cac:Delivery`],[`39`,`cac:ProjectReference/cbc:ID`],[`40`,`${ea}/cac:PartyName/cbc:Name`],[`45`,`cac:PaymentMeans/cbc:PaymentDueDate`],[`49`,`cac:InvoicePeriod/cbc:DescriptionCode`],[`54`,`cac:PaymentMeans/cac:CardAccount`],[`55`,`cac:PaymentMeans/cac:PaymentMandate`],[`56`,`cac:OriginatorDocumentReference/cbc:ID`]],na={InvoiceLine:[[`34`,`cbc:Note`],[`35`,`cac:OrderLineReference/cbc:LineID`],[`36`,`cac:InvoicePeriod`],[`37`,`cac:Price/cac:AllowanceCharge/cbc:Amount`],[`50`,`cac:Item/cbc:Description`],[`52`,`cac:DocumentReference`]],PaymentMeans:[[`26`,`cbc:PaymentID`],[`27`,`cbc:PaymentMeansCode`],[`28`,`cac:PaymentMandate/cbc:ID`]],TaxRepresentativeParty:[[`22`,`cac:PartyName/cbc:Name`],[`23`,`cac:PartyTaxScheme/cbc:CompanyID`]],TaxSubtotal:[[`32`,`cac:TaxCategory/cbc:TaxExemptionReason`]],AdditionalDocumentReference:[[`33`,`cbc:DocumentDescription`]],BillingReference:[[`06`,`cac:InvoiceDocumentReference`]]},ra=e=>e.replace(/c[ab]c:/g,``),ia={...Object.fromEntries(ta.map(([e,t])=>[`UBL-SR-${e}`,`${ra(t)} may occur only once in the document.`])),...Object.fromEntries(Object.entries(na).flatMap(([e,t])=>t.map(([t,n])=>[`UBL-SR-${t}`,`${ra(n)} may occur only once in ${e===`InvoiceLine`?`an invoice line`:`one ${e}`}.`]))),"UBL-SR-04":`Only one invoiced object identifier (an additional document reference with type code 130) is allowed.`,"UBL-SR-07":`A billing reference needs the number of the preceding invoice (InvoiceDocumentReference/ID).`,"UBL-SR-12":`The seller may have only one VAT identifier.`,"UBL-SR-13":`The seller may have only one tax registration identifier that is not a VAT identifier.`,"UBL-SR-18":`The buyer may have only one VAT identifier.`,"UBL-SR-19":`The payee needs exactly one name, and it must differ from the name of the seller.`,"UBL-SR-20":`The payee may have only one identifier (besides a SEPA creditor identifier), and the payee name must be given and differ from the name of the seller.`,"UBL-SR-21":`The payee may have only one legal registration identifier, and the payee name must be given and differ from the name of the seller.`,"UBL-SR-25":`A delivery party needs exactly one name.`,"UBL-SR-29":`Only one SEPA creditor identifier is allowed in the document.`,"UBL-SR-30":`A discount may have only one reason text.`,"UBL-SR-31":`A charge may have only one reason text.`,"UBL-SR-42":`The seller may have at most two tax registrations (PartyTaxScheme).`,"UBL-SR-43":`An additional document reference may carry a scheme identifier only when it is the invoiced object (type code 130), and a type code only when it is 130 (or 50 in a credit note).`,"UBL-SR-44":`All payment references (PaymentID) in the document must be the same.`,"UBL-SR-46":`The text for the payment means may be given only once.`,"UBL-SR-47":`All payment means in the document must have the same code.`,"UBL-SR-48":`An invoice line needs exactly one VAT category (Item/ClassifiedTaxCategory).`,"UBL-SR-51":`An address may have only one third address line (AddressLine).`,"UBL-SR-53":`A tax registration (PartyTaxScheme) needs both the identifier (CompanyID) and the scheme (TaxScheme/ID).`,"UBL-SR-57":`Seller, buyer, payee and tax representative may each have only one legal entity block (PartyLegalEntity).`,"UBL-SR-58":`A bank branch block (FinancialInstitutionBranch) needs exactly one identifier.`,"UBL-DT-01":`An amount may have at most two decimals (prices are the exception).`,"UBL-DT-06":`An attached file needs its media type (the mimeCode attribute).`,"UBL-DT-07":`An attached file needs its file name (the filename attribute).`,"UBL-CR-666":`The invoiced object reference (type code 130) must not carry an attachment.`,"UBL-CR-673":`The invoiced object reference (type code 130) must not carry a description.`},aa=[{id:`S`,code:`S`,rate:`positive`,ids:`seller`,reason:`forbidden`},{id:`Z`,code:`Z`,rate:`zero`,ids:`seller`,reason:`forbidden`},{id:`E`,code:`E`,rate:`zero`,ids:`seller`,reason:`required`},{id:`AE`,code:`AE`,rate:`zero`,ids:`seller-and-buyer`,reason:`required`},{id:`IC`,code:`K`,rate:`zero`,ids:`seller-and-buyer-vat`,reason:`required`},{id:`G`,code:`G`,rate:`zero`,ids:`seller-vat`,reason:`required`},{id:`O`,code:`O`,rate:`absent`,ids:`none`,reason:`required`}],oa={S:`Standard rated`,Z:`Zero rated`,E:`Exempt from VAT`,AE:`Reverse charge`,IC:`Intra-community supply`,G:`Export outside the EU`,O:`Not subject to VAT`},sa={"BR-01":`The invoice needs a specification identifier (BT-24, CustomizationID).`,"BR-02":`The invoice needs an invoice number (BT-1).`,"BR-03":`The invoice needs an issue date (BT-2).`,"BR-04":`The invoice needs an invoice type code (BT-3).`,"BR-05":`The invoice needs a currency code (BT-5).`,"BR-06":`The seller's name is missing (BT-27, PartyLegalEntity/RegistrationName).`,"BR-07":`The buyer's name is missing (BT-44, PartyLegalEntity/RegistrationName).`,"BR-08":`The seller's postal address is missing (BG-5).`,"BR-09":`The seller's postal address needs a country code (BT-40).`,"BR-10":`The buyer's postal address is missing (BG-8).`,"BR-11":`The buyer's postal address needs a country code (BT-55).`,"BR-12":`The totals need the sum of line net amounts (BT-106, LineExtensionAmount).`,"BR-13":`The totals need the total without VAT (BT-109, TaxExclusiveAmount).`,"BR-14":`The totals need the total with VAT (BT-112, TaxInclusiveAmount).`,"BR-15":`The totals need the amount due for payment (BT-115, PayableAmount).`,"BR-16":`The invoice needs at least one line (BG-25).`,"BR-17":`A payee who is not the seller needs a name of its own (BT-59).`,"BR-18":`The seller's tax representative needs a name (BT-62).`,"BR-19":`The seller's tax representative needs a postal address (BG-12).`,"BR-20":`The tax representative's postal address needs a country code (BT-69).`,"BR-21":`Every line needs an identifier (BT-126).`,"BR-22":`Every line needs a quantity (BT-129).`,"BR-23":`Every line quantity needs a unit of measure code (BT-130).`,"BR-24":`Every line needs a net amount (BT-131).`,"BR-25":`Every line needs an item name (BT-153).`,"BR-26":`Every line needs an item net price (BT-146).`,"BR-27":`The item net price must not be negative (BT-146).`,"BR-28":`The item gross price must not be negative (BT-148).`,"BR-29":`The invoicing period must not end before it starts (BT-73, BT-74).`,"BR-30":`A line period must not end before it starts (BT-134, BT-135).`,"BR-31":`A document-level allowance needs an amount (BT-92).`,"BR-32":`A document-level allowance needs a VAT category code (BT-95).`,"BR-33":`A document-level allowance needs a reason or a reason code (BT-97, BT-98).`,"BR-36":`A document-level charge needs an amount (BT-99).`,"BR-37":`A document-level charge needs a VAT category code (BT-102).`,"BR-38":`A document-level charge needs a reason or a reason code (BT-104, BT-105).`,"BR-41":`A line allowance needs an amount (BT-136).`,"BR-42":`A line allowance needs a reason or a reason code (BT-139, BT-140).`,"BR-43":`A line charge needs an amount (BT-141).`,"BR-44":`A line charge needs a reason or a reason code (BT-144, BT-145).`,"BR-45":`Every VAT breakdown row needs a taxable amount (BT-116).`,"BR-46":`Every VAT breakdown row needs a tax amount (BT-117).`,"BR-47":`Every VAT breakdown row needs a VAT category code (BT-118).`,"BR-48":`Every VAT breakdown row needs a VAT rate (BT-119), unless the invoice is not subject to VAT.`,"BR-49":`Payment instructions need a payment means type code (BT-81).`,"BR-50":`A bank account for a credit transfer needs its identifier, usually the IBAN (BT-84).`,"BR-51":`A payment card number must be shortened to at most 10 characters (BT-87).`,"BR-52":`Every supporting document needs a reference (BT-122).`,"BR-53":`When a VAT accounting currency is given (BT-6), the VAT total in that currency is needed too (BT-111).`,"BR-54":`An item attribute needs both a name and a value (BT-160, BT-161).`,"BR-55":`A reference to an earlier invoice needs that invoice's number (BT-25).`,"BR-56":`The seller's tax representative needs a VAT identifier (BT-63).`,"BR-57":`A deliver-to address needs a country code (BT-80).`,"BR-61":`Payment by credit transfer (code 30 or 58) needs the account identifier (BT-84).`,"BR-62":`The seller's electronic address needs a scheme identifier (BT-34).`,"BR-63":`The buyer's electronic address needs a scheme identifier (BT-49).`,"BR-64":`An item standard identifier needs a scheme identifier (BT-157).`,"BR-65":`An item classification code needs a scheme identifier (BT-158).`,"BR-CO-03":`Give the VAT point date (BT-7) or the VAT point date code (BT-8), not both.`,"BR-CO-04":`Every line needs a VAT category code (BT-151).`,"BR-CO-09":`A VAT identifier must start with a country prefix such as LV (BT-31, BT-48, BT-63).`,"BR-CO-10":`The sum of line net amounts in the totals (BT-106) must equal the line net amounts added up (BT-131).`,"BR-CO-11":`The allowance total (BT-107) must equal the document-level allowances added up (BT-92).`,"BR-CO-12":`The charge total (BT-108) must equal the document-level charges added up (BT-99).`,"BR-CO-13":`The total without VAT (BT-109) must equal the line total minus allowances plus charges.`,"BR-CO-14":`The VAT total (BT-110) must equal the VAT breakdown rows added up (BT-117).`,"BR-CO-15":`The total with VAT (BT-112) must equal the total without VAT (BT-109) plus the VAT total (BT-110).`,"BR-CO-16":`The amount due (BT-115) must equal the total with VAT minus the paid amount plus the rounding amount.`,"BR-CO-17":`In a VAT breakdown row the tax amount (BT-117) must equal the taxable amount times the rate.`,"BR-CO-18":`The invoice needs at least one VAT breakdown row (BG-23).`,"BR-CO-19":`An invoicing period needs a start date, an end date or both (BT-73, BT-74).`,"BR-CO-20":`A line period needs a start date, an end date or both (BT-134, BT-135).`,"BR-CO-21":`A document-level allowance needs a reason, a reason code or both (BT-97, BT-98).`,"BR-CO-22":`A document-level charge needs a reason, a reason code or both (BT-104, BT-105).`,"BR-CO-23":`A line allowance needs a reason, a reason code or both (BT-139, BT-140).`,"BR-CO-24":`A line charge needs a reason, a reason code or both (BT-144, BT-145).`,"BR-CO-26":`The seller needs at least one identifier: seller identifier (BT-29), legal registration (BT-30) or VAT identifier (BT-31).`,"BR-CL-01":`The document type code must come from UNTDID 1001 (BT-3).`,"BR-CL-03":`Every amount needs a currencyID from ISO 4217.`,"BR-CL-04":`The invoice currency code must come from ISO 4217 (BT-5).`,"BR-CL-05":`The VAT accounting currency code must come from ISO 4217 (BT-6).`,"BR-CL-08":`When a note carries a three-character subject code between two # signs, the code must come from UNTDID 4451 (BT-21).`,"BR-CL-06":`The VAT point date code must come from UNTDID 2005 (BT-8).`,"BR-CL-07":`The scheme of an invoiced object identifier must come from UNTDID 1153 (BT-18).`,"BR-CL-10":`The scheme of a party identifier must come from the ISO 6523 ICD list.`,"BR-CL-11":`The scheme of a legal registration identifier must come from the ISO 6523 ICD list.`,"BR-CL-13":`The scheme of an item classification must come from UNTDID 7143 (BT-158).`,"BR-CL-14":`A country code must come from ISO 3166-1.`,"BR-CL-15":`The item country of origin must come from ISO 3166-1 (BT-159).`,"BR-CL-16":`The payment means code must come from UNTDID 4461 (BT-81).`,"BR-CL-17":`The VAT category code must be one of S, Z, E, AE, K, G, O, L, M or B.`,"BR-CL-18":`The VAT category code of a line must be one of S, Z, E, AE, K, G, O, L, M or B (BT-151).`,"BR-CL-19":`An allowance reason code must come from UNTDID 5189.`,"BR-CL-20":`A charge reason code must come from UNTDID 7161.`,"BR-CL-21":`The scheme of an item standard identifier must come from the ISO 6523 ICD list (BT-157).`,"BR-CL-22":`A VAT exemption reason code must come from the VATEX list (BT-121).`,"BR-CL-23":`A unit of measure code must come from UN/ECE Recommendation 20 or 21.`,"BR-CL-24":`An attached file must have one of the allowed MIME types.`,"BR-CL-25":`The scheme of an electronic address must come from the EAS list (BT-34, BT-49).`,"BR-CL-26":`The scheme of a delivery location identifier must come from the ISO 6523 ICD list (BT-71).`};for(let[e,t]of Object.entries({"01":`A document-level allowance amount (BT-92)`,"02":`A document-level allowance base amount (BT-93)`,"05":`A document-level charge amount (BT-99)`,"06":`A document-level charge base amount (BT-100)`,"09":`The sum of line net amounts (BT-106)`,10:`The allowance total (BT-107)`,11:`The charge total (BT-108)`,12:`The total without VAT (BT-109)`,13:`The VAT total (BT-110)`,14:`The total with VAT (BT-112)`,15:`The VAT total in the accounting currency (BT-111)`,16:`The paid amount (BT-113)`,17:`The rounding amount (BT-114)`,18:`The amount due (BT-115)`,19:`A VAT breakdown taxable amount (BT-116)`,20:`A VAT breakdown tax amount (BT-117)`,23:`A line net amount (BT-131)`,24:`A line allowance amount (BT-136)`,25:`A line allowance base amount (BT-137)`,27:`A line charge amount (BT-141)`,28:`A line charge base amount (BT-142)`}))sa[`BR-DEC-${e}`]=`${t} may have at most two decimals.`;var ca={seller:`the seller's VAT identifier, tax registration identifier or the tax representative's VAT identifier (BT-31, BT-32, BT-63)`,"seller-vat":`the seller's VAT identifier or the tax representative's VAT identifier (BT-31, BT-63)`,"seller-and-buyer":`the seller's VAT identifier (BT-31) and the buyer's VAT identifier or legal registration identifier (BT-48, BT-47)`,"seller-and-buyer-vat":`the seller's VAT identifier (BT-31) and the buyer's VAT identifier (BT-48)`,none:`that no VAT identifier is given for the seller, the tax representative or the buyer`},la={positive:`greater than zero`,zero:`zero`,absent:`left out`};for(let e of aa){let t=`"${oa[e.id]}" (${e.code})`,n=t=>`BR-${e.id}-${String(t).padStart(2,`0`)}`;sa[n(1)]=e.id===`S`?`VAT category ${t} must appear in the VAT breakdown when a line, allowance or charge uses it, and only then.`:`When VAT category ${t} is used, the VAT breakdown needs exactly one row for it.`;let r=[`An invoice line`,`A document-level allowance`,`A document-level charge`],i=[`a line`,`an allowance`,`a charge`];for(let a=0;a<3;a+=1)sa[n(2+a)]=`${r[a]} with VAT category ${t} requires ${ca[e.ids]}.`,sa[n(5+a)]=`On ${i[a]} with VAT category ${t} the VAT rate must be ${la[e.rate]}.`;sa[n(8)]=`VAT category ${t}: the taxable amount in the breakdown (BT-116) must equal lines plus charges minus allowances of that category${e.id===`S`?` and rate`:``}.`,sa[n(9)]=e.id===`S`?`VAT category ${t}: the tax amount in the breakdown (BT-117) must equal the taxable amount times the rate.`:`VAT category ${t}: the tax amount in the breakdown (BT-117) must be 0.`,sa[n(10)]=e.reason===`forbidden`?`A VAT breakdown row for ${t} must not carry an exemption reason (BT-120, BT-121).`:`A VAT breakdown row for ${t} needs an exemption reason text or code (BT-120, BT-121).`}sa[`BR-IC-11`]=`An intra-community supply needs the actual delivery date (BT-72) or the invoicing period (BG-14).`,sa[`BR-IC-12`]=`An intra-community supply needs the deliver-to country code (BT-80).`,sa[`BR-O-11`]=`An invoice with a "Not subject to VAT" breakdown row must not have other VAT categories in the breakdown.`,sa[`BR-O-12`]=`An invoice with a "Not subject to VAT" breakdown row must not have lines in other VAT categories.`,sa[`BR-O-13`]=`An invoice with a "Not subject to VAT" breakdown row must not have allowances in other VAT categories.`,sa[`BR-O-14`]=`An invoice with a "Not subject to VAT" breakdown row must not have charges in other VAT categories.`;var ua={R001:`The business process identifier is missing (BT-23, ProfileID).`,R002:`Only one note is allowed at document level (BT-22).`,R003:`A buyer reference (BT-10) or a purchase order reference (BT-13) is required.`,R004:`The specification identifier (BT-24) must start with the Peppol BIS Billing 3.0 value.`,R005:`The VAT accounting currency (BT-6) must differ from the invoice currency (BT-5).`,R007:`The business process identifier (BT-23) is not one that Peppol accepts.`,R008:`The document must not contain empty elements.`,R010:`The buyer's electronic address is missing (BT-49, EndpointID).`,R020:`The seller's electronic address is missing (BT-34, EndpointID).`,R040:`An allowance or charge amount must equal its base amount times its percentage.`,R041:`An allowance or charge with a percentage needs a base amount.`,R042:`An allowance or charge with a base amount needs a percentage.`,R043:`ChargeIndicator must be exactly 'true' or 'false'.`,R044:`A charge at price level is not allowed; only a discount is.`,R046:`The item net price must equal the gross price minus the price discount.`,R051:`Every amount must be in the invoice currency (BT-5); only the VAT total in the accounting currency may differ.`,R053:`Exactly one tax total with a VAT breakdown is allowed.`,R054:`A tax total without a breakdown is allowed only together with a VAT accounting currency, and then exactly once.`,R055:`The VAT totals in the invoice currency and in the accounting currency must have the same sign.`,R061:`Payment by direct debit (code 49 or 59) needs a mandate reference (BT-89).`,R100:`A line may reference only one invoiced object.`,R101:`A document reference on a line must have the type code 130 (invoiced object).`,R110:`A line period must not start before the invoicing period.`,R111:`A line period must not end after the invoicing period.`,R120:`The line net amount must equal quantity times (net price divided by base quantity), plus line charges, minus line allowances.`,R121:`The price base quantity must be greater than zero.`,R130:`The unit of the price base quantity must be the unit of the invoiced quantity.`,F001:`A date must be written as YYYY-MM-DD.`,P0100:`The invoice type code is not one that Peppol BIS Billing allows.`,P0101:`The credit note type code is not one that Peppol BIS Billing allows.`,P0112:`Invoice type codes 326 and 389 need a German seller and buyer; 384 needs both German or both Slovak.`,R080:`A credit note may hold only one project reference (an additional document reference with type code 50).`,P0104:`The exemption reason code VATEX-EU-G belongs to VAT category G (export outside the EU).`,P0105:`The exemption reason code VATEX-EU-O belongs to VAT category O (not subject to VAT).`,P0106:`The exemption reason code VATEX-EU-IC belongs to VAT category K (intra-community supply).`,P0107:`The exemption reason code VATEX-EU-AE belongs to VAT category AE (reverse charge).`,P0108:`The exemption reason code VATEX-EU-D belongs to VAT category E (exempt).`,P0109:`The exemption reason code VATEX-EU-F belongs to VAT category E (exempt).`,P0110:`The exemption reason code VATEX-EU-I belongs to VAT category E (exempt).`,P0111:`The exemption reason code VATEX-EU-J belongs to VAT category E (exempt).`},da={"IX-XML-01":[`fatal`,`The file is not well-formed XML, so nothing else could be checked.`],"IX-XML-02":[`fatal`,`The file was refused for safety before reading its content.`],"IX-DOC-01":[`fatal`,`The file is not a UBL 2.1 Invoice or CreditNote.`],"IX-STRUCT-01":[`fatal`,`A block that the UBL schema makes mandatory is missing.`],"IX-NUM-01":[`fatal`,`An amount, quantity or rate is not a plain number of at most 40 digits.`],"IX-RUN-01":[`fatal`,`The checker itself failed on this file. Treat the file as not checked.`],"IX-DATE-01":[`warning`,`The due date is earlier than the issue date.`],"IX-VAT-01":[`warning`,`The VAT amount differs from taxable amount times rate by more than rounding can explain. The standard tolerates this; a bookkeeper may not.`],"IX-VAT-02":[`warning`,`The invoice uses VAT category L (Canary Islands), M (Ceuta and Melilla) or B (Italian split payment). The 22 EN 16931 rules for these categories are not checked here.`],"IX-PAY-01":[`warning`,`The account number is written like an IBAN, but its check digits do not fit. A bank would refuse it: ask the seller for the right number.`],"IX-PAY-02":[`warning`,`The files of this seller in this batch do not all name the same bank account. That can be a second account, a mistake or a fraud attempt: confirm the account with the seller, by a phone number you already have, before paying.`],"IX-PAY-03":[`warning`,`This seller asks for payment to a bank account that is not among the ones you confirmed for this seller earlier. Confirm the change with the seller, by a phone number you already have, before paying.`],"IX-PAY-05":[`warning`,`The bank account is one you confirmed, but this invoice carries a name, VAT id or registration number that you did not confirm for that seller. Check who the invoice is really from before paying.`],"IX-PDF-01":[`warning`,`The XML file asks to pay to a bank account that its PDF copy does not show; the PDF shows another. A person reads the PDF and a program pays from the XML: ask the seller which account is right, by a phone number you already have.`],"IX-PDF-02":[`info`,`The amount due of the XML file is not written anywhere in the text of its PDF copy. Compare the two totals by eye.`],"IX-NAME-01":[`warning`,`The seller name has a letter of another alphabet inside a Latin word, or a character that is not drawn. Look-alike and hidden characters are a known way to make a forged name pass for a real one: compare the name with one you know.`],"IX-PAY-04":[`warning`,`The invoice names more than 20 different bank accounts. Only the first 20 are shown here and compared with other files: look at the file itself before paying.`],"IX-DUP-01":[`warning`,`The same seller and invoice number appear more than once in this batch.`],"IX-DUP-02":[`info`,`Another invoice in this batch has the same seller, issue date and amount due under a different number.`],"IX-ORD-01":[`warning`,`More is invoiced than was ordered.`],"IX-ORD-02":[`warning`,`More is invoiced than the delivery notes show as sent.`],"IX-ORD-03":[`warning`,`This costs more than in the order.`],"IX-ORD-04":[`info`,`This costs less than in the order.`],"IX-ORD-05":[`warning`,`The invoice asks for something that the order does not have.`],"IX-ORD-06":[`warning`,`A line cannot be compared with the order or the delivery note: they count in different units or currencies, or a number is missing. Nothing is converted here.`],"IX-ORD-07":[`warning`,`The documents do not say for certain what belongs together, so it was not compared. Pair the lines on the Match screen.`],"IX-ORD-08":[`warning`,`The order this invoice names is with another seller. Ask whoever placed the order before paying.`],"IX-ORD-09":[`warning`,`This invoice alone is within the order or the delivery note, but together with other invoices in this batch more is invoiced than that.`],"IX-ORD-10":[`warning`,`Part of this invoice was not compared: an order or a delivery note it names is not here, or the documents give nothing to compare an amount with.`]};for(let[e,t,n,r]of gi){let i=n===``?`the ${t} element`:n;ua[`R${e}`]=`Peppol allows exactly one ${r} in ${i}. It is missing or repeated.`}var fa=new Set([`BR-51`]),pa=new Map([...Object.entries({...sa,...ia}).map(([e,t])=>[e,{id:e,source:`EN16931`,severity:fa.has(e)?`warning`:`fatal`,text:t}]),...Object.entries({...ua,...Ti}).map(([e,t])=>{let n=`PEPPOL-EN16931-${e}`;return[n,{id:n,source:`PEPPOL`,severity:`fatal`,text:t}]}),...wi.map(e=>[`PEPPOL-COMMON-${e.rule}`,{id:`PEPPOL-COMMON-${e.rule}`,source:`PEPPOL`,severity:e.severity,text:e.text}]),...Object.entries(da).map(([e,[t,n]])=>[e,{id:e,source:`OWN`,severity:t,text:n}])]);function ma(e){let t=pa.get(e);if(!t)throw Error(`rule ${e} is not in the catalog`);return t}new Set(`71 80 82 84 102 218 219 326 331 380 382 383 384 386 388 389 393 395 553 575 623 780 817 870 875 876 877`.split(` `)),new Set(`381 396 81 83 532`.split(` `)),B(`0.02`);var ha={fatal:0,warning:1,info:2};function ga(e,t,n,r=``){let i=ma(e);return{rule:e,source:i.source,severity:i.severity,message:i.text,detail:r,line:t,path:n}}var _a=new Set([`IX-ORD-07`,`IX-ORD-10`]);function va(e,t,n,r){let i=[...n].sort((e,t)=>ha[e.severity]-ha[t.severity]||Number(_a.has(e.rule))-Number(_a.has(t.rule))||e.line-t.line||e.rule.localeCompare(t.rule)),a={fatal:0,warning:0,info:0};for(let e of i)a[e.severity]+=1;return{kind:e,profile:t,findings:i,view:r,counts:a,verdict:a.fatal>0?`fail`:a.warning>0?`warnings`:`pass`}}var ya={ordered:`IX-ORD-01`,delivered:`IX-ORD-02`,higher:`IX-ORD-03`,lower:`IX-ORD-04`,unordered:`IX-ORD-05`,unlike:`IX-ORD-06`,together:`IX-ORD-09`},ba=`IX-ORD-07`,xa=`IX-ORD-08`,Sa=`IX-ORD-10`,Ca=3,wa=(e,t=60)=>e.length>t?`${e.slice(0,t)}…`:e,Ta=(e,t=Ca)=>e.slice(0,t).join(`, `)+(e.length>t?` and ${e.length-t} more`:``),Ea=(e,t,n)=>`${e} ${e===1?t:n}`,eo=e=>wa(e.trim(),20),to=(e,t)=>`${W(e.value)} ${t(eo(e.unit))}`.trim(),no=e=>{let t=e.vatId||e.registrationId||e.endpoint;return`${wa(e.name||e.tradingName)||`no name`}${t===``?``:` (${wa(t,40)})`}`};function ro(e,t,n){let r=K(e);return`${wa(e.price,45)} ${eo(e.priceCurrency||t)}`.trim()+(r?` per ${`${wa(r.quantity,45)} ${n(eo(r.unit))}`.trim()}`:``)}var io={invoice:`the invoice`,order:`the order`,despatch:`the delivery note`};function ao({what:e,side:t,here:n,there:r},i){let a=i(eo(n))===i(eo(r)),o=e=>{let[t,n]=[eo(e),i(eo(e))];return t===``?`no unit`:a&&n!==t?`${n} (${t})`:n};return e===`number`?r===``?`${io[t]} gives no quantity`:`${io[t]} has "${wa(r,45)}" where a number should be`:e===`currency`?`the price is in ${eo(n)||`no stated currency`} on the invoice, in ${eo(r)||`no stated currency`} in the order`:e===`price-unit`?`the price is for ${o(n)} on the invoice, for ${o(r)} in the order`:t===`invoice`?`the invoice counts one part in ${o(n)} and another in ${o(r)}`:`the invoice counts in ${o(n)}, ${io[t]} in ${o(r)}`}var oo={"no-price":`a price is missing`,extra:`one of the two lines has a charge or a discount of its own`,unit:`the price is for another unit than the quantity`},so=new WeakMap,co=new WeakMap,lo=e=>co.get(e)??null,uo=new WeakMap;function fo(e,t,n){let r=uo.get(t);if(r)return r;let i=[];if(uo.set(t,i),t.state===`credit`||t.named.length===0)return i;let a=e=>n[e].doc,o=e=>wa(a(e).number||n[e].name),s=e=>t.named.filter(t=>t.state===`here`&&t.kind===e).map(e=>e.file),c=Ta(s(`despatch`).map(o)),l=s(`order`).map(o),u=t=>{let n=e.lines[t];return`${wa(n.id,20)||t+1}${n.name===``?``:` (${wa(n.name)})`}`},d=e=>`${e.length===1?`line`:`lines`} ${Ta(e.map(u))}`,f=e=>e.order?`order ${o(e.order.file)}, `:``,p=t=>t.money===null?``:`${W(ve(t.money),2)} ${e.currency}`.trim(),m=e=>e.rounded?` (rounded)`:``,h=e=>`${W(e.quantity)} too many${e.money===null?``:`, ${p(e)} without VAT${m(e)}`}`,g=(e,t)=>e!==null&&t.invoiced!==null&&tn(e.unit)===tn(t.invoiced.unit),_=(t,n,r,i)=>{let o=d(n.lines),s=t.invoiced?to(t.invoiced,i):``;switch(n.kind){case`ordered`:{let e=g(t.delivered,t)?`, ${W(t.delivered.value)}${t.held?` so far`:``} on ${c}`:``;return`${f(t)}${o}: ${s} invoiced, ${W(t.ordered.value)} ordered${e}: ${h(n)}`}case`delivered`:{let e=t.notes.length===0?`not listed there`:`${W(t.delivered.value)} sent`;return`${c}, ${o}: ${s} invoiced, ${e}${g(t.ordered,t)?`, ${W(t.ordered.value)} ordered`:``}: ${h(n)}`}case`higher`:case`lower`:{let r=a(t.order.file),s=ro(r.lines[t.order.line],r.currency,i),c=e.lines[n.lines[0]],l=n.money===null?``:`: ${p(n)} ${n.kind===`higher`?`more`:`less`} without VAT${m(n)}`;if(n.due===null)return`${f(t)}${o}: ${ro(c,e.currency,i)} charged, ${s} agreed${l}`;let[u,d]=[wa(c.net,45),W(n.due,2)].map(t=>`${t} ${e.currency}`.trim());return`${f(t)}${o}: ${u} charged for ${to({value:z(c.quantity),unit:c.unit},i)}, ${d} at the agreed ${s}${l}`}case`unordered`:return`${o} ${n.lines.length===1?`is`:`are`} not in ${l.length===1?`order`:`orders`} ${Ta(l)}${n.money===null?``:`: ${p(n)} without VAT`}`;case`unlike`:return`${o}: ${n.unlike.map(e=>ao(e,i)).join(`; `)}`;case`together`:{let e=n.others.map(e=>wa(r(e))).join(`, `)+(n.otherCount>n.others.length?` and ${n.otherCount-n.others.length} more`:``);return`${n.limit===`ordered`?f(t):`${c}, `}${o}: ${s} here, ${W(H(n.most,n.quantity))} together with ${e}, ${W(n.most)} ${n.limit===`ordered`?`ordered`:`sent`}: ${h(n)}`}}},v=e=>[e.id,e.name,e.quantity,e.unit,e.price,e.priceCurrency,e.baseQuantity,e.baseUnit,`net`in e?e.net:``],y=e=>a(e).number||a(e).facts,[b,x]=[`order`,`despatch`].map(e=>Te(JSON.stringify(s(e).map(y).sort()))),S=new Map,C=e=>{let t=S.get(e);if(t)return t;let n=e=>Te(JSON.stringify(e)),r=e=>e?`${W(e.value)} ${e.unit}`:``,i=({file:e,line:t})=>JSON.stringify([y(e),v(a(e).lines[t])]),o={compared:n([e.order?i(e.order):b,e.by===`reader`,r(e.ordered),r(e.delivered),r(e.invoiced)]),sent:n([e.notes.length>0?e.notes.map(i).sort():e.delivered&&x,e.delivered&&e.held!==null])};return S.set(e,o),o},w=e=>e.kind===`unlike`?e.unlike.some(e=>e.side===`despatch`):e.kind!==`higher`&&e.kind!==`lower`,T=(t,n)=>{let{compared:r,sent:i}=C(t);return[n.kind,n.lines.map(t=>v(e.lines[t])),r,n.quantity&&W(n.quantity),n.money&&W(n.money),n.unlike,n.limit,n.most&&W(n.most),n.due&&W(n.due),n.parties,w(n)&&i]},E=e.lines.length,D=e=>`/Invoice/cac:InvoiceLine${E>1?`[${e+1}]`:``}`,O=e=>`${D(e.lines[0])}${e.kind===`unordered`?``:e.due?`/cbc:LineExtensionAmount`:e.kind===`higher`||e.kind===`lower`?`/cac:Price/cbc:PriceAmount`:`/cbc:InvoicedQuantity`}`,k=(e,t,n,r,a,o=null,s=null)=>{i.push({rule:e,line:t,path:n,tell:r,facts:a,about:o,money:s})};for(let n of t.rows)for(let t of n.differences)k(ya[t.kind],e.lines[t.lines[0]].fileLine,O(t),(e,r=rn)=>_(n,t,e,r)+(n.by===`reader`?`; paired by hand`:``),T(n,t),{row:n,difference:t},t.money);let{extra:A}=t,j=pi(e),M=`charges and discounts for the whole invoice${j===``?``:` (${wa(j)})`}`,N=t=>`${W(t,2)} ${e.currency}`.trim(),P=`${l.length===1?`order`:`orders`} ${Ta(l)}`;if(A?.beyond){let{money:e,agreed:t,beyond:n}=A,r=t.v===0n?`${M} are not in ${P}`:`${M}: ${N(e)} here, ${N(t)} in ${P}`;k(ya[yn(A)],0,`/Invoice/cac:AllowanceCharge`,()=>`${r}: ${N(ve(n))} ${n.v>0n?`more`:`less`} without VAT`,[W(e),W(t),j,b],`extras`,n)}let ee=t.rows.filter(e=>e.open!==null).flatMap(e=>e.lines),te=t.named.filter(e=>e.state===`several`);if(ee.length>0||t.loose.length>0||te.length>0){let n=t.loose.map(({at:e})=>a(e.file).lines[e.line]),r=e=>e.kind===`order`?`orders`:`delivery notes`,i=[...te.slice(0,Ca).map(e=>`${e.passed.length} different ${r(e)} with the number ${wa(e.number)} are here`),...ee.length>0?[`${Ea(ee.length,`line`,`lines`)} of the invoice without a certain partner in the order: ${Ta(ee.map(u))}`]:[],...n.length>0?[`${Ea(n.length,`line`,`lines`)} of the delivery notes without ${ee.length>0?`one`:`a certain partner`}: ${Ta(n.map(e=>wa(e.name||e.id)))}`]:[]];k(ba,0,`/Invoice/cac:OrderReference/cbc:ID`,()=>i.join(`; `),[ee.map(t=>e.lines[t].id),t.loose.map(({at:e},t)=>JSON.stringify([y(e.file),n[t].id,n[t].name,n[t].quantity,n[t].unit])).sort(),te.map(e=>e.passed.map(e=>a(e).facts).sort())])}let F=t.named.filter(e=>e.state===`missing`||e.state===`other`),ne=t.rows.filter(e=>e.unpriced!==null);if(t.state===`compared`&&(F.length>0||ne.length>0||A&&!A.beyond)){let n=t.rows.filter(e=>e.order===null&&e.open===null&&!e.unordered).flatMap(e=>e.lines),r=[];for(let e of[`order`,`despatch`]){let[t,i]=e===`order`?[`order`,`orders`]:[`delivery note`,`delivery notes`],a=t=>F.filter(n=>n.kind===e&&n.state===t).map(e=>wa(e.number)),[o,s]=[a(`missing`),a(`other`)],c=[...o.length>0?[`${o.length===1?t:i} ${Ta(o)} ${o.length===1?`is`:`are`} not here`]:[],...s.length>0?[`the ${s.length===1?t:i} ${Ta(s)} that ${s.length===1?`is here names`:`are here name`} other firms`]:[]];c.length!==0&&r.push(c.join(`, `)+(e===`order`&&n.length>0?`: ${d(n)} ${n.length===1?`was`:`were`} not compared with an order`:``))}A&&!A.beyond&&r.push(`${M} were not compared: ${A.money?`${N(A.money)} here`:`an amount is not a number`}${A.agreed&&A.agreed.v!==0n?`, ${N(A.agreed)} in the order`:``}`);for(let[e,t]of Object.entries(oo)){let n=ne.filter(t=>t.unpriced===e).flatMap(e=>e.lines);n.length>0&&r.push(`the amount of ${d(n)} was not compared: ${t}`)}k(Sa,0,`/Invoice/cac:OrderReference/cbc:ID`,()=>r.join(`; `),[F.map(e=>[e.kind,G(e.number),e.state]).sort(),[...n,...ne.flatMap(e=>e.lines)].map(t=>v(e.lines[t])),A&&[A.money&&W(A.money),A.agreed&&W(A.agreed),j],ne.map(e=>e.unpriced)])}if(t.otherSeller>=0){let{number:n,seller:r}=a(t.otherSeller);k(xa,0,`/Invoice/cac:OrderReference/cbc:ID`,()=>`order ${o(t.otherSeller)} is with ${no(r)}, this invoice is from ${no(e.seller)}`,[n,r,e.seller])}return i}function po(e,t,n,r){let i=so.get(t);if(i)return i;let a=[];so.set(t,a);let o=new Map;for(let r of fo(e,t,n)){let e=o.get(r.rule);e?e.push(r):o.set(r.rule,[r])}for(let[e,t]of o){let n=Te(JSON.stringify([e,t.map(e=>e.facts)])),i=Math.max(t.length-25,0);t.slice(0,25).forEach((t,o)=>{let{line:s,path:c,tell:l}=t,u=i>0&&o===24,d={...ga(e,s,c,l(r)+(u?`; ${i} more findings of this rule are not listed`:``)),basis:n};co.set(d,t),a.push(d)})}return a}var mo=e=>e.filter(e=>e.about!==null),ho=new WeakMap;function go(e,t){let n=ho.get(t);if(n!==void 0)return n;let r=t.about===null||t.about===`extras`?[]:t.about.difference.lines,i=Te(JSON.stringify([Cn(e),t.rule,r,t.facts]));return ho.set(t,i),i}var _o=(e,t,n)=>n.size===0?null:n.get(go(e,t))??null;function vo(e,t,n,r){if(r.size===0)return()=>null;let i=new Map(mo(fo(e,t,n)).map(e=>[e.about===null||e.about===`extras`?`extras`:e.about.difference,e]));return t=>{let n=i.get(t);return n?_o(e,n,r):null}}function yo(e,t,n){let r={accepted:{n:0,money:null},returned:{n:0,money:null},open:{n:0,money:null}};for(let i of t){let t=r[_o(e,i,n)??`open`];t.n+=1,i.money&&(t.money=t.money?xe(H(t.money,i.money)):i.money)}return r}var bo=new Set(Object.values(ya));function xo(e,t,n,r){let i=n.map(e=>_o(t,e,r));return i.includes(`returned`)?`returned`:!i.includes(`accepted`)||n.some((e,t)=>i[t]===null&&ma(e.rule).severity!==`info`)||e.some(e=>e.severity!==`info`&&!bo.has(e.rule))?null:`accepted`}var So=Uint32Array.from({length:256},(e,t)=>{let n=t;for(let e=0;e<8;e+=1)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0});function Co(e){let t=0xffffffff;for(let n of e)t=So[(t^n)&255]^t>>>8;return(t^0xffffffff)>>>0}var wo=e=>e.replace(/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g,`�`).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,``),To=e=>wo(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),Eo=32767,es=e=>To(wo(e).slice(0,Eo)).replace(/_(?=x[0-9A-Fa-f]{4}_)/g,`_x005F_`);function ts(e){let t=``;for(let n=e+1;n>0;n=Math.floor((n-1)/26))t=String.fromCharCode(65+(n-1)%26)+t;return t}var ns=e=>/^-?\d+(\.\d+)?$/.test(e)&&e.replace(/^-|\./g,``).replace(/^0+/,``).length<=15;function rs(e){let t=/^(\d{4})-(\d\d)-(\d\d)$/.exec(e);if(!t)return null;let n=Date.UTC(Number(t[1]),Number(t[2])-1,Number(t[3]));if(new Date(n).toISOString().slice(0,10)!==e)return null;let r=n/864e5+25569;return r>60&&r<2958466?r:null}function is(e,t){if(typeof e!=`string`&&`number`in e&&ns(e.number))return`<c r="${t}" s="2"><v>${e.number}</v></c>`;if(typeof e!=`string`&&`day`in e){let n=rs(e.day);if(n!==null)return`<c r="${t}" s="3"><v>${n}</v></c>`}let n=typeof e==`string`?e:`number`in e?e.number:e.day;return n===``?``:`<c r="${t}" s="4" t="inlineStr"><is><t xml:space="preserve">${es(n)}</t></is></c>`}var as=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`,os=`http://schemas.openxmlformats.org/spreadsheetml/2006/main`,ss=`http://schemas.openxmlformats.org/officeDocument/2006/relationships`,cs=`http://schemas.openxmlformats.org/package/2006`;function ls(e){let t=`${ts(e.columns.length-1)}${e.rows.length+1}`,n=e.columns.map((e,t)=>`<c r="${ts(t)}1" s="1" t="inlineStr"><is><t>${es(e.title)}</t></is></c>`).join(``),r=e.rows.map((e,t)=>`<row r="${t+2}">${e.map((e,n)=>is(e,`${ts(n)}${t+2}`)).join(``)}</row>`).join(``);return`${as}<worksheet xmlns="${os}"><dimension ref="A1:${t}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${e.columns.map((e,t)=>`<col min="${t+1}" max="${t+1}" width="${e.width}" customWidth="1"/>`).join(``)}</cols><sheetData><row r="1">${n}</row>${r}</sheetData><autoFilter ref="A1:${t}"/></worksheet>`}var us=`${as}<styleSheet xmlns="${os}"><numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0.00####"/><numFmt numFmtId="165" formatCode="yyyy\\-mm\\-dd"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Arial"/><family val="2"/></font><font><b/><sz val="11"/><name val="Arial"/><family val="2"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE4D8FF"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;function ds(e){let t=e.map(e=>e.name.replace(/[[\]:*?/\\]/g,` `).slice(0,31));return fs([[`[Content_Types].xml`,`${as}<Types xmlns="${cs}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${e.map((e,t)=>`<Override PartName="/xl/worksheets/sheet${t+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join(``)}</Types>`],[`_rels/.rels`,`${as}<Relationships xmlns="${cs}/relationships"><Relationship Id="rId1" Type="${ss}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],[`xl/workbook.xml`,`${as}<workbook xmlns="${os}" xmlns:r="${ss}"><sheets>${t.map((e,t)=>`<sheet name="${To(e)}" sheetId="${t+1}" r:id="rId${t+1}"/>`).join(``)}</sheets><definedNames>${e.map((e,n)=>`<definedName name="_xlnm._FilterDatabase" localSheetId="${n}" hidden="1">'${To(t[n].replace(/'/g,`''`))}'!$A$1:$${ts(e.columns.length-1)}$${e.rows.length+1}</definedName>`).join(``)}</definedNames></workbook>`],[`xl/_rels/workbook.xml.rels`,`${as}<Relationships xmlns="${cs}/relationships">${e.map((e,t)=>`<Relationship Id="rId${t+1}" Type="${ss}/worksheet" Target="worksheets/sheet${t+1}.xml"/>`).join(``)}<Relationship Id="rId${e.length+1}" Type="${ss}/styles" Target="styles.xml"/></Relationships>`],[`xl/styles.xml`,us],...e.map((e,t)=>[`xl/worksheets/sheet${t+1}.xml`,ls(e)])])}function fs(e){let t=new TextEncoder,n=e.map(([e,n])=>{let r=t.encode(n);return{name:t.encode(e),data:r,crc:Co(r)}}),r=n.reduce((e,t)=>e+76+2*t.name.length+t.data.length,22),i=new Uint8Array(r),a=new DataView(i.buffer),o=0,s=e=>{a.setUint16(o,e,!0),o+=2},c=e=>{a.setUint32(o,e,!0),o+=4},l=e=>{i.set(e,o),o+=e.length},u=e=>{s(20),s(2048),s(0),s(0),s(33),c(e.crc),c(e.data.length),c(e.data.length),s(e.name.length),s(0)},d=n.map(e=>{let t=o;return c(67324752),u(e),l(e.name),l(e.data),t}),f=o;n.forEach((e,t)=>{c(33639248),s(20),u(e),s(0),s(0),s(0),c(0),c(d[t]),l(e.name)});let p=o-f;return c(0x6054b50),s(0),s(0),s(n.length),s(n.length),c(p),c(f),s(0),i}function ps(e){let t=String(e);return(/^["'\s]*[=+\-@]/.test(t)||/^[\t\r]/.test(t))&&(t=`'${t}`),t=t.replace(/([;,\t\r\n](?:(?![\t\r\n])["'\s])*)([=+\-@])/g,`$1'$2`),`"${t.replace(/"/g,`""`)}"`}var ms=[`file`,`invoice number`,`seller`,`verdict`,`rule`,`source`,`severity`,`line`,`message`,`detail`];function hs(e,t=[],n){let r=[n?[...ms,`decision`,`decided on`]:ms];for(let t of e.items){let{name:e,result:i}=t,a=i.view?.number??``,o=i.view?.seller.name??``,s=n?.(t),c=n?[s?.choice??``,s?.day??``]:[];i.findings.length===0&&r.push([e,a,o,i.verdict,``,``,``,``,``,``,...c]);for(let t of i.findings)r.push([e,a,o,i.verdict,t.rule,t.source,t.severity,t.line,t.message,t.detail,...c])}for(let e of t)r.push([e,``,``,`not checked`,``,``,``,``,``,``,...n?[``,``]:[]]);return r.map(e=>e.map(ps).join(`,`)).join(`\r
`)+`\r
`}function gs(e){return/^-?\d{1,15}(\.\d{1,6})?$/.test(e)?`"${e}"`:ps(e)}var _s=[`Invoice number`,`Seller`,`Seller VAT number`,`Issue date`,`Due date`,`Currency`,`Net amount`,`VAT amount`,`Total with VAT`,`Amount to pay`,`Bank account`,`File`,`Check result`];function vs(e){return e?{who:[e.number,e.seller.name,e.seller.vatId,e.issueDate,e.dueDate,e.currency],amounts:[e.totals.taxExclusive,e.totals.tax,e.totals.taxInclusive,e.totals.payable],account:[e.payment.account,...e.payment.moreAccounts].filter(e=>e!==``).join(` `)}:{who:[``,``,``,``,``,``],amounts:[``,``,``,``],account:``}}var ys=[[`File`,30],[`Invoice number`,18],[`Seller`,32],[`Line`,8],[`Item`,36],[`Order`,18],[`Order line`,11],[`Delivery note`,18],[`Ordered`,11],[`Delivered`,11],[`Invoiced`,11],[`Unit`,8],[`Price agreed`,13],[`Price charged`,13],[`Currency`,10],[`Difference without VAT`,21],[`Result`,40],[`Your answer`,24],[`Paired by`,13]];function bs(e,t){if(t.items.length===0)return[];let n=e=>e.map(([e,t])=>({title:e,width:t})),r=e.flatMap(({item:e,match:n})=>{let r=e.result.view;return!r||n?.state!==`compared`?[]:fi(r,n,t.files,vo(r,n,t.files,t.settled??new Map)).map(t=>[e.name,r.number,r.seller.name,t.lines,t.item,t.order,t.orderLine,t.notes,{number:t.ordered},{number:t.delivered},{number:t.invoiced},t.unit,{number:t.agreed},{number:t.charged},t.currency,{number:t.difference},t.result,t.answer,t.by])});return[{name:`Order comparison`,columns:n(ys),rows:r},{name:`Orders and notes`,columns:n([[`File`,30],[`Document`,14],[`Number`,18],[`Compared with`,40],[`Remark`,48]]),rows:t.items.map(e=>[e.name,e.kind?ci[e.kind]:`unreadable`,e.number,e.invoices.join(`, `),mi(e)])}]}function xs(e,t=[],n,r={files:[],items:[]}){let i=[18,32,18,12,12,10,14,14,14,14,28,30,13],a=e.map(({item:e,standing:t})=>{let{who:r,amounts:i,account:a}=vs(e.result.view),o=n?.(e),[s,c,l,u,d,f]=r;return[s,c,l,{day:u},{day:d},f,...i.map(e=>({number:e})),a,e.name,e.result.verdict,t,o?.choice??``,{day:o?.day??``},e.result.view?.kind.replace(`-`,` `)??``]});for(let e of t)a.push([``,``,``,``,``,``,``,``,``,``,``,e,`not checked`,`pending`,``,``,``]);let o=e.flatMap(({item:e})=>e.result.findings.map(t=>[e.name,e.result.view?.number??``,e.result.view?.seller.name??``,t.rule,t.source,t.severity,String(t.line),t.message,t.detail]));return ds([{name:`Invoices`,columns:[..._s.map((e,t)=>({title:e,width:i[t]??14})),{title:`State`,width:14},{title:`Decision`,width:14},{title:`Decided on`,width:12},{title:`Type`,width:12}],rows:a},{name:`Findings`,columns:[[`File`,30],[`Invoice number`,18],[`Seller`,32],[`Rule`,22],[`Source`,12],[`Severity`,11],[`Line`,8],[`Message`,80],[`Detail`,50]].map(([e,t])=>({title:String(e),width:Number(t)})),rows:o},...bs(e,r)])}function Ss(e,t=[],n){let r=e=>e.map(ps).join(`,`),i=[r(n?[..._s,`Decision`,`Decided on`]:_s)];for(let t of e.items){let e=t.result.view,a=n?.(t),o=n?[a?.choice??``,a?.day??``]:[],{who:s,amounts:c,account:l}=vs(e);i.push([r(s),c.map(gs).join(`,`),r([l,t.name,t.result.verdict,...o])].join(`,`))}for(let e of t)i.push(r([``,``,``,``,``,``,``,``,``,``,``,e,`not checked`,...n?[``,``]:[]]));return i.join(`\r
`)+`\r
`}function Cs(e,t,n=[],r){return JSON.stringify({tool:`invoice-intelligence`,version:d,checkedAt:t,note:`A clean result means the implemented rules found nothing. It is not a certificate of compliance.`,totals:{...e.totals,notChecked:n.length},notChecked:[...n],files:e.items.map(e=>({item:e,name:e.name,result:e.result})).map(({item:e,name:t,result:n})=>({file:t,kind:n.kind,profile:n.profile,verdict:n.verdict,counts:n.counts,number:n.view?.number??null,seller:n.view?.seller.name??null,payable:n.view?.totals.payable??null,currency:n.view?.currency??null,...r?{decision:r(e)}:{},findings:n.findings.map(({basis:e,...t})=>t)})),...e.trade.length>0?{documents:e.trade.map(({name:e,invoices:t,kind:n,number:r,alone:i,problem:a})=>({file:e,kind:n,number:r,comparedWith:t,alone:i,problem:a}))}:{}},null,2)}var ws={checkAgainst:`Проверять по`,profilePeppol:`Peppol BIS Billing 3.0`,profileEn:`только EN 16931`,language:`Язык`,dropTitle:`Перетащите сюда XML-файлы счетов`,dropText:`Счета и кредит-ноты в формате UBL 2.1, до 5 МБ каждый. Перетащить можно в любое место страницы, вместе с PDF-копиями, если они есть.`,chooseFiles:`Выбрать файлы`,loadSamples:`Загрузить примеры счетов ({n})`,samplesHint:`Компании в примерах выдуманы. В большинство примеров намеренно вставлена одна ошибка.`,factLocalTitle:`Ваши файлы остаются на этом компьютере`,factLocalText:`Они читаются внутри этой вкладки браузера. У страницы нет сервера, куда их можно отправить.`,factRulesTitle:`Правил: {n}`,factRulesText:`{en} из европейского стандарта EN 16931, {peppol} из Peppol BIS Billing 3.0 и {own} собственных проверок, например поиск повторов в одной пачке.`,factLimitTitle:`Это не сертификат`,factLimitText:`Чистый результат означает только, что эти правила ничего не нашли. Он не заменяет официальный валидатор и вашего бухгалтера.`,addFiles:`Добавить файлы`,clearList:`Очистить список`,report:`Отчёт по всем файлам`,exportCsv:`Сохранить как CSV`,exportJson:`Сохранить как JSON`,filterLabel:`Показать`,filterAll:`Все`,filterFail:`Ошибки`,filterWarn:`Предупреждения`,filterPass:`Без замечаний`,files_one:`{n} файл`,files_many:`{n} файлов`,errors_one:`{n} ошибка`,errors_many:`{n} ошибок`,warnings_one:`{n} предупреждение`,warnings_many:`{n} предупреждений`,notes_one:`{n} примечание`,notes_many:`{n} примечаний`,listLabel:`Проверенные файлы`,checking:`Проверка: {done} из {total}`,stopCheck:`Остановить`,stoppedCount:`Не проверено: {n}`,checkRest:`Проверить их`,rowWaiting:`ждёт проверки`,rowStopped:`не проверен`,waitingTitle:`Ждёт проверки`,waitingText:`Файлы проверяются по одному, в фоне. До этого файла очередь ещё не дошла.`,stoppedTitle:`Не проверен`,stoppedText:`Вы остановили проверку, пока этот файл не был готов. О нём ничего не известно: с ним может быть всё в порядке, а может и нет.`,checkNow:`Проверить сейчас`,emptyFilter:`Нет файлов, подходящих под этот фильтр.`,stampPass:`ЧИСТО`,stampWarn:`ПРЕДУПРЕЖДЕНИЯ`,stampFail:`ОШИБКИ`,stampUnreadable:`НЕ ПРОЧИТАН`,verdictPass:`без замечаний`,verdictWarn:`предупреждения`,verdictFail:`ошибки`,invoice:`Счёт`,creditNote:`Кредит-нота`,noNumber:`(без номера)`,unreadableTitle:`Не читается как счёт`,remove:`Убрать из списка`,findings:`Замечания`,noFindings:`Правила этого профиля ничего не нашли в этом файле.`,sevFatal:`Ошибка`,sevWarning:`Предупреждение`,sevInfo:`Примечание`,sourceOwn:`Собственная проверка`,lineInFile:`Строка {n} файла`,wholeDocument:`О документе в целом`,showOnInvoice:`Показать замечание {n} на счёте`,markLabel:`Замечание {n}: {rule}`,rulesInEnglish:`Пояснения к правилам в этой версии даны на английском языке.`,asWritten:`Значения показаны так, как они записаны в файле. Здесь ничего не пересчитывается.`,seller:`Продавец`,buyer:`Покупатель`,vatNumber:`Номер плательщика НДС`,regNumber:`Регистрационный номер`,endpoint:`Электронный адрес`,number:`Номер`,issueDate:`Дата выписки`,dueDate:`Срок оплаты`,currency:`Валюта`,typeCode:`Код типа документа`,reference:`Ссылка покупателя или заказ`,lines:`Строки`,rowsShown:`Показано: {shown} из {total} строк, первые и все строки с замечаниями.`,showAllRows:`Показать все`,andMore:`и ещё {n}`,findingsShown:`Показано: первые {shown} из {total} замечаний.`,colNo:`№`,colItem:`Товар или услуга`,colQty:`Количество`,colPrice:`Цена за единицу`,colVat:`НДС`,colNet:`Сумма без НДС`,per:`за {n}`,discount:`Скидка`,charge:`Надбавка`,docAllowances:`Скидки и надбавки на весь счёт`,colAmount:`Сумма`,colReason:`Причина`,vatBreakdown:`НДС по ставкам`,colCategory:`Категория`,colRate:`Ставка`,colTaxable:`Налогооблагаемая сумма`,colVatAmount:`Сумма НДС`,totals:`Итоги`,totLineNet:`Сумма строк`,totAllowances:`Скидки`,totCharges:`Надбавки`,totExclusive:`Итог без НДС`,totTax:`НДС`,totInclusive:`Итог с НДС`,totPrepaid:`Оплачено заранее`,totRounding:`Округление`,totPayable:`Сумма к оплате`,payment:`Оплата`,payAccount:`Банковский счёт`,payAccountAlso:`Другой банковский счёт`,payAccountsOmitted:`Другие банковские счета`,accountsOmitted:`ещё {n} в файле, здесь не показаны`,acctUnknown:`Для этого продавца пока не подтверждены банковские реквизиты.`,acctConfirm:`Эти реквизиты верны: запомнить`,acctConfirmed:`Подтверждено вами для этого продавца (с {since}).`,acctChanged:`Этих реквизитов нет среди тех, что вы подтвердили для этого продавца.`,acctConfirmToo:`Эти тоже верны: запомнить`,acctIdentity:`Реквизиты из числа подтверждённых, но это имя или номер не совпадает с тем, что вы подтверждали: {ids}.`,acctSameSeller:`Это тот же продавец: запомнить`,acctAlsoNew:`В этом счёте также новое: {ids}.`,acctListedAs:`В вашем списке записан как: {names}.`,acctHow:`Сначала спросите продавца по номеру телефона, который у вас уже был. Список хранится только в этом браузере.`,acctFull:`В списке нет места: не больше 20 реквизитов на одного продавца и 2000 продавцов. Сначала удалите одну запись.`,sellersTitle:`Продавцы с подтверждёнными реквизитами: {n}`,sellersAbout:`Ваш собственный список. Откройте счёт и подтвердите его банковские реквизиты. Если позже придёт счёт этого продавца с другими реквизитами, вы получите предупреждение. Список хранится только в этом браузере, ничего не отправляется.`,sellersEmpty:`Пока ничего не подтверждено.`,sellerSince:`с {since}`,sellerForget:`Забыть`,sellerForgetLabel:`Забыть: {name}`,sellersForgetAll:`Забыть всех`,sellersForgetSure:`Точно забыть всех ({n})?`,sellersSave:`Сохранить список`,sellersLoad:`Загрузить список`,sellersLoaded:`Список загружен.`,sellersSkipped:`Пропущено записей неверного вида: {n}.`,sellersUnreadable:`Этот файл не является списком, сохранённым на этой странице.`,sellersNotStored:`Этот браузер не позволяет странице хранить список: он пропадёт, когда вы закроете страницу. Сохраните его в файл.`,sellersCorrupt:`Список, хранившийся в этом браузере, не удалось прочитать, и он не использован.`,noteTitle:`Сообщение продавцу`,noteCopy:`Скопировать сообщение`,noteCopied:`Скопировано.`,noteCopyFailed:`Текст выделен: скопируйте его сочетанием Ctrl+C или ⌘C.`,noteLeftOut:`В сообщение не вошло ({n}): то, что найдено о банковских реквизитах, личности продавца, повторах и о том, что ещё неясно с заказом. Это нужно вам, а не отправителю. О смене реквизитов спрашивайте по телефону, а не ответом на этот счёт.`,noteSubjectErrors:`Счёт {number} от {date}: просим исправить и отправить заново`,noteSubjectWarnings:`Счёт {number} от {date}: просим посмотреть`,noteHello:`Здравствуйте!`,noteIntro:`мы проверили ваш электронный счёт {number} (выписан {date}, файл {file}) по правилам {standard}.`,noteErrorsLead:`Принять его в таком виде мы не можем. Нужно исправить ({n}):`,noteWarningsLead:`Просим также посмотреть ({n}):`,noteOnlyWarningsLead:`Ошибок в нём нет, но просим посмотреть ({n}):`,noteLine:`строка {n} файла`,noteSubjectOrder:`Счёт {number} от {date}: отличается от заказа`,noteIntroOrder:`мы сравнили ваш счёт {number} (выписан {date}, файл {file}) с документами по заказу.`,noteOrderLead:`При сравнении с документами по заказу не сходится ({n}):`,noteOrderAsk:`Просим исправить счёт или сообщить, о чём договорились иначе.`,noteFooter:`Этот список составлен автоматической проверкой (Invoice Intelligence {version}). Это не официальная проверка.`,exportList:`Сохранить список счетов`,exportListHint:`В списке одна строка на счёт (номер, продавец, даты, суммы, банковский счёт), чтобы сверить его со списком из вашей бухгалтерской программы.`,caseOpen:`Открыть пример`,caseTotalTitle:`Итог, который не сходится`,caseTotalText:`Итог с НДС не равен сумме строк.`,caseTotalNote:`В счёте указан один итог, а строки и НДС дают другой. Оба числа есть в замечании, а отметка на счёте показывает место.`,caseTwiceTitle:`Один и тот же счёт, присланный дважды`,caseTwiceText:`Два файла, один номер счёта. Оплатить оба значит заплатить дважды.`,caseTwiceNote:`У этих двух файлов один и тот же номер счёта от одного продавца. В замечании назван другой файл.`,caseAccountTitle:`Другой банковский счёт`,caseAccountText:`Два счёта одного продавца просят платить на разные банковские реквизиты.`,caseAccountNote:`Два счёта одного продавца называют разные банковские реквизиты. Страница не может знать, какие из них верные, поэтому отмечает оба, пока вы не подтвердите одни. Спросите продавца по телефону, а не ответом на счёт.`,caseHostileTitle:`Файл, который тянется за свои пределы`,caseHostileText:`XML-файл может пытаться подтянуть другие файлы с вашего компьютера. Этот файл отклонён ещё до чтения.`,caseHostileNote:`В этом файле есть объявление DOCTYPE: с него начинаются такие атаки. Файл отклонён до чтения содержимого, и ничего из него не показано.`,caseShown:`Что показывает этот пример`,pdfDemoText:`Счёт часто приходит дважды: XML-файлом для программы и PDF для человека. Страница читает оба и сопоставляет их.`,pdfDemoOpen:`Открыть PDF с другими банковскими реквизитами`,pdfDemoNote:`В XML-файле этого счёта указаны одни банковские реквизиты, а в его PDF-копии другие. Человек читает PDF, а программа платит по XML. В замечании названы оба варианта.`,pdfTitle:`PDF-файлы: {n}`,pdfAbout:`PDF читается на этом компьютере. Если внутри него электронный счёт, проверяется он. Если нет, его текст сопоставляется с XML того же счёта: банковские реквизиты и сумма к оплате.`,pdfInvoice:`внутри электронный счёт ({attachment}): проверен как строка списка. Страницы PDF с ним не сравнивались.`,heroTitle:`Проверяйте входящие счета до оплаты`,heroText:`Поставщик присылает электронный счёт XML-файлом для вашей бухгалтерской программы, часто с PDF-копией для вас. Эта страница читает оба и показывает, какому счёту нужно ваше внимание: итог не сходится, один счёт пришёл дважды, товара больше, чем заказано, PDF просит платить на другие банковские реквизиты. Где проблема, чем она важна и что делать.`,tryDemo:`Попробовать демо`,tryDemoHint:`Двенадцать выдуманных файлов из почты за одну неделю, проверенных настоящими правилами. Около минуты.`,useOwn:`Взять свои файлы`,useOwnHint:`Счета и кредит-ноты UBL 2.1 в виде XML, до 5 МБ каждый, с PDF-копиями, заказами и накладными, если они есть. Или перетащите их в любое место страницы.`,howTitle:`Как это происходит`,how1Title:`Перетащите файлы`,how1Text:`XML-счета и их PDF-копии, как они пришли по почте, и свои заказы, если они есть файлами.`,how2Title:`Посмотрите, что требует внимания`,how2Text:`Каждый счёт либо чистый, либо с предупреждениями, либо с ошибками. Каждое замечание отмечено на счёте и объясняет, чем оно важно.`,how3Title:`Примите решение и передайте дальше`,how3Text:`Примите счёт или верните его с готовым к копированию сообщением продавцу. Сохраните отчёт или список счетов для сверки с банком.`,factCheckedTitle:`Сверено с официальными правилами`,factCheckedText:`На 3\xA0685 тестовых документах, которые официальные правила EN 16931 и Peppol смогли оценить, эта страница пришла к тому же выводу в каждом случае (измерено 2026-12-23).`,moreTitle:`Или посмотрите по одному случаю`,tourTitle:`Демо: почта за одну неделю`,tourLead:`Семь счетов с тремя PDF-копиями, заказ и накладная. В пяти случаях нужен человек.`,tourEnd:`Закончить демо`,tourBack:`Назад`,tourNext:`Далее`,tourDone:`Готово: продолжить работу с этими файлами`,tourFold:`Свернуть подсказку`,tourUnfold:`Показать подсказку`,tourTotalTitle:`Итог, который не сходится`,tourTotalText:`В счёте PK-2026-0412-F01 указан итог с НДС 1.00, а его собственные строки дают 323.07. Красные отметки на счёте показывают оба места.`,tourTotalDo:`Под замечаниями нажмите «Запросить исправление». Сообщение продавцу уже написано за вас, его можно скопировать.`,tourTwiceTitle:`Один и тот же счёт, присланный дважды`,tourTwiceText:`PK-2026-0413 пришёл в двух письмах, как «PK-2026-0413.xml» и «PK-2026-0413 (1).xml». В обоих файлах один продавец и один номер. Оплатить оба значит заплатить дважды.`,tourTwiceDo:`Оставьте один файл, а другой уберите кнопкой «Убрать из списка» рядом с его заголовком.`,tourPdfTitle:`PDF просит платить на другие реквизиты`,tourPdfText:`XML-файл PK-2026-0413 просит платить на LV85…0101. В его PDF-копии, которую читает человек, указан LV94…0909. Программа платит по XML, а человек одобряет по PDF.`,tourPdfDo:`Пока не платите. Спросите продавца, какие реквизиты верные, по номеру телефона, который у вас уже был.`,tourAccountTitle:`Один продавец, двое реквизитов`,tourAccountText:`MP-0057 и MP-0061 выписаны одним продавцом и просят платить на разные банковские реквизиты. Это может быть второй счёт в банке, ошибка или попытка мошенничества.`,tourAccountDo:`Уточните у продавца верные реквизиты, затем под платёжными данными нажмите «Эти реквизиты верны: запомнить». Страница запомнит их для следующего счёта.`,tourMatchTitle:`Ламп больше, чем заказано`,tourMatchText:`PG-2056 просит оплатить 12 ламп. В заказе DB-PO-7816 и накладной DN-043 их 10. Три документа показаны рядом, а две лишние лампы стоят 160.00 EUR без НДС.`,tourMatchDo:`Пересчитайте лампы, которые пришли. Если их десять, отметьте расхождение «Нужно исправить», нажмите «Запросить исправление» и скопируйте сообщение продавцу.`,tourScanTitle:`Файл, который нельзя проверить`,tourScanText:`«skenets-ligums.pdf» это скан: картинка страницы без текста. Страница так и пишет в списке PDF-копий, а не гадает, что в нём.`,tourScanDo:`Прочитайте его сами или попросите отправителя прислать счёт XML-файлом.`,tourFineTitle:`Счёт, к которому нечего сказать`,tourFineText:`PK-2026-0412 прошёл все правила, а его PDF-копия показывает тот же номер, ту же сумму и те же банковские реквизиты.`,tourFineDo:`Нажмите «Принять». Затем под списком файлов сохраните отчёт кнопкой «Сохранить как CSV» или «Сохранить как JSON», а список счетов для сверки с банком кнопкой «Сохранить список счетов».`,cmpTotalTitle:`Указанный итог и то, что дают суммы самого счёта`,cmpTwiceTitle:`Два файла, один счёт`,cmpPdfTitle:`В XML-файле и в его PDF-копии указаны разные банковские счета`,cmpAccountTitle:`Один продавец, два файла, разные банковские счета`,cmpStated:`Указано в счёте`,cmpFromParts:`Что дают суммы самого счёта`,cmpThisFile:`Этот файл`,cmpOtherFile:`Другой файл из списка`,cmpXml:`XML-файл: по нему платит программа`,cmpPdf:`PDF-копия: её читает человек`,cmpWhatTotal:`Итог с НДС`,cmpWhatNumber:`Номер счёта`,cmpWhatAccount:`Оплатить на банковский счёт`,cmpToPay:`Сумма к оплате`,cmpMore:`И ещё {n}.`,whyTitle:`Чем это важно`,doTitle:`Что можно сделать`,whyAccount:`Платёж по этому файлу уйдёт на те банковские реквизиты, которые в нём указаны. Если это не реквизиты продавца, деньги трудно вернуть.`,doAccount:`Перед оплатой подтвердите реквизиты у продавца по номеру телефона, который у вас уже был, а не по номеру из этого счёта. Затем подтвердите их здесь или верните счёт.`,whyWho:`Платёж можно направить не туда счётом, который выглядит как счёт известного продавца, но не от него.`,doWho:`Сравните название, регистрационный номер и номер плательщика НДС с тем, что у вас есть об этом продавце. Если они различаются, спросите продавца до оплаты.`,whyTwice:`Один и тот же счёт дважды в списке: так один счёт оказывается оплачен два раза.`,doTwice:`Оставьте один файл, а другой уберите. Если файлы различаются, спросите продавца, какой из них действует.`,whyOrder:`Счёт сам по себе может быть верным и всё же требовать больше, чем заказано или доставлено, или другую цену, чем договорились.`,whyOrdSeller:`Заказывали у одной фирмы, а оплату просит другая. Для этого может быть законная причина, но так же выглядит и подложный счёт.`,whyOrdPartly:`В части, которую не сверили, может скрываться расхождение.`,doOrder:`Если заказ с тех пор не меняли, попросите у продавца исправленный счёт. Накладную пишет сам отправитель: пересчитайте, что пришло на самом деле.`,doOrdLower:`Обычно ничего: с вас просят меньше, чем договорились. Если продавец потом это исправит, может прийти второй счёт.`,doOrdUnlike:`Здесь ничего не пересчитывается. Сравните эту строку сами, например по числу штук в упаковке.`,doOrdOpen:`Откройте экран «Сверка» и укажите, какая строка какой соответствует или какой документ имеется в виду. Знать это можете только вы.`,doOrdSeller:`До оплаты спросите того, кто делал заказ: заказ мог перейти к другой фирме, или в номере ошибка.`,doOrdTogether:`Откройте другие счета по этому заказу. Один из них может быть повтором, или заказ изменили и доставили больше.`,doOrdPartly:`Добавьте недостающие документы или проверьте эти части сами. Они видны на экране «Сверка».`,whySum:`Суммы не следуют одна из другой. Тот, кто платит или проводит по итогу, берёт число, которого строки не дают.`,doSum:`Верните счёт продавцу и попросите исправленный. В сообщении ниже перечислено, что указано в счёте и что дают строки.`,whyVat:`НДС в файле не соответствует правилам стандарта для своей категории, поэтому налог, проведённый по нему, может быть неверным.`,doVat:`Попросите продавца исправить категорию, ставку или основание. Если не уверены, можно ли проводить счёт как есть, спросите бухгалтера.`,doNoVat:`Попросите у продавца исправленный счёт с номером НДС. Сообщение ниже можно скопировать как есть.`,whyForm:`У значения вид или код, которых стандарт не допускает. Программа, читающая счета, на нём останавливается или читает его неверно.`,doForm:`Попросите продавца прислать счёт заново с исправленным значением. Номер правила подскажет его поставщику программы, что менять.`,whyExtra:`В файле есть то, чего стандарт в этом месте не использует, или оно встречается чаще, чем разрешено. Многие программы это пропускают, а строгая может отклонить файл.`,doExtra:`Если остальное верно, сам счёт обычно в порядке. Сообщите продавцу, чтобы он поправил свою программу.`,whyFile:`Файл не удалось проверить как счёт, поэтому неизвестно, что в нём.`,doFile:`Проверьте, тот ли файл выбран. Если тот, попросите отправителя прислать счёт файлом UBL XML.`,whyField:`Не хватает того, что требует стандарт, или две части счёта не согласуются между собой. Принимающая программа может отклонить файл, а читающий человек не поймёт, какая часть верна.`,doField:`Верните счёт продавцу с номером правила. Сообщение ниже можно скопировать как есть.`,pdfInvoices:`внутри электронных счетов: {n} ({attachment}); каждый проверен как строка списка. Страницы PDF с ними не сравнивались.`,pdfSkipped:`Вложено и не проверено: {list}.`,pdfSkippedMore:`Есть и другие.`,pdfWhyTooMany:`открываются только {n} вложенных XML-файлов`,pdfWhyTooLarge:`больше 5 МБ`,pdfWhyUnreadable:`не удалось прочитать`,pdfWhyNotInvoice:`не счёт`,pdfWhyCii:`синтаксис CII, который здесь не проверяется`,pdfFromProject:`Текст из файла проекта, каким его сохранил тот, кто сохранял; сам PDF здесь не читался.`,pdfFromProjectPart:`проект не говорит, какую часть PDF составляет этот текст`,pdfPaperWith:`сопоставлен с {names}`,pdfPaperAlone:`ни у одного счёта в списке нет такого имени файла и ни один не называет такой номер: сопоставить пока не с чем`,pdfPaperCut:`прочитаны только первые {read} из {pages} страниц`,pdfCii:`содержит электронный счёт в синтаксисе CII ({attachment}; Factur-X, ZUGFeRD). Этот инструмент проверяет только UBL, поэтому счёт не проверен.`,pdfScan:`картинка без текста (страницы: {pages}), например скан. Прочитать из неё здесь ничего нельзя.`,pdfProtected:`защищён паролем: не открыт`,pdfDamaged:`повреждён или не является PDF: не удалось прочитать`,pdfTooBig:`слишком большой для чтения здесь (больше 15 МБ или после распаковки намного больше своего размера): не открыт`,pdfTooSlow:`читался дольше 15 секунд: остановлен`,pdfTooMany:`не сохранён: на странице уже {n} PDF-файлов`,pdfRemove:`Убрать {name}`,pdfReading:`Чтение PDF-файлов: {done} из {total}`,pdfOnly:`Пока только PDF-файлы. Этот инструмент проверяет XML-файлы электронных счетов; PDF читается, чтобы сопоставить его со своим XML. Добавьте XML-файлы этих счетов.`,pdfFailed:`Не удалось загрузить ту часть страницы, которая читает PDF-файлы. PDF-файлы пропущены: {names}`,projectTitle:`Рабочий проект`,projectAbout:`Страница не хранит счета между посещениями. Чтобы продолжить в другой день или на другом компьютере, сохраните список в файл проекта и загрузите его снова.`,projectSave:`Сохранить проект`,projectWarning:`В файле проекта будут сами счета ({n}), добавленные к ним заказы и накладные и текст, прочитанный из PDF-копий: все имена, цены, суммы и банковские реквизиты в них, а также ваши решения. Файл не зашифрован. Храните его там же, где храните счета.`,projectSaveNow:`Сохранить файл`,projectCancel:`Не сохранять`,projectLoad:`Загрузить проект`,projectLoaded:`Проект загружен. Файлов: {files}.`,projectDecisions:`Отметки, пришедшие вместе с проектом, сделанные тем, кто его сохранил: {n}. Они лежат рядом с файлами и не являются вашими решениями.`,markAccepted:`В файле проекта этот файл отмечен как принятый {day}. Это отметка того, кто сохранил проект, а не ваше решение здесь.`,markReturned:`В файле проекта этот файл отмечен на исправление {day}. Это отметка того, кто сохранил проект, а не ваше решение здесь.`,rowMarkAccepted:`принят в проекте`,rowMarkReturned:`на исправление в проекте`,marksLine:`Отметки из файла проекта: {n}. Они не являются вашими решениями.`,marksTake:`Принять их как мои`,marksTakeSure:`Принять {n}? Файлы, в которых что-то найдено, попросят вас посмотреть ещё раз.`,marksDrop:`Отбросить отметки`,marksTaken:`Принято как ваши решения: {n}. Файл, в котором есть замечания, отмечен «посмотреть ещё раз».`,projectSkipped:`Пропущено, потому что не уложилось в пределы: {n}.`,projectUnreadable:`Это не файл проекта этой страницы, или он повреждён. Ничего не загружено.`,projectTooBig:`Файл проекта слишком большой ({mb} МБ; предел 60 МБ). Ничего не загружено.`,projectNotSaved:`Список слишком большой для одного файла проекта (предел 60 МБ). Уберите часть файлов и сохраните снова.`,storedNothing:`Этот браузер не хранит для этой страницы ничего, кроме выбранного языка.`,storedWhat:`Хранится в этом браузере: решения по файлам: {decisions} (без текста счетов); продавцы с подтверждёнными реквизитами: {sellers}.`,storedClear:`Стереть всё, что здесь хранится`,storedClearSure:`Точно стереть всё?`,decisionCopy:`Это тот же файл, что и {name}: содержимое совпадает до последнего символа. Решайте там.`,decisionOpenOther:`Открыть {name}`,rowCopy:`копия`,decisionNoAccept:`Этот файл не прочитан как счёт, поэтому принять его здесь нельзя. Можно отложить его или отметить на исправление.`,decisionAccountStands:`Предупреждение о банковских реквизитах остаётся. Принятие файла не подтверждает реквизиты.`,decisionTwin:`Принято также: {names}. В этих файлах один и тот же номер счёта от одного продавца. Проследите, чтобы он был оплачен один раз.`,decisionAsk:`Что вы решаете с этим файлом?`,decisionAccept:`Принять`,decisionReturn:`Запросить исправление`,tabsLabel:`Экраны`,tabOverview:`Обзор`,tabReview:`Проверка`,tabMatch:`Сверка`,mtOrder:`Заказ`,mtNote:`Накладная`,mtOrders:`Заказы`,mtNotes:`Накладные`,mtOrdered:`Заказано`,mtSent:`По накладной`,mtSoFar:`пока {n}`,mtInvoiced:`В счёте`,mtPriceAgreed:`Цена в заказе`,mtPriceCharged:`Цена в счёте`,mtLineCharged:`В счёте за строку`,mtAtAgreed:`По цене заказа`,mtPrice:`Цена`,mtTooMany:`Лишнее`,mtDiff:`Разница без НДС`,mtTogether:`Вместе с {names}`,mtDiffers:`Расхождения`,mtOpen:`Нужно решить`,mtAgrees:`Сходится`,mtPartly:`Сверено частично`,mtMissing:`Нет документа`,mtUnnamed:`Заказ не указан`,mtNone:`Не сверяются`,mtRowAgrees:`сходится`,mtRowOrderOnly:`сходится с заказом`,mtRowNoteOnly:`сходится с накладной`,mtRowOpen:`ещё не сопоставлено`,mtRowUnlike:`сравнить нельзя`,mtRowQuantity:`количество сходится`,mtRowHigher:`цена выше`,mtRowLower:`цена ниже`,mtRowHeld:`здесь не все накладные`,mtRowWaits:`строка накладной ещё не сопоставлена`,mtRowNoOrder:`её заказа здесь нет`,mtRowAlone:`сравнить не с чем`,mtLine:`строка {n}`,mtNotOrdered:`нет в заказе`,mtNotSent:`нет в накладной`,mtNoNoteFor:`к её заказу нет накладной`,mtByItem:`сопоставлено по номеру товара`,mtByReader:`сопоставили вы`,mtGhostNamed:`Номер известен, но файла здесь нет`,mtGhostUnread:`Его файл, возможно, ещё не прочитан`,mtGhostNone:`В счёте не указано`,mtGhostSeveral:`Здесь разные файлы с этим номером: выберите один`,mtGhostOther:`В файле с этим номером указаны другие фирмы`,mtTitle:`Что расходится`,mtBeyondBoth:`Сверх заказа и накладной, без НДС`,mtBeyondOrder:`Сверх заказа, без НДС`,mtBeyondNote:`Сверх накладной, без НДС`,mtBelow:`Меньше, чем в заказе, без НДС`,mtOnlyTogether:`Сам по себе этот счёт не превышает заказ и накладную. Вместе с другими счетами получается слишком много.`,mtNoDifference:`Все сверенные строки сходятся.`,mtNoMoney:`Разницу нельзя выразить в деньгах.`,mtRounded:`округлено до цента`,mtUnlikeUnit:`Единицы разные: {here} и {there}.`,mtUnlikeNumber:`Количество не читается: {where}.`,mtUnlikeCurrency:`Валюты разные: {here} и {there}.`,mtUnlikePrice:`Цены за разные единицы: {here} и {there}.`,mtAskTitle:`Нужен ваш ответ`,mtAskCount:`Строки, где нужен ваш ответ: {n}`,mtAskOpen:`Выбрать строку`,mtAskInvoice:`Строка {n} счёта: какая это строка заказа?`,mtAskNote:`Строка {n} накладной {doc}: какая это строка?`,mtWhyNothing:`Ни строка заказа, ни номер товара этого не показывают.`,mtWhySeveral:`Подходит больше одной строки.`,mtWhyClash:`Её ссылки ведут к разным строкам.`,mtWhyNear:`Название или номер похожи, но не совпадают.`,mtWhyAbsent:`В ней указана строка, которой в заказе нет.`,mtWhyEither:`Она подходит, но может относиться и к заказу, которого здесь нет.`,mtChoose:`Выберите строку`,mtLikely:`Похожие`,mtOtherLines:`Другие строки`,mtNoneOrder:`В заказе её нет`,mtNoneNote:`Ни одна из них`,mtPair:`Сопоставить`,mtAskLeft:`После этих останется сопоставить строк: {n}.`,mtOfferMore:`Строк, которых нет в этом списке: {n}.`,mtAnswers:`Ваши ответы: {n}`,mtAnswerDoc:`{doc} относится к этому счёту`,mtRefInvoice:`строка {n} счёта`,mtRefNote:`строка {n} накладной {doc}`,mtRefOrder:`строка {n} заказа {doc}`,mtUndo:`Отменить`,wdAccept:`Принять как есть`,wdReturn:`Нужно исправить`,wdAbout:`расхождение {n}`,wdCount:`Расхождения с вашим ответом: {n} из {all}`,wdParts:`Разница по вашим ответам`,wdAccepted:`Принято как есть: {n}`,wdReturned:`Нужно исправить: {n}`,wdOpen:`Пока без ответа: {n}`,wdNoSum:`без суммы`,wdIsAccepted:`принято`,wdIsReturned:`нужно исправить`,wdSaidAccepted:`Вы приняли это расхождение как есть.`,wdSaidReturned:`Вы отметили это расхождение на исправление.`,noteAccepted:`В сообщение не вошли расхождения, которые вы приняли: {n}.`,decisionAgainst:`Вы приняли этот файл, хотя отметили расхождения на исправление: {n}.`,mtAgain:`Сравнили не с той строкой?`,mtWhyAgain:`Выберите верную строку: суммы пересчитаются.`,mtKeptVisit:`Ваши ответы действуют, пока страница открыта. В файл проекта они не сохраняются.`,mtHintOwn:`Заказ берите из своей системы, а не у продавца. Накладную пишет продавец: в ней то, что отправлено, поэтому пересчитайте, что пришло.`,mtForOthers:`Строк накладных, которые относятся к другим заказам: {n}. Они не учтены.`,mtNotInvoiced:`Строк заказа, которых нет в этом счёте: {n}. Они могут прийти в другом.`,mtAdjusted:`Строки со своей скидкой или надбавкой: {lines}. Сверена только цена до неё.`,mtNoPrice:`Строки без цены в заказе или в счёте: {lines}. Сверено только их количество.`,mtPerOther:`Строки, где цена указана за другую единицу, чем количество: {lines}. Сверена их цена, но не сумма.`,mtExtrasOpen:`Скидки и надбавки на весь счёт: {here}. В заказе: {there}. Сравните их сами: в разницу они не вошли.`,mtMissingDocs:`Указано, но здесь нет: {names}. Сверка неполная.`,mtUnreadDocs:`Заказов и накладных, которые ещё не прочитаны: {n}. Недостающее может быть среди них.`,mtSeveralDocs:`Здесь разные документы с номером {number}. Выберите один в списке или уберите лишний.`,mtOtherFirms:`Документ с номером {number} здесь есть, но в нём указаны другие фирмы. Он не используется.`,mtStateCredit:`Кредит-нота возвращает деньги. Её строки с заказом здесь не сверяются.`,mtStateUnnamed:`В этом счёте не указаны ни заказ, ни накладная. Если вы знаете, какой документ к нему относится, выберите его в списке документов.`,mtStateMissing:`В счёте указаны документы, которых здесь нет. Добавьте файлы, и строки будут сверены одна за другой.`,mtStateUnread:`Этот файл не прочитан как счёт, поэтому сверять нечего.`,mtNoLines:`В этом счёте нет ни одной строки, поэтому построчно сверять нечего.`,mtSellerOrder:`Продавец в заказе`,mtSellerInvoice:`Продавец в счёте`,mtStartText:`Добавьте их файлами UBL 2.1 (Order и DespatchAdvice). Со счётом их связывают номера, указанные в документах, затем сверяется каждая строка.`,mtStartSample:`Нет файлов под рукой? Посмотрите вымышленный счёт рядом с его заказом и накладной.`,mtTrySample:`Попробовать на примере`,mtExport:`Сохранить сверку (Excel)`,mtDocsTitle:`Заказы и накладные: {n}`,mtDocWith:`сверяется с {names}`,mtDocWaiting:`ещё не прочитано`,mtDocUnreadable:`не читается: {why}`,mtAloneCopy:`не используется: такой же документ здесь уже есть`,mtAloneNoNumber:`без пары: в нём нет номера`,mtAloneSeveral:`без пары: здесь есть другой документ с тем же номером`,mtAloneOther:`без пары: этот номер есть в счёте, но фирмы другие`,mtAlonePassed:`не используется: сверяется другой с тем же номером`,mtAloneNotNamed:`без пары: счёта к нему здесь нет`,mtAloneUnchecked:`пока без пары: не все счета ещё проверены`,mtBelongs:`Сверить с этим счётом`,mtShow:`Показать в сверке`,mtReviewMore:`Другие замечания к этому счёту: {n}`,mtReviewOpen:`Открыть в проверке`,mtTableLabel:`Строки заказа, накладной и счёта рядом`,mtListLabel:`Счета для сверки`,tradeOnly:`Пока только заказы и накладные. Добавьте счета, к которым они относятся.`,tradePdf:`{names}: прочитано как PDF-копия счёта. Заказ или накладная сверяются только в виде XML-файла (UBL 2.1).`,tradeSkipped:`В одном списке помещается {n} заказов и накладных. Остальные пропущены.`,caseMatchTitle:`В счёте больше, чем в заказе`,caseMatchText:`В заказе и накладной 10 ламп, в счёте 12.`,caseMatchNote:`В заказе и накладной 10 ламп, а счёт просит оплатить 12. Две лишние лампы стоят 160.00 EUR без НДС.`,ovIssued:`Выставлены с {from} по {to}`,ovIssuedOn:`Выставлены {day}`,ovDone:`Проверка завершена`,ovPause:`Пауза`,ovChecked:`Проверено файлов`,ovReady:`Готово к выгрузке`,ovWaiting:`Нужен человек`,ovReadyMeans:`«Готово» значит: ошибок и предупреждений нет либо вы сами приняли файл.`,ovCopies:`Копии того же файла, не посчитаны: {n}.`,stReady:`Готово`,stReview:`На проверку`,stReturned:`На исправление`,stPending:`Не проверено`,stHeld:`Отложено`,ovDocuments:`Документы`,ovSearch:`Номер, продавец или файл`,ovShow:`Как показать документы`,ovBySeller:`По продавцам`,ovByDocument:`По одному`,ovAll:`Всего`,ovNoSeller:`Продавец не прочитан`,ovInvoice:`Счёт`,ovAmount:`К оплате`,ovState:`Состояние`,ovNone:`Ничего не найдено.`,ovPage:`С {from} по {to} из {total}`,ovPrev:`Назад`,ovNext:`Дальше`,ovQueue:`Очередь на проверку`,ovFlagged:`ждут человека`,ovKinds:`Что найдено`,ovAllSellers:`Все продавцы`,ovWithHeld:`Вместе с отложенными ({n})`,ovReset:`Сбросить`,ovStart:`Проверить {files}`,ovQueueEmpty:`Никто не ждёт. Готовые файлы можно выгрузить.`,ovQueueWait:`Пока ничего не найдено. Проверка не закончена.`,ovExport:`Выгрузка`,ovFormat:`Формат`,ovPrint:`Печать или PDF`,ovInclude:`Что включить`,ovIncReady:`Только готовые файлы`,ovIncAll:`Все файлы с их состоянием`,ovLeftOut:`Не войдут, потому что не готовы: {n}.`,ovExportGo:`Выгрузить {files}`,ovPrintGo:`Напечатать {files}`,queueOn:`Из обзора: {files}`,queueOff:`Показать весь список`,ovReportTitle:`Проверка счетов`,ovReportNote:`Подготовлено {day} в Invoice Intelligence {version}. «Готово» значит, что проверенные здесь правила ничего не нашли или файл принял человек. Это не сертификат соответствия.`,titleTotal:`Итог не сходится`,titleTwice:`Возможный повтор`,titleTwiceMaybe:`Похож на другой счёт`,titleNoVat:`Нет номера НДС`,titleIban:`Ошибка в банковских реквизитах`,titleAccounts:`Один продавец, разные реквизиты`,titleNewAccount:`Новые реквизиты у этого продавца`,titlePdfAccount:`В PDF другие реквизиты`,titleDue:`Срок раньше даты счёта`,titleAccount:`Проверьте банковские реквизиты`,titleWho:`Проверьте, от кого счёт`,titleSum:`Одна из сумм не сходится`,titleOrder:`Отличается от заказа`,titleOrdOrdered:`В счёте больше, чем заказано`,titleOrdDelivered:`В счёте больше, чем в накладной`,titleOrdHigher:`Стоит дороже, чем в заказе`,titleOrdLower:`Стоит дешевле, чем в заказе`,titleOrdUnordered:`Этого не было в заказе`,titleOrdUnlike:`Строку нельзя сравнить`,titleOrdOpen:`Неясно, что к чему относится`,titleOrdSeller:`Заказ сделан у другого продавца`,titleOrdTogether:`Вместе с другими счетами слишком много`,titleOrdPartly:`Сверено не всё`,titleVat:`НДС не по правилам`,titleForm:`Значение записано неверно`,titleExtra:`В файле есть лишнее`,titleFile:`Файл не удалось проверить`,titleField:`Чего-то не хватает или данные расходятся`,cmpDifference:`Разница`,findingMore:`Правило и место в файле`,decisionHold:`Отложить`,decisionHeld:`Отложен {day}. Файл всё ещё ждёт вашего решения.`,rowHeld:`отложен`,rowMarkHeld:`отложен в проекте`,markHeld:`В файле проекта этот файл отмечен как отложенный {day}. Это отметка того, кто сохранил проект, а не ваше решение здесь.`,heldCount:`Отложено: {n}`,decisionOwn:`Это ваша собственная отметка, она хранится в этом браузере. Ничего не отправляется.`,decisionAccepted:`Вы приняли этот файл {day}.`,decisionReturned:`Вы отметили этот файл на исправление {day}. Скопируйте сообщение выше и отправьте его продавцу сами.`,brokenTitle:`На странице произошла ошибка`,brokenText:`Страница остановилась. Ваши файлы не изменены, и ничего никуда не отправлено. Загрузите страницу заново и добавьте файлы ещё раз.`,brokenAgain:`Загрузить страницу заново`,decisionReturnedBare:`Вы отметили этот файл на исправление {day}. Напишите продавцу сами, что нужно исправить.`,decisionUndo:`Отменить решение`,decisionNext:`Следующий файл для решения`,decisionNews:`Найдено после вашего решения: {rules}. Посмотрите файл ещё раз.`,decisionWithErrors:`Принято при ошибках в файле: {n}.`,decisionNotKept:`Этот браузер не хранит решения: они пропадут, когда вы закроете страницу.`,decisionImpossible:`Решения здесь недоступны: страницу нужно открывать по HTTPS или с этого компьютера.`,rowAccepted:`принят`,rowReturned:`на исправление`,rowLookAgain:`посмотреть ещё раз`,filterOpen:`Нужно решить`,decidedOf:`Решено: {done} из {total}`,decidedAll:`Решено всё ({total}): принято {accepted}, на исправление {returned}.`,decisionsKept:`Решений, хранящихся в этом браузере: {n}`,decisionsForget:`Забыть все решения`,decisionsForgetSure:`Точно забыть все ({n})?`,payReference:`Назначение платежа`,payMeans:`Код способа оплаты`,payTerms:`Условия`,notes:`Примечания`,notStated:`не указано`,skippedBig:`Пропущено, больше 5 МБ: {names}`,skippedMany:`В одном списке {n} файлов. Остальные пропущены.`,skippedUnreadable:`Не удалось открыть: {names}`,dropNow:`Отпустите файлы, чтобы проверить их`,footer:`Версия {version}. Номера правил соответствуют проверочным материалам EN 16931 версии 1.3.17 и Peppol BIS Billing 3.0; формулировки пояснений наши.`},Ts={files:`{n} файла`,errors:`{n} ошибки`,warnings:`{n} предупреждения`,notes:`{n} примечания`},Es={checkAgainst:`Check against`,profilePeppol:`Peppol BIS Billing 3.0`,profileEn:`EN 16931 only`,language:`Language`,dropTitle:`Drop invoice XML files here`,dropText:`UBL 2.1 invoices and credit notes, up to 5 MB each. You can drop them anywhere on this page, with their PDF copies if you have them.`,chooseFiles:`Choose files`,loadSamples:`Load the sample invoices ({n})`,samplesHint:`The companies in the samples are invented. Most samples carry one planted mistake each.`,factLocalTitle:`Your files stay on this computer`,factLocalText:`They are read inside this browser tab. The page has no server to send them to.`,factRulesTitle:`{n} rules`,factRulesText:`{en} from the European standard EN 16931, {peppol} from Peppol BIS Billing 3.0 and {own} checks of our own, such as duplicates in a batch.`,factLimitTitle:`Not a certificate`,factLimitText:`A clean result means these rules found nothing. It does not replace the official validator or your accountant.`,addFiles:`Add files`,clearList:`Clear the list`,report:`Report on all files`,exportCsv:`Save as CSV`,exportJson:`Save as JSON`,filterLabel:`Show`,filterAll:`All`,filterFail:`Errors`,filterWarn:`Warnings`,filterPass:`Clean`,files_one:`{n} file`,files_many:`{n} files`,errors_one:`{n} error`,errors_many:`{n} errors`,warnings_one:`{n} warning`,warnings_many:`{n} warnings`,notes_one:`{n} note`,notes_many:`{n} notes`,listLabel:`Checked files`,checking:`Checking: {done} of {total}`,stopCheck:`Stop`,stoppedCount:`Not checked: {n}`,checkRest:`Check them`,rowWaiting:`waiting to be checked`,rowStopped:`not checked`,waitingTitle:`Waiting to be checked`,waitingText:`Files are checked one at a time, in the background. This one has not had its turn yet.`,stoppedTitle:`Not checked`,stoppedText:`You stopped the check before this file was done. Nothing is known about it: it may be fine or not.`,checkNow:`Check it now`,emptyFilter:`No files match this filter.`,stampPass:`CLEAN`,stampWarn:`WARNINGS`,stampFail:`ERRORS`,stampUnreadable:`UNREADABLE`,verdictPass:`clean`,verdictWarn:`warnings`,verdictFail:`errors`,invoice:`Invoice`,creditNote:`Credit note`,noNumber:`(no number)`,unreadableTitle:`Not readable as an invoice`,remove:`Remove from the list`,findings:`Findings`,noFindings:`The rules of this profile found nothing in this file.`,sevFatal:`Error`,sevWarning:`Warning`,sevInfo:`Note`,sourceOwn:`Own check`,lineInFile:`Line {n} of the file`,wholeDocument:`About the document as a whole`,showOnInvoice:`Show finding {n} on the invoice`,markLabel:`Finding {n}: {rule}`,rulesInEnglish:``,asWritten:`Values are shown as written in the file. Nothing is recalculated here.`,seller:`Seller`,buyer:`Buyer`,vatNumber:`VAT number`,regNumber:`Registration number`,endpoint:`Electronic address`,number:`Number`,issueDate:`Issue date`,dueDate:`Due date`,currency:`Currency`,typeCode:`Document type code`,reference:`Buyer reference or order`,lines:`Lines`,rowsShown:`Shown here: {shown} of {total} rows, the first ones and every row with a finding.`,showAllRows:`Show all`,andMore:`and {n} more`,findingsShown:`Shown here: the first {shown} of {total} findings.`,colNo:`No.`,colItem:`Item`,colQty:`Quantity`,colPrice:`Unit price`,colVat:`VAT`,colNet:`Net amount`,per:`per {n}`,discount:`Discount`,charge:`Charge`,docAllowances:`Discounts and charges on the whole invoice`,colAmount:`Amount`,colReason:`Reason`,vatBreakdown:`VAT breakdown`,colCategory:`Category`,colRate:`Rate`,colTaxable:`Taxable amount`,colVatAmount:`VAT amount`,totals:`Totals`,totLineNet:`Sum of lines`,totAllowances:`Discounts`,totCharges:`Charges`,totExclusive:`Total without VAT`,totTax:`VAT`,totInclusive:`Total with VAT`,totPrepaid:`Paid in advance`,totRounding:`Rounding`,totPayable:`Amount due`,payment:`Payment`,payAccount:`Account`,payAccountAlso:`Another account`,payAccountsOmitted:`More accounts`,accountsOmitted:`{n} more in the file, not shown here`,acctUnknown:`No account is confirmed for this seller yet.`,acctConfirm:`The account is right: remember it`,acctConfirmed:`Confirmed by you for this seller (since {since}).`,acctChanged:`Not among the accounts you confirmed for this seller.`,acctConfirmToo:`It is right too: remember it`,acctIdentity:`The account is a confirmed one, but this name or number is not what you confirmed: {ids}.`,acctSameSeller:`It is the same seller: remember it`,acctAlsoNew:`Also new on this invoice: {ids}.`,acctListedAs:`On your list as: {names}.`,acctHow:`Ask the seller first, by a phone number you already have. The list is kept in this browser only.`,acctFull:`The list has no room for this (20 accounts for one seller, 2000 sellers). Forget an entry first.`,sellersTitle:`Sellers with a confirmed account: {n}`,sellersAbout:`Your own list. Open an invoice and confirm its bank account; a later invoice of that seller with another account then gets a warning. Kept in this browser only, nothing is sent.`,sellersEmpty:`Nothing is confirmed yet.`,sellerSince:`since {since}`,sellerForget:`Forget`,sellerForgetLabel:`Forget {name}`,sellersForgetAll:`Forget all`,sellersForgetSure:`Really forget all {n}?`,sellersSave:`Save the list`,sellersLoad:`Load a list`,sellersLoaded:`The list was loaded.`,sellersSkipped:`Left out: {n} entries of the wrong shape.`,sellersUnreadable:`That file is not a list saved here.`,sellersNotStored:`This browser does not let the page keep the list: it is gone when the page is closed. Save it as a file.`,sellersCorrupt:`The list kept in this browser could not be read and was not used.`,noteTitle:`Note for the seller`,noteCopy:`Copy the note`,noteCopied:`Copied.`,noteCopyFailed:`The text is selected: copy it with Ctrl+C or ⌘C.`,noteLeftOut:`Not in the note ({n}): what was found about the bank account, the seller’s identity and duplicates, and what is still open about the order. That is for you, not for the sender. Ask about a changed account by phone, not by answering this invoice.`,noteSubjectErrors:`Invoice {number} of {date}: please correct and send again`,noteSubjectWarnings:`Invoice {number} of {date}: please have a look`,noteHello:`Hello,`,noteIntro:`we checked your e-invoice {number} (issued {date}, file {file}) against {standard}.`,noteErrorsLead:`We cannot accept it as it is. To be corrected ({n}):`,noteWarningsLead:`Please also look at ({n}):`,noteOnlyWarningsLead:`It has no errors, but please look at ({n}):`,noteLine:`line {n} of the file`,noteSubjectOrder:`Invoice {number} of {date}: it differs from the order`,noteIntroOrder:`we compared your invoice {number} (issued {date}, file {file}) with the documents of the order.`,noteOrderLead:`Compared with the documents of the order, this does not agree ({n}):`,noteOrderAsk:`Please correct the invoice, or tell us what was agreed instead.`,noteFooter:`This list was made by an automated check (Invoice Intelligence {version}). It is not an official validation.`,exportList:`Save the invoice list`,exportListHint:`The list has one row per invoice (number, seller, dates, amounts, account), for comparing with your accounting program's list.`,caseOpen:`Open the case`,caseTotalTitle:`A total that does not add up`,caseTotalText:`The total with VAT is not what the lines add up to.`,caseTotalNote:`The invoice states one total; its lines and VAT add up to another. Both numbers are in the finding, and the mark on the invoice shows the place.`,caseTwiceTitle:`The same invoice, sent twice`,caseTwiceText:`Two files, one invoice number. Paying both is paying twice.`,caseTwiceNote:`These two files carry the same invoice number from the same seller. The finding names the other file.`,caseAccountTitle:`A different bank account`,caseAccountText:`Two invoices of one seller ask for payment to two accounts.`,caseAccountNote:`Two invoices of one seller name different bank accounts. The page cannot know which one is right, so it marks both until you confirm one. Ask the seller by phone, not by answering the invoice.`,caseHostileTitle:`A file that reaches outside itself`,caseHostileText:`An XML file can try to pull in other files from your computer. This one is refused before it is read.`,caseHostileNote:`This file carries a DOCTYPE declaration, the way such attacks begin. It is refused before its content is read, and nothing of it is shown.`,caseShown:`What this case shows`,pdfDemoText:`An invoice often comes twice: as an XML file for the program and as a PDF for the person. The page reads both and sets them side by side.`,pdfDemoOpen:`Open a PDF that asks for another account`,pdfDemoNote:`The XML file of this invoice names one bank account and its PDF copy shows another. A person reads the PDF, a program pays from the XML. The finding names both accounts.`,pdfTitle:`PDF files: {n}`,pdfAbout:`A PDF is read on this computer. If it carries the e-invoice inside, that is checked. Otherwise its text is set beside the XML of the same invoice: the bank account and the amount due.`,pdfInvoice:`carries the e-invoice inside ({attachment}): checked as a row of the list. Its pages were not compared with it.`,heroTitle:`Check incoming invoices before you pay them`,heroText:`A supplier sends an e-invoice as an XML file for your accounting program, often with a PDF copy for you. This page reads both and shows which invoice needs your attention: a total that does not add up, the same invoice sent twice, more goods than were ordered, a PDF that asks for another bank account. Where the problem is, why it matters and what to do.`,tryDemo:`Try the demo`,tryDemoHint:`Twelve invented files from one week's mail, checked by the real rules. About a minute.`,useOwn:`Use your own files`,useOwnHint:`UBL 2.1 invoices and credit notes as XML, up to 5 MB each, with their PDF copies, orders and delivery notes if you have them. Or drop them anywhere on this page.`,howTitle:`How it goes`,how1Title:`Drop the files`,how1Text:`The XML invoices and their PDF copies as they came in the mail, and your own orders if you have them as files.`,how2Title:`See what needs attention`,how2Text:`Each invoice is clean, has warnings or has errors. Every finding is marked on the invoice and says why it matters.`,how3Title:`Decide and pass it on`,how3Text:`Accept, or return it with a note for the seller that is ready to copy. Save the report, or the invoice list for your bank reconciliation.`,factCheckedTitle:`Compared with the official rules`,factCheckedText:`On 3,685 test documents that the official EN 16931 and Peppol rules could judge, this page came to the same verdict on every one (measured on 2026-12-23).`,moreTitle:`Or look at one thing at a time`,tourTitle:`Demo: one week's mail`,tourLead:`Seven invoices with three PDF copies, an order and a delivery note. Five things in them need a person.`,tourEnd:`End the demo`,tourBack:`Back`,tourNext:`Next`,tourDone:`Done: keep working with these files`,tourFold:`Hide the guide`,tourUnfold:`Show the guide`,tourTotalTitle:`A total that does not add up`,tourTotalText:`Invoice PK-2026-0412-F01 states a total with VAT of 1.00, while its own lines give 323.07. The red marks on the invoice show the two places.`,tourTotalDo:`Press "Request correction" under the findings. The note for the seller is written for you and can be copied.`,tourTwiceTitle:`The same invoice, sent twice`,tourTwiceText:`PK-2026-0413 came in two e-mails, as "PK-2026-0413.xml" and "PK-2026-0413 (1).xml". Both files carry the same seller and number. Paying both is paying twice.`,tourTwiceDo:`Keep one file and take the other out with "Remove from the list" beside its title.`,tourPdfTitle:`The PDF asks for another account`,tourPdfText:`The XML file of PK-2026-0413 asks for payment to LV85…0101. Its PDF copy, the one a person reads, shows LV94…0909. A program pays from the XML, a person approves from the PDF.`,tourPdfDo:`Do not pay yet. Ask the seller which account is right, by a phone number you already have.`,tourAccountTitle:`One seller, two accounts`,tourAccountText:`MP-0057 and MP-0061 are from the same seller and ask for payment to different bank accounts. It can be a second account, a mistake or an attempt at fraud.`,tourAccountDo:`Confirm the right account with the seller, then press "The account is right: remember it" under the payment details. The page remembers it for the next invoice.`,tourMatchTitle:`More lamps than ordered`,tourMatchText:`PG-2056 asks for 12 lamps. The order DB-PO-7816 and the delivery note DN-043 both say 10. The three papers stand side by side, and the two extra lamps come to 160.00 EUR without VAT.`,tourMatchDo:`Count the lamps that arrived. If there are ten, mark the difference "Needs correction", press "Request correction" and copy the note for the seller.`,tourScanTitle:`A file that cannot be checked`,tourScanText:`"skenets-ligums.pdf" is a scan: a picture of a page with no text in it. The page says so in the list of PDF copies instead of guessing what it holds.`,tourScanDo:`Read it yourself, or ask the sender for the invoice as an XML file.`,tourFineTitle:`An invoice with nothing to say`,tourFineText:`PK-2026-0412 passed every rule, and its PDF copy shows the same number, amount and account.`,tourFineDo:`Press "Accept". Then, under the list of files, "Save as CSV" or "Save as JSON" saves the report, and "Save the invoice list" saves the list for the bank reconciliation.`,cmpTotalTitle:`The stated total and what its own amounts give`,cmpTwiceTitle:`Two files, one invoice`,cmpPdfTitle:`The XML file and its PDF copy name different accounts`,cmpAccountTitle:`One seller, two files, different accounts`,cmpStated:`Stated in the invoice`,cmpFromParts:`What its own amounts give`,cmpThisFile:`This file`,cmpOtherFile:`Another file in the list`,cmpXml:`XML file: what a program pays from`,cmpPdf:`PDF copy: what a person reads`,cmpWhatTotal:`Total with VAT`,cmpWhatNumber:`Invoice number`,cmpWhatAccount:`Pay to the account`,cmpToPay:`Amount to pay`,cmpMore:`And {n} more.`,whyTitle:`Why it matters`,doTitle:`What you can do`,whyAccount:`A payment made from this file goes to the account it names. If that is not the seller's account, the money is hard to get back.`,doAccount:`Before paying, confirm the account with the seller by a phone number you already have, not one from this invoice. Then confirm it here, or return the invoice.`,whyWho:`An invoice that looks like a known seller's but is not from them is how a payment is led astray.`,doWho:`Compare the name and the registration and VAT numbers with what you hold for this seller. If they differ, ask the seller before anything is paid.`,whyTwice:`The same invoice twice in the list is how one invoice gets paid twice.`,doTwice:`Keep one file and remove the other. If the two differ, ask the seller which one stands.`,whyOrder:`An invoice can be right in itself and still ask for more than was ordered or delivered, or for another price than agreed.`,whyOrdSeller:`The order was placed with one firm, and another one asks to be paid. There can be a good reason for that, but a false invoice looks the same.`,whyOrdPartly:`A difference can hide in the part that was not compared.`,doOrder:`If the order was not changed since, ask the seller for a corrected invoice. The delivery note is the sender's own paper: count what arrived.`,doOrdLower:`Usually nothing: you are asked for less than agreed. If the seller corrects it later, a second invoice may follow.`,doOrdUnlike:`Nothing is converted here. Compare this line yourself, for example by the number of pieces in a pack.`,doOrdOpen:`Open the Match screen and say which line goes with which, or which document is meant. Only you can know it.`,doOrdSeller:`Ask whoever placed the order, before paying: the order may have passed to another firm, or the number may be a mistake.`,doOrdTogether:`Open the other invoices for this order. One of them may be a duplicate, or the order was changed and more was delivered.`,doOrdPartly:`Add the documents that are not here, or check these parts yourself. The Match screen shows them.`,whySum:`The amounts do not follow from one another. Whoever pays or books by the total takes a number that the lines do not give.`,doSum:`Return it to the seller and ask for a corrected invoice. The note below lists what was stated and what the lines give.`,whyVat:`The VAT in the file does not follow the standard's rules for its category, so the tax booked from it may be wrong.`,doVat:`Ask the seller to correct the category, the rate or the reason. If you are unsure whether to book it as it is, ask your accountant.`,doNoVat:`Ask the seller for a corrected invoice with the VAT number in it. The note below can be copied as it is.`,whyForm:`A value has a form or a code the standard does not allow. A program that reads invoices stops at it or reads it wrongly.`,doForm:`Ask the seller to send the invoice again with the value corrected. The rule number tells their software supplier what to change.`,whyExtra:`The file holds something the standard does not use in this place, or holds it more often than allowed. Many programs pass over it; a strict one refuses the file.`,doExtra:`If the rest is right the invoice itself is usually sound. Tell the seller, so that their program is put right.`,whyFile:`The file could not be checked as an invoice, so nothing is known about what it holds.`,doFile:`Check that the right file was chosen. Otherwise ask the sender for the invoice as a UBL XML file.`,whyField:`Something the standard requires is missing, or two parts of the invoice do not agree. A receiving program may refuse the file, and a reader cannot tell which part is right.`,doField:`Return it to the seller with the rule number. The note below can be copied as it is.`,pdfInvoices:`carries {n} e-invoices inside ({attachment}): each is checked as a row of the list. Its pages were not compared with them.`,pdfSkipped:`Attached and not checked: {list}.`,pdfSkippedMore:`There are more.`,pdfWhyTooMany:`only {n} attached XML files are opened`,pdfWhyTooLarge:`larger than 5 MB`,pdfWhyUnreadable:`could not be read`,pdfWhyNotInvoice:`not an invoice`,pdfWhyCii:`CII syntax, which is not checked here`,pdfFromProject:`Text from the project file, as whoever saved it had it; the PDF itself was not read here.`,pdfFromProjectPart:`the project does not say how much of the PDF this text is`,pdfPaperWith:`set beside {names}`,pdfPaperAlone:`no invoice in the list has its file name or names its number: nothing to compare it with yet`,pdfPaperCut:`only the first {read} of {pages} pages were read`,pdfCii:`carries an e-invoice in the CII syntax ({attachment}; Factur-X, ZUGFeRD). This tool checks UBL only, so it was not checked.`,pdfScan:`a picture with no text in it (pages: {pages}), such as a scan. Nothing can be read from it here.`,pdfProtected:`protected by a password: not opened`,pdfDamaged:`damaged, or not a PDF: could not be read`,pdfTooBig:`too large to read here (over 15 MB, or it unpacks to far more than its size): not opened`,pdfTooSlow:`took longer than 15 seconds to read: stopped`,pdfTooMany:`not kept: the page holds {n} PDF files`,pdfRemove:`Remove {name}`,pdfReading:`Reading PDF files: {done} of {total}`,pdfOnly:`Only PDF files so far. This tool checks e-invoice XML files; a PDF is read to be compared with its XML. Add the XML files of these invoices.`,pdfFailed:`The part of the page that reads PDF files could not be loaded. PDF files were skipped: {names}`,projectTitle:`Working project`,projectAbout:`The page keeps no invoice between visits. To go on another day or on another computer, save the list as a project file and load it again.`,projectSave:`Save the project`,projectWarning:`The project file will hold the invoices themselves ({n}), the orders and delivery notes added to them, and the text read from PDF copies: every name, price, amount and bank account in them, and your decisions. It is not encrypted. Keep it where you keep the invoices.`,projectSaveNow:`Save the file`,projectCancel:`Do not save`,projectLoad:`Load a project`,projectLoaded:`Project loaded. Files: {files}.`,projectDecisions:`Marks that came with it, made by whoever saved it: {n}. They stand beside the files and are not your decisions.`,markAccepted:`The project file marks this file as accepted on {day}. That is the mark of whoever saved the project, not your decision here.`,markReturned:`The project file marks this file for correction on {day}. That is the mark of whoever saved the project, not your decision here.`,rowMarkAccepted:`accepted in project`,rowMarkReturned:`to correct in project`,marksLine:`Marks from the project file: {n}. They are not your decisions.`,marksTake:`Take them over as mine`,marksTakeSure:`Take over {n}? Files that show anything will ask you to look again.`,marksDrop:`Drop the marks`,marksTaken:`Taken over as your decisions: {n}. A file that shows any finding is marked "look again".`,projectSkipped:`Left out, because they did not fit the limits: {n}.`,projectUnreadable:`This is not a project file of this page, or it is damaged. Nothing was loaded.`,projectTooBig:`The project file is too large ({mb} MB; the limit is 60 MB). Nothing was loaded.`,projectNotSaved:`The list is too large for one project file (the limit is 60 MB). Remove some files and save again.`,storedNothing:`This browser keeps nothing for this page but the language choice.`,storedWhat:`Kept in this browser: decisions about files: {decisions} (no invoice text); sellers with confirmed accounts: {sellers}.`,storedClear:`Clear everything kept here`,storedClearSure:`Really clear it all?`,decisionCopy:`This is the same file as {name}: the same content, character for character. Decide there.`,decisionOpenOther:`Open {name}`,rowCopy:`copy`,decisionNoAccept:`This file was not read as an invoice, so it cannot be accepted here. You can put it on hold or mark it for correction.`,decisionAccountStands:`The warning about the bank account stands. Accepting the file does not confirm the account.`,decisionTwin:`Accepted too: {names}. These files carry the same invoice number from the same seller. Check that it is paid once.`,decisionAsk:`What do you do with this file?`,decisionAccept:`Accept`,decisionReturn:`Request correction`,tabsLabel:`Screens`,tabOverview:`Overview`,tabReview:`Review`,tabMatch:`Match`,mtOrder:`Purchase order`,mtNote:`Delivery note`,mtOrders:`Purchase orders`,mtNotes:`Delivery notes`,mtOrdered:`Ordered`,mtSent:`On the delivery note`,mtSoFar:`{n} so far`,mtInvoiced:`Invoiced`,mtPriceAgreed:`Price in the order`,mtPriceCharged:`Price on the invoice`,mtLineCharged:`Charged for the line`,mtAtAgreed:`At the price in the order`,mtPrice:`Price`,mtTooMany:`Too many`,mtDiff:`Difference without VAT`,mtTogether:`Together with {names}`,mtDiffers:`Differences`,mtOpen:`To settle`,mtAgrees:`Agrees`,mtPartly:`Compared in part`,mtMissing:`Document missing`,mtUnnamed:`No order named`,mtNone:`Not compared`,mtRowAgrees:`agrees`,mtRowOrderOnly:`agrees with the order`,mtRowNoteOnly:`agrees with the delivery note`,mtRowOpen:`not paired yet`,mtRowUnlike:`cannot be compared`,mtRowQuantity:`quantity agrees`,mtRowHigher:`higher price`,mtRowLower:`lower price`,mtRowHeld:`not all delivery notes are here`,mtRowWaits:`a delivered line is not paired yet`,mtRowNoOrder:`its order is not here`,mtRowAlone:`nothing to compare with`,mtLine:`line {n}`,mtNotOrdered:`not in the order`,mtNotSent:`not on the delivery note`,mtNoNoteFor:`no delivery note for its order`,mtByItem:`paired by the item number`,mtByReader:`paired by you`,mtGhostNamed:`Its number is known, its file is not here`,mtGhostUnread:`Its file may be one that is not read yet`,mtGhostNone:`Not named on the invoice`,mtGhostSeveral:`Different files here have this number: choose one`,mtGhostOther:`The file with this number names other firms`,mtTitle:`What differs`,mtBeyondBoth:`Beyond the order and the delivery note, without VAT`,mtBeyondOrder:`Beyond the order, without VAT`,mtBeyondNote:`Beyond the delivery note, without VAT`,mtBelow:`Less than in the order, without VAT`,mtOnlyTogether:`By itself this invoice is within its order and delivery note. Together with other invoices it is too much.`,mtNoDifference:`Every line that was compared agrees.`,mtNoMoney:`The difference cannot be put in money.`,mtRounded:`rounded to the cent`,mtUnlikeUnit:`The units differ: {here} and {there}.`,mtUnlikeNumber:`No readable quantity: {where}.`,mtUnlikeCurrency:`The currencies differ: {here} and {there}.`,mtUnlikePrice:`The prices are for different units: {here} and {there}.`,mtAskTitle:`Your answer is needed`,mtAskCount:`Lines that need your answer: {n}`,mtAskOpen:`Choose its line`,mtAskInvoice:`Line {n} of the invoice: which line of the order is it?`,mtAskNote:`Line {n} of the delivery note {doc}: which line is it?`,mtWhyNothing:`Neither an order line nor an item number says which.`,mtWhySeveral:`More than one line fits.`,mtWhyClash:`Its references point to different lines.`,mtWhyNear:`A name or a number is alike, but not the same.`,mtWhyAbsent:`It names an order line that the order does not have.`,mtWhyEither:`It fits, but it may also belong to an order that is not here.`,mtChoose:`Choose a line`,mtLikely:`Alike`,mtOtherLines:`Other lines`,mtNoneOrder:`It is not in the order`,mtNoneNote:`None of these`,mtPair:`Pair`,mtAskLeft:`Lines still to pair after these: {n}.`,mtOfferMore:`Lines that are not offered here: {n}.`,mtAnswers:`Your answers: {n}`,mtAnswerDoc:`{doc} goes with this invoice`,mtRefInvoice:`invoice line {n}`,mtRefNote:`delivery note {doc}, line {n}`,mtRefOrder:`order {doc}, line {n}`,mtUndo:`Take back`,wdAccept:`Accept as is`,wdReturn:`Needs correction`,wdAbout:`difference {n}`,wdCount:`Differences you have answered: {n} of {all}`,wdParts:`The difference by your answers`,wdAccepted:`Accepted as is: {n}`,wdReturned:`Needs correction: {n}`,wdOpen:`Not answered yet: {n}`,wdNoSum:`no sum`,wdIsAccepted:`accepted`,wdIsReturned:`needs correction`,wdSaidAccepted:`You accepted this difference as it is.`,wdSaidReturned:`You marked this difference for correction.`,noteAccepted:`Not in the note because you accepted them: {n}.`,decisionAgainst:`You accepted this file, although you marked differences for correction: {n}.`,mtAgain:`Compared with the wrong line?`,mtWhyAgain:`Choose the right line: the sums are worked out again.`,mtKeptVisit:`Your answers hold until the page is closed. The project file does not keep them.`,mtHintOwn:`Take the order from your own system, not from the seller. The delivery note is the seller's paper: it says what was sent, so count what arrived.`,mtForOthers:`Lines on the delivery notes that are for other orders: {n}. They are left out.`,mtNotInvoiced:`Lines of the order that are not on this invoice: {n}. They may come on another one.`,mtAdjusted:`Lines with a discount or a charge of their own: {lines}. Only the price before it is compared.`,mtNoPrice:`Lines without a price in the order or on the invoice: {lines}. Only their quantity is compared.`,mtPerOther:`Lines priced for another unit than the one that is counted: {lines}. Their price is compared, their amount is not.`,mtExtrasOpen:`Discounts and charges on the whole invoice: {here}. In the order: {there}. Compare them yourself: they are not counted in the difference.`,mtMissingDocs:`Named, but not here: {names}. The comparison is not complete.`,mtUnreadDocs:`Orders and delivery notes that are not read yet: {n}. What is missing may be among them.`,mtSeveralDocs:`Different documents with the number {number} are here. Choose one in the list, or remove the wrong one.`,mtOtherFirms:`A document with the number {number} is here, but it names other firms. It is not used.`,mtStateCredit:`A credit note gives money back. Its lines are not compared with an order here.`,mtStateUnnamed:`This invoice names neither an order nor a delivery note. If you know which one belongs to it, choose it in the list of documents.`,mtStateMissing:`This invoice names documents that are not here. Add the files, and its lines are compared with them one by one.`,mtStateUnread:`This file was not read as an invoice, so there is nothing to compare.`,mtNoLines:`This invoice has no lines, so there is nothing to compare line by line.`,mtSellerOrder:`Seller in the order`,mtSellerInvoice:`Seller on the invoice`,mtStartText:`Add them as UBL 2.1 files (Order and DespatchAdvice). The numbers the documents state pair them with the invoice, then every line is compared.`,mtStartSample:`No files at hand? See an invented invoice beside its order and delivery note.`,mtTrySample:`Try sample documents`,mtExport:`Save the comparison (Excel)`,mtDocsTitle:`Orders and delivery notes: {n}`,mtDocWith:`compared with {names}`,mtDocWaiting:`not read yet`,mtDocUnreadable:`cannot be read: {why}`,mtAloneCopy:`not used: the same document is here already`,mtAloneNoNumber:`not paired: it states no number`,mtAloneSeveral:`not paired: another document here has the same number`,mtAloneOther:`not paired: an invoice names this number, but the firms are others`,mtAlonePassed:`not used: another one with this number is compared`,mtAloneNotNamed:`not paired: its invoice is not here`,mtAloneUnchecked:`not paired yet: some invoices are still to be checked`,mtBelongs:`Compare with this invoice`,mtShow:`Show in Match`,mtReviewMore:`Other findings on this invoice: {n}`,mtReviewOpen:`Open in Review`,mtTableLabel:`The lines of the order, the delivery note and the invoice side by side`,mtListLabel:`Invoices to compare`,tradeOnly:`Only orders and delivery notes so far. Add the invoices they belong to.`,tradePdf:`{names}: read as a PDF copy of an invoice. An order or a delivery note is compared only as an XML file (UBL 2.1).`,tradeSkipped:`One list holds {n} orders and delivery notes. The rest were skipped.`,caseMatchTitle:`More on the invoice than in the order`,caseMatchText:`The order and the delivery note say 10 lamps, the invoice says 12.`,caseMatchNote:`The order and the delivery note both say 10 lamps, and the invoice asks for 12. The two extra lamps come to 160.00 EUR without VAT.`,ovIssued:`Issued from {from} to {to}`,ovIssuedOn:`Issued on {day}`,ovDone:`Check complete`,ovPause:`Pause`,ovChecked:`Files checked`,ovReady:`Ready to export`,ovWaiting:`Need a person`,ovReadyMeans:`Ready means that no error or warning was found, or that you accepted the file.`,ovCopies:`Copies of the same file, not counted: {n}.`,stReady:`Ready`,stReview:`Needs review`,stReturned:`To correct`,stPending:`Not checked`,stHeld:`On hold`,ovDocuments:`Documents`,ovSearch:`Number, seller or file`,ovShow:`How to list the documents`,ovBySeller:`By seller`,ovByDocument:`One by one`,ovAll:`All`,ovNoSeller:`Seller not read`,ovInvoice:`Invoice`,ovAmount:`Amount to pay`,ovState:`State`,ovNone:`Nothing here matches.`,ovPage:`{from} to {to} of {total}`,ovPrev:`Previous`,ovNext:`Next`,ovQueue:`Review queue`,ovFlagged:`waiting for a person`,ovKinds:`What was found`,ovAllSellers:`All sellers`,ovWithHeld:`With files on hold ({n})`,ovReset:`Reset`,ovStart:`Review {files}`,ovQueueEmpty:`Nothing is waiting. The ready files can be exported.`,ovQueueWait:`Nothing found so far. The check is not finished.`,ovExport:`Export`,ovFormat:`Format`,ovPrint:`Print or PDF`,ovInclude:`Include`,ovIncReady:`Ready files only`,ovIncAll:`All files, each with its state`,ovLeftOut:`Left out because they are not ready: {n}.`,ovExportGo:`Export {files}`,ovPrintGo:`Print {files}`,queueOn:`From the overview: {files}`,queueOff:`Show the whole list`,ovReportTitle:`Invoice check`,ovReportNote:`Made on {day} with Invoice Intelligence {version}. "Ready" means that the rules checked here found nothing or that a person accepted the file. It is not a certificate of compliance.`,titleTotal:`The total does not add up`,titleTwice:`Possible duplicate`,titleTwiceMaybe:`Looks like another invoice`,titleNoVat:`Missing VAT number`,titleIban:`The account number has a mistake`,titleAccounts:`One seller, different accounts`,titleNewAccount:`A new account for this seller`,titlePdfAccount:`The PDF shows another account`,titleDue:`Due before it was issued`,titleAccount:`Check the bank account`,titleWho:`Check who this is from`,titleSum:`An amount does not add up`,titleOrder:`Differs from the order`,titleOrdOrdered:`More was invoiced than ordered`,titleOrdDelivered:`More was invoiced than the delivery note shows`,titleOrdHigher:`This costs more than in the order`,titleOrdLower:`This costs less than in the order`,titleOrdUnordered:`This was not in the order`,titleOrdUnlike:`A line cannot be compared`,titleOrdOpen:`Unclear what belongs together`,titleOrdSeller:`The order is with another seller`,titleOrdTogether:`Too much together with other invoices`,titleOrdPartly:`Not everything was compared`,titleVat:`VAT does not follow the rules`,titleForm:`A value is written wrongly`,titleExtra:`Something extra in the file`,titleFile:`The file could not be checked`,titleField:`Something is missing or does not agree`,cmpDifference:`Difference`,findingMore:`Rule and place in the file`,decisionHold:`Keep on hold`,decisionHeld:`On hold since {day}. The file still waits for your decision.`,rowHeld:`on hold`,rowMarkHeld:`on hold in project`,markHeld:`The project file marks this file as on hold since {day}. That is the mark of whoever saved the project, not your decision here.`,heldCount:`On hold: {n}`,decisionOwn:`This is your own mark, kept in this browser. Nothing is sent.`,decisionAccepted:`You accepted this file on {day}.`,decisionReturned:`You marked this file for correction on {day}. Copy the note above and send it to the seller yourself.`,brokenTitle:`This page has failed`,brokenText:`An error stopped it. Your files are untouched, and nothing was sent anywhere. Load the page again and add the files once more.`,brokenAgain:`Load the page again`,decisionReturnedBare:`You marked this file for correction on {day}. Write to the seller yourself what should be corrected.`,decisionUndo:`Take the decision back`,decisionNext:`Next file to decide`,decisionNews:`Found after you decided: {rules}. Look at the file again.`,decisionWithErrors:`Accepted with errors in the file: {n}.`,decisionNotKept:`This browser does not keep decisions: they will be gone when the page is closed.`,decisionImpossible:`Decisions are not available here: the page must be opened over HTTPS or from this computer.`,rowAccepted:`accepted`,rowReturned:`to correct`,rowLookAgain:`look again`,filterOpen:`To decide`,decidedOf:`Decided: {done} of {total}`,decidedAll:`All {total} decided: {accepted} accepted, {returned} to correct.`,decisionsKept:`Decisions kept in this browser: {n}`,decisionsForget:`Forget all decisions`,decisionsForgetSure:`Really forget all {n}?`,payReference:`Payment reference`,payMeans:`Means of payment code`,payTerms:`Terms`,notes:`Notes`,notStated:`not stated`,skippedBig:`Skipped, larger than 5 MB: {names}`,skippedMany:`One list holds {n} files. The rest were skipped.`,skippedUnreadable:`Could not be opened: {names}`,dropNow:`Drop the files to check them`,footer:`Version {version}. Rule numbers follow the EN 16931 validation artefacts 1.3.17 and Peppol BIS Billing 3.0; the wording of the explanations is ours.`},ec={checkAgainst:`Pārbaudīt pēc`,profilePeppol:`Peppol BIS Billing 3.0`,profileEn:`Tikai EN 16931`,language:`Valoda`,dropTitle:`Ievelciet šeit rēķinu XML failus`,dropText:`UBL 2.1 rēķini un kredītrēķini, katrs līdz 5 MB. Failus var ievilkt jebkurā šīs lapas vietā, arī kopā ar to PDF kopijām.`,chooseFiles:`Izvēlēties failus`,loadSamples:`Ielādēt parauga rēķinus ({n})`,samplesHint:`Uzņēmumi paraugos ir izdomāti. Lielākajā daļā paraugu ir pa vienai apzināti ieliktai kļūdai.`,factLocalTitle:`Faili paliek šajā datorā`,factLocalText:`Tie tiek nolasīti šajā pārlūka cilnē. Lapai nav servera, uz kuru tos sūtīt.`,factRulesTitle:`{n} noteikumi`,factRulesText:`{en} no Eiropas standarta EN 16931, {peppol} no Peppol BIS Billing 3.0 un {own} pašu pārbaudes, piemēram, dublikāti vienā paketē.`,factLimitTitle:`Tas nav sertifikāts`,factLimitText:`Tīrs rezultāts nozīmē, ka šie noteikumi neko neatrada. Tas neaizstāj oficiālo validatoru vai grāmatvedi.`,addFiles:`Pievienot failus`,clearList:`Notīrīt sarakstu`,report:`Pārskats par visiem failiem`,exportCsv:`Saglabāt kā CSV`,exportJson:`Saglabāt kā JSON`,filterLabel:`Rādīt`,filterAll:`Visi`,filterFail:`Kļūdas`,filterWarn:`Brīdinājumi`,filterPass:`Tīri`,files_one:`{n} fails`,files_many:`{n} faili`,errors_one:`{n} kļūda`,errors_many:`{n} kļūdas`,warnings_one:`{n} brīdinājums`,warnings_many:`{n} brīdinājumi`,notes_one:`{n} piezīme`,notes_many:`{n} piezīmes`,listLabel:`Pārbaudītie faili`,checking:`Pārbauda: {done} no {total}`,stopCheck:`Apturēt`,stoppedCount:`Nav pārbaudīti: {n}`,checkRest:`Pārbaudīt`,rowWaiting:`gaida pārbaudi`,rowStopped:`nav pārbaudīts`,waitingTitle:`Gaida pārbaudi`,waitingText:`Faili tiek pārbaudīti pa vienam, fonā. Šim failam kārta vēl nav pienākusi.`,stoppedTitle:`Nav pārbaudīts`,stoppedText:`Jūs apturējāt pārbaudi, pirms šis fails bija pabeigts. Par to nekas nav zināms: tas var būt gan kārtībā, gan ne.`,checkNow:`Pārbaudīt tagad`,emptyFilter:`Šim filtram neatbilst neviens fails.`,stampPass:`TĪRS`,stampWarn:`BRĪDINĀJUMI`,stampFail:`KĻŪDAS`,stampUnreadable:`NELASĀMS`,verdictPass:`tīrs`,verdictWarn:`brīdinājumi`,verdictFail:`kļūdas`,invoice:`Rēķins`,creditNote:`Kredītrēķins`,noNumber:`(bez numura)`,unreadableTitle:`Nav nolasāms kā rēķins`,remove:`Izņemt no saraksta`,findings:`Konstatējumi`,noFindings:`Šī profila noteikumi šajā failā neko neatrada.`,sevFatal:`Kļūda`,sevWarning:`Brīdinājums`,sevInfo:`Piezīme`,sourceOwn:`Pašu pārbaude`,lineInFile:`Faila {n}. rinda`,wholeDocument:`Par dokumentu kopumā`,showOnInvoice:`Parādīt {n}. konstatējumu rēķinā`,markLabel:`{n}. konstatējums: {rule}`,rulesInEnglish:`Noteikumu skaidrojumi šajā versijā ir angļu valodā.`,asWritten:`Vērtības rādītas tā, kā tās ierakstītas failā. Šeit nekas netiek pārrēķināts.`,seller:`Pārdevējs`,buyer:`Pircējs`,vatNumber:`PVN numurs`,regNumber:`Reģistrācijas numurs`,endpoint:`Elektroniskā adrese`,number:`Numurs`,issueDate:`Izrakstīšanas datums`,dueDate:`Apmaksas termiņš`,currency:`Valūta`,typeCode:`Dokumenta veida kods`,reference:`Pircēja atsauce vai pasūtījums`,lines:`Rindas`,rowsShown:`Šeit parādītas {shown} no {total} rindām: pirmās un visas rindas ar konstatējumiem.`,showAllRows:`Rādīt visu`,andMore:`un vēl {n}`,findingsShown:`Šeit parādīti pirmie {shown} no {total} konstatējumiem.`,colNo:`Nr.`,colItem:`Prece vai pakalpojums`,colQty:`Daudzums`,colPrice:`Cena`,colVat:`PVN`,colNet:`Summa bez PVN`,per:`par {n}`,discount:`Atlaide`,charge:`Piemaksa`,docAllowances:`Atlaides un piemaksas visam rēķinam`,colAmount:`Summa`,colReason:`Iemesls`,vatBreakdown:`PVN sadalījums`,colCategory:`Kategorija`,colRate:`Likme`,colTaxable:`Apliekamā summa`,colVatAmount:`PVN summa`,totals:`Kopsummas`,totLineNet:`Rindu summa`,totAllowances:`Atlaides`,totCharges:`Piemaksas`,totExclusive:`Kopā bez PVN`,totTax:`PVN`,totInclusive:`Kopā ar PVN`,totPrepaid:`Samaksāts avansā`,totRounding:`Noapaļošana`,totPayable:`Summa apmaksai`,payment:`Apmaksa`,payAccount:`Konts`,payAccountAlso:`Vēl viens konts`,payAccountsOmitted:`Vēl konti`,accountsOmitted:`failā vēl {n}, šeit nav parādīti`,acctUnknown:`Šim pārdevējam vēl nav apstiprināta konta.`,acctConfirm:`Konts ir pareizs: iegaumēt`,acctConfirmed:`Jūsu apstiprināts šim pārdevējam (kopš {since}).`,acctChanged:`Nav starp kontiem, kurus apstiprinājāt šim pārdevējam.`,acctConfirmToo:`Arī šis ir pareizs: iegaumēt`,acctIdentity:`Konts ir apstiprināts, bet šis nosaukums vai numurs nav tas, ko apstiprinājāt: {ids}.`,acctSameSeller:`Tas ir tas pats pārdevējs: iegaumēt`,acctAlsoNew:`Šajā rēķinā jauns arī: {ids}.`,acctListedAs:`Jūsu sarakstā: {names}.`,acctHow:`Vispirms pajautājiet pārdevējam, zvanot uz jau zināmu tālruņa numuru. Saraksts glabājas tikai šajā pārlūkā.`,acctFull:`Sarakstā tam nav vietas (20 konti vienam pārdevējam, 2000 pārdevēji). Vispirms aizmirstiet kādu ierakstu.`,sellersTitle:`Pārdevēji ar apstiprinātu kontu: {n}`,sellersAbout:`Jūsu pašu saraksts. Atveriet rēķinu un apstipriniet tā bankas kontu; vēlāks šī pārdevēja rēķins ar citu kontu saņems brīdinājumu. Glabājas tikai šajā pārlūkā, nekas netiek nosūtīts.`,sellersEmpty:`Vēl nekas nav apstiprināts.`,sellerSince:`kopš {since}`,sellerForget:`Aizmirst`,sellerForgetLabel:`Aizmirst {name}`,sellersForgetAll:`Aizmirst visus`,sellersForgetSure:`Tiešām aizmirst visus {n}?`,sellersSave:`Saglabāt sarakstu`,sellersLoad:`Ielādēt sarakstu`,sellersLoaded:`Saraksts ielādēts.`,sellersSkipped:`Izlaisti: {n} nepareizas formas ieraksti.`,sellersUnreadable:`Šis fails nav šeit saglabāts saraksts.`,sellersNotStored:`Šis pārlūks neļauj lapai glabāt sarakstu: aizverot lapu, tas pazūd. Saglabājiet to failā.`,sellersCorrupt:`Pārlūkā glabāto sarakstu neizdevās nolasīt, tas netika izmantots.`,noteTitle:`Ziņa pārdevējam`,noteCopy:`Kopēt ziņu`,noteCopied:`Nokopēts.`,noteCopyFailed:`Teksts ir iezīmēts: nokopējiet to ar Ctrl+C vai ⌘C.`,noteLeftOut:`Ziņā nav iekļauts ({n}): konstatētais par bankas kontu, pārdevēja identitāti, dublikātiem un to, kas pasūtījumā vēl jāprecizē. Tas ir jums, nevis sūtītājam. Par konta maiņu jautājiet pa tālruni, nevis atbildot uz šo rēķinu.`,noteSubjectErrors:`Rēķins {number} ({date}): lūdzu, izlabojiet un nosūtiet vēlreiz`,noteSubjectWarnings:`Rēķins {number} ({date}): lūdzu, apskatiet`,noteHello:`Labdien!`,noteIntro:`Pārbaudījām jūsu e-rēķinu {number} (izrakstīts {date}, fails {file}) pēc {standard}.`,noteErrorsLead:`Šādā veidā to nevaram pieņemt. Jāizlabo ({n}):`,noteWarningsLead:`Lūdzu, apskatiet arī ({n}):`,noteOnlyWarningsLead:`Kļūdu nav, bet lūdzu, apskatiet ({n}):`,noteLine:`faila {n}. rinda`,noteSubjectOrder:`Rēķins {number} ({date}): atšķiras no pasūtījuma`,noteIntroOrder:`Salīdzinājām jūsu rēķinu {number} (izrakstīts {date}, fails {file}) ar pasūtījuma dokumentiem.`,noteOrderLead:`Salīdzinot ar pasūtījuma dokumentiem, nesakrīt ({n}):`,noteOrderAsk:`Lūdzu, izlabojiet rēķinu vai paziņojiet, kas ir norunāts citādi.`,noteFooter:`Sarakstu sagatavoja automātiska pārbaude (Invoice Intelligence {version}). Tā nav oficiāla validācija.`,exportList:`Saglabāt rēķinu sarakstu`,exportListHint:`Sarakstā ir viena rinda katram rēķinam (numurs, pārdevējs, datumi, summas, konts), lai salīdzinātu ar grāmatvedības programmas sarakstu.`,caseOpen:`Atvērt gadījumu`,caseTotalTitle:`Kopsumma, kas nesakrīt`,caseTotalText:`Kopsumma ar PVN nav tā, ko dod rindu summas.`,caseTotalNote:`Rēķinā norādīta viena kopsumma, bet tā rindas un PVN dod citu. Abi skaitļi ir atradumā, un atzīme rēķinā parāda vietu.`,caseTwiceTitle:`Viens rēķins, nosūtīts divreiz`,caseTwiceText:`Divi faili, viens rēķina numurs. Apmaksājot abus, samaksāsiet divreiz.`,caseTwiceNote:`Šajos divos failos ir viens un tas pats rēķina numurs no viena pārdevēja. Atradumā nosaukts otrs fails.`,caseAccountTitle:`Cits bankas konts`,caseAccountText:`Divi viena pārdevēja rēķini prasa maksāt uz diviem kontiem.`,caseAccountNote:`Divos viena pārdevēja rēķinos norādīti dažādi bankas konti. Lapa nevar zināt, kurš ir pareizs, tāpēc atzīmē abus, līdz jūs vienu apstiprināt. Jautājiet pārdevējam pa tālruni, nevis atbildot uz rēķinu.`,caseHostileTitle:`Fails, kas sniedzas ārpus sevis`,caseHostileText:`XML fails var mēģināt ielasīt citus failus no jūsu datora. Šis tiek noraidīts pirms lasīšanas.`,caseHostileNote:`Šajā failā ir DOCTYPE deklarācija, ar ko šādi uzbrukumi sākas. Fails tiek noraidīts pirms satura lasīšanas, un nekas no tā netiek rādīts.`,caseShown:`Ko šis gadījums parāda`,pdfDemoText:`Rēķins bieži atnāk divreiz: kā XML fails programmai un kā PDF cilvēkam. Lapa nolasa abus un noliek tos blakus.`,pdfDemoOpen:`Atvērt PDF, kurā norādīts cits konts`,pdfDemoNote:`Šī rēķina XML failā ir viens bankas konts, bet tā PDF kopijā redzams cits. Cilvēks lasa PDF, programma maksā pēc XML. Atradumā nosaukti abi konti.`,pdfTitle:`PDF faili: {n}`,pdfAbout:`PDF tiek nolasīts šajā datorā. Ja tajā iekšā ir e-rēķins, tiek pārbaudīts tas. Citādi tā teksts tiek nolikts blakus tā paša rēķina XML: bankas konts un apmaksājamā summa.`,pdfInvoice:`iekšā ir e-rēķins ({attachment}): pārbaudīts kā saraksta rinda. Tā lapas ar to netika salīdzinātas.`,heroTitle:`Pārbaudiet ienākošos rēķinus, pirms tos apmaksājat`,heroText:`Piegādātājs sūta e-rēķinu kā XML failu jūsu grāmatvedības programmai, bieži ar PDF kopiju jums. Šī lapa nolasa abus un parāda, kuram rēķinam vajag jūsu uzmanību: kopsumma, kas nesakrīt, tas pats rēķins atsūtīts divreiz, vairāk preču, nekā pasūtīts, PDF, kas prasa citu bankas kontu. Kur ir problēma, kāpēc tā ir svarīga un ko darīt.`,tryDemo:`Izmēģināt demonstrāciju`,tryDemoHint:`Divpadsmit izdomāti faili no vienas nedēļas pasta, pārbaudīti ar īstajiem noteikumiem. Apmēram minūte.`,useOwn:`Izmantot savus failus`,useOwnHint:`UBL 2.1 rēķini un kredītrēķini kā XML, līdz 5 MB katrs, ar PDF kopijām, pasūtījumiem un pavadzīmēm, ja tādi ir. Vai ievelciet tos jebkur šajā lapā.`,howTitle:`Kā tas notiek`,how1Title:`Ievelciet failus`,how1Text:`XML rēķinus un to PDF kopijas, kā tie pienāca pastā, un savus pasūtījumus, ja tie ir failos.`,how2Title:`Redziet, kam vajag uzmanību`,how2Text:`Katrs rēķins ir tīrs, ar brīdinājumiem vai ar kļūdām. Katrs atradums ir atzīmēts uz rēķina un pasaka, kāpēc tas ir svarīgi.`,how3Title:`Izlemiet un nododiet tālāk`,how3Text:`Pieņemiet vai atgrieziet ar piezīmi pārdevējam, kas ir gatava kopēšanai. Saglabājiet pārskatu vai rēķinu sarakstu bankas salīdzināšanai.`,factCheckedTitle:`Salīdzināts ar oficiālajiem noteikumiem`,factCheckedText:`Uz 3\xA0685 testa dokumentiem, kurus oficiālie EN 16931 un Peppol noteikumi spēja novērtēt, šī lapa nonāca pie tā paša sprieduma par katru (mērīts 2026-12-23).`,moreTitle:`Vai apskatiet vienu lietu pa reizei`,tourTitle:`Demonstrācija: vienas nedēļas pasts`,tourLead:`Septiņi rēķini ar trim PDF kopijām, pasūtījums un pavadzīme. Piecām lietām tajos vajag cilvēku.`,tourEnd:`Beigt demonstrāciju`,tourBack:`Atpakaļ`,tourNext:`Tālāk`,tourDone:`Gatavs: turpināt darbu ar šiem failiem`,tourFold:`Paslēpt ceļvedi`,tourUnfold:`Rādīt ceļvedi`,tourTotalTitle:`Kopsumma, kas nesakrīt`,tourTotalText:`Rēķinā PK-2026-0412-F01 kopsumma ar PVN ir 1.00, bet tā paša rindas dod 323.07. Sarkanās atzīmes uz rēķina rāda abas vietas.`,tourTotalDo:`Zem konstatējumiem nospiediet "Pieprasīt labojumu". Piezīme pārdevējam ir uzrakstīta jūsu vietā, un to var nokopēt.`,tourTwiceTitle:`Tas pats rēķins atsūtīts divreiz`,tourTwiceText:`PK-2026-0413 pienāca divos e-pastos, kā "PK-2026-0413.xml" un "PK-2026-0413 (1).xml". Abos failos ir tas pats pārdevējs un numurs. Apmaksāt abus nozīmē maksāt divreiz.`,tourTwiceDo:`Paturiet vienu failu un otru izņemiet ar "Izņemt no saraksta" blakus tā virsrakstam.`,tourPdfTitle:`PDF prasa citu kontu`,tourPdfText:`PK-2026-0413 XML fails prasa maksāt uz LV85…0101. Tā PDF kopija, kuru lasa cilvēks, rāda LV94…0909. Programma maksā pēc XML, cilvēks apstiprina pēc PDF.`,tourPdfDo:`Vēl nemaksājiet. Pajautājiet pārdevējam, kurš konts ir pareizs, pa tālruni, kas jums jau ir.`,tourAccountTitle:`Viens pārdevējs, divi konti`,tourAccountText:`MP-0057 un MP-0061 ir no viena pārdevēja un prasa maksāt uz dažādiem bankas kontiem. Tas var būt otrs konts, kļūda vai krāpšanas mēģinājums.`,tourAccountDo:`Apstipriniet pareizo kontu pie pārdevēja, tad zem maksājuma datiem nospiediet "Konts ir pareizs: iegaumēt". Lapa to atceras nākamajam rēķinam.`,tourMatchTitle:`Vairāk lampu, nekā pasūtīts`,tourMatchText:`PG-2056 prasa samaksu par 12 lampām. Pasūtījumā DB-PO-7816 un pavadzīmē DN-043 ir 10. Trīs dokumenti stāv līdzās, un divas liekās lampas maksā 160.00 EUR bez PVN.`,tourMatchDo:`Saskaitiet saņemtās lampas. Ja to ir desmit, atzīmējiet atšķirību "Jālabo", nospiediet "Pieprasīt labojumu" un nokopējiet piezīmi pārdevējam.`,tourScanTitle:`Fails, kuru nevar pārbaudīt`,tourScanText:`"skenets-ligums.pdf" ir skenējums: lapas attēls bez teksta. Lapa to pasaka PDF kopiju sarakstā, nevis min, kas tajā ir.`,tourScanDo:`Izlasiet to paši vai lūdziet sūtītājam rēķinu kā XML failu.`,tourFineTitle:`Rēķins, par kuru nav ko teikt`,tourFineText:`PK-2026-0412 izturēja visus noteikumus, un tā PDF kopija rāda to pašu numuru, summu un kontu.`,tourFineDo:`Nospiediet "Pieņemt". Tad zem failu saraksta ar "Saglabāt kā CSV" vai "Saglabāt kā JSON" saglabājiet pārskatu, bet ar "Saglabāt rēķinu sarakstu" sarakstu bankas salīdzināšanai.`,cmpTotalTitle:`Norādītā kopsumma un tas, ko dod paša rēķina summas`,cmpTwiceTitle:`Divi faili, viens rēķins`,cmpPdfTitle:`XML fails un tā PDF kopija nosauc dažādus kontus`,cmpAccountTitle:`Viens pārdevējs, divi faili, dažādi konti`,cmpStated:`Norādīts rēķinā`,cmpFromParts:`Ko dod paša rēķina summas`,cmpThisFile:`Šis fails`,cmpOtherFile:`Cits fails sarakstā`,cmpXml:`XML fails: pēc tā maksā programma`,cmpPdf:`PDF kopija: to lasa cilvēks`,cmpWhatTotal:`Kopsumma ar PVN`,cmpWhatNumber:`Rēķina numurs`,cmpWhatAccount:`Maksāt uz kontu`,cmpToPay:`Summa apmaksai`,cmpMore:`Un vēl {n}.`,whyTitle:`Kāpēc tas ir svarīgi`,doTitle:`Ko var darīt`,whyAccount:`Maksājums pēc šī faila aiziet uz tajā norādīto kontu. Ja tas nav pārdevēja konts, naudu atgūt ir grūti.`,doAccount:`Pirms maksāšanas apstipriniet kontu pie pārdevēja pa tālruni, kas jums jau ir, nevis pa rēķinā norādīto. Tad apstipriniet to šeit vai atgrieziet rēķinu.`,whyWho:`Rēķins, kas izskatās pēc zināma pārdevēja rēķina, bet nav no viņa, ir veids, kā maksājumu novirza.`,doWho:`Salīdziniet nosaukumu, reģistrācijas un PVN numuru ar to, kas jums par šo pārdevēju ir. Ja atšķiras, pirms maksāšanas jautājiet pārdevējam.`,whyTwice:`Viens rēķins sarakstā divreiz ir veids, kā vienu rēķinu apmaksā divreiz.`,doTwice:`Paturiet vienu failu un otru noņemiet. Ja tie atšķiras, jautājiet pārdevējam, kurš ir spēkā.`,whyOrder:`Rēķins pats par sevi var būt pareizs un tomēr prasīt vairāk, nekā pasūtīts vai piegādāts, vai citu cenu, nekā norunāts.`,whyOrdSeller:`Pasūtījums veikts pie viena uzņēmuma, bet samaksu prasa cits. Tam var būt pamatots iemesls, taču tāpat izskatās arī viltots rēķins.`,whyOrdPartly:`Daļā, kas nav salīdzināta, var slēpties atšķirība.`,doOrder:`Ja pasūtījums kopš tā laika nav mainīts, lūdziet pārdevējam labotu rēķinu. Pavadzīmi raksta pats sūtītājs: saskaitiet, kas tiešām saņemts.`,doOrdLower:`Parasti nekas: no jums prasa mazāk, nekā norunāts. Ja pārdevējs to vēlāk izlabos, var pienākt otrs rēķins.`,doOrdUnlike:`Šeit nekas netiek pārrēķināts. Salīdziniet šo rindu paši, piemēram, pēc gabalu skaita iepakojumā.`,doOrdOpen:`Atveriet ekrānu “Salīdzināšana” un norādiet, kura rinda kurai atbilst vai kurš dokuments ir domāts. To varat zināt tikai jūs.`,doOrdSeller:`Pirms maksāšanas jautājiet tam, kurš pasūtīja: pasūtījums var būt pārgājis citam uzņēmumam, vai arī numurā ir kļūda.`,doOrdTogether:`Atveriet pārējos šī pasūtījuma rēķinus. Kāds no tiem var būt dublikāts, vai arī pasūtījums ir mainīts un piegādāts vairāk.`,doOrdPartly:`Pievienojiet trūkstošos dokumentus vai pārbaudiet šīs daļas paši. Tās redzamas ekrānā “Salīdzināšana”.`,whySum:`Summas neizriet cita no citas. Kas maksā vai grāmato pēc kopsummas, ņem skaitli, ko rindas nedod.`,doSum:`Atgrieziet pārdevējam un lūdziet labotu rēķinu. Zemāk esošajā piezīmē ir norādītais un no rindām iegūtais.`,whyVat:`PVN failā neatbilst standarta noteikumiem šai kategorijai, tāpēc no tā iegrāmatotais nodoklis var būt nepareizs.`,doVat:`Lūdziet pārdevējam labot kategoriju, likmi vai pamatojumu. Ja neesat pārliecināts, vai grāmatot tādu, kāds tas ir, jautājiet grāmatvedim.`,doNoVat:`Lūdziet pārdevējam labotu rēķinu, kurā ir PVN numurs. Zemāk esošo piezīmi var nokopēt, kā ir.`,whyForm:`Vērtībai ir forma vai kods, ko standarts neatļauj. Programma, kas lasa rēķinus, pie tās apstājas vai nolasa nepareizi.`,doForm:`Lūdziet pārdevējam atsūtīt rēķinu vēlreiz ar labotu vērtību. Noteikuma numurs pasaka viņu programmas piegādātājam, kas jāmaina.`,whyExtra:`Failā ir kaut kas, ko standarts šajā vietā neizmanto, vai tas ir biežāk, nekā atļauts. Daudzas programmas to izlaiž; stingra failu noraida.`,doExtra:`Ja pārējais ir pareizi, pats rēķins parasti ir kārtībā. Pasakiet pārdevējam, lai viņu programmu salabo.`,whyFile:`Failu nevarēja pārbaudīt kā rēķinu, tāpēc par tā saturu nekas nav zināms.`,doFile:`Pārbaudiet, vai izvēlēts pareizais fails. Citādi lūdziet sūtītājam rēķinu kā UBL XML failu.`,whyField:`Trūkst kā tāda, ko standarts prasa, vai divas rēķina daļas nesaskan. Saņēmēja programma var failu noraidīt, un lasītājs nevar pateikt, kura daļa ir pareiza.`,doField:`Atgrieziet pārdevējam ar noteikuma numuru. Zemāk esošo piezīmi var nokopēt, kā ir.`,pdfInvoices:`iekšā ir {n} e-rēķini ({attachment}): katrs pārbaudīts kā saraksta rinda. Tā lapas ar tiem netika salīdzinātas.`,pdfSkipped:`Pievienots un nav pārbaudīts: {list}.`,pdfSkippedMore:`Ir vēl citi.`,pdfWhyTooMany:`tiek atvērti tikai {n} pievienoti XML faili`,pdfWhyTooLarge:`lielāks par 5 MB`,pdfWhyUnreadable:`neizdevās nolasīt`,pdfWhyNotInvoice:`nav rēķins`,pdfWhyCii:`CII sintakse, kas šeit netiek pārbaudīta`,pdfFromProject:`Teksts no projekta faila, kāds tas bija saglabātājam; pats PDF šeit nav lasīts.`,pdfFromProjectPart:`projektā nav teikts, cik liela PDF daļa ir šis teksts`,pdfPaperWith:`nolikts blakus: {names}`,pdfPaperAlone:`nevienam saraksta rēķinam nav šāda faila nosaukuma un tā numurs šeit nav minēts: pagaidām nav, ar ko salīdzināt`,pdfPaperCut:`nolasītas tikai pirmās {read} no {pages} lapām`,pdfCii:`iekšā ir e-rēķins CII sintaksē ({attachment}; Factur-X, ZUGFeRD). Šis rīks pārbauda tikai UBL, tāpēc tas netika pārbaudīts.`,pdfScan:`attēls bez teksta (lapas: {pages}), piemēram, skenējums. Šeit no tā neko nevar nolasīt.`,pdfProtected:`aizsargāts ar paroli: netika atvērts`,pdfDamaged:`bojāts vai nav PDF: neizdevās nolasīt`,pdfTooBig:`par lielu, lai šeit lasītu (virs 15 MB vai izpakojas daudzkārt lielāks): netika atvērts`,pdfTooSlow:`nolasīšana ilga vairāk nekā 15 sekundes: apturēta`,pdfTooMany:`nav paturēts: lapā ietilpst {n} PDF faili`,pdfRemove:`Izņemt {name}`,pdfReading:`Lasa PDF failus: {done} no {total}`,pdfOnly:`Pagaidām ir tikai PDF faili. Šis rīks pārbauda e-rēķinu XML failus; PDF tiek nolasīts, lai to salīdzinātu ar tā XML. Pievienojiet šo rēķinu XML failus.`,pdfFailed:`Neizdevās ielādēt lapas daļu, kas lasa PDF failus. PDF faili izlaisti: {names}`,projectTitle:`Darba projekts`,projectAbout:`Lapa starp apmeklējumiem neglabā nevienu rēķinu. Lai turpinātu citā dienā vai citā datorā, saglabājiet sarakstu kā projekta failu un ielādējiet to vēlāk.`,projectSave:`Saglabāt projektu`,projectWarning:`Projekta failā būs paši rēķini ({n}), tiem pievienotie pasūtījumi un pavadzīmes un no PDF kopijām nolasītais teksts: visi nosaukumi, cenas, summas un bankas konti, kā arī jūsu lēmumi. Fails nav šifrēts. Glabājiet to tur, kur glabājat rēķinus.`,projectSaveNow:`Saglabāt failu`,projectCancel:`Nesaglabāt`,projectLoad:`Ielādēt projektu`,projectLoaded:`Projekts ielādēts. Faili: {files}.`,projectDecisions:`Kopā ar to ienākušās atzīmes, ko veicis faila saglabātājs: {n}. Tās redzamas pie failiem un nav jūsu lēmumi.`,markAccepted:`Projekta failā šis fails atzīmēts kā pieņemts {day}. Tā ir projekta saglabātāja atzīme, nevis jūsu lēmums šeit.`,markReturned:`Projekta failā šis fails atzīmēts labošanai {day}. Tā ir projekta saglabātāja atzīme, nevis jūsu lēmums šeit.`,rowMarkAccepted:`pieņemts projektā`,rowMarkReturned:`labot projektā`,marksLine:`Atzīmes no projekta faila: {n}. Tās nav jūsu lēmumi.`,marksTake:`Pārņemt kā manus`,marksTakeSure:`Pārņemt {n}? Faili, kuros kaut kas atrasts, lūgs paskatīties vēlreiz.`,marksDrop:`Atmest atzīmes`,marksTaken:`Pārņemti kā jūsu lēmumi: {n}. Fails, kurā ir kāds atradums, atzīmēts "skatīt vēlreiz".`,projectSkipped:`Izlaisti, jo neiekļāvās ierobežojumos: {n}.`,projectUnreadable:`Šis nav šīs lapas projekta fails, vai arī tas ir bojāts. Nekas netika ielādēts.`,projectTooBig:`Projekta fails ir pārāk liels ({mb} MB; ierobežojums ir 60 MB). Nekas netika ielādēts.`,projectNotSaved:`Saraksts ir pārāk liels vienam projekta failam (ierobežojums ir 60 MB). Izņemiet dažus failus un saglabājiet vēlreiz.`,storedNothing:`Šis pārlūks šai lapai glabā tikai valodas izvēli.`,storedWhat:`Šajā pārlūkā glabājas: lēmumi par failiem: {decisions} (bez rēķinu teksta); pārdevēji ar apstiprinātiem kontiem: {sellers}.`,storedClear:`Dzēst visu šeit glabāto`,storedClearSure:`Tiešām dzēst visu?`,decisionCopy:`Šis ir tas pats fails, kas {name}: saturs sakrīt zīmi pa zīmei. Lemiet tur.`,decisionOpenOther:`Atvērt {name}`,rowCopy:`kopija`,decisionNoAccept:`Šis fails netika nolasīts kā rēķins, tāpēc to šeit nevar pieņemt. Varat to atlikt vai atzīmēt labošanai.`,decisionAccountStands:`Brīdinājums par bankas kontu paliek spēkā. Faila pieņemšana neapstiprina kontu.`,decisionTwin:`Pieņemts arī: {names}. Šajos failos ir viens un tas pats rēķina numurs no viena pārdevēja. Pārliecinieties, ka tas tiek apmaksāts vienu reizi.`,decisionAsk:`Ko darīt ar šo failu?`,decisionAccept:`Pieņemt`,decisionReturn:`Pieprasīt labojumu`,tabsLabel:`Ekrāni`,tabOverview:`Pārskats`,tabReview:`Pārbaude`,tabMatch:`Salīdzināšana`,mtOrder:`Pasūtījums`,mtNote:`Pavadzīme`,mtOrders:`Pasūtījumi`,mtNotes:`Pavadzīmes`,mtOrdered:`Pasūtīts`,mtSent:`Pavadzīmē`,mtSoFar:`pagaidām {n}`,mtInvoiced:`Rēķinā`,mtPriceAgreed:`Cena pasūtījumā`,mtPriceCharged:`Cena rēķinā`,mtLineCharged:`Rēķinā par rindu`,mtAtAgreed:`Par pasūtījuma cenu`,mtPrice:`Cena`,mtTooMany:`Par daudz`,mtDiff:`Starpība bez PVN`,mtTogether:`Kopā ar {names}`,mtDiffers:`Atšķirības`,mtOpen:`Jāizlemj`,mtAgrees:`Sakrīt`,mtPartly:`Salīdzināts daļēji`,mtMissing:`Trūkst dokumenta`,mtUnnamed:`Pasūtījums nav norādīts`,mtNone:`Netiek salīdzināti`,mtRowAgrees:`sakrīt`,mtRowOrderOnly:`sakrīt ar pasūtījumu`,mtRowNoteOnly:`sakrīt ar pavadzīmi`,mtRowOpen:`vēl nav sapārota`,mtRowUnlike:`nevar salīdzināt`,mtRowQuantity:`daudzums sakrīt`,mtRowHigher:`cena augstāka`,mtRowLower:`cena zemāka`,mtRowHeld:`šeit nav visu pavadzīmju`,mtRowWaits:`pavadzīmes rinda vēl nav sapārota`,mtRowNoOrder:`tās pasūtījuma šeit nav`,mtRowAlone:`nav ar ko salīdzināt`,mtLine:`{n}. rinda`,mtNotOrdered:`pasūtījumā nav`,mtNotSent:`pavadzīmē nav`,mtNoNoteFor:`tās pasūtījumam nav pavadzīmes`,mtByItem:`sapārota pēc preces numura`,mtByReader:`sapārojāt jūs`,mtGhostNamed:`Numurs ir zināms, bet faila šeit nav`,mtGhostUnread:`Tā fails, iespējams, vēl nav nolasīts`,mtGhostNone:`Rēķinā nav norādes`,mtGhostSeveral:`Šeit ir dažādi faili ar šo numuru: izvēlieties vienu`,mtGhostOther:`Failā ar šo numuru ir norādīti citi uzņēmumi`,mtTitle:`Kas atšķiras`,mtBeyondBoth:`Virs pasūtījuma un pavadzīmes, bez PVN`,mtBeyondOrder:`Virs pasūtījuma, bez PVN`,mtBeyondNote:`Virs pavadzīmes, bez PVN`,mtBelow:`Mazāk nekā pasūtījumā, bez PVN`,mtOnlyTogether:`Pats par sevi šis rēķins nepārsniedz pasūtījumu un pavadzīmi. Kopā ar citiem rēķiniem ir par daudz.`,mtNoDifference:`Visas salīdzinātās rindas sakrīt.`,mtNoMoney:`Starpību nevar izteikt naudā.`,mtRounded:`noapaļota līdz centam`,mtUnlikeUnit:`Mērvienības atšķiras: {here} un {there}.`,mtUnlikeNumber:`Nav nolasāma daudzuma: {where}.`,mtUnlikeCurrency:`Valūtas atšķiras: {here} un {there}.`,mtUnlikePrice:`Cenas ir par dažādām mērvienībām: {here} un {there}.`,mtAskTitle:`Vajadzīga jūsu atbilde`,mtAskCount:`Rindas, kurām vajag jūsu atbildi: {n}`,mtAskOpen:`Izvēlēties rindu`,mtAskInvoice:`Rēķina {n}. rinda: kura pasūtījuma rinda tā ir?`,mtAskNote:`Pavadzīmes {doc} {n}. rinda: kura rinda tā ir?`,mtWhyNothing:`To nenosaka ne pasūtījuma rinda, ne preces numurs.`,mtWhySeveral:`Der vairāk nekā viena rinda.`,mtWhyClash:`Tās norādes ved uz dažādām rindām.`,mtWhyNear:`Nosaukums vai numurs ir līdzīgs, bet ne tāds pats.`,mtWhyAbsent:`Tajā norādīta rinda, kādas pasūtījumā nav.`,mtWhyEither:`Tā der, bet var piederēt arī pasūtījumam, kura šeit nav.`,mtChoose:`Izvēlieties rindu`,mtLikely:`Līdzīgās`,mtOtherLines:`Citas rindas`,mtNoneOrder:`Pasūtījumā tās nav`,mtNoneNote:`Neviena no šīm`,mtPair:`Sapārot`,mtAskLeft:`Pēc šīm vēl jāsapāro rindas: {n}.`,mtOfferMore:`Rindas, kas šeit nav piedāvātas: {n}.`,mtAnswers:`Jūsu atbildes: {n}`,mtAnswerDoc:`{doc} pieder pie šī rēķina`,mtRefInvoice:`rēķina {n}. rinda`,mtRefNote:`pavadzīmes {doc} {n}. rinda`,mtRefOrder:`pasūtījuma {doc} {n}. rinda`,mtUndo:`Atsaukt`,wdAccept:`Pieņemt, kā ir`,wdReturn:`Jālabo`,wdAbout:`{n}. atšķirība`,wdCount:`Atšķirības ar jūsu atbildi: {n} no {all}`,wdParts:`Starpība pēc jūsu atbildēm`,wdAccepted:`Pieņemts, kā ir: {n}`,wdReturned:`Jālabo: {n}`,wdOpen:`Vēl bez atbildes: {n}`,wdNoSum:`bez summas`,wdIsAccepted:`pieņemts`,wdIsReturned:`jālabo`,wdSaidAccepted:`Jūs šo atšķirību pieņēmāt, kā ir.`,wdSaidReturned:`Jūs šo atšķirību atzīmējāt labošanai.`,noteAccepted:`Ziņā nav iekļautas atšķirības, kuras jūs pieņēmāt: {n}.`,decisionAgainst:`Jūs pieņēmāt šo failu, lai gan atzīmējāt atšķirības labošanai: {n}.`,mtAgain:`Salīdzināts ar nepareizo rindu?`,mtWhyAgain:`Izvēlieties pareizo rindu: summas tiks aprēķinātas no jauna.`,mtKeptVisit:`Jūsu atbildes ir spēkā, līdz lapa tiek aizvērta. Projekta failā tās netiek saglabātas.`,mtHintOwn:`Pasūtījumu ņemiet no savas sistēmas, nevis no pārdevēja. Pavadzīmi raksta pārdevējs: tā rāda, kas nosūtīts, tāpēc saskaitiet, kas saņemts.`,mtForOthers:`Pavadzīmju rindas, kas attiecas uz citiem pasūtījumiem: {n}. Tās nav ņemtas vērā.`,mtNotInvoiced:`Pasūtījuma rindas, kuru šajā rēķinā nav: {n}. Tās var būt citā rēķinā.`,mtAdjusted:`Rindas ar savu atlaidi vai piemaksu: {lines}. Salīdzināta tikai cena pirms tās.`,mtNoPrice:`Rindas, kurām pasūtījumā vai rēķinā nav cenas: {lines}. Salīdzināts tikai to daudzums.`,mtPerOther:`Rindas, kurās cena ir par citu mērvienību nekā daudzums: {lines}. Salīdzināta to cena, bet ne summa.`,mtExtrasOpen:`Atlaides un piemaksas visam rēķinam: {here}. Pasūtījumā: {there}. Salīdziniet tās paši: starpībā tās nav ieskaitītas.`,mtMissingDocs:`Minēts, bet šeit nav: {names}. Salīdzinājums nav pilnīgs.`,mtUnreadDocs:`Pasūtījumi un pavadzīmes, kas vēl nav nolasīti: {n}. Trūkstošais var būt starp tiem.`,mtSeveralDocs:`Šeit ir dažādi dokumenti ar numuru {number}. Izvēlieties vienu sarakstā vai izņemiet nepareizo.`,mtOtherFirms:`Dokuments ar numuru {number} šeit ir, bet tajā ir norādīti citi uzņēmumi. Tas netiek izmantots.`,mtStateCredit:`Kredītrēķins atdod naudu. Tā rindas šeit ar pasūtījumu netiek salīdzinātas.`,mtStateUnnamed:`Šajā rēķinā nav norādīts ne pasūtījums, ne pavadzīme. Ja zināt, kurš dokuments pie tā pieder, izvēlieties to dokumentu sarakstā.`,mtStateMissing:`Rēķinā ir norādīti dokumenti, kuru šeit nav. Pievienojiet failus, un rindas tiks salīdzinātas pa vienai.`,mtStateUnread:`Šis fails netika nolasīts kā rēķins, tāpēc nav ko salīdzināt.`,mtNoLines:`Šajā rēķinā nav nevienas rindas, tāpēc pa rindām nav ko salīdzināt.`,mtSellerOrder:`Pārdevējs pasūtījumā`,mtSellerInvoice:`Pārdevējs rēķinā`,mtStartText:`Pievienojiet tos kā UBL 2.1 failus (Order un DespatchAdvice). Ar rēķinu tos sasaista dokumentos norādītie numuri, pēc tam tiek salīdzināta katra rinda.`,mtStartSample:`Nav failu pie rokas? Apskatiet izdomātu rēķinu līdzās tā pasūtījumam un pavadzīmei.`,mtTrySample:`Izmēģināt paraugus`,mtExport:`Saglabāt salīdzinājumu (Excel)`,mtDocsTitle:`Pasūtījumi un pavadzīmes: {n}`,mtDocWith:`salīdzinājums ar {names}`,mtDocWaiting:`vēl nav nolasīts`,mtDocUnreadable:`nevar nolasīt: {why}`,mtAloneCopy:`netiek izmantots: tāds pats dokuments šeit jau ir`,mtAloneNoNumber:`nav sapārots: tajā nav numura`,mtAloneSeveral:`nav sapārots: šeit ir cits dokuments ar tādu pašu numuru`,mtAloneOther:`nav sapārots: rēķinā ir šis numurs, bet uzņēmumi ir citi`,mtAlonePassed:`netiek izmantots: tiek salīdzināts cits ar šo pašu numuru`,mtAloneNotNamed:`nav sapārots: tā rēķina šeit nav`,mtAloneUnchecked:`vēl nav sapārots: daži rēķini vēl nav pārbaudīti`,mtBelongs:`Salīdzināt ar šo rēķinu`,mtShow:`Parādīt salīdzināšanā`,mtReviewMore:`Citi konstatējumi šajā rēķinā: {n}`,mtReviewOpen:`Atvērt pārbaudē`,mtTableLabel:`Pasūtījuma, pavadzīmes un rēķina rindas līdzās`,mtListLabel:`Salīdzināmie rēķini`,tradeOnly:`Pagaidām tikai pasūtījumi un pavadzīmes. Pievienojiet rēķinus, pie kuriem tie pieder.`,tradePdf:`{names}: nolasīts kā rēķina PDF kopija. Pasūtījumu vai pavadzīmi var salīdzināt tikai kā XML failu (UBL 2.1).`,tradeSkipped:`Vienā sarakstā ir vieta {n} pasūtījumiem un pavadzīmēm. Pārējie izlaisti.`,caseMatchTitle:`Rēķinā vairāk nekā pasūtījumā`,caseMatchText:`Pasūtījumā un pavadzīmē ir 10 lampas, rēķinā 12.`,caseMatchNote:`Pasūtījumā un pavadzīmē ir 10 lampas, bet rēķins prasa samaksu par 12. Divas liekās lampas maksā 160.00 EUR bez PVN.`,ovIssued:`Izrakstīti no {from} līdz {to}`,ovIssuedOn:`Izrakstīti {day}`,ovDone:`Pārbaude pabeigta`,ovPause:`Pauze`,ovChecked:`Pārbaudīti faili`,ovReady:`Gatavi eksportam`,ovWaiting:`Vajadzīgs cilvēks`,ovReadyMeans:`Gatavs nozīmē, ka kļūdu un brīdinājumu nav vai jūs failu pieņēmāt.`,ovCopies:`Viena un tā paša faila kopijas, nav ieskaitītas: {n}.`,stReady:`Gatavs`,stReview:`Jāpārbauda`,stReturned:`Jālabo`,stPending:`Nav pārbaudīts`,stHeld:`Atlikts`,ovDocuments:`Dokumenti`,ovSearch:`Numurs, pārdevējs vai fails`,ovShow:`Kā rādīt dokumentus`,ovBySeller:`Pa pārdevējiem`,ovByDocument:`Pa vienam`,ovAll:`Visi`,ovNoSeller:`Pārdevējs nav nolasīts`,ovInvoice:`Rēķins`,ovAmount:`Summa apmaksai`,ovState:`Stāvoklis`,ovNone:`Nekas neatbilst.`,ovPage:`{from} līdz {to} no {total}`,ovPrev:`Iepriekšējie`,ovNext:`Nākamie`,ovQueue:`Pārbaudes rinda`,ovFlagged:`gaida cilvēku`,ovKinds:`Kas atrasts`,ovAllSellers:`Visi pārdevēji`,ovWithHeld:`Kopā ar atliktajiem ({n})`,ovReset:`Atiestatīt`,ovStart:`Pārbaudīt: {files}`,ovQueueEmpty:`Nekas negaida. Gatavos failus var eksportēt.`,ovQueueWait:`Pagaidām nekas nav atrasts. Pārbaude nav pabeigta.`,ovExport:`Eksports`,ovFormat:`Formāts`,ovPrint:`Druka vai PDF`,ovInclude:`Iekļaut`,ovIncReady:`Tikai gatavos failus`,ovIncAll:`Visus failus ar to stāvokli`,ovLeftOut:`Nav iekļauti, jo nav gatavi: {n}.`,ovExportGo:`Eksportēt: {files}`,ovPrintGo:`Drukāt: {files}`,queueOn:`No pārskata: {files}`,queueOff:`Rādīt visu sarakstu`,ovReportTitle:`Rēķinu pārbaude`,ovReportNote:`Sagatavots {day} ar Invoice Intelligence {version}. "Gatavs" nozīmē, ka šeit pārbaudītie noteikumi neko neatrada vai cilvēks failu pieņēma. Tas nav atbilstības sertifikāts.`,titleTotal:`Kopsumma nesakrīt`,titleTwice:`Iespējams dublikāts`,titleTwiceMaybe:`Līdzīgs citam rēķinam`,titleNoVat:`Trūkst PVN numura`,titleIban:`Konta numurā ir kļūda`,titleAccounts:`Viens pārdevējs, dažādi konti`,titleNewAccount:`Jauns konts šim pārdevējam`,titlePdfAccount:`PDF rāda citu kontu`,titleDue:`Termiņš pirms izrakstīšanas`,titleAccount:`Pārbaudiet bankas kontu`,titleWho:`Pārbaudiet, no kā tas ir`,titleSum:`Kāda summa nesakrīt`,titleOrder:`Atšķiras no pasūtījuma`,titleOrdOrdered:`Rēķinā vairāk, nekā pasūtīts`,titleOrdDelivered:`Rēķinā vairāk nekā pavadzīmē`,titleOrdHigher:`Maksā vairāk nekā pasūtījumā`,titleOrdLower:`Maksā mazāk nekā pasūtījumā`,titleOrdUnordered:`Pasūtījumā tā nav`,titleOrdUnlike:`Rindu nevar salīdzināt`,titleOrdOpen:`Nav skaidrs, kas ar ko kopā`,titleOrdSeller:`Pasūtījums ir citam pārdevējam`,titleOrdTogether:`Kopā ar citiem rēķiniem par daudz`,titleOrdPartly:`Salīdzināts nav viss`,titleVat:`PVN neatbilst noteikumiem`,titleForm:`Vērtība pierakstīta nepareizi`,titleExtra:`Failā ir kaut kas lieks`,titleFile:`Failu nevarēja pārbaudīt`,titleField:`Kaut kā trūkst vai kaut kas nesaskan`,cmpDifference:`Starpība`,findingMore:`Noteikums un vieta failā`,decisionHold:`Atlikt`,decisionHeld:`Atlikts kopš {day}. Fails joprojām gaida jūsu lēmumu.`,rowHeld:`atlikts`,rowMarkHeld:`atlikts projektā`,markHeld:`Projekta failā šis fails atzīmēts kā atlikts kopš {day}. Tā ir projekta saglabātāja atzīme, nevis jūsu lēmums šeit.`,heldCount:`Atlikti: {n}`,decisionOwn:`Tā ir jūsu pašu atzīme, kas glabājas šajā pārlūkā. Nekas netiek nosūtīts.`,decisionAccepted:`Jūs pieņēmāt šo failu {day}.`,decisionReturned:`Jūs atzīmējāt šo failu labošanai {day}. Nokopējiet piezīmi augstāk un nosūtiet to pārdevējam paši.`,brokenTitle:`Šajā lapā radās kļūda`,brokenText:`Lapa ir apstājusies. Jūsu faili nav mainīti, un nekas nav nosūtīts. Ielādējiet lapu no jauna un pievienojiet failus vēlreiz.`,brokenAgain:`Ielādēt lapu no jauna`,decisionReturnedBare:`Jūs atzīmējāt šo failu labošanai {day}. Uzrakstiet pārdevējam paši, kas jālabo.`,decisionUndo:`Atsaukt lēmumu`,decisionNext:`Nākamais neizlemtais fails`,decisionNews:`Atrasts pēc jūsu lēmuma: {rules}. Apskatiet failu vēlreiz.`,decisionWithErrors:`Pieņemts ar kļūdām failā: {n}.`,decisionNotKept:`Šis pārlūks lēmumus neglabā: aizverot lapu, tie pazudīs.`,decisionImpossible:`Lēmumi šeit nav pieejami: lapa jāatver, izmantojot HTTPS, vai no šī datora.`,rowAccepted:`pieņemts`,rowReturned:`labot`,rowLookAgain:`apskatīt vēlreiz`,filterOpen:`Jāizlemj`,decidedOf:`Izlemts: {done} no {total}`,decidedAll:`Visi {total} izlemti: {accepted} pieņemti, {returned} labojami.`,decisionsKept:`Šajā pārlūkā glabātie lēmumi: {n}`,decisionsForget:`Aizmirst visus lēmumus`,decisionsForgetSure:`Tiešām aizmirst visus {n}?`,payReference:`Maksājuma atsauce`,payMeans:`Maksāšanas līdzekļa kods`,payTerms:`Nosacījumi`,notes:`Piezīmes`,notStated:`nav norādīts`,skippedBig:`Izlaisti, jo lielāki par 5 MB: {names}`,skippedMany:`Vienā sarakstā ietilpst {n} faili. Pārējie izlaisti.`,skippedUnreadable:`Neizdevās atvērt: {names}`,dropNow:`Atlaidiet failus, lai tos pārbaudītu`,footer:`Versija {version}. Noteikumu numuri atbilst EN 16931 validācijas artefaktiem 1.3.17 un Peppol BIS Billing 3.0; skaidrojumu formulējumi ir mūsu pašu.`};function tc(e){let t=e===`lv`?ec:e===`ru`?ws:Es;return(e,n)=>t[e].replace(/\{(\w+)\}/g,(e,t)=>String(n?.[t]??``))}function nc(e,t,n,r){if(t===`ru`){let t=Math.abs(r)%100,i=t%10;return i===1&&t!==11?e(`${n}_one`,{n:r}):i>=2&&i<=4&&(t<12||t>14)?Ts[n].replace(`{n}`,String(r)):e(`${n}_many`,{n:r})}return e(`${n}_${(t===`lv`?r%10==1&&r%100!=11:r===1)?`one`:`many`}`,{n:r})}function rc(){try{let e=localStorage.getItem(`invoice-intelligence.lang`);if(e===`en`||e===`lv`||e===`ru`)return e}catch{}let e=navigator.language.toLowerCase();return e.startsWith(`lv`)?`lv`:e.startsWith(`ru`)?`ru`:`en`}var ic=/^IX-(PAY-0[235]|DUP-|NAME-)/,ac=/^IX-ORD-(0[6-9]|10)$/,oc=/^IX-ORD-/;function sc(e,t=200){let n=e.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029\u202a-\u202e\u2066-\u2069]+/g,` `).replace(/ {2,}/g,` `).trim();return n.length>t?`${n.slice(0,t)}…`:n}function cc(e,{match:t,files:n,settled:r}){let i=fo(e,t,n),a=i.some(e=>e.rule===xa),o=[],[s,c]=[0,0];for(let t of i){let n=_o(e,t,r);n===`accepted`?c+=1:a||n===null&&ac.test(t.rule)?s+=1:(n===`returned`||ma(t.rule).severity!==`info`)&&o.push(t)}return{tell:o,kept:s,accepted:c}}function lc(e,t){let n=E(e);return e=>{let r=t[e]?.result.view;return r&&r.number!==``&&n!==``&&E(r)===n?r.number:`another invoice`}}function uc(e,t,n){let{result:r,name:i}=e,{view:a}=r,o=r.findings.filter(e=>ic.test(e.rule)).length,s=r.findings.filter(e=>!ic.test(e.rule)&&!oc.test(e.rule)&&e.severity!==`info`),c=s.filter(e=>e.severity===`fatal`),l=s.filter(e=>e.severity===`warning`),u=n&&a?cc(a,n):{tell:[],kept:0,accepted:0},f={leftOut:o+u.kept,accepted:u.accepted};if(s.length+u.tell.length===0)return{text:``,...f};let p=sc(a?.number??``,60)||`?`,m=sc(a?.issueDate??``,20)||`?`,h=r.profile===`peppol`?`EN 16931, Peppol BIS Billing 3.0`:`EN 16931`,g=(e,n=e.length)=>{let r=e.slice(0,50).map((e,n)=>{let r=e.line>0?`, ${t(`noteLine`,{n:e.line})}`:``,i=e.detail===``?``:` [${sc(e.detail)}]`;return`${n+1}. ${e.rule}${r}: ${e.message}${i}`});return n>50&&r.push(t(`andMore`,{n:n-50})),r},_=c.length+l.length===0,v=[t(c.length>0?`noteSubjectErrors`:_?`noteSubjectOrder`:`noteSubjectWarnings`,{number:p,date:m}),``,t(`noteHello`),``,_?t(`noteIntroOrder`,{number:p,date:m,file:sc(i,120)}):t(`noteIntro`,{number:p,date:m,file:sc(i,120),standard:h})];if(c.length>0&&v.push(``,t(`noteErrorsLead`,{n:c.length}),...g(c)),l.length>0&&v.push(``,t(c.length>0?`noteWarningsLead`:`noteOnlyWarningsLead`,{n:l.length}),...g(l)),a&&u.tell.length>0){let e=lc(a,n?.items??[]),r=e=>nn(e,n?.lang??`en`),i=u.tell.slice(0,50).map(t=>ga(t.rule,t.line,t.path,t.tell(e,r)));v.push(``,t(`noteOrderLead`,{n:u.tell.length}),...g(i,u.tell.length),t(`noteOrderAsk`))}return v.push(``,t(`noteFooter`,{version:d})),{text:v.join(`
`),...f}}var dc=15e6,fc=4e5,pc=5e6,mc=15e3,hc=3e3;function gc(e){let t=e.subarray(0,1024);for(let e=0;e+4<t.length;e+=1)if(t[e]===37&&t[e+1]===80&&t[e+2]===68&&t[e+3]===70&&t[e+4]===45)return!0;return!1}function _c(e){let t=it(e);return t===`doctype`||t===`unreadable`||t.local===`Invoice`||t.local===`CreditNote`?`ubl`:t.local===`CrossIndustryInvoice`?`cii`:`unknown`}function vc(e,t){let n=(e.split(/[\\/]/).pop()??``).replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u2028\u2029\u202a-\u202e\u2066-\u2069\ufeff]+/g,` `).trim().slice(0,200);return n===``?t:n}var yc={AD:24,AE:23,AT:20,BE:16,BG:22,CH:21,CY:28,CZ:24,DE:22,DK:18,EE:20,ES:24,FI:18,FR:27,GB:22,GI:23,GR:27,HR:21,HU:28,IE:22,IS:26,IT:27,LI:21,LT:20,LU:20,LV:21,MC:27,MT:31,NL:18,NO:15,PL:28,PT:25,RO:24,SE:24,SI:19,SK:24,SM:27,TR:26,UA:29},bc=e=>e>=48&&e<=57||e>=65&&e<=90,xc=e=>bc(e)||e>=97&&e<=122,Sc=e=>e===32||e===160||e===8239||e===8201;function Cc(e){let t=new Set,n=Math.min(e.length,fc);for(let r=0;r+15<=n;r+=1){let i=e.charCodeAt(r);if(i<65||i>90||r>0&&xc(e.charCodeAt(r-1)))continue;let a=yc[e.slice(r,r+2)];if(a===void 0)continue;let o=``,s=r;for(;s<n&&o.length<a;){let t=e.charCodeAt(s);if(bc(t))o+=e[s];else if(!(Sc(t)&&o.length>0&&s+1<n&&bc(e.charCodeAt(s+1))))break;s+=1}o.length===a&&(s<n&&xc(e.charCodeAt(s))||x(o)===`ok`&&t.add(o))}return[...t].sort()}function wc(e){return e.replace(/(\p{M}{4})\p{M}+/gu,`$1`).replace(/[\u0131\u0237](?=[\u0300-\u0314])/g,e=>e===`ı`?`i`:`j`).normalize(`NFC`)}function Tc(e,t){let n=/^-?(\d{1,13})(?:\.(\d{1,2}))?$/.exec(t.trim());if(!n)return!1;let r=String(BigInt(n[1]??`0`)),i=(n[2]??``).padEnd(2,`0`),a=[];for(let e=r.length;e>0;e-=3)a.unshift(r.slice(Math.max(e-3,0),e));let o=RegExp(`${a.join(`[ \\u00a0\\u202f\\u2009.,']?`)}[.,]${i}(?![0-9])`,`g`),s=Math.min(e.length,fc);for(let t=o.exec(e);t!==null&&t.index<s;t=o.exec(e)){let n=e.charCodeAt(t.index-1),r=e=>e>=48&&e<=57;if(!(r(n)||(Sc(n)||n===46||n===44||n===39)&&r(e.charCodeAt(t.index-2))))return!0}return!1}var Ec=e=>e.replace(/[\u2010-\u2015\u2212]/g,`-`).replace(/\s+/g,` `).toUpperCase();function el(e){return Ec(wc(e.slice(0,fc)))}function tl(e,t,n){if(t.length>2e3)return!1;let r=Ec(wc(t.trim()));if(r.length<4||r.length>200)return!1;let i=n??el(e);for(let e=i.indexOf(r);e>=0;e=i.indexOf(r,e+1)){let t=e>0?i.charCodeAt(e-1):32,n=e+r.length<i.length?i.charCodeAt(e+r.length):32,a=e=>xc(e)||e===45||e===47;if(!a(t)&&!a(n))return!0}return!1}function nl(e){return e.replace(/\.[A-Za-z0-9]{1,5}$/,``).toLowerCase()}function rl(e,t,n,r){return nl(e.name)===nl(t)||tl(e.text,n,r)}function il(e,t,n){if(e.includes(n))return!0;if(Cc(n).length>0||n.length<8||n.length>64)return!1;let r=wc(n),i=wc(t.slice(0,fc)),a=new RegExp([...r].map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`[ \xA0]?`),`giu`),o=/[\p{L}\p{N}]$/u,s=/^[\p{L}\p{N}]/u;for(let e=a.exec(i);e!==null;e=a.exec(i)){let t=e.index+e[0].length;if(!o.test(i.slice(Math.max(0,e.index-2),e.index))&&!s.test(i.slice(t,t+2)))return!0;a.lastIndex=e.index+((i.codePointAt(e.index)??0)>65535?2:1)}return!1}var al=/^stated (\S+), expected (\S+) \+ (\S+) = (\S+)$/;function ol(e){let t=e?.result.view?.payment;return t?[t.account,...t.moreAccounts].filter(e=>e.trim()!==``):[]}function sl(e,t){let n=e.result.view,r=n?[n.seller.name,n.issueDate,`${n.totals.payable} ${n.currency}`.trim()].filter(e=>e.trim()!==``):[];return{name:e.name,value:t,facts:r}}function cl(e,t,n=[]){let r=e[t],i=r?.result.view;if(!r||!i)return[];let a=[],o={amount:i.totals.payable,currency:i.currency},s=ol(r),c=(n,r)=>r===void 0?[]:e.flatMap((e,i)=>e&&i!==t&&e.result.findings.some(e=>e.rule===n&&e.basis===r)?[e]:[]);for(let e of r.result.findings)if(!a.some(t=>t.rule===e.rule)){if(e.rule===`BR-CO-15`){let t=al.exec(e.detail);t&&a.push({kind:`total`,rule:e.rule,here:{name:r.name,value:t[1]??``,facts:[]},there:[{name:``,value:t[4]??``,facts:[t[2]??``,t[3]??``]}],more:0,...o})}else if(e.rule===`IX-DUP-01`){let t=c(e.rule,e.basis);t.length>0&&a.push({kind:`twice`,rule:e.rule,here:sl(r,i.number),there:t.slice(0,3).map(e=>sl(e,e.result.view?.number??``)),more:Math.max(t.length-3,0),...o})}else if(e.rule===`IX-PAY-02`){let t=c(e.rule,e.basis).filter(e=>ol(e).join(`
`)!==s.join(`
`));t.length>0&&s.length>0&&a.push({kind:`account`,rule:e.rule,here:sl(r,s.join(`, `)),there:t.slice(0,3).map(e=>sl(e,ol(e).join(`, `))),more:Math.max(t.length-3,0),...o})}else if(e.rule===`IX-PDF-01`){let t=[],c=[];for(let e of n.slice(0,100)){if(!rl(e,r.name,i.number))continue;let n=Cc(e.text),a=n.length>0?s.filter(t=>!il(n,e.text,t)):[];a.length!==0&&(c.length===0&&(c=a),t.push({name:e.name,value:n.slice(0,3).join(`, `),facts:[]}))}t.length>0&&a.push({kind:`pdf`,rule:e.rule,here:{name:r.name,value:c.join(`, `),facts:[]},there:t.slice(0,3),more:Math.max(t.length-3,0),...o})}}return a}function ll(e){if(e.kind!==`total`)return null;let t=z(e.here.value),n=z(e.there[0]?.value??``);if(!t||!n)return null;let r=U(t,n);return`${ye(r,me)<0?`−`:`+`}${W(ve(r),2)}`}var ul=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),J=e(((e,t)=>{t.exports=ul()}))(),dl={total:`cmpTotalTitle`,twice:`cmpTwiceTitle`,pdf:`cmpPdfTitle`,account:`cmpAccountTitle`},fl={total:`cmpStated`,twice:`cmpThisFile`,pdf:`cmpXml`,account:`cmpThisFile`},pl={total:`cmpFromParts`,twice:`cmpOtherFile`,pdf:`cmpPdf`,account:`cmpOtherFile`},ml={total:`cmpWhatTotal`,twice:`cmpWhatNumber`,pdf:`cmpWhatAccount`,account:`cmpWhatAccount`};function hl({kind:e,value:t,other:n}){if(e===`twice`||t.includes(`,`))return J.jsx(`span`,{className:`cmp-value`,children:t});let r=e===`total`?t:function(e){let t=e.replace(/\s+/g,``);return/^[A-Za-z]{2}\d{2}[A-Za-z0-9]{8,30}$/.test(t)?(t.toUpperCase().match(/.{1,4}/g)??[t]).join(` `):e}(t),i=function(e,t){let n=e.replace(/\s+/g,``),r=t.replace(/\s+/g,``);return n.length!==r.length||n.length===0?[]:Array.from(n,(e,t)=>e.toUpperCase()!==(r[t]??``).toUpperCase())}(t,n);if(i.length===0||!i.some(Boolean))return J.jsx(`span`,{className:i.length===0?`cmp-value is-other`:`cmp-value`,children:r});let a=0;return J.jsx(`span`,{className:`cmp-value`,children:Array.from(r,(e,t)=>e===` `?` `:i[a++]===!0?J.jsx(`mark`,{children:e},t):e)})}function gl({t:e,kind:t,label:n,side:r,other:i,same:a}){return J.jsxs(`div`,{className:a?`cmp-paper is-same`:`cmp-paper`,children:[J.jsx(`p`,{className:`cmp-source`,children:n}),r.name!==``&&J.jsx(`p`,{className:`cmp-file`,children:r.name}),J.jsx(`p`,{className:`cmp-what`,children:e(ml[t])}),J.jsx(`p`,{children:J.jsx(hl,{kind:t,value:r.value,other:i})}),r.facts.length>0&&J.jsx(`p`,{className:`cmp-facts`,children:t===`total`?r.facts.join(` + `):r.facts.join(`, `)})]})}function _l({t:e,c:t}){let n=ll(t);return t.kind===`total`&&n!==null?J.jsxs(`dl`,{className:`cmp cmp-total`,"data-compare":`total`,"aria-label":e(dl.total),role:`group`,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e(fl.total)}),J.jsx(`dd`,{className:`cmp-value`,children:t.here.value})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:t.there[0]?.facts.join(` + `)}),J.jsx(`dd`,{className:`cmp-value`,children:t.there[0]?.value})]}),J.jsxs(`div`,{className:`cmp-gap`,children:[J.jsx(`dt`,{children:e(`cmpDifference`)}),J.jsxs(`dd`,{children:[n,` `,t.currency]})]})]}):J.jsxs(`div`,{className:`cmp cmp-${t.kind}`,"data-compare":t.kind,"aria-label":e(dl[t.kind]),role:`group`,children:[J.jsxs(`div`,{className:`cmp-sides`,children:[J.jsx(gl,{t:e,kind:t.kind,label:e(fl[t.kind]),side:t.here,other:t.there[0]?.value??``,same:!1}),t.there.map(n=>J.jsx(gl,{t:e,kind:t.kind,label:e(pl[t.kind]),side:n,other:t.here.value,same:t.kind===`twice`},n.name))]}),t.more>0&&J.jsx(`p`,{className:`cmp-more`,children:e(`cmpMore`,{n:t.more})}),t.amount.trim()!==``&&J.jsxs(`p`,{className:`cmp-stake`,children:[J.jsx(`span`,{children:e(`cmpToPay`)}),` `,J.jsxs(`strong`,{children:[t.amount,` `,t.currency]})]})]})}var vl=new Set([`BR-CO-10`,`BR-CO-11`,`BR-CO-12`,`BR-CO-13`,`BR-CO-14`,`BR-CO-15`,`BR-CO-16`,`PEPPOL-EN16931-R120`,`IX-PDF-02`]),yl=new Set([`BR-50`,`BR-61`,`IX-PAY-01`,`IX-PAY-02`,`IX-PAY-03`,`IX-PAY-04`,`IX-PDF-01`]),bl=new Set([`IX-PAY-05`,`IX-NAME-01`]),Y=new Set([`BR-CO-04`,`BR-CO-09`,`BR-CO-17`,`BR-CO-18`,`BR-45`,`BR-46`,`BR-47`,`BR-48`,`IX-VAT-01`,`IX-VAT-02`]),xl=new Set([`IX-XML-01`,`IX-XML-02`,`IX-DOC-01`,`IX-STRUCT-01`,`IX-RUN-01`]);function Sl(e){return xl.has(e)?`file`:yl.has(e)?`account`:bl.has(e)?`who`:e.startsWith(`IX-DUP-`)?`twice`:e.startsWith(`IX-ORD-`)?`order`:vl.has(e)?`sum`:Y.has(e)||/^BR-(S|Z|E|AE|IC|G|O)-\d+$/.test(e)?`vat`:/^(BR-CL|BR-DEC|UBL-DT|PEPPOL-EN16931-CL|PEPPOL-EN16931-F|PEPPOL-COMMON-R)/.test(e)||e===`IX-NUM-01`||e===`IX-DATE-01`?`form`:/^UBL-(SR|CR)-/.test(e)?`extra`:`field`}function Cl({verdict:e,label:t}){return J.jsxs(`svg`,{className:`verdict-icon verdict-${e}`,viewBox:`0 0 16 16`,width:`16`,height:`16`,...t===``?{"aria-hidden":!0}:{role:`img`,"aria-label":t},children:[e===`pass`&&J.jsx(`path`,{d:`M2.5 8.5l3.5 3.5 7.5-8`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`}),e===`warnings`&&J.jsxs(J.Fragment,{children:[J.jsx(`path`,{d:`M8 1.5l7 13H1z`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinejoin:`round`}),J.jsx(`path`,{d:`M8 6v4.2M8 11.6v1.4`,stroke:`currentColor`,strokeWidth:`1.8`})]}),e===`fail`&&J.jsx(`path`,{d:`M3 3l10 10M13 3L3 13`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`})]})}function wl({state:e,label:t}){return J.jsxs(`svg`,{className:`verdict-icon verdict-${e}`,viewBox:`0 0 16 16`,width:`16`,height:`16`,role:`img`,"aria-label":t,children:[e===`waiting`&&J.jsx(`circle`,{cx:`8`,cy:`8`,r:`5.2`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeDasharray:`5.5 2.7`}),e===`stopped`&&J.jsx(`path`,{d:`M5.5 3.5v9M10.5 3.5v9`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`})]})}function Tl({label:e}){return J.jsx(`svg`,{className:`verdict-icon verdict-none`,viewBox:`0 0 16 16`,width:`16`,height:`16`,role:`img`,"aria-label":e,children:J.jsx(`path`,{d:`M3 1.8h6.6L13 5.2v9H3z`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeDasharray:`2.6 1.7`})})}function El(){return J.jsxs(`svg`,{viewBox:`0 0 20 20`,width:`20`,height:`20`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,children:[J.jsx(`circle`,{cx:`10`,cy:`10`,r:`6`}),J.jsx(`circle`,{cx:`10`,cy:`10`,r:`1.6`,fill:`currentColor`,stroke:`none`}),J.jsx(`path`,{d:`M10 1v4M10 15v4M1 10h4M15 10h4`})]})}function eu(){return J.jsxs(`svg`,{className:`icon-check`,viewBox:`0 0 20 20`,width:`20`,height:`20`,"aria-hidden":`true`,children:[J.jsx(`circle`,{cx:`10`,cy:`10`,r:`9`,fill:`currentColor`}),J.jsx(`path`,{d:`M5.8 10.4l2.9 2.9 5.6-6.2`,fill:`none`,stroke:`var(--on-mark, #0b0a12)`,strokeWidth:`2.2`})]})}function tu(){return J.jsxs(`svg`,{className:`icon-alert`,viewBox:`0 0 20 20`,width:`20`,height:`20`,"aria-hidden":`true`,children:[J.jsx(`path`,{d:`M10 1.8l8.8 15.7H1.2z`,fill:`currentColor`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinejoin:`round`}),J.jsx(`path`,{d:`M10 7v5M10 13.6v1.9`,stroke:`var(--on-mark, #0b0a12)`,strokeWidth:`2`})]})}function nu(){return J.jsxs(`svg`,{viewBox:`0 0 20 20`,width:`18`,height:`18`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,children:[J.jsx(`circle`,{cx:`8.5`,cy:`8.5`,r:`5.8`}),J.jsx(`path`,{d:`M12.8 12.8l5 5`})]})}function ru(){return J.jsx(`svg`,{viewBox:`0 0 20 20`,width:`18`,height:`18`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:J.jsx(`path`,{d:`M4 16L16 4M7 4h9v9`})})}function iu(){return J.jsx(`svg`,{className:`maker-mark`,viewBox:`0 0 50 28`,width:`45`,height:`25`,"aria-hidden":`true`,fill:`currentColor`,children:J.jsx(`path`,{d:`M12 6h8L9 28H1zM27 2h8L22 28h-8zM42 0h8L36 28h-8z`})})}var au={fatal:0,warning:1,info:2},ou=10;function su({view:e,findings:t,anchors:n,t:r,lang:i,onMark:a,account:o}){let[s,c]=l.useState(!1),[u,d]=l.useState(!1),f=l.useMemo(()=>{let e=new Map;return n.forEach((t,n)=>{if(t===``)return;let r=e.get(t);r?r.push(n):e.set(t,[n])}),e},[n]),p=e=>f.get(e)??[],m=(e,t)=>{if(u||t<=200)return Array.from({length:t},(e,t)=>t);let n=new Set;for(let e=0;e<200;e+=1)n.add(e);for(let r of f.keys()){let[i,a]=r.split(`:`),o=Number(a)-1;i===e&&o>=0&&o<t&&n.add(o)}return[...n].sort((e,t)=>e-t)},h=(e,t,n)=>e<t&&J.jsx(`tr`,{className:`rows-rest`,children:J.jsxs(`td`,{colSpan:n,children:[J.jsx(`span`,{children:r(`rowsShown`,{shown:e,total:t})}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>d(!0),children:r(`showAllRows`)})]})}),g=e=>u?e:e.slice(0,ou),_=m(`line`,e.lines.length),v=m(`allowance`,e.allowanceCharges.length),y=m(`vat`,e.vat.length),b=e=>{let n=p(e).map(e=>t[e]?.severity??`info`).sort((e,t)=>au[e]-au[t])[0];return n?`is-${n}`:``},x=e=>p(e).map(e=>J.jsx(`button`,{id:`mark-${e}`,type:`button`,className:`mark mark-${t[e]?.severity??`info`}`,onClick:()=>a(e),"aria-label":r(`markLabel`,{n:e+1,rule:t[e]?.rule??``}),children:e+1},e)),S=e=>e===``?J.jsx(`span`,{className:`missing`,children:r(`notStated`)}):e,C=(e,t)=>e===``&&t===``?S(``):`${e}${t===``?``:` ${t} %`}`,w=e=>`${e.charge?r(`charge`):r(`discount`)} ${e.amount}${e.reason===``?``:` (${e.reason})`}`,T=(e,t,n)=>J.jsxs(`section`,{className:`party ${b(e)}`,children:[J.jsxs(`h3`,{children:[t,x(e)]}),J.jsx(`p`,{className:`party-name`,children:S(n.name)}),n.tradingName!==``&&n.tradingName!==n.name&&J.jsx(`p`,{children:n.tradingName}),n.address.map((e,t)=>J.jsx(`p`,{children:e},t)),n.country!==``&&J.jsx(`p`,{children:n.country}),J.jsxs(`dl`,{className:`pairs`,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{children:r(`regNumber`)}),J.jsx(`dd`,{children:S(n.registrationId)})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:r(`vatNumber`)}),J.jsxs(`dd`,{className:p(`${e}Vat`).length>0?`slot ${b(`${e}Vat`)}`:void 0,children:[S(n.vatId),x(`${e}Vat`)]})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:r(`endpoint`)}),J.jsx(`dd`,{children:S(n.endpoint)})]})]})]}),E=[[`number`,r(`number`),e.number],[`issueDate`,r(`issueDate`),e.issueDate],[`dueDate`,r(`dueDate`),e.dueDate],[`currency`,r(`currency`),e.currency],[`type`,r(`typeCode`),e.typeCode],[`reference`,r(`reference`),[e.buyerReference,e.orderReference].filter(e=>e!==``).join(`, `)]],D=[[`total:lineNet`,r(`totLineNet`),e.totals.lineNet,!0],[`total:allowanceTotal`,r(`totAllowances`),e.totals.allowanceTotal,!1],[`total:chargeTotal`,r(`totCharges`),e.totals.chargeTotal,!1],[`total:taxExclusive`,r(`totExclusive`),e.totals.taxExclusive,!0],[`total:tax`,r(`totTax`),e.totals.tax,!0],[`total:taxInclusive`,r(`totInclusive`),e.totals.taxInclusive,!0],[`total:prepaid`,r(`totPrepaid`),e.totals.prepaid,!1],[`total:rounding`,r(`totRounding`),e.totals.rounding,!1],[`total:payable`,r(`totPayable`),e.totals.payable,!0]].filter(([e,,t,n])=>n||t!==``||p(e).length>0),O=e.payment,k=[[r(`payAccount`),[O.account,O.bank].filter(e=>e!==``).join(`, `)],...O.moreAccounts.map(e=>[r(`payAccountAlso`),e]),...O.accountsOmitted>0?[[r(`payAccountsOmitted`),r(`accountsOmitted`,{n:O.accountsOmitted})]]:[],[r(`payReference`),O.paymentId],[r(`payMeans`),O.meansCode],[r(`payTerms`),O.terms]],A=e.notes.length>0||p(`notes`).length>0;return J.jsxs(`section`,{className:`sheet`,"aria-label":e.kind===`credit-note`?r(`creditNote`):r(`invoice`),children:[J.jsx(`p`,{className:`sheet-note`,children:r(`asWritten`)}),p(``).length>0&&J.jsxs(`p`,{className:`loose-marks`,children:[r(`wholeDocument`),x(``)]}),J.jsx(`dl`,{className:`meta`,children:E.map(([e,t,n])=>J.jsxs(`div`,{className:b(e),children:[J.jsx(`dt`,{children:t}),J.jsxs(`dd`,{children:[S(n),x(e)]})]},e))}),J.jsxs(`div`,{className:`parties`,children:[T(`seller`,r(`seller`),e.seller),T(`buyer`,r(`buyer`),e.buyer)]}),J.jsx(`div`,{className:`scroll-x`,children:J.jsxs(`table`,{className:`lines`,children:[J.jsx(`caption`,{className:`visually-hidden`,children:r(`lines`)}),J.jsx(`thead`,{children:J.jsxs(`tr`,{children:[J.jsx(`th`,{scope:`col`,children:r(`colNo`)}),J.jsx(`th`,{scope:`col`,children:r(`colItem`)}),J.jsx(`th`,{scope:`col`,className:`num`,children:r(`colQty`)}),J.jsx(`th`,{scope:`col`,className:`num`,children:r(`colPrice`)}),J.jsx(`th`,{scope:`col`,children:r(`colVat`)}),J.jsx(`th`,{scope:`col`,className:`num`,children:r(`colNet`)})]})}),J.jsxs(`tbody`,{children:[_.map(t=>{let n=e.lines[t];if(!n)return null;let a=`line:${t+1}`,o=nn(n.unit,i);return J.jsxs(`tr`,{className:b(a),children:[J.jsx(`td`,{children:S(n.id)}),J.jsxs(`td`,{children:[J.jsx(`span`,{className:`item-name`,children:S(n.name)}),x(a),n.description!==``&&J.jsx(`span`,{className:`item-more`,children:n.description}),g(n.allowanceCharges).map((e,t)=>J.jsx(`span`,{className:`item-more`,children:w(e)},t)),!u&&n.allowanceCharges.length>ou&&J.jsx(`span`,{className:`item-more`,children:r(`andMore`,{n:n.allowanceCharges.length-ou})})]}),J.jsxs(`td`,{className:`num`,children:[S(n.quantity),` `,o===n.unit?o:J.jsx(`abbr`,{title:n.unit,children:o})]}),J.jsxs(`td`,{className:`num`,children:[S(n.price),n.baseQuantity!==``&&n.baseQuantity!==`1`&&J.jsx(`span`,{className:`item-more`,children:r(`per`,{n:n.baseQuantity})})]}),J.jsx(`td`,{children:C(n.vatCategory,n.vatRate)}),J.jsx(`td`,{className:`num`,children:S(n.net)})]},t)}),e.lines.length===0&&J.jsx(`tr`,{children:J.jsx(`td`,{colSpan:6,children:S(``)})}),h(_.length,e.lines.length,6)]})]})}),e.allowanceCharges.length>0&&J.jsx(`div`,{className:`scroll-x`,children:J.jsxs(`table`,{className:`plain`,children:[J.jsx(`caption`,{children:r(`docAllowances`)}),J.jsxs(`tbody`,{children:[v.map(t=>{let n=e.allowanceCharges[t];if(!n)return null;let i=`allowance:${t+1}`;return J.jsxs(`tr`,{className:b(i),children:[J.jsxs(`th`,{scope:`row`,children:[n.charge?r(`charge`):r(`discount`),x(i)]}),J.jsx(`td`,{children:S(n.reason)}),J.jsx(`td`,{children:C(n.vatCategory,n.vatRate)}),J.jsx(`td`,{className:`num`,children:S(n.amount)})]},t)}),h(v.length,e.allowanceCharges.length,4)]})]})}),J.jsxs(`div`,{className:`sums`,children:[J.jsx(`div`,{className:`scroll-x`,children:J.jsxs(`table`,{className:`plain`,children:[J.jsx(`caption`,{children:r(`vatBreakdown`)}),J.jsx(`thead`,{children:J.jsxs(`tr`,{children:[J.jsx(`th`,{scope:`col`,children:r(`colCategory`)}),J.jsx(`th`,{scope:`col`,className:`num`,children:r(`colRate`)}),J.jsx(`th`,{scope:`col`,className:`num`,children:r(`colTaxable`)}),J.jsx(`th`,{scope:`col`,className:`num`,children:r(`colVatAmount`)})]})}),J.jsxs(`tbody`,{children:[y.map(t=>{let n=e.vat[t];if(!n)return null;let r=`vat:${t+1}`;return J.jsxs(`tr`,{className:b(r),children:[J.jsxs(`td`,{children:[S(n.category),x(r),n.reason!==``&&J.jsx(`span`,{className:`item-more`,children:n.reason})]}),J.jsx(`td`,{className:`num`,children:n.rate===``?S(``):`${n.rate} %`}),J.jsx(`td`,{className:`num`,children:S(n.taxable)}),J.jsx(`td`,{className:`num`,children:S(n.tax)})]},t)}),h(y.length,e.vat.length,4),e.vat.length===0&&J.jsx(`tr`,{children:J.jsx(`td`,{colSpan:4,children:S(``)})})]})]})}),J.jsxs(`table`,{className:`plain totals ${b(`totals`)}`,children:[J.jsxs(`caption`,{children:[r(`totals`),e.currency!==``&&`, ${e.currency}`,x(`totals`)]}),J.jsx(`tbody`,{children:D.map(([e,t,n])=>J.jsxs(`tr`,{className:`${b(e)}${e===`total:payable`?` is-due`:``}`,children:[J.jsxs(`th`,{scope:`row`,children:[t,x(e)]}),J.jsx(`td`,{className:`num`,children:S(n)})]},e))})]})]}),J.jsxs(`section`,{className:`payment ${b(`payment`)}`,children:[J.jsxs(`h3`,{children:[r(`payment`),x(`payment`)]}),J.jsx(`dl`,{className:`pairs`,children:k.map(([e,t],n)=>J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e}),J.jsx(`dd`,{children:S(t)})]},`${n}-${e}`))}),o&&o.standing.state!==`none`&&J.jsx(`div`,{className:`account-memory is-${o.standing.state}`,children:o.standing.state===`confirmed`?J.jsx(`p`,{children:r(`acctConfirmed`,{since:o.standing.since})}):J.jsxs(J.Fragment,{children:[J.jsx(`p`,{children:o.standing.state===`identity`?r(`acctIdentity`,{ids:o.standing.newIds.join(`, `)}):r(o.standing.state===`changed`?`acctChanged`:`acctUnknown`)}),J.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>c(!o.onConfirm()),children:r(o.standing.state===`identity`?`acctSameSeller`:o.standing.state===`changed`?`acctConfirmToo`:`acctConfirm`)}),o.standing.state===`changed`&&o.standing.newIds.length>0&&J.jsx(`p`,{className:`account-how`,children:r(`acctAlsoNew`,{ids:o.standing.newIds.join(`, `)})}),o.standing.state!==`unknown`&&J.jsx(`p`,{className:`account-how`,children:r(`acctListedAs`,{names:o.standing.matched.join(`, `)})}),J.jsx(`p`,{className:`account-how`,children:r(`acctHow`)}),s&&J.jsx(`p`,{className:`account-how`,role:`status`,children:r(`acctFull`)})]})})]}),A&&J.jsxs(`section`,{className:`payment ${b(`notes`)}`,children:[J.jsxs(`h3`,{children:[r(`notes`),x(`notes`)]}),g(e.notes).map((e,t)=>J.jsx(`p`,{children:e},t)),!u&&e.notes.length>ou&&J.jsxs(`p`,{className:`hint`,children:[r(`andMore`,{n:e.notes.length-ou}),` `,J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>d(!0),children:r(`showAllRows`)})]})]})]})}var cu={"BR-CO-15":`titleTotal`,"IX-DUP-01":`titleTwice`,"IX-PAY-01":`titleIban`,"IX-PAY-02":`titleAccounts`,"IX-PAY-03":`titleNewAccount`,"IX-PDF-01":`titlePdfAccount`,"IX-DATE-01":`titleDue`,"IX-ORD-01":`titleOrdOrdered`,"IX-ORD-02":`titleOrdDelivered`,"IX-ORD-03":`titleOrdHigher`,"IX-ORD-04":`titleOrdLower`,"IX-ORD-05":`titleOrdUnordered`,"IX-ORD-06":`titleOrdUnlike`,"IX-ORD-07":`titleOrdOpen`,"IX-ORD-08":`titleOrdSeller`,"IX-ORD-09":`titleOrdTogether`,"IX-ORD-10":`titleOrdPartly`},lu={account:`titleAccount`,who:`titleWho`,twice:`titleTwiceMaybe`,order:`titleOrder`,sum:`titleSum`,vat:`titleVat`,form:`titleForm`,extra:`titleExtra`,file:`titleFile`,field:`titleField`},uu=(e,t=!1)=>t?`titleNoVat`:cu[e]??lu[Sl(e)],du={account:`whyAccount`,who:`whyWho`,twice:`whyTwice`,order:`whyOrder`,sum:`whySum`,vat:`whyVat`,form:`whyForm`,extra:`whyExtra`,file:`whyFile`,field:`whyField`},fu={account:`doAccount`,who:`doWho`,twice:`doTwice`,order:`doOrder`,sum:`doSum`,vat:`doVat`,form:`doForm`,extra:`doExtra`,file:`doFile`,field:`doField`},pu={"IX-ORD-08":`whyOrdSeller`,"IX-ORD-10":`whyOrdPartly`},mu={"IX-ORD-04":`doOrdLower`,"IX-ORD-06":`doOrdUnlike`,"IX-ORD-07":`doOrdOpen`,"IX-ORD-08":`doOrdSeller`,"IX-ORD-09":`doOrdTogether`,"IX-ORD-10":`doOrdPartly`},hu=e=>pu[e]??du[Sl(e)],gu=(e,t=!1)=>t?`doNoVat`:mu[e]??fu[Sl(e)],_u=e=>`${e.v<0n?`−`:`+`}${W(ve(e),2)}`,vu=(e,t)=>`${W(e.value)} ${nn(e.unit,t)}`.trim();function yu(e,t,n,r){if(e.price===``)return``;let i=K(e);return`${e.price} ${e.priceCurrency||t}`.trim()+(i?` ${n(`per`,{n:`${i.quantity} ${nn(i.unit,r)}`.trim()})}`:``)}var bu={invoice:`invoice`,order:`mtOrder`,despatch:`mtNote`};function xu({what:e,side:t,here:n,there:r},i,a){let o=(e,t)=>i(e,t).replace(/\.\.$/,`.`);if(e===`number`)return o(`mtUnlikeNumber`,{where:`${i(bu[t])}${r===``?``:` (${r.slice(0,45)})`}`});if(e===`currency`)return o(`mtUnlikeCurrency`,{here:n||i(`notStated`),there:r||i(`notStated`)});let s=nn(n,a)===nn(r,a),c=e=>e===``?i(`notStated`):nn(e,a)===e?e:s?`${nn(e,a)} (${e})`:nn(e,a);return o(e===`unit`?`mtUnlikeUnit`:`mtUnlikePrice`,{here:c(n),there:c(r)})}function Su({t:e,lang:t,view:n,files:r,row:i,difference:a,nameOf:o}){let s=n.lines[a.lines[0]??-1],c=i.order?r[i.order.file]?.doc:void 0,l=i.order&&c?c.lines[i.order.line]:void 0;if(!s)return null;let u=[...new Set(a.lines.map(e=>n.lines[e]?.name??``))].filter(e=>e!==``),d=J.jsxs(`p`,{className:`weighed-line`,children:[a.lines.slice(0,5).map(t=>e(`mtLine`,{n:n.lines[t]?.id||t+1})).join(`, `),a.lines.length>5&&` ${e(`andMore`,{n:a.lines.length-5})}`,u.length>0&&`: ${u[0]}`]});if(a.kind===`unlike`)return J.jsxs(`div`,{className:`weighed`,"data-weighed":a.kind,children:[d,[...new Set(a.unlike.map(n=>xu(n,e,t)))].map(e=>J.jsx(`p`,{className:`weighed-unlike`,children:e},e))]});let f=[],p=a.kind===`higher`||a.kind===`lower`,m=yu(s,n.currency,e,t);if(p){if(l&&c&&f.push([e(`mtPriceAgreed`),yu(l,c.currency,e,t)]),m!==``&&f.push([e(`mtPriceCharged`),m]),a.due)for(let t of s.allowanceCharges.slice(0,3))f.push([[e(t.charge?`charge`:`discount`),t.reason].filter(e=>e!==``).join(`: `),`${t.charge?`+`:`−`}${t.amount} ${n.currency}`])}else i.ordered&&f.push([e(`mtOrdered`),vu(i.ordered,t)]),a.kind===`together`&&a.limit===`delivered`&&a.most?f.push([e(`mtSent`),vu({value:a.most,unit:i.invoiced?.unit??s.unit},t)]):i.delivered?f.push([e(`mtSent`),i.held?e(`mtSoFar`,{n:vu(i.delivered,t)}):vu(i.delivered,t)]):a.kind===`delivered`&&f.push([e(`mtSent`),e(`mtNotSent`)]);if(p&&a.lines.length<i.lines.length?f.push([e(`mtInvoiced`),`${s.quantity} ${nn(s.unit,t)}`.trim()]):i.invoiced&&f.push([e(`mtInvoiced`),vu(i.invoiced,t)]),a.due&&f.push([e(`mtAtAgreed`),`${W(a.due,2)} ${n.currency}`],[e(`mtLineCharged`),`${s.net} ${n.currency}`]),!p&&m!==``&&f.push([e(`mtPrice`),m]),a.kind===`together`&&i.invoiced&&a.quantity&&a.most){let n=a.others.map(o).join(`, `)+(a.otherCount>a.others.length?` ${e(`andMore`,{n:a.otherCount-a.others.length})}`:``);f.push([e(`mtTogether`,{names:n}),vu({value:H(a.most,a.quantity),unit:i.invoiced.unit},t)])}return a.quantity&&f.push([e(`mtTooMany`),vu({value:a.quantity,unit:i.invoiced?.unit??s.unit},t)]),J.jsxs(`div`,{className:`weighed`,"data-weighed":a.kind,children:[d,J.jsxs(`dl`,{className:`cmp cmp-total`,children:[f.map(([e,t],n)=>J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e}),J.jsx(`dd`,{className:`cmp-value`,children:t})]},n)),a.money&&J.jsxs(`div`,{className:`cmp-gap`,children:[J.jsxs(`dt`,{children:[e(`mtDiff`),a.rounded&&J.jsxs(`span`,{className:`hint`,children:[` (`,e(`mtRounded`),`)`]})]}),J.jsxs(`dd`,{children:[_u(a.money),` `,n.currency]})]})]})]})}var Cu=(e,t)=>e!==null&&t!==null&&tn(e.unit)===tn(t.unit)&&an(e.value,t.value),wu=3;function Tu(e,t,n,r=46){let i=(e.top+e.bottom)/2,a=t.filter(t=>t.right>e.right+1&&t.left<n&&t.bottom>e.top-r-wu&&t.top<e.bottom+r+wu),o=e=>a.every(t=>e<t.top-wu||e>t.bottom+wu);if(o(i))return i;let s=t.filter(t=>t.right>e.left&&t.left<e.right+1),c=t=>s.every(n=>t>i?n.bottom<=e.bottom||n.top>=t:n.top>=e.top||n.bottom<=t);for(let t=1;t<=r;t+=1){if(o(e.bottom+t)&&c(e.bottom+t))return e.bottom+t;if(o(e.top-t)&&c(e.top-t))return e.top-t}return null}function Eu(e,t=10){let n=e.filter((t,n)=>n===0||Math.hypot(t[0]-e[n-1][0],t[1]-e[n-1][1])>.5),r=(e,t)=>`${Math.round(e*10)/10} ${Math.round(t*10)/10}`;if(n.length<2)return``;let i=`M${r(n[0][0],n[0][1])}`;for(let e=1;e<n.length-1;e+=1){let[a,o,s]=[n[e-1],n[e],n[e+1]],c=Math.hypot(o[0]-a[0],o[1]-a[1]),l=Math.hypot(s[0]-o[0],s[1]-o[1]),u=Math.min(t,c/2,l/2);i+=`L${r(o[0]+(a[0]-o[0])*u/c,o[1]+(a[1]-o[1])*u/c)}Q${r(o[0],o[1])} ${r(o[0]+(s[0]-o[0])*u/l,o[1]+(s[1]-o[1])*u/l)}`}let a=n[n.length-1];return`${i}L${r(a[0],a[1])}`}function ed(e,t,n,r,i){let a=(t.top+t.bottom)/2,o=(e.top+e.bottom)/2;if(n===null)return Eu([[r,o],[i,o],[i,a],[t.left,a]]);let s=(e.left+e.right)/2;return Eu([...Math.abs(n-o)<.5?[[e.right,o]]:[[s,n>o?e.bottom:e.top],[s,n]],[i,n],[i,a],[t.left,a]])}var td=8;function nd({severities:e,version:t,active:n,paper:r=`.sheet`}){let i=l.useRef(null),[a,o]=l.useState([]),s=l.useRef(e);return s.current=e,l.useLayoutEffect(()=>{let e=i.current?.parentElement,t=e?.querySelector(r),n=e?.querySelector(`.findings-scroll`);if(!e||!t||!n)return;let a=null,c=0,l=()=>{c=0;let r=e.getBoundingClientRect(),i=e=>{let t=e.getBoundingClientRect();return{left:t.left-r.left,top:t.top-r.top,right:t.right-r.left,bottom:t.bottom-r.top}},[l,u]=[i(t),i(n)],d=u.left-l.right;if(d<24)return o([]);let f=s.current.slice(0,td).flatMap((e,t)=>{let n=document.getElementById(`mark-${t}`),r=document.getElementById(`issue-${t}`);if(!n||!r)return[];let[a,o]=[i(n),i(r)],s=(o.top+o.bottom)/2;return s<u.top+4||s>u.bottom-4?[]:[{i:t,severity:e,from:a,to:o}]});a??=[...t.querySelectorAll(`dt, dd, p, h3, caption, th, td, .item-name, .item-more`)].flatMap(e=>{let t=document.createRange();return t.selectNodeContents(e),[...t.getClientRects()].filter(e=>e.width>0).map(e=>({left:e.left-r.left,top:e.top-r.top,right:e.right-r.left,bottom:e.bottom-r.top}))});let p=a;o(f.map(({i:e,severity:t,from:n,to:r},i)=>({i:e,severity:t,d:ed(n,r,Tu(n,p,l.right),l.right,l.right+d*(f.length-i)/(f.length+1))})))},u=()=>{c||=requestAnimationFrame(l)},d=()=>{a=null,u()};l();let f=new ResizeObserver(d);return f.observe(t),f.observe(n),n.firstElementChild&&f.observe(n.firstElementChild),document.fonts?.ready.then(d),window.addEventListener(`scroll`,u,{passive:!0}),n.addEventListener(`scroll`,u,{passive:!0}),()=>{cancelAnimationFrame(c),f.disconnect(),window.removeEventListener(`scroll`,u),n.removeEventListener(`scroll`,u)}},[t,r]),J.jsx(`svg`,{ref:i,className:`wires`,"aria-hidden":`true`,children:a.map(e=>J.jsx(`path`,{"data-wire":e.i,className:`wire wire-${e.severity}${n===e.i?` is-active`:``}`,d:e.d},e.i))})}var rd={fatal:`sevFatal`,warning:`sevWarning`,info:`sevInfo`},id={EN16931:`EN 16931`,PEPPOL:`Peppol BIS 3.0`,OWN:null},ad=new Map;function od(e){let t=document.getElementById(e);if(!t)return;let n=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;t.scrollIntoView({block:`center`,behavior:n?`auto`:`smooth`}),t.focus({preventScroll:!0})}function sd({note:e,t,box:n}){let[r,i]=l.useState(``),a=l.useRef(null);if(l.useEffect(()=>i(``),[e.text]),e.text===``&&e.leftOut===0&&e.accepted===0)return null;let o=async()=>{try{await navigator.clipboard.writeText(e.text),i(t(`noteCopied`))}catch{a.current?.focus(),a.current?.select(),i(t(`noteCopyFailed`))}};return J.jsxs(`details`,{className:`seller-note`,ref:n,children:[J.jsx(`summary`,{children:t(`noteTitle`)}),e.leftOut>0&&J.jsx(`p`,{className:`hint`,children:t(`noteLeftOut`,{n:e.leftOut})}),e.accepted>0&&J.jsx(`p`,{className:`hint`,children:t(`noteAccepted`,{n:e.accepted})}),e.text!==``&&J.jsxs(J.Fragment,{children:[J.jsx(`textarea`,{ref:a,readOnly:!0,rows:12,value:e.text,"aria-label":t(`noteTitle`)}),J.jsxs(`p`,{className:`seller-note-actions`,children:[J.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>void o(),children:t(`noteCopy`)}),J.jsx(`span`,{role:`status`,children:r})]})]})]})}var cd={accepted:`markAccepted`,returned:`markReturned`,held:`markHeld`},ld={accepted:`decisionAccepted`,returned:`decisionReturned`,held:`decisionHeld`};function ud({item:e,decision:t,choose:n,t:r}){let{decided:i,copyOf:a,twins:o=[],leaning:s,marked:c}=t,{view:u,verdict:d,counts:f,findings:p}=e.result,[m,h,g]=[u!==null,s===null?d===`pass`:s===`accepted`,f.fatal],_=p.some(e=>/^IX-PAY-0[235]$/.test(e.rule)),{choice:v,day:y,mark:b,news:x}=i,S=l.useRef(null),C=l.useRef(!1),w=e=>{C.current=!0,n(e)};if(l.useEffect(()=>{C.current&&(document.activeElement??document.body)===document.body&&S.current?.focus({preventScroll:!0}),C.current=!1},[v]),!i.ready)return null;let T=v===`returned`&&t.note.text===``,E=v===null||v===`held`;return J.jsx(`section`,{className:`decision is-${v??`open`}`,"aria-label":r(`decisionAsk`),ref:S,tabIndex:-1,children:i.possible?a?J.jsxs(J.Fragment,{children:[J.jsx(`p`,{className:`decision-made`,children:r(`decisionCopy`,{name:a.name})}),J.jsx(`button`,{type:`button`,className:`btn`,onClick:a.open,children:r(`decisionOpenOther`,{name:a.name})})]}):J.jsxs(J.Fragment,{children:[v===null&&b&&J.jsx(`p`,{className:`decision-note`,"data-mark":!0,children:r(cd[b.choice],{day:b.day})}),v===null?J.jsx(`p`,{className:`decision-ask`,children:r(`decisionAsk`)}):J.jsx(`p`,{className:`decision-made`,role:`status`,children:r(T?`decisionReturnedBare`:ld[v],{day:y})}),x.length>0&&J.jsx(`p`,{className:`decision-news`,children:r(`decisionNews`,{rules:x.slice(0,12).join(`, `)})}),v===`accepted`&&g>0&&J.jsx(`p`,{className:`decision-news`,children:r(`decisionWithErrors`,{n:g})}),v===`accepted`&&c>0&&J.jsx(`p`,{className:`decision-news`,children:r(`decisionAgainst`,{n:c})}),v===`accepted`&&_&&J.jsx(`p`,{className:`decision-note`,children:r(`decisionAccountStands`)}),v===`accepted`&&o.length>0&&J.jsx(`p`,{className:`decision-note`,"data-twins":!0,children:r(`decisionTwin`,{names:o.slice(0,5).join(`, `)})}),J.jsxs(`div`,{className:`decision-buttons`,children:[E&&m&&J.jsx(`button`,{type:`button`,className:h?`btn btn-go`:`btn`,onClick:()=>w(`accepted`),children:r(`decisionAccept`)}),v===null&&J.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>w(`held`),children:r(`decisionHold`)}),E&&J.jsx(`button`,{type:`button`,className:h?`btn`:`btn btn-go`,onClick:()=>w(`returned`),children:r(`decisionReturn`)}),v!==null&&t.onNext&&J.jsx(`button`,{type:`button`,className:E?`btn`:`btn btn-go`,onClick:t.onNext,children:r(`decisionNext`)}),v!==null&&J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>w(null),children:r(`decisionUndo`)})]}),v===null&&!m&&J.jsx(`p`,{className:`hint`,children:r(`decisionNoAccept`)}),t.remembered?v===null&&J.jsx(`p`,{className:`hint`,children:r(`decisionOwn`)}):J.jsx(`p`,{className:`hint`,children:r(`decisionNotKept`)})]}):J.jsx(`p`,{className:`hint`,children:r(`decisionImpossible`)})})}function dd(e){let t=l.useRef(null);return{noteBox:t,choose:n=>{e.onChoose(n),n===`returned`&&t.current&&(t.current.open=!0,t.current.scrollIntoView({block:`nearest`}))}}}function fd(e){l.useEffect(()=>{let t=e.current;if(!t)return;let n=0,r=()=>{n=0,t.style.setProperty(`--panel-top`,`${Math.round(Math.max(t.getBoundingClientRect().top,16))}px`)},i=()=>{n||=requestAnimationFrame(r)};return r(),window.addEventListener(`scroll`,i,{passive:!0}),window.addEventListener(`resize`,i),()=>{cancelAnimationFrame(n),window.removeEventListener(`scroll`,i),window.removeEventListener(`resize`,i)}},[e])}function pd({item:e,t,lang:n,onRemove:r,sellers:i,decision:a,spotlight:o,compare:s=[],files:c=[],nameOf:u=()=>``,settled:d=ad,onMatch:f}){let{noteBox:p,choose:m}=dd(a),{name:h,result:v}=e,{view:b,findings:x,counts:S}=v,C=l.useMemo(()=>x.map(e=>b?function(e,t){return y(e.rule,t)??_(g(e.path),t)}(e,b):``),[x,b]),w=l.useMemo(()=>x.map(e=>e.severity),[x]),T=l.useRef(null);fd(T);let[E,D]=l.useState(null),[O,k]=l.useState(!1),A=O?x:x.slice(0,300),j=l.useRef(null);l.useEffect(()=>{j.current!==null&&(od(`finding-${j.current}`),j.current=null)},[O]);let M=o?A.findIndex(e=>e.rule===o.rule):-1,N=o?s.some(e=>e.rule===o.rule):!1;l.useEffect(()=>{if(M<0)return;let e=document.getElementById(`finding-${M}`),t=e?.closest(`.findings-scroll`),n=t?getComputedStyle(t).overflowY===`auto`:!1;if(!N||!n&&M>0)return od(`finding-${M}`);let r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;document.getElementById(`detail-title`)?.scrollIntoView({block:`start`,behavior:r?`auto`:`smooth`}),e?.focus({preventScroll:!0}),t&&e&&M>0&&(t.scrollTop+=e.getBoundingClientRect().top-t.getBoundingClientRect().top-8)},[M,N]);let ee=e=>{e<A.length?od(`finding-${e}`):(j.current=e,k(!0))},te=o&&J.jsxs(`p`,{className:`spotlight-note`,children:[J.jsxs(`strong`,{children:[t(`caseShown`),`.`]}),` `,o.text]}),F=v.kind===`unreadable`?[`fail`,`stampUnreadable`]:v.verdict===`fail`?[`fail`,`stampFail`]:v.verdict===`warnings`?[`warnings`,`stampWarn`]:[`pass`,`stampPass`],ne=[S.fatal>0?nc(t,n,`errors`,S.fatal):``,S.warning>0?nc(t,n,`warnings`,S.warning):``,S.info>0?nc(t,n,`notes`,S.info):``].filter(e=>e!==``).join(`, `),re=b?`${b.kind===`credit-note`?t(`creditNote`):t(`invoice`)} ${b.number||t(`noNumber`)}`:t(`unreadableTitle`);return J.jsxs(`article`,{className:`detail`,"aria-labelledby":`detail-title`,children:[J.jsxs(`header`,{className:`detail-head`,children:[J.jsxs(`div`,{className:`detail-id`,children:[J.jsx(`p`,{className:`file-name`,children:h}),J.jsx(`h2`,{id:`detail-title`,tabIndex:-1,children:re}),ne!==``&&J.jsx(`p`,{className:`tally`,children:ne})]}),J.jsx(`p`,{className:`stamp stamp-${F[0]}`,children:t(F[1])}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:r,children:t(`remove`)})]}),J.jsxs(`div`,{ref:T,className:b?`detail-body`:`detail-body is-single`,children:[J.jsxs(`section`,{className:`findings`,"aria-labelledby":`findings-title`,children:[J.jsx(`div`,{className:`findings-scroll`,children:J.jsxs(`div`,{children:[J.jsxs(`h3`,{id:`findings-title`,children:[t(`findings`),` `,x.length>0&&J.jsx(`span`,{className:`findings-count is-${x[0]?.severity??`info`}`,children:x.length})]}),o&&M<=0&&te,x.length===0&&J.jsx(`p`,{className:`hint`,children:t(`noFindings`)}),x.length>0&&n!==`en`&&J.jsx(`p`,{className:`hint`,children:t(`rulesInEnglish`)}),J.jsx(`ol`,{className:`finding-list`,children:A.map((e,r)=>{let i=b!==null&&y(e.rule,b)!==null,a=x.findIndex(t=>t.rule===e.rule)===r?s.find(t=>t.rule===e.rule):void 0,o=b?function(e){let t=lo(e)?.about??null;return t===`extras`?null:t}(e):null,l=b?lo(e):null,p=b&&l?_o(b,l,d):null,m=a!==void 0||o!==null;return J.jsxs(`li`,{id:`finding-${r}`,tabIndex:-1,className:r===M?`finding finding-${e.severity} is-spotlit`:`finding finding-${e.severity}`,onPointerEnter:()=>D(r),onPointerLeave:()=>D(null),onFocus:()=>D(r),onBlur:()=>D(null),children:[J.jsxs(`div`,{className:`finding-head`,children:[J.jsx(`span`,{id:`issue-${r}`,className:`mark mark-${e.severity}`,children:r+1}),J.jsx(`h4`,{children:t(uu(e.rule,i))}),b&&J.jsx(`button`,{type:`button`,className:`locate`,onClick:()=>od(`mark-${r}`),"aria-label":t(`showOnInvoice`,{n:r+1}),title:t(`showOnInvoice`,{n:r+1}),children:J.jsx(El,{})})]}),r===M&&M>0&&te,a&&J.jsx(_l,{t,c:a}),b&&o&&J.jsx(Su,{t,lang:n,view:b,files:c,row:o.row,difference:o.difference,nameOf:u}),!m&&J.jsx(`p`,{className:`finding-text`,children:e.message}),!m&&e.detail!==``&&J.jsx(`p`,{className:`finding-detail`,children:e.detail}),p&&J.jsxs(`p`,{className:`settled-said`,children:[p===`accepted`&&J.jsx(eu,{}),t(p===`accepted`?`wdSaidAccepted`:`wdSaidReturned`)]}),f&&e.rule.startsWith(`IX-ORD-`)&&J.jsx(`button`,{type:`button`,className:`btn finding-go`,onClick:f,children:t(`mtShow`)}),J.jsxs(`dl`,{className:`finding-matter`,"data-matter":Sl(e.rule),children:[J.jsxs(`div`,{children:[J.jsxs(`dt`,{children:[t(`whyTitle`),`:`]}),` `,J.jsx(`dd`,{children:t(hu(e.rule))})]}),J.jsxs(`div`,{children:[J.jsxs(`dt`,{children:[t(`doTitle`),`:`]}),` `,J.jsx(`dd`,{children:t(gu(e.rule,i))})]})]}),J.jsxs(`details`,{className:`finding-more`,children:[J.jsxs(`summary`,{children:[J.jsx(`span`,{className:`finding-severity`,children:t(rd[e.severity])}),` `,J.jsx(`code`,{className:`rule-id`,children:e.rule}),` `,J.jsx(`span`,{className:`finding-source`,children:id[e.source]??t(`sourceOwn`)}),J.jsxs(`span`,{className:`visually-hidden`,children:[`. `,t(`findingMore`)]})]}),m&&J.jsx(`p`,{className:`finding-text`,children:e.message}),m&&e.detail!==``&&J.jsx(`p`,{className:`finding-detail`,children:e.detail}),e.line>0&&J.jsx(`p`,{className:`finding-where`,children:t(`lineInFile`,{n:e.line})}),e.path!==``&&J.jsx(`code`,{className:`finding-path`,children:e.path})]})]},r)})}),J.jsx(sd,{note:a.note,t,box:p}),A.length<x.length&&J.jsxs(`p`,{className:`hint findings-rest`,children:[t(`findingsShown`,{shown:A.length,total:x.length}),` `,J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>k(!0),children:t(`showAllRows`)})]})]})}),J.jsx(ud,{item:e,decision:a,choose:m,t})]}),b&&J.jsx(su,{view:b,findings:x,anchors:C,t,lang:n,onMark:ee,account:{standing:P(i.known,b),onConfirm:()=>i.confirm(b)}}),b&&x.length>0&&J.jsx(nd,{severities:w,version:`${e.name}|${x.length}|${n}`,active:E})]})]})}var md={ready:`stReady`,review:`stReview`,returned:`stReturned`,copy:`rowCopy`,pending:`stPending`},hd=25,gd={tab:`all`,bySeller:!0,query:``,page:0,queue:{off:new Set,sellerKey:null,withHeld:!0},format:`xlsx`,which:`ready`},_d=(e,t)=>e(t===`held`?`stHeld`:t),vd=(e,t)=>e(t.held&&t.standing===`review`?`stHeld`:md[t.standing]);function yd({t:e,lang:t,entries:n,look:r,onLook:i,stopped:a,onPause:o,onResume:s,onOpen:c,onStart:u,onExport:d,addFiles:f,className:p}){let m=e=>i({...r,...e}),[h,g]=l.useState(null);l.useEffect(()=>{h&&(window.print(),g(null))},[h]);let _=l.useMemo(()=>n.filter(e=>e.standing!==`copy`),[n]),v=l.useMemo(()=>le(n),[n]),y=l.useMemo(()=>function(e){let t=e.map(e=>e.issued).filter(e=>/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(e)).sort();return t.length>0?[t[0],t[t.length-1]]:null}(_),[_]),b=v.all-v.pending,x=fe(n,r.queue),S=I(n,r.which),C=v.pending-a>0;return J.jsxs(`main`,{className:p,children:[J.jsxs(`section`,{className:`ov-main`,"aria-labelledby":`ov-title`,children:[J.jsxs(`header`,{className:`ov-head`,children:[J.jsxs(`div`,{children:[J.jsx(`h2`,{id:`ov-title`,children:nc(e,t,`files`,v.all)}),y&&J.jsx(`p`,{className:`ov-sub`,children:y[0]===y[1]?e(`ovIssuedOn`,{day:y[0]}):e(`ovIssued`,{from:y[0],to:y[1]})})]}),v.pending===0?J.jsxs(`p`,{className:`ov-done`,role:`status`,children:[J.jsx(eu,{}),` `,e(`ovDone`)]}):J.jsx(`button`,{type:`button`,className:`btn`,onClick:C?o:s,children:e(C?`ovPause`:`checkRest`)})]}),J.jsxs(`dl`,{className:`ov-numbers`,children:[J.jsxs(`div`,{children:[J.jsxs(`dd`,{children:[b,J.jsxs(`small`,{children:[`/`,v.all]})]}),J.jsx(`dt`,{children:e(`ovChecked`)})]}),J.jsxs(`div`,{className:`is-ready`,children:[J.jsx(`dd`,{children:v.ready}),J.jsx(`dt`,{children:e(`ovReady`)})]}),J.jsxs(`div`,{className:`is-review`,children:[J.jsx(`dd`,{children:v.review}),J.jsx(`dt`,{children:e(`ovWaiting`)})]})]}),J.jsx(bd,{counts:v}),J.jsx(`ul`,{className:`ov-legend`,children:[`ready`,`review`,`returned`,`pending`].filter(e=>v[e]>0).map(t=>J.jsxs(`li`,{className:`is-${t}`,children:[e(md[t]),` `,J.jsx(`strong`,{children:v[t]})]},t))}),J.jsxs(`p`,{className:`hint`,children:[e(`ovReadyMeans`),` `,v.copy>0&&e(`ovCopies`,{n:v.copy})]}),J.jsx(Sd,{t:e,lang:t,entries:_,counts:v,look:r,set:m,onOpen:c}),J.jsx(`div`,{className:`ov-add`,children:f})]}),J.jsxs(`aside`,{className:`ov-side`,children:[J.jsxs(`section`,{"aria-labelledby":`ov-queue`,children:[J.jsxs(`h2`,{id:`ov-queue`,children:[e(`ovQueue`),` `,v.review>0&&J.jsx(tu,{})]}),v.review===0?J.jsx(`p`,{className:`ov-empty`,children:e(v.pending>0?`ovQueueWait`:`ovQueueEmpty`)}):J.jsx(xd,{t:e,lang:t,entries:_,counts:v,look:r,set:m,queue:x,onStart:u})]}),J.jsxs(`section`,{"aria-labelledby":`ov-export`,children:[J.jsx(`h2`,{id:`ov-export`,children:e(`ovExport`)}),J.jsxs(`fieldset`,{className:`ov-format`,children:[J.jsx(`legend`,{className:`visually-hidden`,children:e(`ovFormat`)}),[`xlsx`,`csv`,`print`].map(t=>J.jsxs(`label`,{children:[J.jsx(`input`,{type:`radio`,name:`format`,checked:r.format===t,onChange:()=>m({format:t})}),J.jsx(`span`,{children:t===`xlsx`?`Excel`:t===`csv`?`CSV`:e(`ovPrint`)})]},t))]}),J.jsxs(`label`,{className:`ov-field`,children:[J.jsx(`span`,{children:e(`ovInclude`)}),J.jsxs(`select`,{value:r.which,onChange:e=>m({which:e.currentTarget.value===`all`?`all`:`ready`}),children:[J.jsx(`option`,{value:`ready`,children:e(`ovIncReady`)}),J.jsx(`option`,{value:`all`,children:e(`ovIncAll`)})]})]}),r.which===`ready`&&v.all>S.length&&J.jsx(`p`,{className:`hint`,children:e(`ovLeftOut`,{n:v.all-S.length})}),J.jsx(`button`,{type:`button`,"data-export":!0,className:v.review===0?`btn btn-go btn-wide`:`btn btn-primary btn-wide`,disabled:S.length===0||C,onClick:()=>r.format===`print`?g(S):d(r.format,S),children:e(r.format===`print`?`ovPrintGo`:`ovExportGo`,{files:nc(e,t,`files`,S.length)})})]})]}),h&&J.jsx(wd,{t:e,lang:t,entries:h,counts:v})]})}function bd({counts:e}){return J.jsx(`div`,{className:`ov-bar`,"aria-hidden":`true`,children:[`ready`,`review`,`returned`,`pending`].map(t=>e[t]>0&&J.jsx(`span`,{className:`is-${t}`,style:{flexGrow:e[t]}},t))})}function xd({t:e,lang:t,entries:n,counts:r,look:i,set:a,queue:o,onStart:s}){let c=i.queue,l=ue(n),u=de(n.filter(e=>e.standing===`review`)),d=n.filter(e=>e.standing===`review`&&e.held).length,f=c.off.size>0||c.sellerKey!==null||!c.withHeld,p=e=>a({queue:{...c,...e}});return J.jsxs(J.Fragment,{children:[J.jsxs(`p`,{className:`ov-flagged`,children:[J.jsx(`strong`,{children:r.review}),` `,e(`ovFlagged`)]}),J.jsx(`h3`,{children:e(`ovKinds`)}),J.jsx(`ul`,{className:`ov-kinds`,children:l.map(({kind:t,n})=>J.jsx(`li`,{children:J.jsxs(`label`,{children:[J.jsx(`input`,{type:`checkbox`,checked:!c.off.has(t),onChange:()=>{let e=new Set(c.off);e.delete(t)||e.add(t),p({off:e})}}),J.jsx(`span`,{children:_d(e,t)}),J.jsx(`strong`,{children:n})]})},t))}),(u.length>1||d>0)&&J.jsxs(J.Fragment,{children:[u.length>1&&J.jsxs(`label`,{className:`ov-field`,children:[J.jsx(`span`,{children:e(`seller`)}),J.jsxs(`select`,{value:c.sellerKey===null?`all`:`=${c.sellerKey}`,onChange:e=>p({sellerKey:e.currentTarget.value===`all`?null:e.currentTarget.value.slice(1)}),children:[J.jsx(`option`,{value:`all`,children:e(`ovAllSellers`)}),u.map(t=>J.jsxs(`option`,{value:`=${t.key}`,children:[t.seller||e(`ovNoSeller`),` (`,t.review,`)`]},t.key))]})]}),d>0&&J.jsxs(`label`,{className:`ov-check`,children:[J.jsx(`input`,{type:`checkbox`,checked:c.withHeld,onChange:()=>p({withHeld:!c.withHeld})}),J.jsx(`span`,{children:e(`ovWithHeld`,{n:d})})]})]}),f&&J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>a({queue:gd.queue}),children:e(`ovReset`)}),J.jsxs(`button`,{type:`button`,"data-start":!0,className:`btn btn-go btn-wide`,disabled:o.length===0,onClick:()=>s(o),children:[e(`ovStart`,{files:nc(e,t,`files`,o.length)}),` `,J.jsx(ru,{})]})]})}function Sd({t:e,lang:t,entries:n,counts:r,look:i,set:a,onOpen:o}){let[s,c]=l.useState(new Set),u=l.useMemo(()=>pe(i.tab===`all`?n:n.filter(e=>e.standing===i.tab),i.query),[n,i.tab,i.query]),d=l.useMemo(()=>de(u),[u]),f=l.useMemo(()=>new Set(d.map(e=>e.seller).filter((e,t,n)=>n.indexOf(e)!==t)),[d]),p=i.bySeller?d.length:u.length,m=Math.min(i.page,Math.max(Math.ceil(p/hd)-1,0)),h=m*hd,g=[[`all`,`filterAll`,r.all],[`ready`,`stReady`,r.ready],[`review`,`stReview`,r.review]];return r.returned>0&&g.push([`returned`,`stReturned`,r.returned]),r.pending>0&&g.push([`pending`,`stPending`,r.pending]),J.jsxs(`section`,{className:`ov-docs`,"aria-labelledby":`ov-docs`,children:[J.jsxs(`div`,{className:`ov-docs-head`,children:[J.jsx(`h3`,{id:`ov-docs`,children:e(`ovDocuments`)}),J.jsxs(`label`,{className:`ov-search`,children:[J.jsx(nu,{}),J.jsx(`span`,{className:`visually-hidden`,children:e(`ovSearch`)}),J.jsx(`input`,{type:`search`,value:i.query,placeholder:e(`ovSearch`),onChange:e=>a({query:e.currentTarget.value,page:0})})]}),J.jsxs(`fieldset`,{className:`seg`,children:[J.jsx(`legend`,{className:`visually-hidden`,children:e(`ovShow`)}),[!0,!1].map(t=>J.jsxs(`label`,{children:[J.jsx(`input`,{type:`radio`,name:`grouping`,checked:i.bySeller===t,onChange:()=>a({bySeller:t,page:0})}),J.jsx(`span`,{children:e(t?`ovBySeller`:`ovByDocument`)})]},String(t)))]})]}),J.jsx(`div`,{className:`ov-tabs`,role:`group`,"aria-label":e(`filterLabel`),children:g.map(([t,n,r])=>J.jsxs(`button`,{type:`button`,"aria-pressed":i.tab===t,onClick:()=>a({tab:t,page:0}),children:[e(n),` `,J.jsx(`span`,{children:r})]},t))}),p===0?J.jsx(`p`,{className:`ov-empty`,children:e(`ovNone`)}):i.bySeller?J.jsxs(`table`,{className:`ov-table is-sellers`,children:[J.jsx(`thead`,{children:J.jsxs(`tr`,{children:[J.jsx(`th`,{children:e(`seller`)}),J.jsx(`th`,{className:`num`,children:e(`ovAll`)}),J.jsx(`th`,{className:`num`,children:e(`stReady`)}),J.jsx(`th`,{className:`num`,children:e(`stReview`)}),r.returned>0&&J.jsx(`th`,{className:`num`,children:e(`stReturned`)}),r.pending>0&&J.jsx(`th`,{className:`num`,children:e(`stPending`)})]})}),d.slice(h,h+hd).map(t=>{let n=s.has(t.key);return J.jsxs(`tbody`,{children:[J.jsxs(`tr`,{children:[J.jsx(`th`,{scope:`row`,children:J.jsxs(`button`,{type:`button`,className:`ov-fold`,"aria-expanded":n,onClick:()=>{let e=new Set(s);e.delete(t.key)||e.add(t.key),c(e)},children:[J.jsx(`span`,{className:`ov-chevron`,"aria-hidden":`true`}),J.jsxs(`span`,{children:[t.seller||e(`ovNoSeller`),f.has(t.seller)&&t.seller!==``&&J.jsx(`small`,{children:t.key})]})]})}),J.jsx(`td`,{className:`num`,children:t.all}),J.jsx(`td`,{className:`num is-ready`,children:t.ready}),J.jsx(`td`,{className:t.review>0?`num is-review`:`num`,children:t.review}),r.returned>0&&J.jsx(`td`,{className:`num`,children:t.returned}),r.pending>0&&J.jsx(`td`,{className:`num`,children:t.pending})]}),n&&J.jsx(`tr`,{className:`ov-inside`,children:J.jsx(`td`,{colSpan:4+Number(r.returned>0)+Number(r.pending>0),children:J.jsx(`ul`,{children:t.entries.map(t=>J.jsxs(`li`,{className:`is-${t.standing}`,children:[J.jsx(`button`,{type:`button`,className:`ov-open`,onClick:()=>o(t.index),children:t.number||t.file}),J.jsxs(`span`,{className:`ov-amount`,children:[t.amount,` `,t.currency,t.credit&&J.jsx(`small`,{children:e(`creditNote`)})]}),J.jsx(Cd,{t:e,e:t})]},t.id))})})})]},t.key)})]}):J.jsxs(`table`,{className:`ov-table is-documents`,children:[J.jsx(`thead`,{children:J.jsxs(`tr`,{children:[J.jsx(`th`,{children:e(`ovInvoice`)}),J.jsx(`th`,{children:e(`seller`)}),J.jsx(`th`,{className:`num`,children:e(`ovAmount`)}),J.jsx(`th`,{className:`num`,children:e(`findings`)}),J.jsx(`th`,{children:e(`ovState`)})]})}),J.jsx(`tbody`,{children:u.slice(h,h+hd).map(t=>J.jsxs(`tr`,{className:`is-${t.standing}`,children:[J.jsx(`th`,{scope:`row`,children:J.jsx(`button`,{type:`button`,className:`ov-open`,onClick:()=>o(t.index),children:t.number||t.file})}),J.jsx(`td`,{className:`ov-seller`,children:t.seller||e(`ovNoSeller`)}),J.jsxs(`td`,{className:`num ov-amount`,children:[t.amount,` `,t.currency,t.credit&&J.jsx(`small`,{children:e(`creditNote`)})]}),J.jsx(`td`,{className:`num`,children:t.standing===`pending`?``:t.findings}),J.jsx(`td`,{children:J.jsx(Cd,{t:e,e:t})})]},t.id))})]}),p>hd&&J.jsxs(`div`,{className:`ov-pages`,children:[J.jsx(`p`,{role:`status`,children:e(`ovPage`,{from:h+1,to:Math.min(h+hd,p),total:p})}),J.jsx(`button`,{type:`button`,className:`btn`,disabled:m===0,onClick:()=>a({page:m-1}),children:e(`ovPrev`)}),J.jsx(`button`,{type:`button`,className:`btn`,disabled:h+hd>=p,onClick:()=>a({page:m+1}),children:e(`ovNext`)})]}),J.jsx(`p`,{className:`visually-hidden`,role:`status`,children:i.query!==``&&nc(e,t,`files`,u.length)})]})}function Cd({t:e,e:t}){return J.jsxs(`span`,{className:`ov-state is-${t.standing}`,children:[t.standing===`ready`?J.jsx(eu,{}):t.standing===`review`?J.jsx(tu,{}):null,J.jsxs(`span`,{children:[vd(e,t),t.kinds.length>0&&t.kinds[0]!==`held`&&J.jsx(`small`,{children:t.kinds.map(t=>_d(e,t)).join(`; `)})]})]})}function wd({t:e,lang:t,entries:n,counts:r}){return J.jsxs(`section`,{className:`printed`,children:[J.jsx(`h1`,{children:e(`ovReportTitle`)}),J.jsxs(`p`,{children:[nc(e,t,`files`,r.all),`. `,e(`stReady`),`: `,r.ready,`. `,e(`stReview`),`: `,r.review,`. `,e(`stReturned`),`: `,r.returned,`.`]}),J.jsxs(`table`,{children:[J.jsx(`thead`,{children:J.jsxs(`tr`,{children:[J.jsx(`th`,{children:e(`ovInvoice`)}),J.jsx(`th`,{children:e(`seller`)}),J.jsx(`th`,{children:e(`issueDate`)}),J.jsx(`th`,{className:`num`,children:e(`ovAmount`)}),J.jsx(`th`,{children:e(`ovState`)})]})}),J.jsx(`tbody`,{children:n.map(t=>J.jsxs(`tr`,{children:[J.jsx(`td`,{children:t.number||t.file}),J.jsx(`td`,{children:t.seller||e(`ovNoSeller`)}),J.jsx(`td`,{children:t.issued}),J.jsxs(`td`,{className:`num`,children:[t.amount,` `,t.currency,t.credit&&` (${e(`creditNote`)})`]}),J.jsxs(`td`,{children:[vd(e,t),t.kinds.length>0&&t.kinds[0]!==`held`&&`: ${t.kinds.map(t=>_d(e,t)).join(`; `)}`]})]},t.id))})]}),J.jsx(`p`,{children:e(`ovReportNote`,{day:new Date().toISOString().slice(0,10),version:d})})]})}var Td=[{name:`PK-2026-0412.xml`,from:`valid-01-standard-rate.xml`},{name:`PK-2026-0413.xml`,from:`valid-02-two-rates.xml`},{name:`PK-2026-0413 (1).xml`,from:`sent-twice-copy-of-valid-02.xml`},{name:`MP-0057.xml`,from:`valid-09-seller-without-vat.xml`},{name:`MP-0061.xml`,from:`another-bank-account.xml`},{name:`PK-2026-0412-F01.xml`,from:`faulty-01-total-with-vat.xml`},{name:`PG-2056.xml`,from:`invoice-PG-2056.xml`},{name:`DB-PO-7816.xml`,from:`order-DB-PO-7816.xml`},{name:`DN-043.xml`,from:`delivery-note-DN-043.xml`}],Ed=[{name:`PK-2026-0412.pdf`,pages:[[`SIA Parauga Kokapstrade`,`Rekins Nr. PK-2026-0412`,`Datums 01.12.2026    Apmaksas termins 15.12.2026`,`Kopa apmaksai: 323,07 EUR`,`Konts: LV85 TEST 0000 0000 0010 1`]]},{name:`rekins-PK-2026-0413.pdf`,pages:[[`SIA Parauga Kokapstrade`,`Rekins Nr. PK-2026-0413`,`Datums 02.12.2026    Apmaksas termins 16.12.2026`,`Kopa apmaksai: 333,82 EUR`,`Konts: LV94 TEST 0000 0000 0090 9`]]},{name:`skenets-ligums.pdf`,pages:[`drawing`]}],ef=[{id:`total`,title:`tourTotalTitle`,text:`tourTotalText`,todo:`tourTotalDo`,file:`PK-2026-0412-F01.xml`,rule:`BR-CO-15`,note:`caseTotalNote`},{id:`twice`,title:`tourTwiceTitle`,text:`tourTwiceText`,todo:`tourTwiceDo`,file:`PK-2026-0413 (1).xml`,rule:`IX-DUP-01`,note:`caseTwiceNote`},{id:`pdf`,title:`tourPdfTitle`,text:`tourPdfText`,todo:`tourPdfDo`,file:`PK-2026-0413.xml`,rule:`IX-PDF-01`,note:`pdfDemoNote`},{id:`account`,title:`tourAccountTitle`,text:`tourAccountText`,todo:`tourAccountDo`,file:`MP-0061.xml`,rule:`IX-PAY-02`,note:`caseAccountNote`},{id:`match`,title:`tourMatchTitle`,text:`tourMatchText`,todo:`tourMatchDo`,file:`PG-2056.xml`,rule:`IX-ORD-01`,note:`caseMatchNote`,screen:`match`},{id:`scan`,title:`tourScanTitle`,text:`tourScanText`,todo:`tourScanDo`,file:null,rule:``,note:`caseTotalNote`},{id:`fine`,title:`tourFineTitle`,text:`tourFineText`,todo:`tourFineDo`,file:`PK-2026-0412.xml`,rule:``,note:`caseTotalNote`}],tf=Object.assign({"../../fixtures/faulty/faulty-01-total-with-vat.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F01</cbc:ID>
  <cbc:IssueDate>2026-10-02</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">1.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-02-amount-due.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F02</cbc:ID>
  <cbc:IssueDate>2026-10-03</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">1.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-03-sum-of-lines.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F03</cbc:ID>
  <cbc:IssueDate>2026-10-04</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">999.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-04-vat-row-amount.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F04</cbc:ID>
  <cbc:IssueDate>2026-10-05</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">5.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-05-vat-total.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F05</cbc:ID>
  <cbc:IssueDate>2026-10-06</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">1.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-06-line-net-amount.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F06</cbc:ID>
  <cbc:IssueDate>2026-10-07</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">999.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-07-no-buyer-reference.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F07</cbc:ID>
  <cbc:IssueDate>2026-10-08</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-08-no-seller-endpoint.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F08</cbc:ID>
  <cbc:IssueDate>2026-10-09</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-09-date-format.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F09</cbc:ID>
  <cbc:IssueDate>01.12.2026</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-10-specification-id.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F10</cbc:ID>
  <cbc:IssueDate>2026-10-11</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-11-discount-percent.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0414-F11</cbc:ID>
  <cbc:IssueDate>2026-10-12</cbc:IssueDate>
  <cbc:DueDate>2026-12-17</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7802</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:AllowanceCharge>
    <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
    <cbc:AllowanceChargeReason>Līguma atlaide</cbc:AllowanceChargeReason>
    <cbc:MultiplierFactorNumeric>5</cbc:MultiplierFactorNumeric>
    <cbc:Amount currencyID="EUR">99.00</cbc:Amount>
    <cbc:BaseAmount currencyID="EUR">800.00</cbc:BaseAmount>
    <cac:TaxCategory>
      <cbc:ID>S</cbc:ID>
      <cbc:Percent>21</cbc:Percent>
      <cac:TaxScheme>
        <cbc:ID>VAT</cbc:ID>
      </cac:TaxScheme>
    </cac:TaxCategory>
  </cac:AllowanceCharge>
  <cac:AllowanceCharge>
    <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
    <cbc:AllowanceChargeReason>Transports</cbc:AllowanceChargeReason>
    <cbc:Amount currencyID="EUR">30.00</cbc:Amount>
    <cac:TaxCategory>
      <cbc:ID>S</cbc:ID>
      <cbc:Percent>21</cbc:Percent>
      <cac:TaxScheme>
        <cbc:ID>VAT</cbc:ID>
      </cac:TaxScheme>
    </cac:TaxCategory>
  </cac:AllowanceCharge>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">165.90</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">790.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">165.90</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">800.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">790.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">955.90</cbc:TaxInclusiveAmount>
    <cbc:AllowanceTotalAmount currencyID="EUR">40.00</cbc:AllowanceTotalAmount>
    <cbc:ChargeTotalAmount currencyID="EUR">30.00</cbc:ChargeTotalAmount>
    <cbc:PayableAmount currencyID="EUR">955.90</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">4</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">700.00</cbc:LineExtensionAmount>
    <cac:AllowanceCharge>
      <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
      <cbc:AllowanceChargeReason>Apjoma atlaide</cbc:AllowanceChargeReason>
      <cbc:Amount currencyID="EUR">20.00</cbc:Amount>
    </cac:AllowanceCharge>
    <cac:Item>
      <cbc:Name>Ozolkoka galda virsma</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">180.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">4</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">100.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Virsmas eļļošana</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">25.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-12-credit-note-type.xml":`<?xml version="1.0" encoding="UTF-8"?>
<CreditNote xmlns="urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-KR-2026-0031-F12</cbc:ID>
  <cbc:IssueDate>2026-10-13</cbc:IssueDate>
  <cbc:CreditNoteTypeCode>380</cbc:CreditNoteTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:BillingReference>
    <cac:InvoiceDocumentReference>
      <cbc:ID>PK-2026-0412</cbc:ID>
    </cac:InvoiceDocumentReference>
  </cac:BillingReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">7.77</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">37.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">7.77</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">37.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">37.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">44.77</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">44.77</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:CreditNoteLine>
    <cbc:ID>1</cbc:ID>
    <cbc:CreditedQuantity unitCode="MTR">20</cbc:CreditedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">37.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm (atgriezti)</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:CreditNoteLine>
</CreditNote>
`,"../../fixtures/faulty/faulty-13-no-bank-account.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F13</cbc:ID>
  <cbc:IssueDate>2026-10-14</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-14-no-buyer-name.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F14</cbc:ID>
  <cbc:IssueDate>2026-10-15</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-15-vat-id-prefix.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F15</cbc:ID>
  <cbc:IssueDate>2026-10-16</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-16-three-decimals.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F16</cbc:ID>
  <cbc:IssueDate>2026-10-17</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.000</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-17-currency-code.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F17</cbc:ID>
  <cbc:IssueDate>2026-10-18</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EURO</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-18-unit-code.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F18</cbc:ID>
  <cbc:IssueDate>2026-10-19</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="ZZZZ">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-19-discount-without-reason.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0414-F19</cbc:ID>
  <cbc:IssueDate>2026-10-20</cbc:IssueDate>
  <cbc:DueDate>2026-12-17</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7802</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:AllowanceCharge>
    <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
    
    <cbc:MultiplierFactorNumeric>5</cbc:MultiplierFactorNumeric>
    <cbc:Amount currencyID="EUR">40.00</cbc:Amount>
    <cbc:BaseAmount currencyID="EUR">800.00</cbc:BaseAmount>
    <cac:TaxCategory>
      <cbc:ID>S</cbc:ID>
      <cbc:Percent>21</cbc:Percent>
      <cac:TaxScheme>
        <cbc:ID>VAT</cbc:ID>
      </cac:TaxScheme>
    </cac:TaxCategory>
  </cac:AllowanceCharge>
  <cac:AllowanceCharge>
    <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
    <cbc:AllowanceChargeReason>Transports</cbc:AllowanceChargeReason>
    <cbc:Amount currencyID="EUR">30.00</cbc:Amount>
    <cac:TaxCategory>
      <cbc:ID>S</cbc:ID>
      <cbc:Percent>21</cbc:Percent>
      <cac:TaxScheme>
        <cbc:ID>VAT</cbc:ID>
      </cac:TaxScheme>
    </cac:TaxCategory>
  </cac:AllowanceCharge>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">165.90</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">790.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">165.90</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">800.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">790.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">955.90</cbc:TaxInclusiveAmount>
    <cbc:AllowanceTotalAmount currencyID="EUR">40.00</cbc:AllowanceTotalAmount>
    <cbc:ChargeTotalAmount currencyID="EUR">30.00</cbc:ChargeTotalAmount>
    <cbc:PayableAmount currencyID="EUR">955.90</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">4</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">700.00</cbc:LineExtensionAmount>
    <cac:AllowanceCharge>
      <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
      <cbc:AllowanceChargeReason>Apjoma atlaide</cbc:AllowanceChargeReason>
      <cbc:Amount currencyID="EUR">20.00</cbc:Amount>
    </cac:AllowanceCharge>
    <cac:Item>
      <cbc:Name>Ozolkoka galda virsma</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">180.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">4</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">100.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Virsmas eļļošana</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">25.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-20-allowance-total.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0414-F20</cbc:ID>
  <cbc:IssueDate>2026-10-21</cbc:IssueDate>
  <cbc:DueDate>2026-12-17</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7802</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:AllowanceCharge>
    <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
    <cbc:AllowanceChargeReason>Līguma atlaide</cbc:AllowanceChargeReason>
    <cbc:MultiplierFactorNumeric>5</cbc:MultiplierFactorNumeric>
    <cbc:Amount currencyID="EUR">40.00</cbc:Amount>
    <cbc:BaseAmount currencyID="EUR">800.00</cbc:BaseAmount>
    <cac:TaxCategory>
      <cbc:ID>S</cbc:ID>
      <cbc:Percent>21</cbc:Percent>
      <cac:TaxScheme>
        <cbc:ID>VAT</cbc:ID>
      </cac:TaxScheme>
    </cac:TaxCategory>
  </cac:AllowanceCharge>
  <cac:AllowanceCharge>
    <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
    <cbc:AllowanceChargeReason>Transports</cbc:AllowanceChargeReason>
    <cbc:Amount currencyID="EUR">30.00</cbc:Amount>
    <cac:TaxCategory>
      <cbc:ID>S</cbc:ID>
      <cbc:Percent>21</cbc:Percent>
      <cac:TaxScheme>
        <cbc:ID>VAT</cbc:ID>
      </cac:TaxScheme>
    </cac:TaxCategory>
  </cac:AllowanceCharge>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">165.90</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">790.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">165.90</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">800.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">790.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">955.90</cbc:TaxInclusiveAmount>
    <cbc:AllowanceTotalAmount currencyID="EUR">1.00</cbc:AllowanceTotalAmount>
    <cbc:ChargeTotalAmount currencyID="EUR">30.00</cbc:ChargeTotalAmount>
    <cbc:PayableAmount currencyID="EUR">955.90</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">4</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">700.00</cbc:LineExtensionAmount>
    <cac:AllowanceCharge>
      <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
      <cbc:AllowanceChargeReason>Apjoma atlaide</cbc:AllowanceChargeReason>
      <cbc:Amount currencyID="EUR">20.00</cbc:Amount>
    </cac:AllowanceCharge>
    <cac:Item>
      <cbc:Name>Ozolkoka galda virsma</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">180.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">4</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">100.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Virsmas eļļošana</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">25.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-21-standard-rate-zero.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F21</cbc:ID>
  <cbc:IssueDate>2026-10-22</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-22-seller-without-vat-id.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F22</cbc:ID>
  <cbc:IssueDate>2026-10-23</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-23-reverse-charge-no-reason.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0415-F23</cbc:ID>
  <cbc:IssueDate>2026-10-24</cbc:IssueDate>
  <cbc:DueDate>2026-12-18</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-OBJ-12</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">1232.50</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>AE</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        
        
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">1232.50</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">1232.50</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">1232.50</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">1232.50</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTK">85</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">1232.50</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Jumta koka konstrukciju montāža</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>AE</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">14.50</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-24-reverse-charge-with-rate.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0415-F24</cbc:ID>
  <cbc:IssueDate>2026-10-25</cbc:IssueDate>
  <cbc:DueDate>2026-12-18</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-OBJ-12</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">1232.50</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>AE</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cbc:TaxExemptionReasonCode>VATEX-EU-AE</cbc:TaxExemptionReasonCode>
        <cbc:TaxExemptionReason>Nodokļa apgrieztā maksāšana</cbc:TaxExemptionReason>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">1232.50</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">1232.50</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">1232.50</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">1232.50</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTK">85</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">1232.50</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Jumta koka konstrukciju montāža</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>AE</cbc:ID>
        <cbc:Percent>5</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">14.50</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-25-eu-delivery-no-country.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0416-F25</cbc:ID>
  <cbc:IssueDate>2026-10-26</cbc:IssueDate>
  <cbc:DueDate>2027-01-04</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cac:OrderReference>
    <cbc:ID>BH-4500012</cbc:ID>
  </cac:OrderReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="9930">DE000000000</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Musterstraße 5</cbc:StreetName>
        <cbc:CityName>Hamburg</cbc:CityName>
        <cbc:PostalZone>20000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>DE</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>DE000000000</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>Beispiel Holzhandel GmbH</cbc:RegistrationName>
        <cbc:CompanyID>HRB 000000</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:Delivery>
    <cbc:ActualDeliveryDate>2026-12-05</cbc:ActualDeliveryDate>
    
  </cac:Delivery>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">1284.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>K</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cbc:TaxExemptionReasonCode>VATEX-EU-IC</cbc:TaxExemptionReasonCode>
        <cbc:TaxExemptionReason>Intra-community supply</cbc:TaxExemptionReason>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">1284.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">1284.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">1284.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">1284.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTK">60</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">1284.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Bērza saplāksnis 18 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>K</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">21.40</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-26-not-registered-but-vat-id.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>MP-0057-F26</cbc:ID>
  <cbc:IssueDate>2026-10-27</cbc:IssueDate>
  <cbc:DueDate>2026-12-25</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>PK-2026-12</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000303</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Izmēģinājuma iela 3</cbc:StreetName>
        <cbc:CityName>Jelgava</cbc:CityName>
        <cbc:PostalZone>LV-3000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme><cbc:CompanyID>LV00000000303</cbc:CompanyID><cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme></cac:PartyTaxScheme><cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Mazais Paraugs</cbc:RegistrationName>
        <cbc:CompanyID>00000000303</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000404</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Kopienas iela 4</cbc:StreetName>
        <cbc:CityName>Liepāja</cbc:CityName>
        <cbc:PostalZone>LV-3400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>Biedrība Parauga Kopiena</cbc:RegistrationName>
        <cbc:CompanyID>00000000404</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV63TEST0000000000303</cbc:ID>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">168.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>O</cbc:ID>
        <cbc:TaxExemptionReasonCode>VATEX-EU-O</cbc:TaxExemptionReasonCode>
        <cbc:TaxExemptionReason>Pārdevējs nav PVN maksātājs</cbc:TaxExemptionReason>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">168.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">168.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">168.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">168.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">12</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">168.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Koka rotaļlietu komplekts</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>O</cbc:ID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">14.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-27-due-before-issue.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F27</cbc:ID>
  <cbc:IssueDate>2026-10-28</cbc:IssueDate>
  <cbc:DueDate>2026-01-01</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-28-amount-not-a-number.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F28</cbc:ID>
  <cbc:IssueDate>2026-10-29</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">abc</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-29-vat-half-euro-off.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F29</cbc:ID>
  <cbc:IssueDate>2026-10-30</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.57</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.57</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.57</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.57</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/faulty/faulty-30-doctype.xml":`<?xml version="1.0"?>
<!DOCTYPE Invoice [<!ENTITY xxe SYSTEM "file:///etc/passwd">]>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"><ID>&xxe;</ID></Invoice>
`,"../../fixtures/faulty/faulty-31-cut-off.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412-F31</cbc:ID>
  <cbc:IssueDate>2026-11-01</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc`,"../../fixtures/other/account-digits-swapped.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>MP-0062</cbc:ID>
  <cbc:IssueDate>2026-12-19</cbc:IssueDate>
  <cbc:DueDate>2027-01-02</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>PK-2026-12</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000303</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Izmēģinājuma iela 3</cbc:StreetName>
        <cbc:CityName>Jelgava</cbc:CityName>
        <cbc:PostalZone>LV-3000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Mazais Paraugs</cbc:RegistrationName>
        <cbc:CompanyID>00000000303</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000404</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Kopienas iela 4</cbc:StreetName>
        <cbc:CityName>Liepāja</cbc:CityName>
        <cbc:PostalZone>LV-3400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>Biedrība Parauga Kopiena</cbc:RegistrationName>
        <cbc:CompanyID>00000000404</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV63TEST0000000003003</cbc:ID>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">168.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>O</cbc:ID>
        <cbc:TaxExemptionReasonCode>VATEX-EU-O</cbc:TaxExemptionReasonCode>
        <cbc:TaxExemptionReason>Pārdevējs nav PVN maksātājs</cbc:TaxExemptionReason>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">168.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">168.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">168.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">168.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">12</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">168.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Koka rotaļlietu komplekts</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>O</cbc:ID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">14.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/other/another-bank-account.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>MP-0061</cbc:ID>
  <cbc:IssueDate>2026-12-18</cbc:IssueDate>
  <cbc:DueDate>2027-01-01</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>PK-2026-12</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000303</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Izmēģinājuma iela 3</cbc:StreetName>
        <cbc:CityName>Jelgava</cbc:CityName>
        <cbc:PostalZone>LV-3000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Mazais Paraugs</cbc:RegistrationName>
        <cbc:CompanyID>00000000303</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000404</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Kopienas iela 4</cbc:StreetName>
        <cbc:CityName>Liepāja</cbc:CityName>
        <cbc:PostalZone>LV-3400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>Biedrība Parauga Kopiena</cbc:RegistrationName>
        <cbc:CompanyID>00000000404</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV94TEST0000000000909</cbc:ID>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">168.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>O</cbc:ID>
        <cbc:TaxExemptionReasonCode>VATEX-EU-O</cbc:TaxExemptionReasonCode>
        <cbc:TaxExemptionReason>Pārdevējs nav PVN maksātājs</cbc:TaxExemptionReason>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">168.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">168.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">168.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">168.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">12</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">168.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Koka rotaļlietu komplekts</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>O</cbc:ID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">14.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/other/en16931-only.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017</cbc:CustomizationID>
  <cbc:ID>PK-2026-0420</cbc:ID>
  <cbc:IssueDate>2026-12-12</cbc:IssueDate>
  <cbc:DueDate>2026-12-26</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">19.95</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">95.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">19.95</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">95.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">95.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">114.95</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">114.95</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">10</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">95.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Koka paletes</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">9.50</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/other/sent-twice-copy-of-valid-02.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0413</cbc:ID>
  <cbc:IssueDate>2026-12-02</cbc:IssueDate>
  <cbc:DueDate>2026-12-16</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cac:OrderReference>
    <cbc:ID>DB-PO-7790</cbc:ID>
  </cac:OrderReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">47.82</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">136.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">16.32</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>12</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">150.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">31.50</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">286.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">286.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">333.82</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">333.82</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="DAY">2</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">136.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Description>Divas naktis</cbc:Description>
      <cbc:Name>Naktsmītne meistariem</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>12</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">68.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">150.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Darbnīcas telpu noma</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">150.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/valid/valid-01-standard-rate.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0412</cbc:ID>
  <cbc:IssueDate>2026-12-01</cbc:IssueDate>
  <cbc:DueDate>2026-12-15</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cbc:PaymentID>PK-2026-0412</cbc:PaymentID>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">267.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">56.07</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">267.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">267.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">323.07</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">323.07</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTR">120</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">222.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">45.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Piegāde objektā</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">45.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/valid/valid-02-two-rates.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0413</cbc:ID>
  <cbc:IssueDate>2026-12-02</cbc:IssueDate>
  <cbc:DueDate>2026-12-16</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cac:OrderReference>
    <cbc:ID>DB-PO-7790</cbc:ID>
  </cac:OrderReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">47.82</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">136.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">16.32</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>12</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">150.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">31.50</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">286.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">286.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">333.82</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">333.82</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="DAY">2</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">136.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Description>Divas naktis</cbc:Description>
      <cbc:Name>Naktsmītne meistariem</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>12</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">68.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">150.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Darbnīcas telpu noma</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">150.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/valid/valid-03-discount-and-freight.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0414</cbc:ID>
  <cbc:IssueDate>2026-12-03</cbc:IssueDate>
  <cbc:DueDate>2026-12-17</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7802</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:AllowanceCharge>
    <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
    <cbc:AllowanceChargeReason>Līguma atlaide</cbc:AllowanceChargeReason>
    <cbc:MultiplierFactorNumeric>5</cbc:MultiplierFactorNumeric>
    <cbc:Amount currencyID="EUR">40.00</cbc:Amount>
    <cbc:BaseAmount currencyID="EUR">800.00</cbc:BaseAmount>
    <cac:TaxCategory>
      <cbc:ID>S</cbc:ID>
      <cbc:Percent>21</cbc:Percent>
      <cac:TaxScheme>
        <cbc:ID>VAT</cbc:ID>
      </cac:TaxScheme>
    </cac:TaxCategory>
  </cac:AllowanceCharge>
  <cac:AllowanceCharge>
    <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
    <cbc:AllowanceChargeReason>Transports</cbc:AllowanceChargeReason>
    <cbc:Amount currencyID="EUR">30.00</cbc:Amount>
    <cac:TaxCategory>
      <cbc:ID>S</cbc:ID>
      <cbc:Percent>21</cbc:Percent>
      <cac:TaxScheme>
        <cbc:ID>VAT</cbc:ID>
      </cac:TaxScheme>
    </cac:TaxCategory>
  </cac:AllowanceCharge>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">165.90</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">790.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">165.90</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">800.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">790.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">955.90</cbc:TaxInclusiveAmount>
    <cbc:AllowanceTotalAmount currencyID="EUR">40.00</cbc:AllowanceTotalAmount>
    <cbc:ChargeTotalAmount currencyID="EUR">30.00</cbc:ChargeTotalAmount>
    <cbc:PayableAmount currencyID="EUR">955.90</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">4</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">700.00</cbc:LineExtensionAmount>
    <cac:AllowanceCharge>
      <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
      <cbc:AllowanceChargeReason>Apjoma atlaide</cbc:AllowanceChargeReason>
      <cbc:Amount currencyID="EUR">20.00</cbc:Amount>
    </cac:AllowanceCharge>
    <cac:Item>
      <cbc:Name>Ozolkoka galda virsma</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">180.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">4</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">100.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Virsmas eļļošana</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">25.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/valid/valid-04-reverse-charge.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0415</cbc:ID>
  <cbc:IssueDate>2026-12-04</cbc:IssueDate>
  <cbc:DueDate>2026-12-18</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-OBJ-12</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">1232.50</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>AE</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cbc:TaxExemptionReasonCode>VATEX-EU-AE</cbc:TaxExemptionReasonCode>
        <cbc:TaxExemptionReason>Nodokļa apgrieztā maksāšana</cbc:TaxExemptionReason>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">1232.50</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">1232.50</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">1232.50</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">1232.50</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTK">85</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">1232.50</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Jumta koka konstrukciju montāža</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>AE</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">14.50</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/valid/valid-05-intra-community.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0416</cbc:ID>
  <cbc:IssueDate>2026-12-05</cbc:IssueDate>
  <cbc:DueDate>2027-01-04</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cac:OrderReference>
    <cbc:ID>BH-4500012</cbc:ID>
  </cac:OrderReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="9930">DE000000000</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Musterstraße 5</cbc:StreetName>
        <cbc:CityName>Hamburg</cbc:CityName>
        <cbc:PostalZone>20000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>DE</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>DE000000000</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>Beispiel Holzhandel GmbH</cbc:RegistrationName>
        <cbc:CompanyID>HRB 000000</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:Delivery>
    <cbc:ActualDeliveryDate>2026-12-05</cbc:ActualDeliveryDate>
    <cac:DeliveryLocation>
      <cac:Address>
        <cac:Country>
          <cbc:IdentificationCode>DE</cbc:IdentificationCode>
        </cac:Country>
      </cac:Address>
    </cac:DeliveryLocation>
  </cac:Delivery>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">1284.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>K</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cbc:TaxExemptionReasonCode>VATEX-EU-IC</cbc:TaxExemptionReasonCode>
        <cbc:TaxExemptionReason>Intra-community supply</cbc:TaxExemptionReason>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">1284.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">1284.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">1284.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">1284.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="MTK">60</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">1284.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Bērza saplāksnis 18 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>K</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">21.40</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/valid/valid-06-credit-note.xml":`<?xml version="1.0" encoding="UTF-8"?>
<CreditNote xmlns="urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-KR-2026-0031</cbc:ID>
  <cbc:IssueDate>2026-12-08</cbc:IssueDate>
  <cbc:CreditNoteTypeCode>381</cbc:CreditNoteTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7781</cbc:BuyerReference>
  <cac:BillingReference>
    <cac:InvoiceDocumentReference>
      <cbc:ID>PK-2026-0412</cbc:ID>
    </cac:InvoiceDocumentReference>
  </cac:BillingReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">7.77</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">37.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">7.77</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">37.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">37.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">44.77</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">44.77</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:CreditNoteLine>
    <cbc:ID>1</cbc:ID>
    <cbc:CreditedQuantity unitCode="MTR">20</cbc:CreditedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">37.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Priedes dēļi 25x100 mm (atgriezti)</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1.85</cbc:PriceAmount>
    </cac:Price>
  </cac:CreditNoteLine>
</CreditNote>
`,"../../fixtures/valid/valid-07-price-per-hundred-prepaid.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0417</cbc:ID>
  <cbc:IssueDate>2026-12-09</cbc:IssueDate>
  <cbc:DueDate>2026-12-23</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-PO-7811</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">23.53</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">112.04</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">23.53</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">112.04</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">112.04</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">135.57</cbc:TaxInclusiveAmount>
    <cbc:PrepaidAmount currencyID="EUR">50.00</cbc:PrepaidAmount>
    <cbc:PayableAmount currencyID="EUR">85.57</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">2500</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">80.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Kokskrūves 4x40 mm</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">3.20</cbc:PriceAmount>
      <cbc:BaseQuantity unitCode="C62">100</cbc:BaseQuantity>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">36</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">32.04</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Leņķa stiprinājums</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">0.89</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/valid/valid-08-exempt.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PK-2026-0418</cbc:ID>
  <cbc:IssueDate>2026-12-10</cbc:IssueDate>
  <cbc:DueDate>2026-12-24</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>DB-MAC-3</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000101</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Kokapstrāde</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Parauga iela 1</cbc:StreetName>
        <cbc:CityName>Rīga</cbc:CityName>
        <cbc:PostalZone>LV-1000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000101</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Kokapstrāde</cbc:RegistrationName>
        <cbc:CompanyID>00000000101</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV85TEST0000000000101</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">285.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>E</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cbc:TaxExemptionReasonCode>VATEX-EU-132</cbc:TaxExemptionReasonCode>
        <cbc:TaxExemptionReason>Atbrīvots no PVN</cbc:TaxExemptionReason>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">285.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">285.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">285.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">285.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">3</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">285.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Amatnieku apmācības kurss</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>E</cbc:ID>
        <cbc:Percent>0</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">95.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/valid/valid-09-seller-without-vat.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>MP-0057</cbc:ID>
  <cbc:IssueDate>2026-12-11</cbc:IssueDate>
  <cbc:DueDate>2026-12-25</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>PK-2026-12</cbc:BuyerReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000303</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Izmēģinājuma iela 3</cbc:StreetName>
        <cbc:CityName>Jelgava</cbc:CityName>
        <cbc:PostalZone>LV-3000</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Mazais Paraugs</cbc:RegistrationName>
        <cbc:CompanyID>00000000303</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000404</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Kopienas iela 4</cbc:StreetName>
        <cbc:CityName>Liepāja</cbc:CityName>
        <cbc:PostalZone>LV-3400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>Biedrība Parauga Kopiena</cbc:RegistrationName>
        <cbc:CompanyID>00000000404</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV63TEST0000000000303</cbc:ID>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">168.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">0.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>O</cbc:ID>
        <cbc:TaxExemptionReasonCode>VATEX-EU-O</cbc:TaxExemptionReasonCode>
        <cbc:TaxExemptionReason>Pārdevējs nav PVN maksātājs</cbc:TaxExemptionReason>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">168.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">168.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">168.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">168.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">12</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">168.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Koka rotaļlietu komplekts</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>O</cbc:ID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">14.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`}),nf=Object.assign({"../../fixtures/match/delivery-note-DN-043.xml":`<?xml version="1.0" encoding="UTF-8"?>
<DespatchAdvice xmlns="urn:oasis:names:specification:ubl:schema:xsd:DespatchAdvice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:fdc:peppol.eu:poacc:trns:despatch_advice:3</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:poacc:bis:despatch_advice:3</cbc:ProfileID>
  <cbc:ID>DN-043</cbc:ID>
  <cbc:IssueDate>2026-12-03</cbc:IssueDate>
  <cac:OrderReference>
    <cbc:ID>DB-PO-7816</cbc:ID>
  </cac:OrderReference>
  <cac:DespatchSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000606</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Gaismas iela 6</cbc:StreetName>
        <cbc:CityName>Valmiera</cbc:CityName>
        <cbc:PostalZone>LV-4200</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Gaisma</cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:DespatchSupplierParty>
  <cac:DeliveryCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:DeliveryCustomerParty>
  <cac:DespatchLine>
    <cbc:ID>1</cbc:ID>
    <cbc:DeliveredQuantity unitCode="C62">10</cbc:DeliveredQuantity>
    <cac:OrderLineReference>
      <cbc:LineID>1</cbc:LineID>
    </cac:OrderLineReference>
    <cac:Item>
      <cbc:Name>Piekaramā lampa Alto</cbc:Name>
      <cac:SellersItemIdentification>
        <cbc:ID>PG-ALTO-1</cbc:ID>
      </cac:SellersItemIdentification>
    </cac:Item>
  </cac:DespatchLine>
  <cac:DespatchLine>
    <cbc:ID>2</cbc:ID>
    <cbc:DeliveredQuantity unitCode="C62">10</cbc:DeliveredQuantity>
    <cac:OrderLineReference>
      <cbc:LineID>2</cbc:LineID>
    </cac:OrderLineReference>
    <cac:Item>
      <cbc:Name>Stiprinājuma komplekts</cbc:Name>
      <cac:SellersItemIdentification>
        <cbc:ID>PG-FIX-10</cbc:ID>
      </cac:SellersItemIdentification>
    </cac:Item>
  </cac:DespatchLine>
</DespatchAdvice>
`,"../../fixtures/match/invoice-PG-2056.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>PG-2056</cbc:ID>
  <cbc:IssueDate>2026-12-08</cbc:IssueDate>
  <cbc:DueDate>2026-12-22</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cac:OrderReference>
    <cbc:ID>DB-PO-7816</cbc:ID>
  </cac:OrderReference>
  <cac:DespatchDocumentReference>
    <cbc:ID>DN-043</cbc:ID>
  </cac:DespatchDocumentReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000606</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Parauga Gaisma</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Gaismas iela 6</cbc:StreetName>
        <cbc:CityName>Valmiera</cbc:CityName>
        <cbc:PostalZone>LV-4200</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000606</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Gaisma</cbc:RegistrationName>
        <cbc:CompanyID>00000000606</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PartyName>
        <cbc:Name>Demo Būvnieks</cbc:Name>
      </cac:PartyName>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>LV00000000202</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>30</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>LV21TEST0000000006006</cbc:ID>
      <cac:FinancialInstitutionBranch>
        <cbc:ID>TESTLV22</cbc:ID>
      </cac:FinancialInstitutionBranch>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:PaymentTerms>
    <cbc:Note>Apmaksa 14 dienu laikā</cbc:Note>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">215.25</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">1025.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">215.25</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">1025.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">1025.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">1240.25</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">1240.25</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">12</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">960.00</cbc:LineExtensionAmount>
    <cac:OrderLineReference>
      <cbc:LineID>1</cbc:LineID>
    </cac:OrderLineReference>
    <cac:Item>
      <cbc:Name>Piekaramā lampa Alto</cbc:Name>
      <cac:SellersItemIdentification>
        <cbc:ID>PG-ALTO-1</cbc:ID>
      </cac:SellersItemIdentification>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">80.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
  <cac:InvoiceLine>
    <cbc:ID>2</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">10</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">65.00</cbc:LineExtensionAmount>
    <cac:OrderLineReference>
      <cbc:LineID>2</cbc:LineID>
    </cac:OrderLineReference>
    <cac:Item>
      <cbc:Name>Stiprinājuma komplekts</cbc:Name>
      <cac:SellersItemIdentification>
        <cbc:ID>PG-FIX-10</cbc:ID>
      </cac:SellersItemIdentification>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>21</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">6.50</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`,"../../fixtures/match/order-DB-PO-7816.xml":`<?xml version="1.0" encoding="UTF-8"?>
<Order xmlns="urn:oasis:names:specification:ubl:schema:xsd:Order-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:fdc:peppol.eu:poacc:trns:order:3</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:poacc:bis:ordering:3</cbc:ProfileID>
  <cbc:ID>DB-PO-7816</cbc:ID>
  <cbc:IssueDate>2026-11-24</cbc:IssueDate>
  <cbc:OrderTypeCode>220</cbc:OrderTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cac:BuyerCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000202</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Testa prospekts 22</cbc:StreetName>
        <cbc:CityName>Daugavpils</cbc:CityName>
        <cbc:PostalZone>LV-5400</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Demo Būvnieks</cbc:RegistrationName>
        <cbc:CompanyID>00000000202</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:BuyerCustomerParty>
  <cac:SellerSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="0218">00000000606</cbc:EndpointID>
      <cac:PostalAddress>
        <cbc:StreetName>Gaismas iela 6</cbc:StreetName>
        <cbc:CityName>Valmiera</cbc:CityName>
        <cbc:PostalZone>LV-4200</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>LV</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SIA Parauga Gaisma</cbc:RegistrationName>
        <cbc:CompanyID>00000000606</cbc:CompanyID>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:SellerSupplierParty>
  <cac:OrderLine>
    <cac:LineItem>
      <cbc:ID>1</cbc:ID>
      <cbc:Quantity unitCode="C62">10</cbc:Quantity>
      <cbc:LineExtensionAmount currencyID="EUR">800.00</cbc:LineExtensionAmount>
      <cac:Price>
        <cbc:PriceAmount currencyID="EUR">80.00</cbc:PriceAmount>
      </cac:Price>
      <cac:Item>
        <cbc:Name>Piekaramā lampa Alto</cbc:Name>
        <cac:SellersItemIdentification>
          <cbc:ID>PG-ALTO-1</cbc:ID>
        </cac:SellersItemIdentification>
      </cac:Item>
    </cac:LineItem>
  </cac:OrderLine>
  <cac:OrderLine>
    <cac:LineItem>
      <cbc:ID>2</cbc:ID>
      <cbc:Quantity unitCode="C62">10</cbc:Quantity>
      <cbc:LineExtensionAmount currencyID="EUR">65.00</cbc:LineExtensionAmount>
      <cac:Price>
        <cbc:PriceAmount currencyID="EUR">6.50</cbc:PriceAmount>
      </cac:Price>
      <cac:Item>
        <cbc:Name>Stiprinājuma komplekts</cbc:Name>
        <cac:SellersItemIdentification>
          <cbc:ID>PG-FIX-10</cbc:ID>
        </cac:SellersItemIdentification>
      </cac:Item>
    </cac:LineItem>
  </cac:OrderLine>
</Order>
`}),rf=[`valid`,`other`,`faulty`,`match`],af=e=>Object.entries(e).map(([e,t])=>{let n=e.split(`/`);return{folder:n[n.length-2]??``,name:n[n.length-1]??e,source:t}}).sort((e,t)=>rf.indexOf(e.folder)-rf.indexOf(t.folder)||e.name.localeCompare(t.name)).map(({name:e,source:t})=>({name:e,source:t})),of=af(tf),sf=[...of,...af(nf)];function cf({t:e,step:t,onStep:n,onEnd:r,onDone:i}){let a=l.useRef(null),[o,s]=l.useState(!1);l.useEffect(()=>s(!1),[t]),l.useLayoutEffect(()=>{let e=a.current;if(!e)return;let t=document.documentElement,n=()=>t.style.setProperty(`--tour-room`,`${Math.ceil(e.getBoundingClientRect().height)}px`);n();let r=new ResizeObserver(n);return r.observe(e),()=>{r.disconnect(),t.style.removeProperty(`--tour-room`)}},[]);let c=ef[t];if(!c)return null;let u=ef[t+1];return J.jsx(`section`,{ref:a,className:o?`tour is-folded`:`tour`,"aria-labelledby":`tour-title`,children:J.jsxs(`div`,{className:`tour-in`,children:[J.jsxs(`div`,{className:`tour-head`,children:[J.jsx(`h2`,{id:`tour-title`,children:e(`tourTitle`)}),J.jsx(`ol`,{className:`tour-steps`,children:ef.map((r,i)=>J.jsx(`li`,{children:J.jsx(`button`,{type:`button`,className:i===t?`tour-step is-now`:`tour-step`,"aria-current":i===t?`step`:void 0,"aria-label":`${i+1}. ${e(r.title)}`,title:e(r.title),"data-tour":r.id,onClick:()=>i===t?s(!1):n(i),children:i+1})},r.id))}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet tour-fold`,"data-tour":`fold`,"aria-expanded":!o,"aria-controls":`tour-now`,onClick:()=>s(!o),children:e(o?`tourUnfold`:`tourFold`)}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,"data-tour":`end`,onClick:r,children:e(`tourEnd`)})]}),J.jsxs(`div`,{className:`tour-now`,id:`tour-now`,hidden:o,children:[J.jsxs(`div`,{className:`tour-words`,"aria-live":`polite`,children:[J.jsx(`h3`,{children:e(c.title)}),J.jsx(`p`,{className:`tour-text`,children:e(c.text)}),J.jsxs(`p`,{className:`tour-do`,children:[J.jsxs(`strong`,{children:[e(`doTitle`),`:`]}),` `,e(c.todo)]})]}),J.jsxs(`div`,{className:`tour-nav`,children:[t>0&&J.jsx(`button`,{type:`button`,className:`btn`,"data-tour":`back`,onClick:()=>n(t-1),children:e(`tourBack`)}),u?J.jsxs(`button`,{type:`button`,className:`btn btn-primary`,"data-tour":`next`,onClick:()=>n(t+1),children:[e(`tourNext`),J.jsxs(`span`,{className:`tour-next-title`,children:[`: `,e(u.title)]})]}):J.jsx(`button`,{type:`button`,className:`btn btn-primary`,"data-tour":`done`,onClick:i,children:e(`tourDone`)})]})]})]})})}var lf=[{id:`total`,title:`caseTotalTitle`,text:`caseTotalText`,note:`caseTotalNote`,files:[`faulty-01-total-with-vat.xml`],open:`faulty-01-total-with-vat.xml`,rule:`BR-CO-15`},{id:`twice`,title:`caseTwiceTitle`,text:`caseTwiceText`,note:`caseTwiceNote`,files:[`valid-02-two-rates.xml`,`sent-twice-copy-of-valid-02.xml`],open:`sent-twice-copy-of-valid-02.xml`,rule:`IX-DUP-01`},{id:`match`,title:`caseMatchTitle`,text:`caseMatchText`,note:`caseMatchNote`,files:[`invoice-PG-2056.xml`,`order-DB-PO-7816.xml`,`delivery-note-DN-043.xml`],open:`invoice-PG-2056.xml`,rule:`IX-ORD-01`,screen:`match`},{id:`account`,title:`caseAccountTitle`,text:`caseAccountText`,note:`caseAccountNote`,files:[`valid-09-seller-without-vat.xml`,`another-bank-account.xml`],open:`another-bank-account.xml`,rule:`IX-PAY-02`},{id:`hostile`,title:`caseHostileTitle`,text:`caseHostileText`,note:`caseHostileNote`,files:[`faulty-30-doctype.xml`],open:`faulty-30-doctype.xml`,rule:`IX-XML-02`}],uf={id:`pdf`,title:`pdfDemoOpen`,text:`pdfDemoText`,note:`pdfDemoNote`,files:[`valid-01-standard-rate.xml`],open:`valid-01-standard-rate.xml`,rule:`IX-PDF-01`,pdf:`valid-01-standard-rate.pdf`,lines:[`SIA Parauga Kokapstrade`,`Invoice No. PK-2026-0412`,`Issue date 01.12.2026    Due date 15.12.2026`,`Buyer: SIA Demo Buvnieks`,`Total without VAT: 267,00 EUR`,`VAT 21 %: 56,07 EUR`,`Total to pay: 323,07 EUR`,`Bank account: LV94 TEST 0000 0000 0090 9`,`This sample was made for the demonstration. The companies are invented.`]},df=new URL(`checked-sheet-DhWgiznZ.webp`,import.meta.url).href,ff=new URL(`two-copies-DE6DIm8t.webp`,import.meta.url).href,pf=e=>E(e.view),mf=new WeakMap;function hf(e,t=new Map,n=[],r={files:[]}){let i=t=>{let n=new Map;return e.forEach((e,r)=>{let i=t(e.result);i!==``&&n.set(i,[...n.get(i)??[],r])}),n},a=t=>{let n=e[t]?.result.view;if(!n)return``;let r=mf.get(n);if(r!==void 0)return r;let i=Te(JSON.stringify([n.kind,n.number,n.issueDate,n.currency,n.totals.payable,j(n),A(n)]));return mf.set(n,i),i},o=(e,t)=>Te(`${e}
${t.map(a).sort().join(`
`)}`),s=new Map,c=(t,n,r,i)=>{let a=e[t]?.result.view;a&&s.set(t,[...s.get(t)??[],{...ga(n,a.numberLine,`/cbc:ID`,r),basis:i}])},l=(t,n)=>{let r=t.filter(e=>e!==n),i=r.slice(0,5).map(t=>e[t]?.name??``).join(`, `);return r.length>5?`${i} and ${r.length-5} more`:i},u=i(e=>{let t=pf(e),n=e.view?.number.trim().toUpperCase()??``;return t&&n?`${t}|${n}`:``}),d=new Set;for(let t of u.values()){if(t.length<2)continue;let n=o(`IX-DUP-01`,t);for(let r of t)d.add(r),c(r,`IX-DUP-01`,`number ${e[r]?.result.view?.number} is also in: ${l(t,r)}`,n)}let f=i(e=>{let t=pf(e),n=e.view;return t&&n&&n.issueDate&&n.totals.payable?`${t}|${n.issueDate}|${n.totals.payable}|${n.currency}`:``});for(let t of f.values()){let n=t.filter(e=>!d.has(e)),r=new Set(t.map(t=>e[t]?.result.view?.number));if(t.length<2||r.size<2)continue;let i=n.length>0?o(`IX-DUP-02`,t):``;for(let e of n)c(e,`IX-DUP-02`,`same seller, date and amount as: ${l(t,e)}`,i)}let p=e=>e.slice(0,3).map(e=>e.length>40?`${e.slice(0,40)}…`:e).join(` and `)+(e.length>3?` and ${e.length-3} more`:``),m=e=>`/${e===`credit-note`?`CreditNote`:`Invoice`}/cac:PaymentMeans/cac:PayeeFinancialAccount/cbc:ID`,h=e.map(e=>j(e.result.view)),g=e.map(e=>P(t,e.result.view).state);e.forEach((e,n)=>{let r=e.result.view;if(!r||g[n]!==`changed`&&g[n]!==`identity`)return;let i=P(t,r),a=e=>e.map(e=>e.length>60?`${e.slice(0,60)}…`:e).join(`, `),o=`on your list as ${a(i.matched)}`,c=i.newIds.length>0?`not as confirmed: ${a(i.newIds)}`:``,l=g[n]===`changed`?`here ${p(i.strange)}; confirmed for this seller since ${i.since}: ${p(i.confirmed)}${c===``?``:`; also ${c}`}`:`${c}; ${o}`,u=g[n]===`changed`?m(r.kind):`/${r.kind===`credit-note`?`CreditNote`:`Invoice`}/cac:AccountingSupplierParty/cac:Party`,d=g[n]===`changed`?r.payment.accountLine:0,f=g[n]===`changed`?`IX-PAY-03`:`IX-PAY-05`,h=Te(JSON.stringify([f,[...i.strange].sort(),[...i.confirmed].sort(),[...i.newIds].sort(),[...i.matched].sort(),i.since]));s.set(n,[...s.get(n)??[],{...ga(f,d,u,l),basis:h}])});let _=e.map((e,t)=>t),v=e=>{let t=e;for(;_[t]!==t;)t=_[t]??t;for(;_[e]!==t;){let n=_[e]??t;_[e]=t,e=n}return t},y=new Map;e.forEach((e,t)=>{if((h[t]?.length??0)!==0)for(let n of A(e.result.view)){let e=y.get(n);e===void 0?y.set(n,t):_[v(t)]=v(e)}});let b=new Map;e.forEach((e,t)=>{if((h[t]?.length??0)===0||A(e.result.view).length===0)return;let n=v(t),r=b.get(n);r?r.push(t):b.set(n,[t])});for(let t of b.values()){if(t.length<2)continue;let n=new Map;for(let e of t)for(let t of h[e]??[])n.set(t,(n.get(t)??0)+1);if([...n.values()].every(e=>e===t.length))continue;let r=o(`IX-PAY-02`,t);for(let i of t){let a=e[i]?.result.view,o=(h[i]??[]).filter(e=>n.get(e)!==t.length);if(!a||o.length===0||g[i]===`confirmed`||g[i]===`changed`)continue;let c=t.filter(e=>o.some(t=>!(h[e]??[]).includes(t))),u=c.length,d=`here ${p(o)}, which ${u} other file${u===1?``:`s`} of this seller ${u===1?`does`:`do`} not name: ${l(c,i)}`;s.set(i,[...s.get(i)??[],{...ga(`IX-PAY-02`,a.payment.accountLine,m(a.kind),d),basis:r}])}}if(n.length>0){let t=n.slice(0,100).map(e=>({paper:e,ibans:Cc(e.text),ready:el(e.text)}));e.forEach((e,n)=>{let r=e.result.view;if(!r)return;let i=h[n]??[];for(let{paper:o,ibans:l,ready:u}of t){if(!rl(o,e.name,r.number,u))continue;let t=Tc(o.text,r.totals.payable),d=l.length>0?i.filter(e=>!il(l,o.text,e)):[],f=d.length>0;if(!f&&t)continue;let h=Te(JSON.stringify([`IX-PDF`,a(n),l,d,t])),g=o.name.length>80?`${o.name.slice(0,80)}…`:o.name;if(f){let e=`${g} shows ${p(l)} and not ${p(d)}, which the XML file asks to pay to`;s.set(n,[...s.get(n)??[],{...ga(`IX-PDF-01`,r.payment.accountLine,m(r.kind),e),basis:h}])}!t&&r.totals.payable.trim()!==``&&c(n,`IX-PDF-02`,`${r.totals.payable} ${r.currency} is not written in ${g}`,h)}})}let{matches:x,documents:S}=pr(e.map(e=>e.result.view),r.files,r.pairs);x.forEach((t,n)=>{let i=e[n]?.result.view;if(!t||!i)return;let a=po(i,t,r.files,t=>e[t]?.name??``);a.length>0&&s.set(n,[...s.get(n)??[],...a])});let C=e.map((e,t)=>{let n=s.get(t);if(!n)return e;let r=e.result;return{name:e.name,result:va(r.kind,r.profile,[...r.findings,...n],r.view)}}),w={files:C.length,pass:0,warnings:0,fail:0,findings:0};for(let e of C)w[e.result.verdict]+=1,w.findings+=e.result.findings.length;return{items:C,totals:w,matches:x,trade:r.files.map(({name:t,doc:n},r)=>{let{invoices:i,alone:a}=S[r];return{name:t,kind:n.kind,number:n.number,invoices:i.map(t=>e[t]?.name??``),alone:a,problem:``}})}}var gf='(function(){var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);let t={inv:`urn:oasis:names:specification:ubl:schema:xsd:Invoice-2`,cn:`urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2`,order:`urn:oasis:names:specification:ubl:schema:xsd:Order-2`,despatch:`urn:oasis:names:specification:ubl:schema:xsd:DespatchAdvice-2`,cac:`urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2`,cbc:`urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2`},n=1/0,r=0;function i(e,t){let r=n;n=Math.min(r,Date.now()+e);try{return t()}finally{n=r}}function a(){if(!((r+=1)&1023)&&Date.now()>n)throw Error(`the rules took too long on this file and were stopped`)}function o(e,n){let r=n.indexOf(`:`),i=n.slice(0,r);return e.name===n.slice(r+1)&&e.ns===t[i]}let s=/* @__PURE__ */ new WeakMap;function c(e){let t=e.children,n=s.get(e);if(!n||n.count!==t.length||n.first!==t[0]||n.last!==t[t.length-1]){let r=/* @__PURE__ */ new Map;for(let e of t){let t=`${e.ns} ${e.name}`,n=r.get(t);n?n.push(e):r.set(t,[e])}n={count:t.length,first:t[0],last:t[t.length-1],by:r},s.set(e,n)}return n.by}let l=[];Object.freeze(l);function u(e,n){if(a(),e.children.length<16)return e.children.filter(e=>o(e,n));let r=n.indexOf(`:`),i=c(e),s=`${t[n.slice(0,r)]} ${n.slice(r+1)}`,u=i.get(s);return u?(Object.isFrozen(u)||Object.freeze(u),u):l}function d(e,t){let n=Array.isArray(e)?e:[e];for(let e of t.split(`/`))n=n.length===1?u(n[0],e):n.flatMap(t=>u(t,e));return n}function f(e,t){return d(e,t)[0]}function p(e,t){return d(e,t).length>0}function m(e){return e.replace(/[ \\t\\r\\n]+/g,` `).replace(/^ | $/g,``)}let h=/* @__PURE__ */ new WeakMap;function g(e){if(!e)return``;let t=e.text;if(t.length<256)return m(t);let n=h.get(e);if(n&&n.raw===t)return n.value;let r=m(t);return h.set(e,{raw:t,value:r}),r}function _(e,t){return g(f(e,t))}function v(e,t){let n=[],r=e=>{for(let i of e.children)a(),o(i,t)&&n.push(i),r(i)};return r(e),n}function y(e){let t=[e];for(let e=0;e<t.length;e+=1){a();for(let n of t[e].children)t.push(n)}return t}function b(e,n){return e.name===n&&e.ns===t.cbc}function x(e,n){return e!==null&&e.name===n&&e.ns===t.cac}function S(e,t){for(let n=e.parent;n;n=n.parent)if(o(n,t))return!0;return!1}let C={[t.cac]:`cac:`,[t.cbc]:`cbc:`},w=/* @__PURE__ */ new WeakMap;function T(e){let t=w.get(e);if(t)return t;let n=/* @__PURE__ */ new Map;for(let t of e.children)n.set(`${t.ns}|${t.name}`,(n.get(`${t.ns}|${t.name}`)??0)+1);let r=/* @__PURE__ */ new Map;t=/* @__PURE__ */ new Map;for(let i of e.children){let e=`${i.ns}|${i.name}`,a=(r.get(e)??0)+1;r.set(e,a),t.set(i,(C[i.ns]??``)+i.name+((n.get(e)??0)>1?`[${a}]`:``))}return w.set(e,t),t}function E(e){let t=[];for(let n=e;n;n=n.parent){let e=(C[n.ns]??``)+n.name;t.unshift(n.parent?T(n.parent).get(n)??e:e)}return`/`+t.join(`/`)}let ee=/^[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)$/,D={v:0n,s:0},O={v:1n,s:0};function k(e){return 10n**BigInt(e)}function A(e){if(e.length>1e3)return null;let t=e.trim();if(!ee.test(t))return null;let n=t.startsWith(`-`),r=t.replace(/^[+-]/,``),i=r.indexOf(`.`),a=i<0?r:r.slice(0,i),o=i<0?``:r.slice(i+1);if(a.replace(/^0+/,``).length+o.length>40)return null;let s=BigInt((a===``?`0`:a)+o);return{v:n?-s:s,s:o.length}}function j(e){let t=A(e);if(t===null)throw RangeError(`not a decimal number: "${e}"`);return t}function te(e,t){let n=Math.max(e.s,t.s);return[e.v*k(n-e.s),t.v*k(n-t.s),n]}function M(e,t){let[n,r,i]=te(e,t);return{v:n+r,s:i}}function N(e,t){let[n,r,i]=te(e,t);return{v:n-r,s:i}}function P(e,t){return{v:e.v*t.v,s:e.s+t.s}}function ne(e){return{v:-e.v,s:e.s}}function F(e){return e.v<0n?ne(e):e}function I(e,t){let[n,r]=te(e,t);return n<r?-1:+(n>r)}function L(e,t){return I(e,t)===0}function re(e){let{v:t,s:n}=e;for(;n>0&&t%10n==0n;)t/=10n,--n;return{v:t,s:n}}function ie(e){let{v:t,s:n}=re(e);return`${t}/${n}`}function ae(e,t){let n=e/t;return e%t!==0n&&e<0n?n-1n:n}function R(e,t){if(e.s<=t)return{v:e.v*k(t-e.s),s:t};let n=k(e.s-t);return{v:ae(2n*e.v+n,2n*n),s:t}}function oe(e,t,n){if(t.v===0n)throw RangeError(`division by zero`);let r=e.v*k(t.s)*k(n),i=t.v*k(e.s);return i<0n&&(r=-r,i=-i),{v:ae(2n*r+i,2n*i),s:n}}function se(e,t=0){let n=Math.max(e.s,t),r=e.v*k(n-e.s),i=(r<0n?-r:r).toString().padStart(n+1,`0`),a=i.slice(0,i.length-n),o=n>0?`.`+i.slice(i.length-n):``;return(r<0n?`-`:``)+a+o}function ce(e){let t=e.indexOf(`.`);return t<0?0:e.length-t-1}function z(e){return d(e,`cac:TaxScheme/cbc:ID`).some(e=>g(e).toUpperCase()===`VAT`)}function B(e){return e?A(e.text):null}function V(e,t){return B(f(e,t))}let le=/* @__PURE__ */ new WeakMap;function H(e){let t=le.get(e);if(t===void 0){let n=_(e,`cbc:ChargeIndicator`);t=n===`false`||n===`0`?`allowance`:n===`true`||n===`1`?`charge`:null,le.set(e,t)}return t}function U(e,t){return u(e,`cac:AllowanceCharge`).filter(e=>H(e)===t)}function ue(e,t){return v(e,`cac:AllowanceCharge`).filter(e=>H(e)===t)}function de(e){return[...v(e,`cac:InvoiceLine`),...v(e,`cac:CreditNoteLine`)]}function et(e){return[...u(e,`cac:InvoiceLine`),...u(e,`cac:CreditNoteLine`)]}function W(e){let t=D;for(let n of e){let e=A(n.text);if(e===null)return null;t=M(t,e)}return t}function G(e){return se(e,2)}function K(e){let t=/^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(e);if(!t)return!1;let n=Number(t[1]),r=Number(t[2]),i=Number(t[3]);return r<1||r>12||i<1?!1:i<=([31,n%4==0&&n%100!=0||n%400==0?29:28,31,30,31,30,31,31,30,31,30,31][r-1]??0)}function tt(e){return e.length>256?e.trim():e.replace(/\\s+/g,``).toUpperCase()}function nt(e){if(e.length>256)return`not-iban`;let t=tt(e);if(!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(t))return`not-iban`;let n=0;for(let e of t.slice(4)+t.slice(0,4)){let t=e.charCodeAt(0),r=t>=65?t-55:t-48;n=(n*(r>9?100:10)+r)%97}return n===1?`ok`:`bad`}function rt(e){let t=f(e,`cac:Item/cac:StandardItemIdentification/cbc:ID`),n=t?.attrs.schemeID?.trim()??``,r=g(t);return{seller:_(e,`cac:Item/cac:SellersItemIdentification/cbc:ID`),buyer:_(e,`cac:Item/cac:BuyersItemIdentification/cbc:ID`),standard:r===``||n===``?r:`${n}:${r}`}}function it(e){let t=/* @__PURE__ */ new Map;for(let n of u(e,`cac:OrderLineReference`)){let e=_(n,`cbc:LineID`),r=_(n,`cac:OrderReference/cbc:ID`);if((e!==``||r!==``)&&t.set(`${e}\n${r}`,{orderLine:e,orderId:r}),t.size>1)return{orderLine:``,orderId:``,orderLines:`several`}}let[n]=t.values();return{orderLine:n?.orderLine??``,orderId:n?.orderId??``,orderLines:`one`}}let at=e=>[...new Set(e)].filter(e=>e!==``);function q(e,t){let n=f(e,`${t}/cac:Party`);if(!n)return{name:``,tradingName:``,vatId:``,registrationId:``,registrationScheme:``,address:[],country:``,endpoint:``,endpointScheme:``,identifiers:[]};let r=f(n,`cac:PostalAddress`),i=u(n,`cac:PartyTaxScheme`).filter(z)[0],a=r?[_(r,`cbc:StreetName`),_(r,`cbc:AdditionalStreetName`),[_(r,`cbc:PostalZone`),_(r,`cbc:CityName`)].filter(Boolean).join(` `),_(r,`cbc:CountrySubentity`)].filter(Boolean):[];return{name:_(n,`cac:PartyLegalEntity/cbc:RegistrationName`),tradingName:_(n,`cac:PartyName/cbc:Name`),vatId:i?_(i,`cbc:CompanyID`):``,registrationId:_(n,`cac:PartyLegalEntity/cbc:CompanyID`),registrationScheme:f(n,`cac:PartyLegalEntity/cbc:CompanyID`)?.attrs.schemeID?.trim()??``,address:a,country:r?_(r,`cac:Country/cbc:IdentificationCode`):``,endpoint:_(n,`cbc:EndpointID`),endpointScheme:f(n,`cbc:EndpointID`)?.attrs.schemeID?.trim()??``,identifiers:at(d(n,`cac:PartyIdentification/cbc:ID`).map(g))}}function ot(e){let t=f(e,`cac:TaxCategory`);return{charge:H(e)===`charge`,amount:_(e,`cbc:Amount`),reason:_(e,`cbc:AllowanceChargeReason`)||_(e,`cbc:AllowanceChargeReasonCode`),vatCategory:t?_(t,`cbc:ID`):``,vatRate:t?_(t,`cbc:Percent`):``}}function st(e,t){let n=f(e,`cbc:ID`),r=_(e,`cbc:DocumentCurrencyCode`),i=d(e,`cac:TaxTotal/cbc:TaxAmount`),a=i.find(e=>e.attrs.currencyID===r)??i[0],o=f(e,`cac:PaymentMeans`),s=o?_(o,`cac:PayeeFinancialAccount/cbc:ID`):``,c=[],l=/* @__PURE__ */ new Set,p=0;for(let t of d(e,`cac:PaymentMeans/cac:PayeeFinancialAccount/cbc:ID`)){let e=g(t),n=tt(e);n===``||l.has(n)||(l.add(n),p===0&&(p=t.line),c.length<20&&c.push(e))}let m=f(e,`cac:LegalMonetaryTotal`),h=e=>m?_(m,`cbc:${e}`):``;return{kind:t?`credit-note`:`invoice`,number:g(n),numberLine:n?n.line:e.line,issueDate:_(e,`cbc:IssueDate`),dueDate:_(e,`cbc:DueDate`)||_(e,`cac:PaymentMeans/cbc:PaymentDueDate`),typeCode:_(e,`cbc:InvoiceTypeCode`)||_(e,`cbc:CreditNoteTypeCode`),currency:r,buyerReference:_(e,`cbc:BuyerReference`),orderReference:_(e,`cac:OrderReference/cbc:ID`),despatchReferences:at([...d(e,`cac:DespatchDocumentReference/cbc:ID`),...et(e).flatMap(e=>d(e,`cac:DespatchLineReference/cac:DocumentReference/cbc:ID`))].map(g)),notes:u(e,`cbc:Note`).map(g).filter(Boolean),seller:q(e,`cac:AccountingSupplierParty`),buyer:q(e,`cac:AccountingCustomerParty`),payment:{meansCode:o?_(o,`cbc:PaymentMeansCode`):``,account:s,accountLine:p,moreAccounts:c.filter(e=>tt(e)!==tt(s)),accountsOmitted:l.size-c.length,bank:o?_(o,`cac:PayeeFinancialAccount/cac:FinancialInstitutionBranch/cbc:ID`):``,paymentId:o?_(o,`cbc:PaymentID`):``,terms:_(e,`cac:PaymentTerms/cbc:Note`)},lines:et(e).map(e=>{let t=f(e,`cbc:InvoicedQuantity`)??f(e,`cbc:CreditedQuantity`),n=f(e,`cac:Item/cac:ClassifiedTaxCategory`);return{id:_(e,`cbc:ID`),name:_(e,`cac:Item/cbc:Name`),description:_(e,`cac:Item/cbc:Description`),quantity:g(t),unit:t?.attrs.unitCode??``,price:_(e,`cac:Price/cbc:PriceAmount`),priceCurrency:f(e,`cac:Price/cbc:PriceAmount`)?.attrs.currencyID??``,baseQuantity:_(e,`cac:Price/cbc:BaseQuantity`),baseUnit:f(e,`cac:Price/cbc:BaseQuantity`)?.attrs.unitCode??``,net:_(e,`cbc:LineExtensionAmount`),vatCategory:n?_(n,`cbc:ID`):``,vatRate:n?_(n,`cbc:Percent`):``,allowanceCharges:u(e,`cac:AllowanceCharge`).map(ot),ids:rt(e),...it(e),fileLine:e.line}}),allowanceCharges:u(e,`cac:AllowanceCharge`).map(ot),vat:d(e,`cac:TaxTotal/cac:TaxSubtotal`).map(e=>{let t=f(e,`cac:TaxCategory`);return{category:t?_(t,`cbc:ID`):``,rate:t?_(t,`cbc:Percent`):``,taxable:_(e,`cbc:TaxableAmount`),tax:_(e,`cbc:TaxAmount`),reason:t?_(t,`cbc:TaxExemptionReason`)||_(t,`cbc:TaxExemptionReasonCode`):``}}),totals:{lineNet:h(`LineExtensionAmount`),allowanceTotal:h(`AllowanceTotalAmount`),chargeTotal:h(`ChargeTotalAmount`),taxExclusive:h(`TaxExclusiveAmount`),tax:g(a),taxInclusive:h(`TaxInclusiveAmount`),prepaid:h(`PrepaidAmount`),rounding:h(`PayableRoundingAmount`),payable:h(`PayableAmount`)}}}let ct=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);function lt(e){let t=new TextEncoder().encode(e),n=t.length,r=new Uint8Array((n+8>>6)+1<<6);r.set(t),r[n]=128;let i=new DataView(r.buffer);i.setUint32(r.length-8,Math.floor(n/536870912)),i.setUint32(r.length-4,n<<3>>>0);let a=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19]),o=/* @__PURE__ */ new Uint32Array(64),s=(e,t)=>e>>>t|e<<32-t;for(let e=0;e<r.length;e+=64){for(let t=0;t<16;t+=1)o[t]=i.getUint32(e+4*t);for(let e=16;e<64;e+=1){let t=o[e-15]??0,n=o[e-2]??0;o[e]=(o[e-16]??0)+(s(t,7)^s(t,18)^t>>>3)+(o[e-7]??0)+(s(n,17)^s(n,19)^n>>>10)>>>0}let[t,n,r,c,l,u,d,f]=a;for(let e=0;e<64;e+=1){let i=f+(s(l,6)^s(l,11)^s(l,25))+(l&u^~l&d)+(ct[e]??0)+(o[e]??0)>>>0,a=(s(t,2)^s(t,13)^s(t,22))+(t&n^t&r^n&r)>>>0;f=d,d=u,u=l,l=c+i>>>0,c=r,r=n,n=t,t=i+a>>>0}a[0]=(a[0]??0)+t,a[1]=(a[1]??0)+n,a[2]=(a[2]??0)+r,a[3]=(a[3]??0)+c,a[4]=(a[4]??0)+l,a[5]=(a[5]??0)+u,a[6]=(a[6]??0)+d,a[7]=(a[7]??0)+f}return[...a].map(e=>e.toString(16).padStart(8,`0`)).join(``)}var ut=/* @__PURE__ */ e((e=>{\n/**\n* Character classes and associated utilities for the 5th edition of XML 1.0.\n*\n* @author Louis-Dominique Dubeau\n* @license MIT\n* @copyright Louis-Dominique Dubeau\n*/\nObject.defineProperty(e,"__esModule",{value:!0}),e.CHAR=`	\n\\r -퟿-�𐀀-􏿿`,e.S=` 	\\r\n`,e.NAME_START_CHAR=`:A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿`,e.NAME_CHAR=`-`+e.NAME_START_CHAR+`.0-9·̀-ͯ‿-⁀`,e.CHAR_RE=RegExp(`^[`+e.CHAR+`]$`,`u`),e.S_RE=RegExp(`^[`+e.S+`]+$`,`u`),e.NAME_START_CHAR_RE=RegExp(`^[`+e.NAME_START_CHAR+`]$`,`u`),e.NAME_CHAR_RE=RegExp(`^[`+e.NAME_CHAR+`]$`,`u`),e.NAME_RE=RegExp(`^[`+e.NAME_START_CHAR+`][`+e.NAME_CHAR+`]*$`,`u`),e.NMTOKEN_RE=RegExp(`^[`+e.NAME_CHAR+`]+$`,`u`);var t=9,n=10,r=13,i=32;e.S_LIST=[i,n,r,t],e.isChar=function(e){return e>=i&&e<=55295||e===n||e===r||e===t||e>=57344&&e<=65533||e>=65536&&e<=1114111},e.isS=function(e){return e===i||e===n||e===r||e===t};function a(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}e.isNameStartChar=a,e.isNameChar=function(e){return a(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}})),dt=/* @__PURE__ */ e((e=>{\n/**\n* Character classes and associated utilities for the 2nd edition of XML 1.1.\n*\n* @author Louis-Dominique Dubeau\n* @license MIT\n* @copyright Louis-Dominique Dubeau\n*/\nObject.defineProperty(e,"__esModule",{value:!0}),e.CHAR=`-퟿-�𐀀-􏿿`,e.RESTRICTED_CHAR=`-\\b\\v\\f---`,e.S=` 	\\r\n`,e.NAME_START_CHAR=`:A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿`,e.NAME_CHAR=`-`+e.NAME_START_CHAR+`.0-9·̀-ͯ‿-⁀`,e.CHAR_RE=RegExp(`^[`+e.CHAR+`]$`,`u`),e.RESTRICTED_CHAR_RE=RegExp(`^[`+e.RESTRICTED_CHAR+`]$`,`u`),e.S_RE=RegExp(`^[`+e.S+`]+$`,`u`),e.NAME_START_CHAR_RE=RegExp(`^[`+e.NAME_START_CHAR+`]$`,`u`),e.NAME_CHAR_RE=RegExp(`^[`+e.NAME_CHAR+`]$`,`u`),e.NAME_RE=RegExp(`^[`+e.NAME_START_CHAR+`][`+e.NAME_CHAR+`]*$`,`u`),e.NMTOKEN_RE=RegExp(`^[`+e.NAME_CHAR+`]+$`,`u`);var t=9,n=10,r=13,i=32;e.S_LIST=[i,n,r,t],e.isChar=function(e){return e>=1&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111},e.isRestrictedChar=function(e){return e>=1&&e<=8||e===11||e===12||e>=14&&e<=31||e>=127&&e<=132||e>=134&&e<=159},e.isCharAndNotRestricted=function(e){return e===9||e===10||e===13||e>31&&e<127||e===133||e>159&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111},e.isS=function(e){return e===i||e===n||e===r||e===t};function a(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}e.isNameStartChar=a,e.isNameChar=function(e){return a(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}})),en=/* @__PURE__ */ e((e=>{\n/**\n* Character class utilities for XML NS 1.0 edition 3.\n*\n* @author Louis-Dominique Dubeau\n* @license MIT\n* @copyright Louis-Dominique Dubeau\n*/\nObject.defineProperty(e,"__esModule",{value:!0}),e.NC_NAME_START_CHAR=`A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿`,e.NC_NAME_CHAR=`-`+e.NC_NAME_START_CHAR+`.0-9·̀-ͯ‿-⁀`,e.NC_NAME_START_CHAR_RE=RegExp(`^[`+e.NC_NAME_START_CHAR+`]$`,`u`),e.NC_NAME_CHAR_RE=RegExp(`^[`+e.NC_NAME_CHAR+`]$`,`u`),e.NC_NAME_RE=RegExp(`^[`+e.NC_NAME_START_CHAR+`][`+e.NC_NAME_CHAR+`]*$`,`u`);function t(e){return e>=65&&e<=90||e===95||e>=97&&e<=122||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8204&&e<=8205||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}e.isNCNameStartChar=t,e.isNCNameChar=function(e){return t(e)||e===45||e===46||e>=48&&e<=57||e===183||e>=768&&e<=879||e>=8255&&e<=8256}})),tn=(/* @__PURE__ */ e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.SaxesParser=e.EVENTS=void 0;let t=ut(),n=dt(),r=en();var i=t.isS,a=t.isChar,o=t.isNameStartChar,s=t.isNameChar,c=t.S_LIST,l=t.NAME_RE,u=n.isChar,d=r.isNCNameStartChar,f=r.isNCNameChar,p=r.NC_NAME_RE;let m=`http://www.w3.org/XML/1998/namespace`,h=`http://www.w3.org/2000/xmlns/`,g={__proto__:null,xml:m,xmlns:h},_={__proto__:null,amp:`&`,gt:`>`,lt:`<`,quot:`"`,apos:`\'`},v=8232,y=e=>e===34||e===39,b=[34,39],x=[...b,91,62],S=[...b,60,93],C=[61,63,...c],w=[...c,62,38,60];function T(e,t,n){switch(t){case`xml`:n!==m&&e.fail(`xml prefix must be bound to ${m}.`);break;case`xmlns`:n!==h&&e.fail(`xmlns prefix must be bound to ${h}.`)}switch(n){case h:e.fail(t===``?`the default namespace may not be set to ${n}.`:`may not assign a prefix (even "xmlns") to the URI ${h}.`);break;case m:switch(t){case`xml`:break;case``:e.fail(`the default namespace may not be set to ${n}.`);break;default:e.fail(`may not assign the xml namespace to another prefix.`)}}}function E(e,t){for(let n of Object.keys(t))T(e,n,t[n])}let ee=e=>p.test(e),D=e=>l.test(e);e.EVENTS=[`xmldecl`,`text`,`processinginstruction`,`doctype`,`comment`,`opentagstart`,`attribute`,`opentag`,`closetag`,`cdata`,`error`,`end`,`ready`];let O={xmldecl:`xmldeclHandler`,text:`textHandler`,processinginstruction:`piHandler`,doctype:`doctypeHandler`,comment:`commentHandler`,opentagstart:`openTagStartHandler`,attribute:`attributeHandler`,opentag:`openTagHandler`,closetag:`closeTagHandler`,cdata:`cdataHandler`,error:`errorHandler`,end:`endHandler`,ready:`readyHandler`};e.SaxesParser=class{constructor(e){this.opt=e??{},this.fragmentOpt=!!this.opt.fragment;let t=this.xmlnsOpt=!!this.opt.xmlns;if(this.trackPosition=this.opt.position!==!1,this.fileName=this.opt.fileName,t){this.nameStartCheck=d,this.nameCheck=f,this.isName=ee,this.processAttribs=this.processAttribsNS,this.pushAttrib=this.pushAttribNS,this.ns=Object.assign({__proto__:null},g);let e=this.opt.additionalNamespaces;e!=null&&(E(this,e),Object.assign(this.ns,e))}else this.nameStartCheck=o,this.nameCheck=s,this.isName=D,this.processAttribs=this.processAttribsPlain,this.pushAttrib=this.pushAttribPlain;this.stateTable=[this.sBegin,this.sBeginWhitespace,this.sDoctype,this.sDoctypeQuote,this.sDTD,this.sDTDQuoted,this.sDTDOpenWaka,this.sDTDOpenWakaBang,this.sDTDComment,this.sDTDCommentEnding,this.sDTDCommentEnded,this.sDTDPI,this.sDTDPIEnding,this.sText,this.sEntity,this.sOpenWaka,this.sOpenWakaBang,this.sComment,this.sCommentEnding,this.sCommentEnded,this.sCData,this.sCDataEnding,this.sCDataEnding2,this.sPIFirstChar,this.sPIRest,this.sPIBody,this.sPIEnding,this.sXMLDeclNameStart,this.sXMLDeclName,this.sXMLDeclEq,this.sXMLDeclValueStart,this.sXMLDeclValue,this.sXMLDeclSeparator,this.sXMLDeclEnding,this.sOpenTag,this.sOpenTagSlash,this.sAttrib,this.sAttribName,this.sAttribNameSawWhite,this.sAttribValue,this.sAttribValueQuoted,this.sAttribValueClosed,this.sAttribValueUnquoted,this.sCloseTag,this.sCloseTagSawWhite],this._init()}get closed(){return this._closed}_init(){var e;this.openWakaBang=``,this.text=``,this.name=``,this.piTarget=``,this.entity=``,this.q=null,this.tags=[],this.tag=null,this.topNS=null,this.chunk=``,this.chunkPosition=0,this.i=0,this.prevI=0,this.carriedFromPrevious=void 0,this.forbiddenState=0,this.attribList=[];let{fragmentOpt:t}=this;this.state=t?13:0,this.reportedTextBeforeRoot=this.reportedTextAfterRoot=this.closedRoot=this.sawRoot=t,this.xmlDeclPossible=!t,this.xmlDeclExpects=[`version`],this.entityReturnState=void 0;let{defaultXMLVersion:n}=this.opt;if(n===void 0){if(this.opt.forceXMLVersion===!0)throw Error(`forceXMLVersion set but defaultXMLVersion is not set`);n=`1.0`}this.setXMLVersion(n),this.positionAtNewLine=0,this.doctype=!1,this._closed=!1,this.xmlDecl={version:void 0,encoding:void 0,standalone:void 0},this.line=1,this.column=0,this.ENTITIES=Object.create(_),(e=this.readyHandler)==null||e.call(this)}get position(){return this.chunkPosition+this.i}get columnIndex(){return this.position-this.positionAtNewLine}on(e,t){this[O[e]]=t}off(e){this[O[e]]=void 0}makeError(e){let t=this.fileName??``;return this.trackPosition&&(t.length>0&&(t+=`:`),t+=`${this.line}:${this.column}`),t.length>0&&(t+=`: `),Error(t+e)}fail(e){let t=this.makeError(e),n=this.errorHandler;if(n===void 0)throw t;return n(t),this}write(e){if(this.closed)return this.fail(`cannot write after close; assign an onready handler.`);let t=!1;e===null?(t=!0,e=``):typeof e==`object`&&(e=e.toString()),this.carriedFromPrevious!==void 0&&(e=`${this.carriedFromPrevious}${e}`,this.carriedFromPrevious=void 0);let n=e.length,r=e.charCodeAt(n-1);!t&&(r===13||r>=55296&&r<=56319)&&(this.carriedFromPrevious=e[n-1],n--,e=e.slice(0,n));let{stateTable:i}=this;for(this.chunk=e,this.i=0;this.i<n;)i[this.state].call(this);return this.chunkPosition+=n,t?this.end():this}close(){return this.write(null)}getCode10(){let{chunk:e,i:t}=this;if(this.prevI=t,this.i=t+1,t>=e.length)return-1;let n=e.charCodeAt(t);if(this.column++,n<55296){if(n>=32||n===9)return n;switch(n){case 10:return this.line++,this.column=0,this.positionAtNewLine=this.position,10;case 13:return e.charCodeAt(t+1)===10&&(this.i=t+2),this.line++,this.column=0,this.positionAtNewLine=this.position,-2;default:return this.fail(`disallowed character.`),n}}if(n>56319)return n>=57344&&n<=65533||this.fail(`disallowed character.`),n;let r=65536+(n-55296)*1024+(e.charCodeAt(t+1)-56320);return this.i=t+2,r>1114111&&this.fail(`disallowed character.`),r}getCode11(){let{chunk:e,i:t}=this;if(this.prevI=t,this.i=t+1,t>=e.length)return-1;let n=e.charCodeAt(t);if(this.column++,n<55296){if(n>31&&n<127||n>159&&n!==v||n===9)return n;switch(n){case 10:return this.line++,this.column=0,this.positionAtNewLine=this.position,10;case 13:{let n=e.charCodeAt(t+1);(n===10||n===133)&&(this.i=t+2)}case 133:case v:return this.line++,this.column=0,this.positionAtNewLine=this.position,-2;default:return this.fail(`disallowed character.`),n}}if(n>56319)return n>=57344&&n<=65533||this.fail(`disallowed character.`),n;let r=65536+(n-55296)*1024+(e.charCodeAt(t+1)-56320);return this.i=t+2,r>1114111&&this.fail(`disallowed character.`),r}getCodeNorm(){let e=this.getCode();return e===-2?10:e}unget(){this.i=this.prevI,this.column--}captureTo(e){let{i:t}=this,{chunk:n}=this;for(;;){let r=this.getCode(),i=r===-2,a=i?10:r;if(a===-1||e.includes(a))return this.text+=n.slice(t,this.prevI),a;i&&(this.text+=`${n.slice(t,this.prevI)}\n`,t=this.i)}}captureToChar(e){let{i:t}=this,{chunk:n}=this;for(;;){let r=this.getCode();switch(r){case-2:this.text+=`${n.slice(t,this.prevI)}\n`,t=this.i,r=10;break;case-1:return this.text+=n.slice(t),!1}if(r===e)return this.text+=n.slice(t,this.prevI),!0}}captureNameChars(){let{chunk:e,i:t}=this;for(;;){let n=this.getCode();if(n===-1)return this.name+=e.slice(t),-1;if(!s(n))return this.name+=e.slice(t,this.prevI),n===-2?10:n}}skipSpaces(){for(;;){let e=this.getCodeNorm();if(e===-1||!i(e))return e}}setXMLVersion(e){this.currentXMLVersion=e,e===`1.0`?(this.isChar=a,this.getCode=this.getCode10):(this.isChar=u,this.getCode=this.getCode11)}sBegin(){this.chunk.charCodeAt(0)===65279&&(this.i++,this.column++),this.state=1}sBeginWhitespace(){let e=this.i,t=this.skipSpaces();switch(this.prevI!==e&&(this.xmlDeclPossible=!1),t){case 60:if(this.state=15,this.text.length!==0)throw Error(`no-empty text at start`);break;case-1:break;default:this.unget(),this.state=13,this.xmlDeclPossible=!1}}sDoctype(){var e;let t=this.captureTo(x);switch(t){case 62:(e=this.doctypeHandler)==null||e.call(this,this.text),this.text=``,this.state=13,this.doctype=!0;break;case-1:break;default:this.text+=String.fromCodePoint(t),t===91?this.state=4:y(t)&&(this.state=3,this.q=t)}}sDoctypeQuote(){let e=this.q;this.captureToChar(e)&&(this.text+=String.fromCodePoint(e),this.q=null,this.state=2)}sDTD(){let e=this.captureTo(S);e!==-1&&(this.text+=String.fromCodePoint(e),e===93?this.state=2:e===60?this.state=6:y(e)&&(this.state=5,this.q=e))}sDTDQuoted(){let e=this.q;this.captureToChar(e)&&(this.text+=String.fromCodePoint(e),this.state=4,this.q=null)}sDTDOpenWaka(){let e=this.getCodeNorm();switch(this.text+=String.fromCodePoint(e),e){case 33:this.state=7,this.openWakaBang=``;break;case 63:this.state=11;break;default:this.state=4}}sDTDOpenWakaBang(){let e=String.fromCodePoint(this.getCodeNorm()),t=this.openWakaBang+=e;this.text+=e,t!==`-`&&(this.state=t===`--`?8:4,this.openWakaBang=``)}sDTDComment(){this.captureToChar(45)&&(this.text+=`-`,this.state=9)}sDTDCommentEnding(){let e=this.getCodeNorm();this.text+=String.fromCodePoint(e),this.state=e===45?10:8}sDTDCommentEnded(){let e=this.getCodeNorm();this.text+=String.fromCodePoint(e),e===62?this.state=4:(this.fail(`malformed comment.`),this.state=8)}sDTDPI(){this.captureToChar(63)&&(this.text+=`?`,this.state=12)}sDTDPIEnding(){let e=this.getCodeNorm();this.text+=String.fromCodePoint(e),e===62&&(this.state=4)}sText(){this.tags.length===0?this.handleTextOutsideRoot():this.handleTextInRoot()}sEntity(){let{i:e}=this,{chunk:t}=this;e:for(;;)switch(this.getCode()){case-2:this.entity+=`${t.slice(e,this.prevI)}\n`,e=this.i;break;case 59:{let{entityReturnState:n}=this,r=this.entity+t.slice(e,this.prevI),i;this.state=n,r===``?(this.fail(`empty entity name.`),i=`&;`):(i=this.parseEntity(r),this.entity=``),(n!==13||this.textHandler!==void 0)&&(this.text+=i);break e}case-1:this.entity+=t.slice(e);break e}}sOpenWaka(){let e=this.getCode();if(o(e))this.state=34,this.unget(),this.xmlDeclPossible=!1;else switch(e){case 47:this.state=43,this.xmlDeclPossible=!1;break;case 33:this.state=16,this.openWakaBang=``,this.xmlDeclPossible=!1;break;case 63:this.state=23;break;default:this.fail(`disallowed character in tag name`),this.state=13,this.xmlDeclPossible=!1}}sOpenWakaBang(){switch(this.openWakaBang+=String.fromCodePoint(this.getCodeNorm()),this.openWakaBang){case`[CDATA[`:!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail(`text data outside of root node.`),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail(`text data outside of root node.`),this.reportedTextAfterRoot=!0),this.state=20,this.openWakaBang=``;break;case`--`:this.state=17,this.openWakaBang=``;break;case`DOCTYPE`:this.state=2,(this.doctype||this.sawRoot)&&this.fail(`inappropriately located doctype declaration.`),this.openWakaBang=``;break;default:this.openWakaBang.length>=7&&this.fail(`incorrect syntax.`)}}sComment(){this.captureToChar(45)&&(this.state=18)}sCommentEnding(){var e;let t=this.getCodeNorm();t===45?(this.state=19,(e=this.commentHandler)==null||e.call(this,this.text),this.text=``):(this.text+=`-${String.fromCodePoint(t)}`,this.state=17)}sCommentEnded(){let e=this.getCodeNorm();e===62?this.state=13:(this.fail(`malformed comment.`),this.text+=`--${String.fromCodePoint(e)}`,this.state=17)}sCData(){this.captureToChar(93)&&(this.state=21)}sCDataEnding(){let e=this.getCodeNorm();e===93?this.state=22:(this.text+=`]${String.fromCodePoint(e)}`,this.state=20)}sCDataEnding2(){var e;let t=this.getCodeNorm();switch(t){case 62:(e=this.cdataHandler)==null||e.call(this,this.text),this.text=``,this.state=13;break;case 93:this.text+=`]`;break;default:this.text+=`]]${String.fromCodePoint(t)}`,this.state=20}}sPIFirstChar(){let e=this.getCodeNorm();this.nameStartCheck(e)?(this.piTarget+=String.fromCodePoint(e),this.state=24):e===63||i(e)?(this.fail(`processing instruction without a target.`),this.state=e===63?26:25):(this.fail(`disallowed character in processing instruction name.`),this.piTarget+=String.fromCodePoint(e),this.state=24)}sPIRest(){let{chunk:e,i:t}=this;for(;;){let n=this.getCodeNorm();if(n===-1){this.piTarget+=e.slice(t);return}if(!this.nameCheck(n)){this.piTarget+=e.slice(t,this.prevI);let r=n===63;r||i(n)?this.piTarget===`xml`?(this.xmlDeclPossible||this.fail(`an XML declaration must be at the start of the document.`),this.state=r?33:27):this.state=r?26:25:(this.fail(`disallowed character in processing instruction name.`),this.piTarget+=String.fromCodePoint(n));break}}}sPIBody(){if(this.text.length===0){let e=this.getCodeNorm();e===63?this.state=26:i(e)||(this.text=String.fromCodePoint(e))}else this.captureToChar(63)&&(this.state=26)}sPIEnding(){var e;let t=this.getCodeNorm();if(t===62){let{piTarget:t}=this;t.toLowerCase()===`xml`&&this.fail(`the XML declaration must appear at the start of the document.`),(e=this.piHandler)==null||e.call(this,{target:t,body:this.text}),this.piTarget=this.text=``,this.state=13}else t===63?this.text+=`?`:(this.text+=`?${String.fromCodePoint(t)}`,this.state=25);this.xmlDeclPossible=!1}sXMLDeclNameStart(){let e=this.skipSpaces();e===63?this.state=33:e!==-1&&(this.state=28,this.name=String.fromCodePoint(e))}sXMLDeclName(){let e=this.captureTo(C);if(e===63)this.state=33,this.name+=this.text,this.text=``,this.fail(`XML declaration is incomplete.`);else if(i(e)||e===61){if(this.name+=this.text,this.text=``,!this.xmlDeclExpects.includes(this.name))switch(this.name.length){case 0:this.fail(`did not expect any more name/value pairs.`);break;case 1:this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);break;default:this.fail(`expected one of ${this.xmlDeclExpects.join(`, `)}`)}this.state=e===61?30:29}}sXMLDeclEq(){let e=this.getCodeNorm();e===63?(this.state=33,this.fail(`XML declaration is incomplete.`)):i(e)||(e!==61&&this.fail(`value required.`),this.state=30)}sXMLDeclValueStart(){let e=this.getCodeNorm();e===63?(this.state=33,this.fail(`XML declaration is incomplete.`)):i(e)||(y(e)?this.q=e:(this.fail(`value must be quoted.`),this.q=32),this.state=31)}sXMLDeclValue(){let e=this.captureTo([this.q,63]);if(e===63){this.state=33,this.text=``,this.fail(`XML declaration is incomplete.`);return}if(e===-1)return;let t=this.text;switch(this.text=``,this.name){case`version`:{this.xmlDeclExpects=[`encoding`,`standalone`];let e=t;this.xmlDecl.version=e,/^1\\.[0-9]+$/.test(e)?this.opt.forceXMLVersion||this.setXMLVersion(e):this.fail(`version number must match /^1\\\\.[0-9]+$/.`);break}case`encoding`:/^[A-Za-z][A-Za-z0-9._-]*$/.test(t)||this.fail(`encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/.`),this.xmlDeclExpects=[`standalone`],this.xmlDecl.encoding=t;break;case`standalone`:t!==`yes`&&t!==`no`&&this.fail(`standalone value must match "yes" or "no".`),this.xmlDeclExpects=[],this.xmlDecl.standalone=t}this.name=``,this.state=32}sXMLDeclSeparator(){let e=this.getCodeNorm();e===63?this.state=33:(i(e)||(this.fail(`whitespace required.`),this.unget()),this.state=27)}sXMLDeclEnding(){var e;this.getCodeNorm()===62?(this.piTarget===`xml`?this.name!==`version`&&this.xmlDeclExpects.includes(`version`)&&this.fail(`XML declaration must contain a version.`):this.fail(`processing instructions are not allowed before root.`),(e=this.xmldeclHandler)==null||e.call(this,this.xmlDecl),this.name=``,this.piTarget=this.text=``,this.state=13):this.fail(`The character ? is disallowed anywhere in XML declarations.`),this.xmlDeclPossible=!1}sOpenTag(){var e;let t=this.captureNameChars();if(t===-1)return;let n=this.tag={name:this.name,attributes:Object.create(null)};switch(this.name=``,this.xmlnsOpt&&(this.topNS=n.ns=Object.create(null)),(e=this.openTagStartHandler)==null||e.call(this,n),this.sawRoot=!0,!this.fragmentOpt&&this.closedRoot&&this.fail(`documents may contain only one root.`),t){case 62:this.openTag();break;case 47:this.state=35;break;default:i(t)||this.fail(`disallowed character in tag name.`),this.state=36}}sOpenTagSlash(){this.getCode()===62?this.openSelfClosingTag():(this.fail(`forward-slash in opening tag not followed by >.`),this.state=36)}sAttrib(){let e=this.skipSpaces();e!==-1&&(o(e)?(this.unget(),this.state=37):e===62?this.openTag():e===47?this.state=35:this.fail(`disallowed character in attribute name.`))}sAttribName(){let e=this.captureNameChars();e===61?this.state=39:i(e)?this.state=38:e===62?(this.fail(`attribute without value.`),this.pushAttrib(this.name,this.name),this.name=this.text=``,this.openTag()):e!==-1&&this.fail(`disallowed character in attribute name.`)}sAttribNameSawWhite(){let e=this.skipSpaces();switch(e){case-1:return;case 61:this.state=39;break;default:this.fail(`attribute without value.`),this.text=``,this.name=``,e===62?this.openTag():o(e)?(this.unget(),this.state=37):(this.fail(`disallowed character in attribute name.`),this.state=36)}}sAttribValue(){let e=this.getCodeNorm();y(e)?(this.q=e,this.state=40):i(e)||(this.fail(`unquoted attribute value.`),this.state=42,this.unget())}sAttribValueQuoted(){let{q:e,chunk:t}=this,{i:n}=this;for(;;)switch(this.getCode()){case e:this.pushAttrib(this.name,this.text+t.slice(n,this.prevI)),this.name=this.text=``,this.q=null,this.state=41;return;case 38:this.text+=t.slice(n,this.prevI),this.state=14,this.entityReturnState=40;return;case 10:case-2:case 9:this.text+=`${t.slice(n,this.prevI)} `,n=this.i;break;case 60:this.text+=t.slice(n,this.prevI),this.fail(`disallowed character.`);return;case-1:this.text+=t.slice(n);return}}sAttribValueClosed(){let e=this.getCodeNorm();i(e)?this.state=36:e===62?this.openTag():e===47?this.state=35:o(e)?(this.fail(`no whitespace between attributes.`),this.unget(),this.state=37):this.fail(`disallowed character in attribute name.`)}sAttribValueUnquoted(){let e=this.captureTo(w);switch(e){case 38:this.state=14,this.entityReturnState=42;break;case 60:this.fail(`disallowed character.`);break;case-1:break;default:this.text.includes(`]]>`)&&this.fail(`the string "]]>" is disallowed in char data.`),this.pushAttrib(this.name,this.text),this.name=this.text=``,e===62?this.openTag():this.state=36}}sCloseTag(){let e=this.captureNameChars();e===62?this.closeTag():i(e)?this.state=44:e!==-1&&this.fail(`disallowed character in closing tag.`)}sCloseTagSawWhite(){switch(this.skipSpaces()){case 62:this.closeTag();break;case-1:break;default:this.fail(`disallowed character in closing tag.`)}}handleTextInRoot(){let{i:e,forbiddenState:t}=this,{chunk:n,textHandler:r}=this;e:for(;;)switch(this.getCode()){case 60:if(this.state=15,r!==void 0){let{text:t}=this,i=n.slice(e,this.prevI);t.length===0?i.length!==0&&r(i):(r(t+i),this.text=``)}t=0;break e;case 38:this.state=14,this.entityReturnState=13,r!==void 0&&(this.text+=n.slice(e,this.prevI)),t=0;break e;case 93:switch(t){case 0:t=1;break;case 1:t=2;break;case 2:break;default:throw Error(`impossible state`)}break;case 62:t===2&&this.fail(`the string "]]>" is disallowed in char data.`),t=0;break;case-2:r!==void 0&&(this.text+=`${n.slice(e,this.prevI)}\n`),e=this.i,t=0;break;case-1:r!==void 0&&(this.text+=n.slice(e));break e;default:t=0}this.forbiddenState=t}handleTextOutsideRoot(){let{i:e}=this,{chunk:t,textHandler:n}=this,r=!1;e:for(;;){let a=this.getCode();switch(a){case 60:if(this.state=15,n!==void 0){let{text:r}=this,i=t.slice(e,this.prevI);r.length===0?i.length!==0&&n(i):(n(r+i),this.text=``)}break e;case 38:this.state=14,this.entityReturnState=13,n!==void 0&&(this.text+=t.slice(e,this.prevI)),r=!0;break e;case-2:n!==void 0&&(this.text+=`${t.slice(e,this.prevI)}\n`),e=this.i;break;case-1:n!==void 0&&(this.text+=t.slice(e));break e;default:i(a)||(r=!0)}}r&&(!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail(`text data outside of root node.`),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail(`text data outside of root node.`),this.reportedTextAfterRoot=!0))}pushAttribNS(e,t){var n;let{prefix:r,local:i}=this.qname(e),a={name:e,prefix:r,local:i,value:t};if(this.attribList.push(a),(n=this.attributeHandler)==null||n.call(this,a),r===`xmlns`){let e=t.trim();this.currentXMLVersion===`1.0`&&e===``&&this.fail(`invalid attempt to undefine prefix in XML 1.0`),this.topNS[i]=e,T(this,i,e)}else if(e===`xmlns`){let e=t.trim();this.topNS[``]=e,T(this,``,e)}}pushAttribPlain(e,t){var n;let r={name:e,value:t};this.attribList.push(r),(n=this.attributeHandler)==null||n.call(this,r)}end(){var e,t;this.sawRoot||this.fail(`document must contain a root element.`);let{tags:n}=this;for(;n.length>0;){let e=n.pop();this.fail(`unclosed tag: ${e.name}`)}this.state!==0&&this.state!==13&&this.fail(`unexpected end.`);let{text:r}=this;return r.length!==0&&((e=this.textHandler)==null||e.call(this,r),this.text=``),this._closed=!0,(t=this.endHandler)==null||t.call(this),this._init(),this}resolve(e){var t;let n=this.topNS[e];if(n!==void 0)return n;let{tags:r}=this;for(let t=r.length-1;t>=0;t--)if((n=r[t].ns[e])!==void 0)return n;return(n=this.ns[e])===void 0?(t=this.opt).resolvePrefix?.call(t,e):n}qname(e){let t=e.indexOf(`:`);if(t===-1)return{prefix:``,local:e};let n=e.slice(t+1),r=e.slice(0,t);return(r===``||n===``||n.includes(`:`))&&this.fail(`malformed name: ${e}.`),{prefix:r,local:n}}processAttribsNS(){let{attribList:e}=this,t=this.tag;{let{prefix:e,local:n}=this.qname(t.name);t.prefix=e,t.local=n;let r=t.uri=this.resolve(e)??``;e!==``&&(e===`xmlns`&&this.fail(`tags may not have "xmlns" as prefix.`),r===``&&(this.fail(`unbound namespace prefix: ${JSON.stringify(e)}.`),t.uri=e))}if(e.length===0)return;let{attributes:n}=t,r=/* @__PURE__ */ new Set;for(let t of e){let{name:e,prefix:i,local:a}=t,o,s;i===``?(o=e===`xmlns`?h:``,s=e):((o=this.resolve(i))===void 0&&(this.fail(`unbound namespace prefix: ${JSON.stringify(i)}.`),o=i),s=`{${o}}${a}`),r.has(s)&&this.fail(`duplicate attribute: ${s}.`),r.add(s),t.uri=o,n[e]=t}this.attribList=[]}processAttribsPlain(){let{attribList:e}=this,t=this.tag.attributes;for(let{name:n,value:r}of e)t[n]!==void 0&&this.fail(`duplicate attribute: ${n}.`),t[n]=r;this.attribList=[]}openTag(){var e;this.processAttribs();let{tags:t}=this,n=this.tag;n.isSelfClosing=!1,(e=this.openTagHandler)==null||e.call(this,n),t.push(n),this.state=13,this.name=``}openSelfClosingTag(){var e,t;this.processAttribs();let{tags:n}=this,r=this.tag;r.isSelfClosing=!0,(e=this.openTagHandler)==null||e.call(this,r),(t=this.closeTagHandler)==null||t.call(this,r),(this.tag=n[n.length-1]??null)===null&&(this.closedRoot=!0),this.state=13,this.name=``}closeTag(){let{tags:e,name:t}=this;if(this.state=13,this.name=``,t===``){this.fail(`weird empty close tag.`),this.text+=`</>`;return}let n=this.closeTagHandler,r=e.length;for(;r-->0;){let r=this.tag=e.pop();if(this.topNS=r.ns,n?.(r),r.name===t)break;this.fail(`unexpected close tag.`)}r===0?this.closedRoot=!0:r<0&&(this.fail(`unmatched closing tag: ${t}.`),this.text+=`</${t}>`)}parseEntity(e){if(e[0]!==`#`){let t=this.ENTITIES[e];return t===void 0?(this.fail(this.isName(e)?`undefined entity.`:`disallowed character in entity name.`),`&${e};`):t}let t=NaN;return e[1]===`x`&&/^#x[0-9a-f]+$/i.test(e)?t=parseInt(e.slice(2),16):/^#[0-9]+$/.test(e)&&(t=parseInt(e.slice(1),10)),this.isChar(t)?String.fromCodePoint(t):(this.fail(`malformed character entity.`),`&${e};`)}}})))(),J=class extends Error{code;line;constructor(e,t,n=0){super(t),this.name=`XmlError`,this.code=e,this.line=n}};let nn={maxChars:5e6,maxDepth:64,maxElements:2e5},rn={xmlns:!0,position:!0,defaultXMLVersion:`1.0`,forceXMLVersion:!0};function an(e,t=nn){if(e.length>t.maxChars)throw new J(`too-large`,`The file is larger than ${t.maxChars} characters.`);let n=e.charCodeAt(0)===65279?e.slice(1):e;if(n.trim()===``)throw new J(`empty`,`The file is empty.`);let r=new tn.SaxesParser(rn),i={root:null,current:null,depth:0,count:0};r.on(`doctype`,()=>{throw new J(`doctype`,`The file has a DOCTYPE declaration. It is refused, because a DOCTYPE can pull in outside files or blow up in memory.`,r.line)}),r.on(`opentag`,e=>{if(i.depth+=1,i.count+=1,i.depth>t.maxDepth)throw new J(`too-deep`,`Elements are nested deeper than ${t.maxDepth} levels.`,r.line);if(i.count>t.maxElements)throw new J(`too-many-elements`,`The file has more than ${t.maxElements} elements.`,r.line);let n={};for(let t of Object.values(e.attributes))t.prefix!==`xmlns`&&t.name!==`xmlns`&&(n[t.uri===``?t.local:`{${t.uri}}${t.local}`]=t.value);let a={ns:e.uri,name:e.local,attrs:n,children:[],text:``,line:r.line,parent:i.current};i.current?i.current.children.push(a):i.root=a,i.current=a}),r.on(`closetag`,()=>{--i.depth,i.current=i.current?i.current.parent:null});let a=e=>{i.current&&(i.current.text+=e)};r.on(`text`,a),r.on(`cdata`,a);try{r.write(n).close()}catch(e){throw e instanceof J?e:new J(`malformed`,(e instanceof Error?e.message:String(e)).replace(/^[^:]*:?\\d+:\\d+:\\s*/,``),r.line)}if(!i.root)throw new J(`malformed`,`The file has no root element.`);return i.root}let on=e=>/[\\p{L}\\p{N}]/u.test(e)&&!/^(?:n\\.?\\s?[/\\\\-]?\\s?a\\.?|0+)$/iu.test(e.trim()),sn=e=>on(e)?e:``;function cn(e,t){let n=f(e,`cac:Price/cbc:PriceAmount`),r=f(e,`cac:Price/cbc:BaseQuantity`);return{id:_(e,`cbc:ID`),name:_(e,`cac:Item/cbc:Name`),quantity:g(t),unit:t?.attrs.unitCode??``,price:g(n),priceCurrency:n?.attrs.currencyID??``,baseQuantity:g(r),baseUnit:r?.attrs.unitCode??``,adjusted:p(e,`cac:AllowanceCharge`),ids:rt(e),fileLine:e.line}}function ln(e){return{kind:`order`,number:_(e,`cbc:ID`),issueDate:_(e,`cbc:IssueDate`),currency:_(e,`cbc:DocumentCurrencyCode`),orders:[],seller:q(e,`cac:SellerSupplierParty`),buyer:q(e,`cac:BuyerCustomerParty`),allowanceCharges:u(e,`cac:AllowanceCharge`).map(ot),lines:d(e,`cac:OrderLine/cac:LineItem`).map(e=>({...cn(e,f(e,`cbc:Quantity`)),orderLine:``,orderId:``,orderLines:`one`}))}}function un(e){let t=at(d(e,`cac:OrderReference/cbc:ID`).map(g).filter(on)),n=t.length===1?t[0]:``,r=u(e,`cac:DespatchLine`).map(e=>{let t=it(e);return{...cn(e,f(e,`cbc:DeliveredQuantity`)),...t,orderId:sn(t.orderId)||(t.orderLines===`one`?n:``)}}),i=p(e,`cac:SellerSupplierParty/cac:Party`)?`cac:SellerSupplierParty`:`cac:DespatchSupplierParty`,a=p(e,`cac:BuyerCustomerParty/cac:Party`)?`cac:BuyerCustomerParty`:`cac:DeliveryCustomerParty`;return{kind:`despatch`,number:_(e,`cbc:ID`),issueDate:_(e,`cbc:IssueDate`),currency:``,orders:at([...t,...u(e,`cac:DespatchLine`).flatMap(e=>d(e,`cac:OrderLineReference/cac:OrderReference/cbc:ID`).map(g).filter(on))]),seller:q(e,i),buyer:q(e,a),allowanceCharges:[],lines:r}}function dn(e){let n;try{n=an(e)}catch(e){if(e instanceof J)return{doc:null,code:e.code,message:e.message,line:e.line};throw e}let r=(e,t)=>n.name===e&&n.ns===t,i=r(`Order`,t.order)?ln(n):r(`DespatchAdvice`,t.despatch)?un(n):null;if(i===null)return{doc:null,code:`other`,message:`The file is not a UBL 2.1 Order or DespatchAdvice.`,line:n.line};let a={...i,lines:i.lines.map(({fileLine:e,...t})=>t)};return{doc:{...i,facts:lt(JSON.stringify(a))}}}function Y(e){return new Set(e.split(` `))}let er=Y(`71 80 81 82 84 102 130 202 203 204 211 218 219 295 325 326 331 380 382 383 384 385 386 387 388 389 390 393 394 395 456 457 471 472 473 500 501 527 553 575 623 633 751 780 817 870 875 876 877 935`),tr=Y(`81 83 261 262 296 308 381 396 420 458 502 503 532`),nr=Y(`AED AFN ALL AMD AOA ARS AUD AWG AZN BAM BBD BDT BHD BIF BMD BND BOB BOV BRL BSD BTN BWP BYN BZD CAD CDF CHE CHF CHW CLF CLP CNH CNY COP COU CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MXV MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SLE SOS SRD SSP STN SVC SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD USN UYI UYU UYW UZS VES VED VND VUV WST XAF XAG XAU XBA XBB XBC XBD XCD XCG XDR XOF XPD XPF XPT XSU XTS XUA XXX YER ZAR ZMW ZWG`),rr=Y(`3 35 432`),ir=Y(`AAA AAB AAC AAD AAE AAF AAG AAH AAI AAJ AAK AAL AAM AAN AAO AAP AAQ AAR AAS AAT AAU AAV AAW AAX AAY AAZ ABA ABB ABC ABD ABE ABF ABG ABH ABI ABJ ABK ABL ABM ABN ABO ABP ABQ ABR ABS ABT ABU ABV ABW ABX ABY ABZ AC ACA ACB ACC ACD ACE ACF ACG ACH ACI ACJ ACK ACL ACN ACO ACP ACQ ACR ACT ACU ACV ACW ACX ACY ACZ ADA ADB ADC ADD ADE ADF ADG ADI ADJ ADK ADL ADM ADN ADO ADP ADQ ADT ADU ADV ADW ADX ADY ADZ AE AEA AEB AEC AED AEE AEF AEG AEH AEI AEJ AEK AEL AEM AEN AEO AEP AEQ AER AES AET AEU AEV AEW AEX AEY AEZ AF AFA AFB AFC AFD AFE AFF AFG AFH AFI AFJ AFK AFL AFM AFN AFO AFP AFQ AFR AFS AFT AFU AFV AFW AFX AFY AFZ AGA AGB AGC AGD AGE AGF AGG AGH AGI AGJ AGK AGL AGM AGN AGO AGP AGQ AGR AGS AGT AGU AGV AGW AGX AGY AGZ AHA AHB AHC AHD AHE AHF AHG AHH AHI AHJ AHK AHL AHM AHN AHO AHP AHQ AHR AHS AHT AHU AHV AHX AHY AHZ AIA AIB AIC AID AIE AIF AIG AIH AII AIJ AIK AIL AIM AIN AIO AIP AIQ AIR AIS AIT AIU AIV AIW AIX AIY AIZ AJA AJB AJC AJD AJE AJF AJG AJH AJI AJJ AJK AJL AJM AJN AJO AJP AJQ AJR AJS AJT AJU AJV AJW AJX AJY AJZ AKA AKB AKC AKD AKE AKF AKG AKH AKI AKJ AKK AKL AKM AKN AKO AKP AKQ AKR AKS AKT AKU AKV AKW AKX AKY AKZ ALA ALB ALC ALD ALE ALF ALG ALH ALI ALJ ALK ALL ALM ALN ALO ALP ALQ ALR ALS ALT ALU ALV ALW ALX ALY ALZ AMA AMB AMC AMD AME AMF AMG AMH AMI AMJ AMK AML AMM AMN AMO AMP AMQ AMR AMS AMT AMU AMV AMW AMX AMY AMZ ANA ANB ANC AND ANE ANF ANG ANH ANI ANJ ANK ANL ANM ANN ANO ANP ANQ ANR ANS ANT ANU ANV ANW ANX ANY AOA AOD AOE AOF AOG AOH AOI AOJ AOK AOL AOM AON AOO AOP AOQ AOR AOS AOT AOU AOV AOW AOX AOY AOZ AP APA APB APC APD APE APF APG APH API APJ APK APL APM APN APO APP APQ APR APS APT APU APV APW APX APY APZ AQA AQB AQC AQD AQE AQF AQG AQH AQI AQJ AQK AQL AQM AQN AQO AQP AQQ AQR AQS AQT AQU AQV AQW AQX AQY AQZ ARA ARB ARC ARD ARE ARF ARG ARH ARI ARJ ARK ARL ARM ARN ARO ARP ARQ ARR ARS ART ARU ARV ARW ARX ARY ARZ ASA ASB ASC ASD ASE ASF ASG ASH ASI ASJ ASK ASL ASM ASN ASO ASP ASQ ASR ASS AST ASU ASV ASW ASX ASY ASZ ATA ATB ATC ATD ATE ATF ATG ATH ATI ATJ ATK ATL ATM ATN ATO ATP ATQ ATR ATS ATT ATU ATV ATW ATX ATY ATZ AU AUA AUB AUC AUD AUE AUF AUG AUH AUI AUJ AUK AUL AUM AUN AUO AUP AUQ AUR AUS AUT AUU AUV AUW AUX AUY AUZ AV AVA AVB AVC AVD AVE AVF AVG AVH AVI AVJ AVK AVL AVM AVN AVO AVP AVQ AVR AVS AVT AVU AVV AVW AVX AVY AVZ AWA AWB AWC AWD AWE AWF AWG AWH AWI AWJ AWK AWL AWM AWN AWO AWP AWQ AWR AWS AWT AWU AWV AWW AWX AWY AWZ AXA AXB AXC AXD AXE AXF AXG AXH AXI AXJ AXK AXL AXM AXN AXO AXP AXQ AXR AXS AXU BA BC BD BE BH BM BN BO BR BT BTP BW CAS CAT CAU CAV CAW CAX CAY CAZ CBA CBB CD CEC CED CFE CFF CFO CG CH CK CKN CM CMR CN CNO COF CP CR CRN CS CST CT CU CV CW CZ DA DAN DB DI DL DM DQ DR EA EB ED EE EEP EI EN EQ ER ERN ET EX FC FF FI FLW FN FO FS FT FV FX GA GC GD GDN GN HS HWB IA IB ICA ICE ICO II IL INB INN INO IP IS IT IV JB JE LA LAN LAR LB LC LI LO LRC LS MA MB MF MG MH MR MRN MS MSS MWB NA NF OH OI ON OP OR PB PC PD PE PF PI PK PL POR PP PQ PR PS PW PY RA RC RCN RE REN RF RR RT SA SB SD SE SEA SF SH SI SM SN SP SQ SRN SS STA SW SZ TB TCR TE TF TI TIN TL TN TP UAR UC UCN UN UO URI VA VC VGR VM VN VON VOR VP VR VS VT VV WE WM WN WR WS WY XA XC XP ZZZ`),ar=Y(`0002 0003 0004 0005 0006 0007 0008 0009 0010 0011 0012 0013 0014 0015 0016 0017 0018 0019 0020 0021 0022 0023 0024 0025 0026 0027 0028 0029 0030 0031 0032 0033 0034 0035 0036 0037 0038 0039 0040 0041 0042 0043 0044 0045 0046 0047 0048 0049 0050 0051 0052 0053 0054 0055 0056 0057 0058 0059 0060 0061 0062 0063 0064 0065 0066 0067 0068 0069 0070 0071 0072 0073 0074 0075 0076 0077 0078 0079 0080 0081 0082 0083 0084 0085 0086 0087 0088 0089 0090 0091 0093 0094 0095 0096 0097 0098 0099 0100 0101 0102 0104 0105 0106 0107 0108 0109 0110 0111 0112 0113 0114 0115 0116 0117 0118 0119 0120 0121 0122 0123 0124 0125 0126 0127 0128 0129 0130 0131 0132 0133 0134 0135 0136 0137 0138 0139 0140 0141 0142 0143 0144 0145 0146 0147 0148 0149 0150 0151 0152 0153 0154 0155 0156 0157 0158 0159 0160 0161 0162 0163 0164 0165 0166 0167 0168 0169 0170 0171 0172 0173 0174 0175 0176 0177 0178 0179 0180 0183 0184 0185 0186 0187 0188 0189 0190 0191 0192 0193 0194 0195 0196 0197 0198 0199 0200 0201 0202 0203 0204 0205 0206 0207 0208 0209 0210 0211 0212 0213 0214 0215 0216 0217 0218 0219 0220 0221 0222 0223 0224 0225 0226 0227 0228 0229 0230 0231 0232 0233 0234 0235 0236 0237 0238 0239 0240 0241 0242 0243 0244 0245 0246 0247 0248 0249 0250 0251`),or=Y(`AA AB AC AD AE AF AG AH AI AJ AK AL AM AN AO AP AQ AR AS AT AU AV AW AX AY AZ BA BB BC BD BE BF BG BH BI BJ BK BL BM BN BO BP BQ BR BS BT BU BV BW BX BY BZ CC CG CL CR CV DR DW EC EF EMD EN FS GB GN GMN GS HS IB IN IS IT IZ MA MF MN MP NB ON PD PL PO PPI PV QS RC RN RU RY SA SG SK SN SRS SRT SRU SRV SRW SRX SRY SRZ SS SSA SSB SSC SSD SSE SSF SSG SSH SSI SSJ SSK SSL SSM SSN SSO SSP SSQ SSR SSS SST SSU SSV SSW SSX SSY SSZ ST STA STB STC STD STE STF STG STH STI STJ STK STL STM STN STO STP STQ STR STS STT STU STV STW STX STY STZ SUA SUB SUC SUD SUE SUF SUG SUH SUI SUJ SUK SUL SUM TG TSN TSO TSP TSQ TSR TSS TST TSU UA UP VN VP VS VX ZZZ`),sr=Y(`1A AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XI YE YT ZA ZM ZW`),cr=Y(`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 74 75 76 77 78 91 92 93 94 95 96 97 98 ZZZ`),lr=Y(`AE L M E S Z G O K B`),ur=Y(`41 42 60 62 63 64 65 66 67 68 70 71 88 95 100 102 103 104 105`),dr=Y(`AA AAA AAC AAD AAE AAF AAH AAI AAS AAT AAV AAY AAZ ABA ABB ABC ABD ABF ABK ABL ABN ABR ABS ABT ABU ACF ACG ACH ACI ACJ ACK ACL ACM ACS ADC ADE ADJ ADK ADL ADM ADN ADO ADP ADQ ADR ADT ADW ADY ADZ AEA AEB AEC AED AEF AEH AEI AEJ AEK AEL AEM AEN AEO AEP AES AET AEU AEV AEW AEX AEY AEZ AJ AU CA CAB CAD CAE CAF CAI CAJ CAK CAL CAM CAN CAO CAP CAQ CAR CAS CAT CAU CAV CAW CAX CAY CAZ CD CG CS CT DAB DAD DAC DAF DAG DAH DAI DAJ DAK DAL DAM DAN DAO DAP DAQ DL EG EP ER FAA FAB FAC FC FH FI GAA HAA HD HH IAA IAB ID IF IR IS KO L1 LA LAA LAB LF MAE MI ML NAA OA PA PAA PC PL PRV RAB RAC RAD RAF RE RF RH RV SA SAA SAD SAE SAI SG SH SM SU TAB TAC TT TV V1 V2 WH XAA YY ZZZ`),ei=Y(`VATEX-EU-79-C VATEX-EU-132 VATEX-EU-132-1A VATEX-EU-132-1B VATEX-EU-132-1C VATEX-EU-132-1D VATEX-EU-132-1E VATEX-EU-132-1F VATEX-EU-132-1G VATEX-EU-132-1H VATEX-EU-132-1I VATEX-EU-132-1J VATEX-EU-132-1K VATEX-EU-132-1L VATEX-EU-132-1M VATEX-EU-132-1N VATEX-EU-132-1O VATEX-EU-132-1P VATEX-EU-132-1Q VATEX-EU-135-1 VATEX-EU-143 VATEX-EU-143-1A VATEX-EU-143-1B VATEX-EU-143-1C VATEX-EU-143-1D VATEX-EU-143-1E VATEX-EU-143-1F VATEX-EU-143-1FA VATEX-EU-143-1G VATEX-EU-143-1H VATEX-EU-143-1I VATEX-EU-143-1J VATEX-EU-143-1K VATEX-EU-143-1L VATEX-EU-144 VATEX-EU-146-1E VATEX-EU-159 VATEX-EU-309 VATEX-EU-148 VATEX-EU-148-A VATEX-EU-148-B VATEX-EU-148-C VATEX-EU-148-D VATEX-EU-148-E VATEX-EU-148-F VATEX-EU-148-G VATEX-EU-151 VATEX-EU-151-1A VATEX-EU-151-1AA VATEX-EU-151-1B VATEX-EU-151-1C VATEX-EU-151-1D VATEX-EU-151-1E VATEX-EU-G VATEX-EU-O VATEX-EU-IC VATEX-EU-AE VATEX-EU-D VATEX-EU-F VATEX-EU-I VATEX-EU-J VATEX-FR-FRANCHISE VATEX-FR-CNWVAT VATEX-EU-153 VATEX-FR-CGI261-1 VATEX-FR-CGI261-2 VATEX-FR-CGI261-3 VATEX-FR-CGI261-4 VATEX-FR-CGI261-5 VATEX-FR-CGI261-7 VATEX-FR-CGI261-8 VATEX-FR-CGI261A VATEX-FR-CGI261B VATEX-FR-CGI261C-1 VATEX-FR-CGI261C-2 VATEX-FR-CGI261C-3 VATEX-FR-CGI261D-1 VATEX-FR-CGI261D-1BIS VATEX-FR-CGI261D-2 VATEX-FR-CGI261D-3 VATEX-FR-CGI261D-4 VATEX-FR-CGI261E-1 VATEX-FR-CGI261E-2 VATEX-FR-CGI277A VATEX-FR-CGI275 VATEX-FR-298SEXDECIESA VATEX-FR-CGI295 VATEX-FR-AE VATEX-ES-N1 VATEX-ES-N2 VATEX-ES-IVA20 VATEX-ES-IVA21 VATEX-ES-IVA22 VATEX-ES-IVA23/24 VATEX-ES-IVA25 VATEX-ES-IVA140BIS VATEX-ES-OTROS VATEX-ES-IGIC1TR VATEX-ES-IGIC11 VATEX-ES-IGIC12 VATEX-ES-IGIC13 VATEX-ES-IGIC25 VATEX-ES-IGIC47 VATEX-ES-IGIC90 VATEX-ES-IPSI7 VATEX-ES-IPSI8`),ti=Y(`10 11 13 14 15 20 21 22 23 24 25 27 28 33 34 35 37 38 40 41 56 57 58 59 60 61 74 77 80 81 85 87 89 91 1I 2A 2B 2C 2G 2H 2I 2J 2K 2L 2M 2N 2P 2Q 2R 2U 2X 2Y 2Z 3B 3C 4C 4G 4H 4K 4L 4M 4N 4O 4P 4Q 4R 4T 4U 4W 4X 5A 5B 5E 5J A10 A11 A12 A13 A14 A15 A16 A17 A18 A19 A2 A20 A21 A22 A23 A24 A26 A27 A28 A29 A3 A30 A31 A32 A33 A34 A35 A36 A37 A38 A39 A4 A40 A41 A42 A43 A44 A45 A47 A48 A49 A5 A53 A54 A55 A56 A59 A6 A68 A69 A7 A70 A71 A73 A74 A75 A76 A8 A84 A85 A86 A87 A88 A89 A9 A90 A91 A93 A94 A95 A96 A97 A98 A99 AA AB ACR ACT AD AE AH AI AK AL AMH AMP ANN APZ AQ AS ASM ASU ATM AWG AY AZ B1 B10 B11 B12 B13 B14 B15 B16 B17 B18 B19 B20 B21 B22 B23 B24 B25 B26 B27 B28 B29 B3 B30 B31 B32 B33 B34 B35 B4 B41 B42 B43 B44 B45 B46 B47 B48 B49 B50 B52 B53 B54 B55 B56 B57 B58 B59 B60 B61 B62 B63 B64 B66 B67 B68 B69 B7 B70 B71 B72 B73 B74 B75 B76 B77 B78 B79 B8 B80 B81 B82 B83 B84 B85 B86 B87 B88 B89 B90 B91 B92 B93 B94 B95 B96 B97 B98 B99 BAR BB BFT BHP BIL BLD BLL BP BPM BQL BTU BUA BUI C0 C10 C11 C12 C13 C14 C15 C16 C17 C18 C19 C20 C21 C22 C23 C24 C25 C26 C27 C28 C29 C3 C30 C31 C32 C33 C34 C35 C36 C37 C38 C39 C40 C41 C42 C43 C44 C45 C46 C47 C48 C49 C50 C51 C52 C53 C54 C55 C56 C57 C58 C59 C60 C61 C62 C63 C64 C65 C66 C67 C68 C69 C7 C70 C71 C72 C73 C74 C75 C76 C78 C79 C8 C80 C81 C82 C83 C84 C85 C86 C87 C88 C89 C9 C90 C91 C92 C93 C94 C95 C96 C97 C99 CCT CDL CEL CEN CG CGM CKG CLF CLT CMK CMQ CMT CNP CNT COU CTG CTM CTN CUR CWA CWI D03 D04 D1 D10 D11 D12 D13 D15 D16 D17 D18 D19 D2 D20 D21 D22 D23 D24 D25 D26 D27 D29 D30 D31 D32 D33 D34 D36 D41 D42 D43 D44 D45 D46 D47 D48 D49 D5 D50 D51 D52 D53 D54 D55 D56 D57 D58 D59 D6 D60 D61 D62 D63 D65 D68 D69 D73 D74 D77 D78 D80 D81 D82 D83 D85 D86 D87 D88 D89 D91 D93 D94 D95 DAA DAD DAY DB DBM DBW DD DEC DG DJ DLT DMA DMK DMO DMQ DMT DN DPC DPR DPT DRA DRI DRL DT DTN DWT DZN DZP E01 E07 E08 E09 E10 E12 E14 E15 E16 E17 E18 E19 E20 E21 E22 E23 E25 E27 E28 E30 E31 E32 E33 E34 E35 E36 E37 E38 E39 E4 E40 E41 E42 E43 E44 E45 E46 E47 E48 E49 E50 E51 E52 E53 E54 E55 E56 E57 E58 E59 E60 E61 E62 E63 E64 E65 E66 E67 E68 E69 E70 E71 E72 E73 E74 E75 E76 E77 E78 E79 E80 E81 E82 E83 E84 E85 E86 E87 E88 E89 E90 E91 E92 E93 E94 E95 E96 E97 E98 E99 EA EB EQ F01 F02 F03 F04 F05 F06 F07 F08 F10 F11 F12 F13 F14 F15 F16 F17 F18 F19 F20 F21 F22 F23 F24 F25 F26 F27 F28 F29 F30 F31 F32 F33 F34 F35 F36 F37 F38 F39 F40 F41 F42 F43 F44 F45 F46 F47 F48 F49 F50 F51 F52 F53 F54 F55 F56 F57 F58 F59 F60 F61 F62 F63 F64 F65 F66 F67 F68 F69 F70 F71 F72 F73 F74 F75 F76 F77 F78 F79 F80 F81 F82 F83 F84 F85 F86 F87 F88 F89 F90 F91 F92 F93 F94 F95 F96 F97 F98 F99 FAH FAR FBM FC FF FH FIT FL FNU FOT FP FR FS FTK FTQ G01 G04 G05 G06 G08 G09 G10 G11 G12 G13 G14 G15 G16 G17 G18 G19 G2 G20 G21 G23 G24 G25 G26 G27 G28 G29 G3 G30 G31 G32 G33 G34 G35 G36 G37 G38 G39 G40 G41 G42 G43 G44 G45 G46 G47 G48 G49 G50 G51 G52 G53 G54 G55 G56 G57 G58 G59 G60 G61 G62 G63 G64 G65 G66 G67 G68 G69 G70 G71 G72 G73 G74 G75 G76 G77 G78 G79 G80 G81 G82 G83 G84 G85 G86 G87 G88 G89 G90 G91 G92 G93 G94 G95 G96 G97 G98 G99 GB GBQ GDW GE GF GFI GGR GIA GIC GII GIP GJ GL GLD GLI GLL GM GO GP GQ GRM GRN GRO GV GWH H03 H04 H05 H06 H07 H08 H09 H10 H11 H12 H13 H14 H15 H16 H18 H19 H20 H21 H22 H23 H24 H25 H26 H27 H28 H29 H30 H31 H32 H33 H34 H35 H36 H37 H38 H39 H40 H41 H42 H43 H44 H45 H46 H47 H48 H49 H50 H51 H52 H53 H54 H55 H56 H57 H58 H59 H60 H61 H62 H63 H64 H65 H66 H67 H68 H69 H70 H71 H72 H73 H74 H75 H76 H77 H79 H80 H81 H82 H83 H84 H85 H87 H88 H89 H90 H91 H92 H93 H94 H95 H96 H98 H99 HA HAD HBA HBX HC HDW HEA HGM HH HIU HKM HLT HM HMO HMQ HMT HPA HTZ HUR HWE IA IE INH INK INQ ISD IU IUG IV J10 J12 J13 J14 J15 J16 J17 J18 J19 J2 J20 J21 J22 J23 J24 J25 J26 J27 J28 J29 J30 J31 J32 J33 J34 J35 J36 J38 J39 J40 J41 J42 J43 J44 J45 J46 J47 J48 J49 J50 J51 J52 J53 J54 J55 J56 J57 J58 J59 J60 J61 J62 J63 J64 J65 J66 J67 J68 J69 J70 J71 J72 J73 J74 J75 J76 J78 J79 J81 J82 J83 J84 J85 J87 J90 J91 J92 J93 J95 J96 J97 J98 J99 JE JK JM JNT JOU JPS JWL K1 K10 K11 K12 K13 K14 K15 K16 K17 K18 K19 K2 K20 K21 K22 K23 K26 K27 K28 K3 K30 K31 K32 K33 K34 K35 K36 K37 K38 K39 K40 K41 K42 K43 K45 K46 K47 K48 K49 K50 K51 K52 K53 K54 K55 K58 K59 K6 K60 K61 K62 K63 K64 K65 K66 K67 K68 K69 K70 K71 K73 K74 K75 K76 K77 K78 K79 K80 K81 K82 K83 K84 K85 K86 K87 K88 K89 K90 K91 K92 K93 K94 K95 K96 K97 K98 K99 KA KAT KB KBA KCC KDW KEL KGM KGS KHY KHZ KI KIC KIP KJ KJO KL KLK KLX KMA KMH KMK KMQ KMT KNI KNM KNS KNT KO KPA KPH KPO KPP KR KSD KSH KT KTN KUR KVA KVR KVT KW KWH KWN KWO KWS KWT KWY KX L10 L11 L12 L13 L14 L15 L16 L17 L18 L19 L2 L20 L21 L23 L24 L25 L26 L27 L28 L29 L30 L31 L32 L33 L34 L35 L36 L37 L38 L39 L40 L41 L42 L43 L44 L45 L46 L47 L48 L49 L50 L51 L52 L53 L54 L55 L56 L57 L58 L59 L60 L63 L64 L65 L66 L67 L68 L69 L70 L71 L72 L73 L74 L75 L76 L77 L78 L79 L80 L81 L82 L83 L84 L85 L86 L87 L88 L89 L90 L91 L92 L93 L94 L95 L96 L98 L99 LA LAC LBR LBT LD LEF LF LH LK LM LN LO LP LPA LR LS LTN LTR LUB LUM LUX LY M1 M10 M11 M12 M13 M14 M15 M16 M17 M18 M19 M20 M21 M22 M23 M24 M25 M26 M27 M29 M30 M31 M32 M33 M34 M35 M36 M37 M38 M39 M4 M40 M41 M42 M43 M44 M45 M46 M47 M48 M49 M5 M50 M51 M52 M53 M55 M56 M57 M58 M59 M60 M61 M62 M63 M64 M65 M66 M67 M68 M69 M7 M70 M71 M72 M73 M74 M75 M76 M77 M78 M79 M80 M81 M82 M83 M84 M85 M86 M87 M88 M89 M9 M90 M91 M92 M93 M94 M95 M96 M97 M98 M99 MAH MAL MAM MAR MAW MBE MBF MBR MC MCU MD MGM MHZ MIK MIL MIN MIO MIU MKD MKM MKW MLD MLT MMK MMQ MMT MND MNJ MON MPA MQD MQH MQM MQS MQW MRD MRM MRW MSK MTK MTQ MTR MTS MTZ MVA MWH N1 N10 N11 N12 N13 N14 N15 N16 N17 N18 N19 N20 N21 N22 N23 N24 N25 N26 N27 N28 N29 N3 N30 N31 N32 N33 N34 N35 N36 N37 N38 N39 N40 N41 N42 N43 N44 N45 N46 N47 N48 N49 N50 N51 N52 N53 N54 N55 N56 N57 N58 N59 N60 N61 N62 N63 N64 N65 N66 N67 N68 N69 N70 N71 N72 N73 N74 N75 N76 N77 N78 N79 N80 N81 N82 N83 N84 N85 N86 N87 N88 N89 N90 N91 N92 N93 N94 N95 N96 N97 N98 N99 NA NAR NCL NEW NF NIL NIU NL NM3 NMI NMP NPT NT NTU NU NX OA ODE ODG ODK ODM OHM ON ONZ OPM OT OZA OZI P1 P10 P11 P12 P13 P14 P15 P16 P17 P18 P19 P2 P20 P21 P22 P23 P24 P25 P26 P27 P28 P29 P30 P31 P32 P33 P34 P35 P36 P37 P38 P39 P40 P41 P42 P43 P44 P45 P46 P47 P48 P49 P5 P50 P51 P52 P53 P54 P55 P56 P57 P58 P59 P60 P61 P62 P63 P64 P65 P66 P67 P68 P69 P70 P71 P72 P73 P74 P75 P76 P77 P78 P79 P80 P81 P82 P83 P84 P85 P86 P87 P88 P89 P90 P91 P92 P93 P94 P95 P96 P97 P98 P99 PAL PD PFL PGL PI PLA PO PQ PR PS PTD PTI PTL PTN Q10 Q11 Q12 Q13 Q14 Q15 Q16 Q17 Q18 Q19 Q20 Q21 Q22 Q23 Q24 Q25 Q26 Q27 Q28 Q29 Q3 Q30 Q31 Q32 Q33 Q34 Q35 Q36 Q37 Q38 Q39 Q40 Q41 Q42 QA QAN QB QR QTD QTI QTL QTR R1 R9 RH RM ROM RP RPM RPS RT S3 S4 SAN SCO SCR SEC SET SG SIE SM3 SMI SQ SQR SR STC STI STK STL STN STW SW SX SYR T0 T3 TAH TAN TI TIC TIP TKM TMS TNE TP TPI TPR TQD TRL TST TTS U1 U2 UB UC VA VLT VP W2 WA WB WCD WE WEB WEE WG WHR WM WSD WTT X1 YDK YDQ YRD Z11 Z9 ZP ZZ X1A X1B X1D X1F X1G X1W X2C X3A X3H X43 X44 X4A X4B X4C X4D X4F X4G X4H X5H X5L X5M X6H X6P X7A X7B X8A X8B X8C XAA XAB XAC XAD XAE XAF XAG XAH XAI XAJ XAL XAM XAP XAT XAV XB4 XBA XBB XBC XBD XBE XBF XBG XBH XBI XBJ XBK XBL XBM XBN XBO XBP XBQ XBR XBS XBT XBU XBV XBW XBX XBY XBZ XCA XCB XCC XCD XCE XCF XCG XCH XCI XCJ XCK XCL XCM XCN XCO XCP XCQ XCR XCS XCT XCU XCV XCW XCX XCY XCZ XDA XDB XDC XDG XDH XDI XDJ XDK XDL XDM XDN XDP XDR XDS XDT XDU XDV XDW XDX XDY XEC XED XEE XEF XEG XEH XEI XEN XFB XFC XFD XFE XFI XFL XFO XFP XFR XFT XFW XFX XGB XGI XGL XGR XGU XGY XGZ XHA XHB XHC XHG XHN XHR XIA XIB XIC XID XIE XIF XIG XIH XIK XIL XIN XIZ XJB XJC XJG XJR XJT XJY XKG XKI XLE XLG XLT XLU XLV XLZ XMA XMB XMC XME XMR XMS XMT XMW XMX XNA XNE XNF XNG XNS XNT XNU XNV XO1 XO2 XO3 XO4 XO5 XO6 XO7 XO8 XO9 XOA XOB XOC XOD XOE XOF XOG XOH XOI XOJ XOK XOL XOM XON XOP XOQ XOR XOS XOT XOU XOV XOW XOX XOY XOZ XP1 XP2 XP3 XP4 XPA XPB XPC XPD XPE XPF XPG XPH XPI XPJ XPK XPL XPN XPO XPP XPR XPT XPU XPV XPX XPY XPZ XQA XQB XQC XQD XQF XQG XQH XQJ XQK XQL XQM XQN XQP XQQ XQR XQS XRD XRG XRJ XRK XRL XRO XRT XRZ XSA XSB XSC XSD XSE XSH XSI XSK XSL XSM XSO XSP XSS XST XSU XSV XSW XSX XSY XSZ XT1 XTB XTC XTD XTE XTG XTI XTK XTL XTN XTO XTR XTS XTT XTU XTV XTW XTY XTZ XUC XUN XVA XVG XVI XVK XVL XVN XVO XVP XVQ XVR XVS XVY XWA XWB XWC XWD XWF XWG XWH XWJ XWK XWL XWM XWN XWP XWQ XWR XWS XWT XWU XWV XWW XWX XWY XWZ XXA XXB XXC XXD XXF XXG XXH XXJ XXK XYA XYB XYC XYD XYF XYG XYH XYJ XYK XYL XYM XYN XYP XYQ XYR XYS XYT XYV XYW XYX XYY XYZ XZA XZB XZC XZD XZF XZG XZH XZJ XZK XZL XZM XZN XZP XZQ XZR XZS XZT XZU XZV XZW XZX XZY XZZ`),ni=Y(`0002 0007 0009 0037 0060 0088 0096 0097 0106 0130 0135 0142 0147 0151 0154 0158 0170 0177 0183 0184 0188 0190 0191 0192 0193 0194 0195 0196 0198 0199 0200 0201 0202 0203 0204 0205 0208 0209 0210 0211 0212 0213 0215 0216 0217 0218 0221 0225 0230 0235 0240 0244 0242 0245 0246 0248 9910 9913 9914 9915 9918 9919 9920 9922 9923 9924 9925 9926 9927 9928 9929 9930 9931 9932 9933 9934 9935 9936 9937 9938 9939 9940 9941 9942 9943 9944 9945 9946 9947 9948 9949 9950 9951 9952 9953 9957 9959 9960 AN AQ AS AU EM`),ri=Y(`1A AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BL BJ BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH EL ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XI YE YT ZA ZM ZW`),ii=Y(`0002 0007 0009 0060 0088 0096 0097 0106 0130 0135 0142 0151 0158 0183 0184 0188 0190 0191 0192 0195 0196 0198 0199 0200 0201 0204 0208 0209 0210 0211 0216 0218 0221 0225 0230 0235 0240 0242 0244 0245 0246 0248 9910 9913 9914 9915 9918 9919 9920 9922 9923 9924 9925 9926 9927 9928 9929 9930 9931 9932 9933 9934 9935 9936 9937 9938 9939 9940 9941 9942 9943 9944 9945 9946 9947 9948 9949 9950 9951 9952 9953 9957 9959`),ai=Y(`application/pdf image/png image/jpeg text/csv application/vnd.openxmlformats-officedocument.spreadsheetml.sheet application/vnd.oasis.opendocument.spreadsheet`),oi=e=>{let{root:t,report:n}=e;p(t,`cbc:TaxPointDate`)&&p(t,`cac:InvoicePeriod/cbc:DescriptionCode`)&&n(`BR-CO-03`,t);for(let t of e.lines)d(t,`cac:Item/cac:ClassifiedTaxCategory`).some(e=>z(e)&&p(e,`cbc:ID`))||n(`BR-CO-04`,t);for(let e of v(t,`cac:PartyTaxScheme`).filter(z)){let t=f(e,`cbc:CompanyID`),r=t?t.text.slice(0,2):``;ri.has(r)||n(`BR-CO-09`,t??e,t?`"${g(t)}"`:`no identifier`)}let r=W(d(e.lines,`cbc:LineExtensionAmount`)),i={allowance:U(t,`allowance`),charge:U(t,`charge`)},a={allowance:W(d(i.allowance,`cbc:Amount`)),charge:W(d(i.charge,`cbc:Amount`))};for(let e of u(t,`cac:LegalMonetaryTotal`)){let t=V(e,`cbc:LineExtensionAmount`),o=V(e,`cbc:AllowanceTotalAmount`),s=V(e,`cbc:ChargeTotalAmount`),c=V(e,`cbc:TaxExclusiveAmount`),l=V(e,`cbc:TaxInclusiveAmount`),u=V(e,`cbc:PrepaidAmount`),d=V(e,`cbc:PayableRoundingAmount`),m=V(e,`cbc:PayableAmount`);p(e,`cbc:LineExtensionAmount`)?t&&r&&!L(t,R(r,2))&&n(`BR-CO-10`,f(e,`cbc:LineExtensionAmount`)??e,`stated ${G(t)}, the lines add up to ${G(R(r,2))}`):n(`BR-CO-10`,e,`the sum of the lines (LineExtensionAmount) is missing`);for(let[t,r,o,s]of[[`BR-CO-11`,`cbc:AllowanceTotalAmount`,`allowance`,`allowances`],[`BR-CO-12`,`cbc:ChargeTotalAmount`,`charge`,`charges`]]){let c=f(e,r),l=i[o],u=a[o];if(!c)l.length>0&&n(t,e,`the document has ${l.length} ${s} but no ${r.slice(4)}`);else{let e=B(c);e&&u&&!L(e,R(u,2))&&n(t,c,`stated ${G(e)}, the ${s} add up to ${G(R(u,2))}`)}}let h=p(e,`cbc:ChargeTotalAmount`),g=p(e,`cbc:AllowanceTotalAmount`);if(!p(e,`cbc:TaxExclusiveAmount`)||!p(e,`cbc:LineExtensionAmount`))n(`BR-CO-13`,e,`the total without VAT or the sum of the lines is missing`);else if(t&&c&&(!h||s)&&(!g||o)){let r=t;s&&(r=M(r,s)),o&&(r=N(r,o));let i=h||g?R(r,2):r;L(c,i)||n(`BR-CO-13`,f(e,`cbc:TaxExclusiveAmount`)??e,`stated ${G(c)}, expected ${G(i)}`)}if(!p(e,`cbc:PayableAmount`)||!p(e,`cbc:TaxInclusiveAmount`))n(`BR-CO-16`,e,`the amount due or the total with VAT is missing`);else if(m&&l){let t=p(e,`cbc:PrepaidAmount`),r=p(e,`cbc:PayableRoundingAmount`);if((!t||u)&&(!r||d)){let i=r&&d?R(N(m,d),2):m,a=t&&u?R(N(l,u),2):l;if(!L(i,a)){let t=r&&d?M(a,d):a;n(`BR-CO-16`,f(e,`cbc:PayableAmount`)??e,`stated ${G(m)}, expected ${G(t)}`)}}}}for(let e of u(t,`cac:TaxTotal`)){let t=u(e,`cac:TaxSubtotal`);if(t.length===0)continue;let r=f(e,`cbc:TaxAmount`),i=B(r),a=W(d(t,`cbc:TaxAmount`));r?i&&a&&!L(i,R(a,2))&&n(`BR-CO-14`,r,`stated ${G(i)}, the breakdown adds up to ${G(R(a,2))}`):n(`BR-CO-14`,e,`the VAT total is missing`)}let o=_(t,`cbc:DocumentCurrencyCode`);if(p(t,`cbc:DocumentCurrencyCode`)){let e=d(t,`cac:TaxTotal/cbc:TaxAmount`).filter(e=>e.attrs.currencyID===o),r=f(t,`cac:LegalMonetaryTotal`);if(e.length!==1)n(`BR-CO-15`,r??t,`found ${e.length} VAT totals in ${o||`the invoice currency`}, expected exactly 1`);else if(!r||!p(r,`cbc:TaxExclusiveAmount`)||!p(r,`cbc:TaxInclusiveAmount`))n(`BR-CO-15`,r??t,`the total with VAT or the total without VAT is missing`);else{let t=B(e[0]),i=V(r,`cbc:TaxExclusiveAmount`),a=V(r,`cbc:TaxInclusiveAmount`);if(t&&i&&a){let e=R(M(i,t),2);L(a,e)||n(`BR-CO-15`,f(r,`cbc:TaxInclusiveAmount`)??r,`stated ${G(a)}, expected ${G(i)} + ${G(t)} = ${G(e)}`)}}}for(let e of d(t,`cac:TaxTotal/cac:TaxSubtotal`)){let t=V(e,`cbc:TaxAmount`),r=V(e,`cbc:TaxableAmount`);if(p(e,`cbc:TaxAmount`)&&!t||p(e,`cbc:TaxableAmount`)&&!r)continue;let i=u(e,`cac:TaxCategory`).filter(z).flatMap(e=>u(e,`cbc:Percent`))[0],a=B(i);if(i&&!a)continue;if(!t){n(`BR-CO-17`,e,`the VAT amount of the row is missing`);continue}let o=R(t,0).v===0n;if(!a||R(a,0).v===0n){o||n(`BR-CO-17`,f(e,`cbc:TaxAmount`)??e,`the rate is 0 but the VAT amount is ${G(t)}`);continue}if(!r){n(`BR-CO-17`,e,`the taxable amount of the row is missing`);continue}let s=R(P(F(r),P(a,j(`0.01`))),2);I(F(N(F(t),s)),O)>=0&&n(`BR-CO-17`,f(e,`cbc:TaxAmount`)??e,`stated ${G(t)}, expected ${G(r)} x ${g(i)}% = ${G(s)}`)}p(t,`cac:TaxTotal/cac:TaxSubtotal`)||n(`BR-CO-18`,f(t,`cac:TaxTotal`)??t);for(let e of u(t,`cac:AccountingSupplierParty`))d(e,`cac:Party/cac:PartyTaxScheme`).some(e=>z(e)&&p(e,`cbc:CompanyID`))||d(e,`cac:Party/cac:PartyIdentification/cbc:ID`).some(e=>e.attrs.schemeID!==`SEPA`)||p(e,`cac:Party/cac:PartyLegalEntity/cbc:CompanyID`)||n(`BR-CO-26`,e)},si=[[141,`CreditNote`,`cac:AccountingCustomerParty`,`cac:Party`],[142,`CreditNote`,`cac:AccountingCustomerParty/cac:Party`,`cac:PartyLegalEntity`],[143,`CreditNote`,`cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity`,`cbc:RegistrationName`],[144,`CreditNote`,`cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[145,`CreditNote`,`cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme`,`cbc:CompanyID`],[146,`CreditNote`,`cac:AccountingCustomerParty/cac:Party`,`cac:PostalAddress`],[148,`CreditNote`,`cac:AccountingCustomerParty/cac:Party/cac:PostalAddress`,`cac:Country`],[149,`CreditNote`,`cac:AccountingCustomerParty/cac:Party/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[150,`CreditNote`,`cac:AccountingCustomerParty/cac:Party`,`cbc:EndpointID`],[151,`CreditNote`,`cac:AccountingSupplierParty`,`cac:Party`],[152,`CreditNote`,`cac:AccountingSupplierParty/cac:Party`,`cac:PartyLegalEntity`],[153,`CreditNote`,`cac:AccountingSupplierParty/cac:Party/cac:PartyLegalEntity`,`cbc:RegistrationName`],[154,`CreditNote`,`cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[155,`CreditNote`,`cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme`,`cbc:CompanyID`],[156,`CreditNote`,`cac:AccountingSupplierParty/cac:Party`,`cac:PostalAddress`],[158,`CreditNote`,`cac:AccountingSupplierParty/cac:Party/cac:PostalAddress`,`cac:Country`],[159,`CreditNote`,`cac:AccountingSupplierParty/cac:Party/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[160,`CreditNote`,`cac:AccountingSupplierParty/cac:Party`,`cbc:EndpointID`],[161,`CreditNote`,`cac:AdditionalDocumentReference/cac:Attachment/cac:ExternalReference`,`cbc:URI`],[162,`CreditNote`,`cac:AllowanceCharge`,`cac:TaxCategory`],[164,`CreditNote`,`cac:AllowanceCharge/cac:TaxCategory/cac:TaxScheme`,`cbc:ID`],[165,`CreditNote`,`cac:AllowanceCharge/cac:TaxCategory`,`cbc:ID`],[166,`CreditNote`,`cac:BillingReference`,`cac:InvoiceDocumentReference`],[167,`CreditNote`,`cac:CreditNoteLine/cac:DocumentReference`,`cbc:DocumentTypeCode`],[168,`CreditNote`,`cac:CreditNoteLine`,`cac:Item`],[169,`CreditNote`,`cac:CreditNoteLine/cac:Item/cac:AdditionalItemProperty`,`cbc:Value`],[170,`CreditNote`,`cac:CreditNoteLine/cac:Item`,`cac:ClassifiedTaxCategory`],[172,`CreditNote`,`cac:CreditNoteLine/cac:Item/cac:ClassifiedTaxCategory/cac:TaxScheme`,`cbc:ID`],[173,`CreditNote`,`cac:CreditNoteLine/cac:Item/cac:ClassifiedTaxCategory`,`cbc:ID`],[174,`CreditNote`,`cac:CreditNoteLine/cac:Item/cac:CommodityClassification`,`cbc:ItemClassificationCode`],[175,`CreditNote`,`cac:CreditNoteLine/cac:Item/cac:OriginCountry`,`cbc:IdentificationCode`],[176,`CreditNote`,`cac:CreditNoteLine/cac:Item`,`cbc:Name`],[177,`CreditNote`,`cac:CreditNoteLine`,`cac:Price`],[178,`CreditNote`,`cac:CreditNoteLine`,`cbc:CreditedQuantity`],[179,`CreditNote`,`cac:CreditNoteLine`,`cbc:LineExtensionAmount`],[181,`CreditNote`,`cac:Delivery/cac:DeliveryLocation/cac:Address`,`cac:Country`],[182,`CreditNote`,`cac:Delivery/cac:DeliveryLocation/cac:Address/cac:Country`,`cbc:IdentificationCode`],[183,`CreditNote`,`cac:Delivery/cac:DeliveryParty`,`cac:PartyName`],[184,`CreditNote`,`cac:LegalMonetaryTotal`,`cbc:LineExtensionAmount`],[185,`CreditNote`,`cac:LegalMonetaryTotal`,`cbc:TaxExclusiveAmount`],[186,`CreditNote`,`cac:LegalMonetaryTotal`,`cbc:TaxInclusiveAmount`],[187,`CreditNote`,`cac:PayeeParty/cac:PartyLegalEntity`,`cbc:CompanyID`],[188,`CreditNote`,`cac:PayeeParty`,`cac:PartyName`],[189,`CreditNote`,`cac:PaymentMeans/cac:PayeeFinancialAccount/cac:FinancialInstitutionBranch`,`cbc:ID`],[190,`CreditNote`,`cac:PaymentMeans/cac:PayeeFinancialAccount`,`cbc:ID`],[191,`CreditNote`,`cac:PaymentMeans/cac:PaymentMandate/cac:PayerFinancialAccount`,`cbc:ID`],[192,`CreditNote`,`cac:PaymentTerms`,`cbc:Note`],[193,`CreditNote`,`cac:TaxRepresentativeParty`,`cac:PartyName`],[194,`CreditNote`,`cac:TaxRepresentativeParty`,`cac:PartyTaxScheme`],[195,`CreditNote`,`cac:TaxRepresentativeParty/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[196,`CreditNote`,`cac:TaxRepresentativeParty/cac:PartyTaxScheme`,`cbc:CompanyID`],[197,`CreditNote`,`cac:TaxRepresentativeParty`,`cac:PostalAddress`],[199,`CreditNote`,`cac:TaxRepresentativeParty/cac:PostalAddress`,`cac:Country`],[200,`CreditNote`,`cac:TaxRepresentativeParty/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[202,`CreditNote`,`cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme`,`cbc:ID`],[203,`CreditNote`,`cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory`,`cbc:ID`],[204,`CreditNote`,`cac:TaxTotal/cac:TaxSubtotal`,`cbc:TaxableAmount`],[205,`CreditNote`,``,`cbc:CreditNoteTypeCode`],[206,`CreditNote`,``,`cbc:CustomizationID`],[207,`CreditNote`,``,`cbc:DocumentCurrencyCode`],[208,`CreditNote`,``,`cbc:ProfileID`],[210,`Invoice`,`cac:AccountingCustomerParty`,`cac:Party`],[211,`Invoice`,`cac:AccountingCustomerParty/cac:Party`,`cac:PartyLegalEntity`],[212,`Invoice`,`cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity`,`cbc:RegistrationName`],[213,`Invoice`,`cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[214,`Invoice`,`cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme`,`cbc:CompanyID`],[215,`Invoice`,`cac:AccountingCustomerParty/cac:Party`,`cac:PostalAddress`],[217,`Invoice`,`cac:AccountingCustomerParty/cac:Party/cac:PostalAddress`,`cac:Country`],[218,`Invoice`,`cac:AccountingCustomerParty/cac:Party/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[219,`Invoice`,`cac:AccountingCustomerParty/cac:Party`,`cbc:EndpointID`],[220,`Invoice`,`cac:AccountingSupplierParty`,`cac:Party`],[221,`Invoice`,`cac:AccountingSupplierParty/cac:Party`,`cac:PartyLegalEntity`],[222,`Invoice`,`cac:AccountingSupplierParty/cac:Party/cac:PartyLegalEntity`,`cbc:RegistrationName`],[223,`Invoice`,`cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[224,`Invoice`,`cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme`,`cbc:CompanyID`],[225,`Invoice`,`cac:AccountingSupplierParty/cac:Party`,`cac:PostalAddress`],[227,`Invoice`,`cac:AccountingSupplierParty/cac:Party/cac:PostalAddress`,`cac:Country`],[228,`Invoice`,`cac:AccountingSupplierParty/cac:Party/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[229,`Invoice`,`cac:AccountingSupplierParty/cac:Party`,`cbc:EndpointID`],[230,`Invoice`,`cac:AdditionalDocumentReference/cac:Attachment/cac:ExternalReference`,`cbc:URI`],[231,`Invoice`,`cac:AllowanceCharge`,`cac:TaxCategory`],[233,`Invoice`,`cac:AllowanceCharge/cac:TaxCategory/cac:TaxScheme`,`cbc:ID`],[234,`Invoice`,`cac:AllowanceCharge/cac:TaxCategory`,`cbc:ID`],[235,`Invoice`,`cac:BillingReference`,`cac:InvoiceDocumentReference`],[237,`Invoice`,`cac:Delivery/cac:DeliveryLocation/cac:Address`,`cac:Country`],[238,`Invoice`,`cac:Delivery/cac:DeliveryLocation/cac:Address/cac:Country`,`cbc:IdentificationCode`],[239,`Invoice`,`cac:Delivery/cac:DeliveryParty`,`cac:PartyName`],[240,`Invoice`,`cac:InvoiceLine/cac:DocumentReference`,`cbc:DocumentTypeCode`],[241,`Invoice`,`cac:InvoiceLine/cac:Item/cac:AdditionalItemProperty`,`cbc:Value`],[242,`Invoice`,`cac:InvoiceLine/cac:Item`,`cac:ClassifiedTaxCategory`],[244,`Invoice`,`cac:InvoiceLine/cac:Item/cac:ClassifiedTaxCategory/cac:TaxScheme`,`cbc:ID`],[245,`Invoice`,`cac:InvoiceLine/cac:Item/cac:ClassifiedTaxCategory`,`cbc:ID`],[246,`Invoice`,`cac:InvoiceLine/cac:Item/cac:CommodityClassification`,`cbc:ItemClassificationCode`],[247,`Invoice`,`cac:InvoiceLine/cac:Item/cac:OriginCountry`,`cbc:IdentificationCode`],[248,`Invoice`,`cac:InvoiceLine/cac:Item`,`cbc:Name`],[249,`Invoice`,`cac:InvoiceLine`,`cac:Price`],[250,`Invoice`,`cac:InvoiceLine`,`cbc:InvoicedQuantity`],[252,`Invoice`,`cac:LegalMonetaryTotal`,`cbc:LineExtensionAmount`],[253,`Invoice`,`cac:LegalMonetaryTotal`,`cbc:TaxExclusiveAmount`],[254,`Invoice`,`cac:LegalMonetaryTotal`,`cbc:TaxInclusiveAmount`],[255,`Invoice`,`cac:PayeeParty/cac:PartyLegalEntity`,`cbc:CompanyID`],[256,`Invoice`,`cac:PayeeParty`,`cac:PartyName`],[257,`Invoice`,`cac:PaymentMeans/cac:PayeeFinancialAccount/cac:FinancialInstitutionBranch`,`cbc:ID`],[258,`Invoice`,`cac:PaymentMeans/cac:PayeeFinancialAccount`,`cbc:ID`],[259,`Invoice`,`cac:PaymentMeans/cac:PaymentMandate/cac:PayerFinancialAccount`,`cbc:ID`],[260,`Invoice`,`cac:PaymentTerms`,`cbc:Note`],[261,`Invoice`,`cac:TaxRepresentativeParty`,`cac:PartyName`],[262,`Invoice`,`cac:TaxRepresentativeParty`,`cac:PartyTaxScheme`],[263,`Invoice`,`cac:TaxRepresentativeParty/cac:PartyTaxScheme/cac:TaxScheme`,`cbc:ID`],[264,`Invoice`,`cac:TaxRepresentativeParty/cac:PartyTaxScheme`,`cbc:CompanyID`],[265,`Invoice`,`cac:TaxRepresentativeParty`,`cac:PostalAddress`],[267,`Invoice`,`cac:TaxRepresentativeParty/cac:PostalAddress`,`cac:Country`],[268,`Invoice`,`cac:TaxRepresentativeParty/cac:PostalAddress/cac:Country`,`cbc:IdentificationCode`],[270,`Invoice`,`cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme`,`cbc:ID`],[271,`Invoice`,`cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory`,`cbc:ID`],[272,`Invoice`,`cac:TaxTotal/cac:TaxSubtotal`,`cbc:TaxableAmount`],[273,`Invoice`,``,`cbc:CustomizationID`],[274,`Invoice`,``,`cbc:DocumentCurrencyCode`],[275,`Invoice`,``,`cbc:InvoiceTypeCode`],[276,`Invoice`,``,`cbc:ProfileID`]],ci=/* @__PURE__ */ new Set([`Amount`,`BaseAmount`,`PriceAmount`,`TaxAmount`,`TaxableAmount`,`LineExtensionAmount`,`TaxExclusiveAmount`,`TaxInclusiveAmount`,`AllowanceTotalAmount`,`ChargeTotalAmount`,`PrepaidAmount`,`PayableRoundingAmount`,`PayableAmount`]),X=e=>[...e].map(e=>e.charCodeAt(0)-48),li=e=>/^[ \\t\\r\\n]*[+-]?[0-9]+[ \\t\\r\\n]*$/.test(e),ui=e=>e!==void 0&&/^[A-Za-z]$/.test(e);function di(e){return(10-X(e.slice(0,-1)).reverse().reduce((e,t,n)=>e+t*(n%2==0?3:1),0)%10)%10===Number(e.slice(-1))}function ea(e){let t=X(e.slice(0,-1)).reverse().reduce((e,t,n)=>e+t*(n%6+2),0);return Number(e)>0&&(11-t%11)%11===Number(e.slice(-1))}let ta=e=>Number(e.slice(8,10))===97-Number(e.slice(0,8))%97;function na(e){let t=[...e];return t.length===11?li(e):t.length===16&&t.slice(0,6).every(ui)&&li(t.slice(6,8).join(``))&&ui(t[8])&&li(t.slice(9,11).join(``))&&li(t[14]??``)&&ui(t[15])}function ra(e){let t=[10,1,3,5,7,9,11,13,15,17,19];return X(e).reduce((e,n,r)=>e+(r===0?n-1:n)*(t[r]??0),0)%89==0}let ia=e=>String(Number(e.slice(2,8))%89).padStart(2,`0`)===e.slice(8,10),aa=[{rule:`R040`,severity:`fatal`,scheme:`0088`,text:`A GLN (scheme 0088) has 13 digits and a valid check digit.`,ok:e=>/^[0-9]{13}$/.test(e)&&di(e)},{rule:`R041`,severity:`fatal`,scheme:`0192`,text:`A Norwegian organisation number (scheme 0192) has 9 digits and a valid check digit.`,ok:e=>/^[0-9]{9}$/.test(e)&&ea(e)},{rule:`R042`,severity:`fatal`,scheme:`0184`,text:`A Danish CVR number (scheme 0184) has 8 digits, with or without DK in front.`,ok:(e,t)=>/^(DK)?[0-9]{8}$/.test(t)},{rule:`R052`,severity:`fatal`,scheme:`0096`,text:`A Danish P number (scheme 0096) has 10 digits.`,ok:(e,t)=>/^[0-9]{10}$/.test(t)},{rule:`R053`,severity:`fatal`,scheme:`0198`,text:`A Danish SE number (scheme 0198) is DK followed by 8 digits.`,ok:(e,t)=>/^DK[0-9]{8}$/.test(t)},{rule:`R043`,severity:`fatal`,scheme:`0208`,text:`A Belgian enterprise number (scheme 0208) has 10 digits, starts with 0 or 1 and has valid check digits.`,ok:e=>/^[01][0-9]{9}$/.test(e)&&ta(e)},{rule:`R062`,severity:`warning`,vatPrefix:`BE`,text:`A Belgian VAT number is BE and 10 digits, the first 0 or 1, with valid check digits.`,ok:e=>/^BE[01][0-9]{9}$/.test(e.toUpperCase())&&ta(e.slice(2))},{rule:`R044`,severity:`warning`,scheme:`0201`,text:`An Italian IPA code (scheme 0201) has 6 letters or digits.`,ok:e=>/^[A-Za-z0-9]{6}$/.test(e)},{rule:`R045`,severity:`warning`,scheme:`0210`,text:`An Italian tax code (scheme 0210) has 11 digits, or 16 letters and digits in the usual places.`,ok:na},{rule:`R046`,severity:`warning`,scheme:`9907`,endpointOnly:!0,text:`An Italian tax code as electronic address (scheme 9907) has 11 digits, or 16 letters and digits in the usual places.`,ok:na},{rule:`R047`,severity:`warning`,scheme:`0211`,text:`An Italian VAT number (scheme 0211) that starts with IT has 11 digits and a valid check digit.`,ok:function(e){let t=e.slice(0,2);if(t!==`IT`&&t!==`it`)return!0;let n=e.slice(2);return/^[0-9]{11}$/.test(n)?X(n).reduce((e,t,n)=>e+(n%2==0?t:Number(`0246813579`[t])),0)%10==0:!1}},{rule:`R049`,severity:`fatal`,scheme:`0007`,text:`A Swedish organisation number (scheme 0007) has 10 digits and a valid check digit.`,ok:function(e){return/^[0-9]{10}$/.test(e)?(10-X(e.slice(0,9)).reverse().reduce((e,t,n)=>e+(n%2==0?t*2%10+Math.floor(t*2/10):t),0)%10)%10===Number(e[9]):!1}},{rule:`R050`,severity:`fatal`,scheme:`0151`,text:`An Australian business number (scheme 0151) has 11 digits and a valid checksum.`,ok:e=>/^[0-9]{11}$/.test(e)&&ra(e)},{rule:`R054`,severity:`fatal`,scheme:`0106`,text:`A Dutch chamber of commerce number (scheme 0106) has 8 digits.`,ok:e=>/^[0-9]{8}$/.test(e)},{rule:`R055`,severity:`fatal`,scheme:`0190`,text:`A Dutch organisation identification number (scheme 0190) has 20 digits.`,ok:e=>/^[0-9]{20}$/.test(e)},{rule:`R056-1`,severity:`fatal`,scheme:`9944`,text:`A Dutch VAT number (scheme 9944) is NL, 9 digits, B and 2 digits.`,ok:e=>/^NL[0-9]{9}B[0-9]{2}$/.test(e)},{rule:`R056-2`,severity:`fatal`,vatPrefix:`NL`,text:`A Dutch VAT number of a tax registration is NL, 9 digits, B and 2 digits.`,ok:e=>/^NL[0-9]{9}B[0-9]{2}$/.test(e)},{rule:`R057`,severity:`fatal`,scheme:`0217`,text:`A Dutch chamber of commerce establishment number (scheme 0217) has 12 digits.`,ok:e=>/^[0-9]{12}$/.test(e)},{rule:`R058`,severity:`warning`,vatPrefix:`LU`,text:`A Luxembourg VAT number is LU and 8 digits with valid check digits.`,ok:e=>/^LU[0-9]{8}$/.test(e.toUpperCase())&&ia(e)},{rule:`R059`,severity:`warning`,scheme:`0240`,text:`A Luxembourg register number of a legal person (scheme 0240) has 11 digits, a type from 20 to 99 and a valid check digit.`,ok:function(e){if(!/^[0-9]{11}$/.test(e))return!1;let t=Number(e.slice(4,6));if(t<20)return!1;let n=X(e),r=[5,4,3,2,7,6,5,4,3,2].reduce((e,t,r)=>e+t*(n[r]??0),0)%11,i=r===0?0:11-r,a=r===0?1:r===1?0:12-r;return n[10]===i||t===24&&n[10]===a}}],oa={CL001:`The media type of an attached file must be one Peppol allows (PDF, PNG, JPEG, CSV, XLSX, ODS).`,CL002:`The reason code of a discount must be on the Peppol list (a part of UNCL 5189).`,CL003:`The reason code of a charge must be on the list (UNCL 7161).`,CL006:`The code that says when VAT becomes due (InvoicePeriod/DescriptionCode) must be 3, 35 or 432.`,CL007:`Every amount needs a currency code from ISO 4217 (the currencyID attribute).`,CL008:`The scheme of an electronic address must be on the Peppol list of address schemes.`};function sa(e){let t=/* @__PURE__ */ new Map;return n=>(t.has(n)||t.set(n,e(n)),t.get(n))}let ca=e=>{let{report:n}=e,r=sa(e=>{let t=new Set(u(e,`cbc:ChargeIndicator`).map(e=>e.text));return t.has(`false`)?[`CL002`,ur]:t.has(`true`)?[`CL003`,dr]:null}),i=sa(e=>{let t=u(e,`cac:TaxScheme`).flatMap(e=>u(e,`cbc:ID`));return t.length===1&&m(t[0]?.text??``)===`VAT`});for(let a of y(e.root)){if(a.ns!==t.cbc)continue;let e=a.attrs,o=a.parent;if(b(a,`EmbeddedDocumentBinaryObject`)&&`mimeCode`in e)ai.has(e.mimeCode??``)||n(`PEPPOL-EN16931-CL001`,a,`"${e.mimeCode}" is not on the list`);else if(b(a,`AllowanceChargeReasonCode`)&&o&&x(o,`AllowanceCharge`)){let e=r(o);e&&!e[1].has(m(a.text))&&n(`PEPPOL-EN16931-${e[0]}`,a,`"${m(a.text)}" is not on the list`)}else b(a,`DescriptionCode`)&&x(o,`InvoicePeriod`)?rr.has(m(a.text))||n(`PEPPOL-EN16931-CL006`,a,`"${m(a.text)}" is not on the list`):ci.has(a.name)?nr.has(e.currencyID??``)||n(`PEPPOL-EN16931-CL007`,a,`currencyID`in e?`"${e.currencyID}" is not on the list`:`no currencyID`):b(a,`EndpointID`)&&`schemeID`in e&&(ii.has(e.schemeID??``)||n(`PEPPOL-EN16931-CL008`,a,`"${e.schemeID}" is not on the list`));let s=b(a,`EndpointID`),c=s||b(a,`CompanyID`)||b(a,`ID`)&&x(o,`PartyIdentification`),l=m(a.text),u=b(a,`CompanyID`)&&o!==null&&x(o,`PartyTaxScheme`)&&i(o),d=aa.find(t=>t.scheme===void 0?u&&(t.vatPrefix===`NL`?l:l.toUpperCase()).startsWith(t.vatPrefix??``):e.schemeID===t.scheme&&(t.endpointOnly?s:c));d&&!d.ok(l,a.text)&&n(`PEPPOL-COMMON-${d.rule}`,a,`"${l}"`)}},Z=`cac:AccountingSupplierParty/cac:Party`,la=`cac:AccountingCustomerParty/cac:Party`,ua=[[`01`,`cac:ContractDocumentReference/cbc:ID`],[`02`,`cac:ReceiptDocumentReference/cbc:ID`],[`03`,`cac:DespatchDocumentReference/cbc:ID`],[`05`,`cac:PaymentTerms/cbc:Note`],[`08`,`cac:InvoicePeriod`],[`09`,`${Z}/cac:PartyLegalEntity/cbc:RegistrationName`],[`10`,`${Z}/cac:PartyName/cbc:Name`],[`11`,`${Z}/cac:PartyLegalEntity/cbc:CompanyID`],[`14`,`${Z}/cac:PartyLegalEntity/cbc:CompanyLegalForm`],[`15`,`${la}/cac:PartyLegalEntity/cbc:RegistrationName`],[`16`,`${la}/cac:PartyIdentification/cbc:ID`],[`17`,`${la}/cac:PartyLegalEntity/cbc:CompanyID`],[`24`,`cac:Delivery`],[`39`,`cac:ProjectReference/cbc:ID`],[`40`,`${la}/cac:PartyName/cbc:Name`],[`45`,`cac:PaymentMeans/cbc:PaymentDueDate`],[`49`,`cac:InvoicePeriod/cbc:DescriptionCode`],[`54`,`cac:PaymentMeans/cac:CardAccount`],[`55`,`cac:PaymentMeans/cac:PaymentMandate`],[`56`,`cac:OriginatorDocumentReference/cbc:ID`]],da={InvoiceLine:[[`34`,`cbc:Note`],[`35`,`cac:OrderLineReference/cbc:LineID`],[`36`,`cac:InvoicePeriod`],[`37`,`cac:Price/cac:AllowanceCharge/cbc:Amount`],[`50`,`cac:Item/cbc:Description`],[`52`,`cac:DocumentReference`]],PaymentMeans:[[`26`,`cbc:PaymentID`],[`27`,`cbc:PaymentMeansCode`],[`28`,`cac:PaymentMandate/cbc:ID`]],TaxRepresentativeParty:[[`22`,`cac:PartyName/cbc:Name`],[`23`,`cac:PartyTaxScheme/cbc:CompanyID`]],TaxSubtotal:[[`32`,`cac:TaxCategory/cbc:TaxExemptionReason`]],AdditionalDocumentReference:[[`33`,`cbc:DocumentDescription`]],BillingReference:[[`06`,`cac:InvoiceDocumentReference`]]},eo=e=>e.replace(/c[ab]c:/g,``),to={...Object.fromEntries(ua.map(([e,t])=>[`UBL-SR-${e}`,`${eo(t)} may occur only once in the document.`])),...Object.fromEntries(Object.entries(da).flatMap(([e,t])=>t.map(([t,n])=>[`UBL-SR-${t}`,`${eo(n)} may occur only once in ${e===`InvoiceLine`?`an invoice line`:`one ${e}`}.`]))),"UBL-SR-04":`Only one invoiced object identifier (an additional document reference with type code 130) is allowed.`,"UBL-SR-07":`A billing reference needs the number of the preceding invoice (InvoiceDocumentReference/ID).`,"UBL-SR-12":`The seller may have only one VAT identifier.`,"UBL-SR-13":`The seller may have only one tax registration identifier that is not a VAT identifier.`,"UBL-SR-18":`The buyer may have only one VAT identifier.`,"UBL-SR-19":`The payee needs exactly one name, and it must differ from the name of the seller.`,"UBL-SR-20":`The payee may have only one identifier (besides a SEPA creditor identifier), and the payee name must be given and differ from the name of the seller.`,"UBL-SR-21":`The payee may have only one legal registration identifier, and the payee name must be given and differ from the name of the seller.`,"UBL-SR-25":`A delivery party needs exactly one name.`,"UBL-SR-29":`Only one SEPA creditor identifier is allowed in the document.`,"UBL-SR-30":`A discount may have only one reason text.`,"UBL-SR-31":`A charge may have only one reason text.`,"UBL-SR-42":`The seller may have at most two tax registrations (PartyTaxScheme).`,"UBL-SR-43":`An additional document reference may carry a scheme identifier only when it is the invoiced object (type code 130), and a type code only when it is 130 (or 50 in a credit note).`,"UBL-SR-44":`All payment references (PaymentID) in the document must be the same.`,"UBL-SR-46":`The text for the payment means may be given only once.`,"UBL-SR-47":`All payment means in the document must have the same code.`,"UBL-SR-48":`An invoice line needs exactly one VAT category (Item/ClassifiedTaxCategory).`,"UBL-SR-51":`An address may have only one third address line (AddressLine).`,"UBL-SR-53":`A tax registration (PartyTaxScheme) needs both the identifier (CompanyID) and the scheme (TaxScheme/ID).`,"UBL-SR-57":`Seller, buyer, payee and tax representative may each have only one legal entity block (PartyLegalEntity).`,"UBL-SR-58":`A bank branch block (FinancialInstitutionBranch) needs exactly one identifier.`,"UBL-DT-01":`An amount may have at most two decimals (prices are the exception).`,"UBL-DT-06":`An attached file needs its media type (the mimeCode attribute).`,"UBL-DT-07":`An attached file needs its file name (the filename attribute).`,"UBL-CR-666":`The invoiced object reference (type code 130) must not carry an attachment.`,"UBL-CR-673":`The invoiced object reference (type code 130) must not carry a description.`},Q=e=>e.map(e=>e.text),no=e=>u(e,`cac:TaxScheme`).map(e=>(u(e,`cbc:ID`)[0]?.text??``).toUpperCase()),ro=e=>{let{root:n,report:r}=e,i=(e,t,n,i=d(t,n).length,a=1)=>{i>a&&r(`UBL-SR-${e}`,t,`${eo(n)} occurs ${i} times`)};for(let[e,t]of ua)i(e,n,t);i(`04`,n,`AdditionalDocumentReference[130]/ID`,u(n,`cac:AdditionalDocumentReference`).filter(e=>Q(u(e,`cbc:DocumentTypeCode`)).includes(`130`)).flatMap(e=>u(e,`cbc:ID`)).length);let a=(e,t)=>d(n,`${e}/cac:PartyTaxScheme`).filter(e=>no(e).some(e=>e===`VAT`===t)).flatMap(e=>u(e,`cbc:CompanyID`)).length;i(`12`,n,`seller VAT identifier`,a(Z,!0)),i(`13`,n,`seller tax registration identifier`,a(Z,!1)),i(`18`,n,`buyer VAT identifier`,a(la,!0)),i(`29`,n,`SEPA creditor identifier`,v(n,`cac:PartyIdentification`).flatMap(e=>u(e,`cbc:ID`)).filter(e=>(e.attrs.schemeID??``).toUpperCase()===`SEPA`).length),i(`44`,n,`different PaymentID`,new Set(Q(v(n,`cbc:PaymentID`))).size),i(`46`,n,`PaymentMeansCode/@name`,d(n,`cac:PaymentMeans/cbc:PaymentMeansCode`).filter(e=>`name`in e.attrs).length),i(`47`,n,`different PaymentMeansCode`,new Set(Q(v(n,`cbc:PaymentMeansCode`))).size);let o=[Z,la,`cac:PayeeParty`,`cac:TaxRepresentativeParty`].map(e=>d(n,`${e}/cac:PartyLegalEntity`).length);i(`57`,n,`PartyLegalEntity of one party`,Math.max(...o));let s=e=>v(n,`cac:AdditionalDocumentReference`).some(t=>Q(u(t,`cbc:DocumentTypeCode`)).includes(`130`)&&p(t,e));s(`cac:Attachment`)&&r(`UBL-CR-666`,n),s(`cbc:DocumentDescription`)&&r(`UBL-CR-673`,n);let c=new Set(Q(d(n,`${Z}/cac:PartyLegalEntity/cbc:RegistrationName`))),l=/* @__PURE__ */ new Map,f=e=>{for(let n=e.parent;n;n=n.parent){if(n.ns!==t.cac||n.name!==`Price`)continue;let e=l.get(n);if(e===void 0&&l.set(n,e=p(n,`cac:AllowanceCharge`)),e)return!0}return!1};for(let a of y(n)){if(a.name.endsWith(`Amount`)&&!a.name.endsWith(`PriceAmount`)&&a.children.length===0){let e=a.text.indexOf(`.`);e>=0&&a.text.length-e-1>2&&!f(a)&&r(`UBL-DT-01`,a,`"${a.text.trim()}"`)}if(a.name.endsWith(`BinaryObject`)&&(`mimeCode`in a.attrs||r(`UBL-DT-06`,a),`filename`in a.attrs||r(`UBL-DT-07`,a)),a.ns===t.cac){for(let[e,t]of da[a.name===`CreditNoteLine`?`InvoiceLine`:a.name]??[])i(e,a,t);switch(a.name){case`InvoiceLine`:case`CreditNoteLine`:{let e=d(a,`cac:Item/cac:ClassifiedTaxCategory`).length;e!==1&&r(`UBL-SR-48`,a,`${e} VAT categories`);break}case`PostalAddress`:case`Address`:i(`51`,a,`cac:AddressLine`);break;case`Party`:a.parent?.ns===t.cac&&a.parent.name===`AccountingSupplierParty`&&i(`42`,a,`cac:PartyTaxScheme`,u(a,`cac:PartyTaxScheme`).length,2);break;case`PartyTaxScheme`:p(a,`cac:TaxScheme/cbc:ID`)&&p(a,`cbc:CompanyID`)||r(`UBL-SR-53`,a);break;case`AdditionalDocumentReference`:{let t=Q(u(a,`cbc:DocumentTypeCode`));t.includes(`130`)||e.credit&&t.includes(`50`)||t.length===0&&!u(a,`cbc:ID`).some(e=>`schemeID`in e.attrs)||r(`UBL-SR-43`,a);break}case`Delivery`:p(a,`cac:DeliveryParty`)&&d(a,`cac:DeliveryParty/cac:PartyName/cbc:Name`).length!==1&&r(`UBL-SR-25`,a);break;case`AllowanceCharge`:{let e=H(a);e&&i(e===`allowance`?`30`:`31`,a,`cbc:AllowanceChargeReason`);break}case`PayeeParty`:{let e=Q(d(a,`cac:PartyName/cbc:Name`)),t=e.some(e=>c.size>1||c.size===1&&!c.has(e)),n=d(a,`cac:PartyIdentification/cbc:ID`).filter(e=>(e.attrs.schemeID??``).toUpperCase()!==`SEPA`).length;(e.length>1||!t)&&r(`UBL-SR-19`,a),(n>1||!t)&&r(`UBL-SR-20`,a),(d(a,`cac:PartyLegalEntity/cbc:CompanyID`).length>1||!t)&&r(`UBL-SR-21`,a);break}case`PaymentMeans`:p(a,`cac:PayeeFinancialAccount/cac:FinancialInstitutionBranch`)&&d(a,`cac:PayeeFinancialAccount/cac:FinancialInstitutionBranch/cbc:ID`).length!==1&&r(`UBL-SR-58`,a);break;case`BillingReference`:p(a,`cac:InvoiceDocumentReference/cbc:ID`)||r(`UBL-SR-07`,a)}}}},io=[{id:`S`,code:`S`,rate:`positive`,ids:`seller`,reason:`forbidden`},{id:`Z`,code:`Z`,rate:`zero`,ids:`seller`,reason:`forbidden`},{id:`E`,code:`E`,rate:`zero`,ids:`seller`,reason:`required`},{id:`AE`,code:`AE`,rate:`zero`,ids:`seller-and-buyer`,reason:`required`},{id:`IC`,code:`K`,rate:`zero`,ids:`seller-and-buyer-vat`,reason:`required`},{id:`G`,code:`G`,rate:`zero`,ids:`seller-vat`,reason:`required`},{id:`O`,code:`O`,rate:`absent`,ids:`none`,reason:`required`}],ao=e=>t=>_(t,`cbc:ID`)===e,oo=e=>{for(let t of io)so(e,t)};function so(e,t){let{root:n,report:r}=e,i=e=>`BR-${t.id}-${String(e).padStart(2,`0`)}`,a=ao(t.code),o=v(n,`cac:ClassifiedTaxCategory`).filter(a),s=ue(n,`allowance`).flatMap(e=>u(e,`cac:TaxCategory`)).filter(a),c=ue(n,`charge`).flatMap(e=>u(e,`cac:TaxCategory`)).filter(a),l=d(n,`cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory`).filter(a),m=l.filter(z);if(t.id===`S`){let e=v(n,`cac:AllowanceCharge`).flatMap(e=>u(e,`cac:TaxCategory`)).filter(a).length+o.length;e>0!=l.length>0&&r(i(1),f(n,`cac:TaxTotal`)??n,e>0?`used, but missing from the VAT breakdown`:`in the VAT breakdown, but not used by any line, allowance or charge`)}else(v(n,`cac:TaxCategory`).filter(z).some(a)||o.filter(z).length>0)&&m.length!==1&&r(i(1),f(n,`cac:TaxTotal`)??n,`${m.length} breakdown rows for category ${t.code}, expected exactly 1`);let h=p(n,`cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/cbc:CompanyID`),y=e=>d(n,e).some(e=>z(e)&&p(e,`cbc:CompanyID`)),b=y(`cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme`),x=y(`cac:TaxRepresentativeParty/cac:PartyTaxScheme`),S=y(`cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme`),C=p(n,`cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity/cbc:CompanyID`),w;switch(t.ids){case`seller`:w=h||x;break;case`seller-vat`:w=b||x;break;case`seller-and-buyer`:w=(h||x)&&(S||C);break;case`seller-and-buyer-vat`:w=(b||x)&&S;break;case`none`:w=!b&&!x&&!S}if(t.id===`S`&&w&&o.length>0&&!o.some(z)&&r(i(2),o[0],`the line category has no VAT scheme`),!w){let e=e=>(t.id===`O`?U(n,e):ue(n,e)).flatMap(e=>u(e,`cac:TaxCategory`)).filter(a).filter(z),s=[[2,t.id===`S`?o:o.filter(z)],[3,e(`allowance`)],[4,e(`charge`)]];for(let[e,t]of s){let n=t[0];n&&r(i(e),n)}}let T=e=>{let n=f(e,`cbc:Percent`);if(t.rate===`absent`)return n===void 0;let r=B(n);return r?t.rate===`positive`?r.v>0n:r.v===0n:!1},E=e=>{let t=f(e,`cbc:Percent`);return t?`rate ${g(t)}`:`no rate given`},ee=[...d(et(n),`cac:Item/cac:ClassifiedTaxCategory`)].filter(a).filter(z);for(let e of ee)T(e)||r(i(5),e,E(e));for(let e of s.filter(z))T(e)||r(i(6),e,E(e));for(let e of c.filter(z))T(e)||r(i(7),e,E(e));let k=et(n),A=e=>d(e,`cac:Item/cac:ClassifiedTaxCategory`).filter(a),te=e=>{let t=!1,n;return()=>(t||=(n=e(),!0),n)},ne=()=>({lines:0,used:!1,plus:D,charges:D,allowances:D}),re=(e,t)=>e&&t?M(e,t):null,ae=te(()=>{let e=/* @__PURE__ */ new Map,t=t=>{let n=e.get(t);return n||e.set(t,n=ne()),n},r=e=>{let t=/* @__PURE__ */ new Set;for(let n of e){let e=V(n,`cbc:Percent`);e&&t.add(ie(e))}return t},i=e=>r(u(e,`cac:TaxCategory`).filter(a));for(let e of k){let n=r(A(e));if(n.size===0)continue;let i=W(u(e,`cbc:LineExtensionAmount`));for(let e of n){let n=t(e);n.lines+=1,n.plus=re(n.plus,i)}}for(let e of v(n,`cac:AllowanceCharge`))for(let n of i(e))t(n).used=!0;for(let[e,r]of[[`charge`,`charges`],[`allowance`,`allowances`]])for(let a of U(n,e)){let e=i(a);if(e.size===0)continue;let n=W(u(a,`cbc:Amount`));for(let i of e){let e=t(i);e[r]=re(e[r],n)}}return e}),oe=te(()=>v(n,`cac:InvoiceLine`).length+v(n,`cac:CreditNoteLine`).length>0),se=te(()=>{let e=e=>u(e,`cac:TaxCategory`).some(a);return[W(d(k.filter(e=>A(e).length>0),`cbc:LineExtensionAmount`)),W(d(U(n,`charge`).filter(e),`cbc:Amount`)),W(d(U(n,`allowance`).filter(e),`cbc:Amount`))]});for(let e of m){let n=e.parent,a=V(n,`cbc:TaxableAmount`),o=V(n,`cbc:TaxAmount`),s=f(n,`cbc:TaxableAmount`)??n,c=f(n,`cbc:TaxAmount`)??n,l=!p(n,`cbc:TaxableAmount`),d=!p(n,`cbc:TaxAmount`);if(t.id===`S`){let t=u(e,`cbc:Percent`);(t.length===0||l||d)&&r(i(9),n,`the VAT amount, the taxable amount or the rate is missing`);for(let e of t){let t=B(e);if(!t)continue;if(l){r(i(8),n,`the taxable amount is missing`);continue}if(!a)continue;let u=ae().get(ie(t))??ne(),d=u.lines>0||u.used,{plus:f,charges:p,allowances:m}=u;if(!f||!p||!m)continue;let h=N(M(f,p),m);if(d?I(F(N(a,h)),O)>=0&&r(i(8),s,`stated ${G(a)}, lines + charges - allowances at ${g(e)}% give ${G(h)}`):r(i(8),s,`no line, allowance or charge uses the rate ${g(e)}%`),o){let n=R(P(F(a),P(t,j(`0.01`))),2);I(F(N(F(o),n)),O)>=0&&r(i(9),c,`stated ${G(o)}, expected ${G(a)} x ${g(e)}% = ${G(n)}`)}}}else{if(l||!oe())r(i(8),n,l?`the taxable amount is missing`:`there are no lines`);else if(a&&k.length>0){let[e,n,o]=se();if(e&&n&&o){let c=N(M(e,n),o);L(a,c)||r(i(8),s,`stated ${G(a)}, lines + charges - allowances in category ${t.code} give ${G(c)}`)}}d?r(i(9),n,`the VAT amount is missing`):o&&o.v!==0n&&r(i(9),c,`the VAT amount is ${G(o)}, expected 0.00`)}let m=p(e,`cbc:TaxExemptionReason`)||p(e,`cbc:TaxExemptionReasonCode`);t.reason===`forbidden`&&m&&r(i(10),e,`an exemption reason is given`),t.reason===`required`&&!m&&r(i(10),e,`no exemption reason text or code`)}if(t.id===`IC`&&m.length>0){let e=_(n,`cac:Delivery/cbc:ActualDeliveryDate`).length>1,t=u(n,`cac:InvoicePeriod`).some(e=>e.children.length>0);!e&&!t&&r(i(11),n),_(n,`cac:Delivery/cac:DeliveryLocation/cac:Address/cac:Country/cbc:IdentificationCode`).length<=1&&r(i(12),f(n,`cac:Delivery`)??n)}if(t.id===`O`&&m.length>0){let e=e=>z(e)&&_(e,`cbc:ID`)!==`O`,t=[[11,d(n,`cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory`).filter(e)],[12,v(n,`cac:ClassifiedTaxCategory`).filter(e)],[13,ue(n,`allowance`).flatMap(e=>u(e,`cac:TaxCategory`)).filter(e)],[14,ue(n,`charge`).flatMap(e=>u(e,`cac:TaxCategory`)).filter(e)]];for(let[e,n]of t){let t=n[0];t&&r(i(e),t,`category ${_(t,`cbc:ID`)}`)}}}let co={S:`Standard rated`,Z:`Zero rated`,E:`Exempt from VAT`,AE:`Reverse charge`,IC:`Intra-community supply`,G:`Export outside the EU`,O:`Not subject to VAT`},$={"BR-01":`The invoice needs a specification identifier (BT-24, CustomizationID).`,"BR-02":`The invoice needs an invoice number (BT-1).`,"BR-03":`The invoice needs an issue date (BT-2).`,"BR-04":`The invoice needs an invoice type code (BT-3).`,"BR-05":`The invoice needs a currency code (BT-5).`,"BR-06":`The seller\'s name is missing (BT-27, PartyLegalEntity/RegistrationName).`,"BR-07":`The buyer\'s name is missing (BT-44, PartyLegalEntity/RegistrationName).`,"BR-08":`The seller\'s postal address is missing (BG-5).`,"BR-09":`The seller\'s postal address needs a country code (BT-40).`,"BR-10":`The buyer\'s postal address is missing (BG-8).`,"BR-11":`The buyer\'s postal address needs a country code (BT-55).`,"BR-12":`The totals need the sum of line net amounts (BT-106, LineExtensionAmount).`,"BR-13":`The totals need the total without VAT (BT-109, TaxExclusiveAmount).`,"BR-14":`The totals need the total with VAT (BT-112, TaxInclusiveAmount).`,"BR-15":`The totals need the amount due for payment (BT-115, PayableAmount).`,"BR-16":`The invoice needs at least one line (BG-25).`,"BR-17":`A payee who is not the seller needs a name of its own (BT-59).`,"BR-18":`The seller\'s tax representative needs a name (BT-62).`,"BR-19":`The seller\'s tax representative needs a postal address (BG-12).`,"BR-20":`The tax representative\'s postal address needs a country code (BT-69).`,"BR-21":`Every line needs an identifier (BT-126).`,"BR-22":`Every line needs a quantity (BT-129).`,"BR-23":`Every line quantity needs a unit of measure code (BT-130).`,"BR-24":`Every line needs a net amount (BT-131).`,"BR-25":`Every line needs an item name (BT-153).`,"BR-26":`Every line needs an item net price (BT-146).`,"BR-27":`The item net price must not be negative (BT-146).`,"BR-28":`The item gross price must not be negative (BT-148).`,"BR-29":`The invoicing period must not end before it starts (BT-73, BT-74).`,"BR-30":`A line period must not end before it starts (BT-134, BT-135).`,"BR-31":`A document-level allowance needs an amount (BT-92).`,"BR-32":`A document-level allowance needs a VAT category code (BT-95).`,"BR-33":`A document-level allowance needs a reason or a reason code (BT-97, BT-98).`,"BR-36":`A document-level charge needs an amount (BT-99).`,"BR-37":`A document-level charge needs a VAT category code (BT-102).`,"BR-38":`A document-level charge needs a reason or a reason code (BT-104, BT-105).`,"BR-41":`A line allowance needs an amount (BT-136).`,"BR-42":`A line allowance needs a reason or a reason code (BT-139, BT-140).`,"BR-43":`A line charge needs an amount (BT-141).`,"BR-44":`A line charge needs a reason or a reason code (BT-144, BT-145).`,"BR-45":`Every VAT breakdown row needs a taxable amount (BT-116).`,"BR-46":`Every VAT breakdown row needs a tax amount (BT-117).`,"BR-47":`Every VAT breakdown row needs a VAT category code (BT-118).`,"BR-48":`Every VAT breakdown row needs a VAT rate (BT-119), unless the invoice is not subject to VAT.`,"BR-49":`Payment instructions need a payment means type code (BT-81).`,"BR-50":`A bank account for a credit transfer needs its identifier, usually the IBAN (BT-84).`,"BR-51":`A payment card number must be shortened to at most 10 characters (BT-87).`,"BR-52":`Every supporting document needs a reference (BT-122).`,"BR-53":`When a VAT accounting currency is given (BT-6), the VAT total in that currency is needed too (BT-111).`,"BR-54":`An item attribute needs both a name and a value (BT-160, BT-161).`,"BR-55":`A reference to an earlier invoice needs that invoice\'s number (BT-25).`,"BR-56":`The seller\'s tax representative needs a VAT identifier (BT-63).`,"BR-57":`A deliver-to address needs a country code (BT-80).`,"BR-61":`Payment by credit transfer (code 30 or 58) needs the account identifier (BT-84).`,"BR-62":`The seller\'s electronic address needs a scheme identifier (BT-34).`,"BR-63":`The buyer\'s electronic address needs a scheme identifier (BT-49).`,"BR-64":`An item standard identifier needs a scheme identifier (BT-157).`,"BR-65":`An item classification code needs a scheme identifier (BT-158).`,"BR-CO-03":`Give the VAT point date (BT-7) or the VAT point date code (BT-8), not both.`,"BR-CO-04":`Every line needs a VAT category code (BT-151).`,"BR-CO-09":`A VAT identifier must start with a country prefix such as LV (BT-31, BT-48, BT-63).`,"BR-CO-10":`The sum of line net amounts in the totals (BT-106) must equal the line net amounts added up (BT-131).`,"BR-CO-11":`The allowance total (BT-107) must equal the document-level allowances added up (BT-92).`,"BR-CO-12":`The charge total (BT-108) must equal the document-level charges added up (BT-99).`,"BR-CO-13":`The total without VAT (BT-109) must equal the line total minus allowances plus charges.`,"BR-CO-14":`The VAT total (BT-110) must equal the VAT breakdown rows added up (BT-117).`,"BR-CO-15":`The total with VAT (BT-112) must equal the total without VAT (BT-109) plus the VAT total (BT-110).`,"BR-CO-16":`The amount due (BT-115) must equal the total with VAT minus the paid amount plus the rounding amount.`,"BR-CO-17":`In a VAT breakdown row the tax amount (BT-117) must equal the taxable amount times the rate.`,"BR-CO-18":`The invoice needs at least one VAT breakdown row (BG-23).`,"BR-CO-19":`An invoicing period needs a start date, an end date or both (BT-73, BT-74).`,"BR-CO-20":`A line period needs a start date, an end date or both (BT-134, BT-135).`,"BR-CO-21":`A document-level allowance needs a reason, a reason code or both (BT-97, BT-98).`,"BR-CO-22":`A document-level charge needs a reason, a reason code or both (BT-104, BT-105).`,"BR-CO-23":`A line allowance needs a reason, a reason code or both (BT-139, BT-140).`,"BR-CO-24":`A line charge needs a reason, a reason code or both (BT-144, BT-145).`,"BR-CO-26":`The seller needs at least one identifier: seller identifier (BT-29), legal registration (BT-30) or VAT identifier (BT-31).`,"BR-CL-01":`The document type code must come from UNTDID 1001 (BT-3).`,"BR-CL-03":`Every amount needs a currencyID from ISO 4217.`,"BR-CL-04":`The invoice currency code must come from ISO 4217 (BT-5).`,"BR-CL-05":`The VAT accounting currency code must come from ISO 4217 (BT-6).`,"BR-CL-08":`When a note carries a three-character subject code between two # signs, the code must come from UNTDID 4451 (BT-21).`,"BR-CL-06":`The VAT point date code must come from UNTDID 2005 (BT-8).`,"BR-CL-07":`The scheme of an invoiced object identifier must come from UNTDID 1153 (BT-18).`,"BR-CL-10":`The scheme of a party identifier must come from the ISO 6523 ICD list.`,"BR-CL-11":`The scheme of a legal registration identifier must come from the ISO 6523 ICD list.`,"BR-CL-13":`The scheme of an item classification must come from UNTDID 7143 (BT-158).`,"BR-CL-14":`A country code must come from ISO 3166-1.`,"BR-CL-15":`The item country of origin must come from ISO 3166-1 (BT-159).`,"BR-CL-16":`The payment means code must come from UNTDID 4461 (BT-81).`,"BR-CL-17":`The VAT category code must be one of S, Z, E, AE, K, G, O, L, M or B.`,"BR-CL-18":`The VAT category code of a line must be one of S, Z, E, AE, K, G, O, L, M or B (BT-151).`,"BR-CL-19":`An allowance reason code must come from UNTDID 5189.`,"BR-CL-20":`A charge reason code must come from UNTDID 7161.`,"BR-CL-21":`The scheme of an item standard identifier must come from the ISO 6523 ICD list (BT-157).`,"BR-CL-22":`A VAT exemption reason code must come from the VATEX list (BT-121).`,"BR-CL-23":`A unit of measure code must come from UN/ECE Recommendation 20 or 21.`,"BR-CL-24":`An attached file must have one of the allowed MIME types.`,"BR-CL-25":`The scheme of an electronic address must come from the EAS list (BT-34, BT-49).`,"BR-CL-26":`The scheme of a delivery location identifier must come from the ISO 6523 ICD list (BT-71).`};for(let[e,t]of Object.entries({"01":`A document-level allowance amount (BT-92)`,"02":`A document-level allowance base amount (BT-93)`,"05":`A document-level charge amount (BT-99)`,"06":`A document-level charge base amount (BT-100)`,"09":`The sum of line net amounts (BT-106)`,10:`The allowance total (BT-107)`,11:`The charge total (BT-108)`,12:`The total without VAT (BT-109)`,13:`The VAT total (BT-110)`,14:`The total with VAT (BT-112)`,15:`The VAT total in the accounting currency (BT-111)`,16:`The paid amount (BT-113)`,17:`The rounding amount (BT-114)`,18:`The amount due (BT-115)`,19:`A VAT breakdown taxable amount (BT-116)`,20:`A VAT breakdown tax amount (BT-117)`,23:`A line net amount (BT-131)`,24:`A line allowance amount (BT-136)`,25:`A line allowance base amount (BT-137)`,27:`A line charge amount (BT-141)`,28:`A line charge base amount (BT-142)`}))$[`BR-DEC-${e}`]=`${t} may have at most two decimals.`;let lo={seller:`the seller\'s VAT identifier, tax registration identifier or the tax representative\'s VAT identifier (BT-31, BT-32, BT-63)`,"seller-vat":`the seller\'s VAT identifier or the tax representative\'s VAT identifier (BT-31, BT-63)`,"seller-and-buyer":`the seller\'s VAT identifier (BT-31) and the buyer\'s VAT identifier or legal registration identifier (BT-48, BT-47)`,"seller-and-buyer-vat":`the seller\'s VAT identifier (BT-31) and the buyer\'s VAT identifier (BT-48)`,none:`that no VAT identifier is given for the seller, the tax representative or the buyer`},uo={positive:`greater than zero`,zero:`zero`,absent:`left out`};for(let e of io){let t=`"${co[e.id]}" (${e.code})`,n=t=>`BR-${e.id}-${String(t).padStart(2,`0`)}`;$[n(1)]=e.id===`S`?`VAT category ${t} must appear in the VAT breakdown when a line, allowance or charge uses it, and only then.`:`When VAT category ${t} is used, the VAT breakdown needs exactly one row for it.`;let r=[`An invoice line`,`A document-level allowance`,`A document-level charge`],i=[`a line`,`an allowance`,`a charge`];for(let a=0;a<3;a+=1)$[n(2+a)]=`${r[a]} with VAT category ${t} requires ${lo[e.ids]}.`,$[n(5+a)]=`On ${i[a]} with VAT category ${t} the VAT rate must be ${uo[e.rate]}.`;$[n(8)]=`VAT category ${t}: the taxable amount in the breakdown (BT-116) must equal lines plus charges minus allowances of that category${e.id===`S`?` and rate`:``}.`,$[n(9)]=e.id===`S`?`VAT category ${t}: the tax amount in the breakdown (BT-117) must equal the taxable amount times the rate.`:`VAT category ${t}: the tax amount in the breakdown (BT-117) must be 0.`,$[n(10)]=e.reason===`forbidden`?`A VAT breakdown row for ${t} must not carry an exemption reason (BT-120, BT-121).`:`A VAT breakdown row for ${t} needs an exemption reason text or code (BT-120, BT-121).`}$[`BR-IC-11`]=`An intra-community supply needs the actual delivery date (BT-72) or the invoicing period (BG-14).`,$[`BR-IC-12`]=`An intra-community supply needs the deliver-to country code (BT-80).`,$[`BR-O-11`]=`An invoice with a "Not subject to VAT" breakdown row must not have other VAT categories in the breakdown.`,$[`BR-O-12`]=`An invoice with a "Not subject to VAT" breakdown row must not have lines in other VAT categories.`,$[`BR-O-13`]=`An invoice with a "Not subject to VAT" breakdown row must not have allowances in other VAT categories.`,$[`BR-O-14`]=`An invoice with a "Not subject to VAT" breakdown row must not have charges in other VAT categories.`;let es={R001:`The business process identifier is missing (BT-23, ProfileID).`,R002:`Only one note is allowed at document level (BT-22).`,R003:`A buyer reference (BT-10) or a purchase order reference (BT-13) is required.`,R004:`The specification identifier (BT-24) must start with the Peppol BIS Billing 3.0 value.`,R005:`The VAT accounting currency (BT-6) must differ from the invoice currency (BT-5).`,R007:`The business process identifier (BT-23) is not one that Peppol accepts.`,R008:`The document must not contain empty elements.`,R010:`The buyer\'s electronic address is missing (BT-49, EndpointID).`,R020:`The seller\'s electronic address is missing (BT-34, EndpointID).`,R040:`An allowance or charge amount must equal its base amount times its percentage.`,R041:`An allowance or charge with a percentage needs a base amount.`,R042:`An allowance or charge with a base amount needs a percentage.`,R043:`ChargeIndicator must be exactly \'true\' or \'false\'.`,R044:`A charge at price level is not allowed; only a discount is.`,R046:`The item net price must equal the gross price minus the price discount.`,R051:`Every amount must be in the invoice currency (BT-5); only the VAT total in the accounting currency may differ.`,R053:`Exactly one tax total with a VAT breakdown is allowed.`,R054:`A tax total without a breakdown is allowed only together with a VAT accounting currency, and then exactly once.`,R055:`The VAT totals in the invoice currency and in the accounting currency must have the same sign.`,R061:`Payment by direct debit (code 49 or 59) needs a mandate reference (BT-89).`,R100:`A line may reference only one invoiced object.`,R101:`A document reference on a line must have the type code 130 (invoiced object).`,R110:`A line period must not start before the invoicing period.`,R111:`A line period must not end after the invoicing period.`,R120:`The line net amount must equal quantity times (net price divided by base quantity), plus line charges, minus line allowances.`,R121:`The price base quantity must be greater than zero.`,R130:`The unit of the price base quantity must be the unit of the invoiced quantity.`,F001:`A date must be written as YYYY-MM-DD.`,P0100:`The invoice type code is not one that Peppol BIS Billing allows.`,P0101:`The credit note type code is not one that Peppol BIS Billing allows.`,P0112:`Invoice type codes 326 and 389 need a German seller and buyer; 384 needs both German or both Slovak.`,R080:`A credit note may hold only one project reference (an additional document reference with type code 50).`,P0104:`The exemption reason code VATEX-EU-G belongs to VAT category G (export outside the EU).`,P0105:`The exemption reason code VATEX-EU-O belongs to VAT category O (not subject to VAT).`,P0106:`The exemption reason code VATEX-EU-IC belongs to VAT category K (intra-community supply).`,P0107:`The exemption reason code VATEX-EU-AE belongs to VAT category AE (reverse charge).`,P0108:`The exemption reason code VATEX-EU-D belongs to VAT category E (exempt).`,P0109:`The exemption reason code VATEX-EU-F belongs to VAT category E (exempt).`,P0110:`The exemption reason code VATEX-EU-I belongs to VAT category E (exempt).`,P0111:`The exemption reason code VATEX-EU-J belongs to VAT category E (exempt).`},ts={"IX-XML-01":[`fatal`,`The file is not well-formed XML, so nothing else could be checked.`],"IX-XML-02":[`fatal`,`The file was refused for safety before reading its content.`],"IX-DOC-01":[`fatal`,`The file is not a UBL 2.1 Invoice or CreditNote.`],"IX-STRUCT-01":[`fatal`,`A block that the UBL schema makes mandatory is missing.`],"IX-NUM-01":[`fatal`,`An amount, quantity or rate is not a plain number of at most 40 digits.`],"IX-RUN-01":[`fatal`,`The checker itself failed on this file. Treat the file as not checked.`],"IX-DATE-01":[`warning`,`The due date is earlier than the issue date.`],"IX-VAT-01":[`warning`,`The VAT amount differs from taxable amount times rate by more than rounding can explain. The standard tolerates this; a bookkeeper may not.`],"IX-VAT-02":[`warning`,`The invoice uses VAT category L (Canary Islands), M (Ceuta and Melilla) or B (Italian split payment). The 22 EN 16931 rules for these categories are not checked here.`],"IX-PAY-01":[`warning`,`The account number is written like an IBAN, but its check digits do not fit. A bank would refuse it: ask the seller for the right number.`],"IX-PAY-02":[`warning`,`The files of this seller in this batch do not all name the same bank account. That can be a second account, a mistake or a fraud attempt: confirm the account with the seller, by a phone number you already have, before paying.`],"IX-PAY-03":[`warning`,`This seller asks for payment to a bank account that is not among the ones you confirmed for this seller earlier. Confirm the change with the seller, by a phone number you already have, before paying.`],"IX-PAY-05":[`warning`,`The bank account is one you confirmed, but this invoice carries a name, VAT id or registration number that you did not confirm for that seller. Check who the invoice is really from before paying.`],"IX-PDF-01":[`warning`,`The XML file asks to pay to a bank account that its PDF copy does not show; the PDF shows another. A person reads the PDF and a program pays from the XML: ask the seller which account is right, by a phone number you already have.`],"IX-PDF-02":[`info`,`The amount due of the XML file is not written anywhere in the text of its PDF copy. Compare the two totals by eye.`],"IX-NAME-01":[`warning`,`The seller name has a letter of another alphabet inside a Latin word, or a character that is not drawn. Look-alike and hidden characters are a known way to make a forged name pass for a real one: compare the name with one you know.`],"IX-PAY-04":[`warning`,`The invoice names more than 20 different bank accounts. Only the first 20 are shown here and compared with other files: look at the file itself before paying.`],"IX-DUP-01":[`warning`,`The same seller and invoice number appear more than once in this batch.`],"IX-DUP-02":[`info`,`Another invoice in this batch has the same seller, issue date and amount due under a different number.`],"IX-ORD-01":[`warning`,`More is invoiced than was ordered.`],"IX-ORD-02":[`warning`,`More is invoiced than the delivery notes show as sent.`],"IX-ORD-03":[`warning`,`This costs more than in the order.`],"IX-ORD-04":[`info`,`This costs less than in the order.`],"IX-ORD-05":[`warning`,`The invoice asks for something that the order does not have.`],"IX-ORD-06":[`warning`,`A line cannot be compared with the order or the delivery note: they count in different units or currencies, or a number is missing. Nothing is converted here.`],"IX-ORD-07":[`warning`,`The documents do not say for certain what belongs together, so it was not compared. Pair the lines on the Match screen.`],"IX-ORD-08":[`warning`,`The order this invoice names is with another seller. Ask whoever placed the order before paying.`],"IX-ORD-09":[`warning`,`This invoice alone is within the order or the delivery note, but together with other invoices in this batch more is invoiced than that.`],"IX-ORD-10":[`warning`,`Part of this invoice was not compared: an order or a delivery note it names is not here, or the documents give nothing to compare an amount with.`]};for(let[e,t,n,r]of si){let i=n===``?`the ${t} element`:n;es[`R${e}`]=`Peppol allows exactly one ${r} in ${i}. It is missing or repeated.`}let ns=/* @__PURE__ */ new Set([`BR-51`]),rs=new Map([...Object.entries({...$,...to}).map(([e,t])=>[e,{id:e,source:`EN16931`,severity:ns.has(e)?`warning`:`fatal`,text:t}]),...Object.entries({...es,...oa}).map(([e,t])=>{let n=`PEPPOL-EN16931-${e}`;return[n,{id:n,source:`PEPPOL`,severity:`fatal`,text:t}]}),...aa.map(e=>[`PEPPOL-COMMON-${e.rule}`,{id:`PEPPOL-COMMON-${e.rule}`,source:`PEPPOL`,severity:e.severity,text:e.text}]),...Object.entries(ts).map(([e,[t,n]])=>[e,{id:e,source:`OWN`,severity:t,text:n}])]);function is(e){let t=rs.get(e);if(!t)throw Error(`rule ${e} is not in the catalog`);return t}let as=/* @__PURE__ */ new Set([`Amount`,`BaseAmount`,`PriceAmount`,`TaxAmount`,`TaxableAmount`,`LineExtensionAmount`,`TaxExclusiveAmount`,`TaxInclusiveAmount`,`AllowanceTotalAmount`,`ChargeTotalAmount`,`PrepaidAmount`,`PayableRoundingAmount`,`PayableAmount`]),os=/* @__PURE__ */ new Set([`application/pdf`,`image/png`,`image/jpeg`,`text/csv`,`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,`application/vnd.oasis.opendocument.spreadsheet`]);function ss(e,t){let n=m(t);return!n.includes(` `)&&e.has(n)}let cs=e=>{let{report:n}=e,r=(e,t,r,i)=>{ss(r,i)||n(e,t,`"${m(i)}" is not on the list`)};for(let i of y(e.root)){let a=i.parent;if(i.ns!==t.cbc)continue;let o=i.attrs;if(b(i,`Note`)&&a===e.root&&i.text.includes(`#`)){let e=i.text.slice(i.text.indexOf(`#`)+1).split(`#`,2),t=e.length===2?e[0]??``:``;[...t].length===3&&!` AAA AAB AAC AAD AAE AAF AAG AAI AAJ AAK AAL AAM AAN AAO AAP AAQ AAR AAS AAT AAU AAV AAW AAX AAY AAZ ABA ABB ABC ABD ABE ABF ABG ABH ABI ABJ ABK ABL ABM ABN ABO ABP ABQ ABR ABS ABT ABU ABV ABW ABX ABZ ACA ACB ACC ACD ACE ACF ACG ACH ACI ACJ ACK ACL ACM ACN ACO ACP ACQ ACR ACS ACT ACU ACV ACW ACX ACY ACZ ADA ADB ADC ADD ADE ADF ADG ADH ADI ADJ ADK ADL ADM ADN ADO ADP ADQ ADR ADS ADT ADU ADV ADW ADX ADY ADZ AEA AEB AEC AED AEE AEF AEG AEH AEI AEJ AEK AEL AEM AEN AEO AEP AEQ AER AES AET AEU AEV AEW AEX AEY AEZ AFA AFB AFC AFD AFE AFF AFG AFH AFI AFJ AFK AFL AFM AFN AFO AFP AFQ AFR AFS AFT AFU AFV AFW AFX AFY AFZ AGA AGB AGC AGD AGE AGF AGG AGH AGI AGJ AGK AGL AGM AGN AGO AGP AGQ AGR AGS AGT AGU AGV AGW AGX AGY AGZ AHA AHB AHC AHD AHE AHF AHG AHH AHI AHJ AHK AHL AHM AHN AHO AHP AHQ AHR AHS AHT AHU AHV AHW AHX AHY AHZ AIA AIB AIC AID AIE AIF AIG AIH AII AIJ AIK AIL AIM AIN AIO AIP AIQ AIR AIS AIT AIU AIV AIW AIX AIY AIZ AJA AJB ALC ALD ALE ALF ALG ALH ALI ALJ ALK ALL ALM ALN ALO ALP ALQ ARR ARS AUT AUU AUV AUW AUX AUY AUZ AVA AVB AVC AVD AVE AVF BAG BAH BAI BAJ BAK BAL BAM BAN BAO BAP BAQ BAR BAS BAT BAU BAV BAW BAX BAY BAZ BBA BBB BLC BLD BLE BLF BLG BLH BLI BLJ BLK BLL BLM BLN BLO BLP BLQ BLR BLS BLT BLU BLV BLW BLX BLY BLZ BMA BMB BMC BMD BME BMF BMG BMH CCJ CCK CCL CCM CCN CCO CCI CEX CHG CIP CLP CLR COI CUR CUS DAR DCL DEL DIN DOC DUT EUR FBC GBL GEN GS7 HAN HAZ ICN IIN IMI IND INS INV IRP ITR ITS LAN LIN LOI MCO MDH MKS ORI OSI PAC PAI PAY PKG PKT PMD PMT PRD PRF PRI PUR QIN QQD QUT RAH REG RET REV RQR SAF SIC SIN SLR SPA SPG SPH SPP SPT SRN SSR SUR TCA TDT TRA TRR TXD WHI ZZZ `.includes(t)&&n(`BR-CL-08`,i,`"#${t}#" is not on the list`)}if(b(i,`InvoiceTypeCode`))r(`BR-CL-01`,i,er,i.text);else if(b(i,`CreditNoteTypeCode`))r(`BR-CL-01`,i,tr,i.text);else if(as.has(i.name))r(`BR-CL-03`,i,nr,o.currencyID??``);else if(b(i,`DocumentCurrencyCode`))r(`BR-CL-04`,i,nr,i.text);else if(b(i,`TaxCurrencyCode`))r(`BR-CL-05`,i,nr,i.text);else if(b(i,`DescriptionCode`)&&x(a,`InvoicePeriod`))r(`BR-CL-06`,i,rr,i.text);else if(b(i,`ItemClassificationCode`)&&x(a,`CommodityClassification`)&&`listID`in o)r(`BR-CL-13`,i,or,o.listID??``);else if(b(i,`IdentificationCode`)&&x(a,`Country`))r(`BR-CL-14`,i,sr,i.text);else if(b(i,`IdentificationCode`)&&x(a,`OriginCountry`))r(`BR-CL-15`,i,sr,i.text);else if(b(i,`PaymentMeansCode`)&&x(a,`PaymentMeans`))r(`BR-CL-16`,i,cr,i.text);else if(b(i,`AllowanceChargeReasonCode`)&&a&&x(a,`AllowanceCharge`)){let e=H(a);e===`allowance`&&r(`BR-CL-19`,i,ur,i.text),e===`charge`&&r(`BR-CL-20`,i,dr,i.text)}else if(b(i,`TaxExemptionReasonCode`))r(`BR-CL-22`,i,ei,i.text.toUpperCase());else if((b(i,`InvoicedQuantity`)||b(i,`CreditedQuantity`)||b(i,`BaseQuantity`))&&`unitCode`in o)r(`BR-CL-23`,i,ti,o.unitCode??``);else if(b(i,`EmbeddedDocumentBinaryObject`)&&`mimeCode`in o)os.has(o.mimeCode??``)||n(`BR-CL-24`,i,`"${o.mimeCode}" is not on the list`);else if(b(i,`EndpointID`)&&`schemeID`in o)r(`BR-CL-25`,i,ni,o.schemeID??``);else if(b(i,`CompanyID`)&&x(a,`PartyLegalEntity`)&&`schemeID`in o)r(`BR-CL-11`,i,ar,o.schemeID??``);else if(b(i,`ID`)&&(x(a,`TaxCategory`)||x(a,`ClassifiedTaxCategory`)))r(x(a,`TaxCategory`)?`BR-CL-17`:`BR-CL-18`,i,lr,i.text);else if(b(i,`ID`)&&`schemeID`in o){let e=o.schemeID??``;if(x(a,`PartyIdentification`))(m(e)!==`SEPA`||!S(i,`cac:AccountingSupplierParty`)&&!S(i,`cac:PayeeParty`))&&r(`BR-CL-10`,i,ar,e);else if(x(a,`StandardItemIdentification`))r(`BR-CL-21`,i,ar,e);else if(x(a,`DeliveryLocation`))r(`BR-CL-26`,i,ar,e);else if(a&&(x(a,`AdditionalDocumentReference`)||x(a,`DocumentReference`))){let t=u(a,`cbc:DocumentTypeCode`)[0];t&&t.text===`130`&&r(`BR-CL-07`,i,ir,e)}}}},ls=e=>{let{root:t,report:n}=e,r=(e,r,i=t,a)=>{r||n(e,i,a)},i=e=>p(e,`cbc:AllowanceChargeReason`)||p(e,`cbc:AllowanceChargeReasonCode`),a=e=>u(e,`cac:TaxCategory`).some(e=>z(e)&&p(e,`cbc:ID`));r(`BR-01`,_(t,`cbc:CustomizationID`)!==``),r(`BR-02`,_(t,`cbc:ID`)!==``),r(`BR-03`,_(t,`cbc:IssueDate`)!==``),r(`BR-04`,_(t,`cbc:InvoiceTypeCode`)!==``||_(t,`cbc:CreditNoteTypeCode`)!==``),r(`BR-05`,_(t,`cbc:DocumentCurrencyCode`)!==``);let o=f(t,`cac:AccountingSupplierParty/cac:Party`),s=f(t,`cac:AccountingCustomerParty/cac:Party`);r(`BR-06`,_(t,`cac:AccountingSupplierParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName`)!==``,o),r(`BR-07`,_(t,`cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName`)!==``,s),r(`BR-08`,p(t,`cac:AccountingSupplierParty/cac:Party/cac:PostalAddress`),o),r(`BR-10`,p(t,`cac:AccountingCustomerParty/cac:Party/cac:PostalAddress`),s);for(let e of d(t,`cac:AccountingSupplierParty/cac:Party/cac:PostalAddress`))r(`BR-09`,_(e,`cac:Country/cbc:IdentificationCode`)!==``,e);for(let e of d(t,`cac:AccountingCustomerParty/cac:Party/cac:PostalAddress`))r(`BR-11`,_(e,`cac:Country/cbc:IdentificationCode`)!==``,e);for(let e of u(t,`cac:LegalMonetaryTotal`))r(`BR-12`,p(e,`cbc:LineExtensionAmount`),e),r(`BR-13`,p(e,`cbc:TaxExclusiveAmount`),e),r(`BR-14`,p(e,`cbc:TaxInclusiveAmount`),e),r(`BR-15`,p(e,`cbc:PayableAmount`),e);r(`BR-16`,p(t,`cac:InvoiceLine`)||p(t,`cac:CreditNoteLine`));let c=new Set(o?d(o,`cac:PartyName/cbc:Name`).map(e=>e.text):[]),l=new Set(o?d(o,`cac:PartyIdentification/cbc:ID`).map(e=>e.text):[]),m;for(let e of u(t,`cac:PayeeParty`)){let t=d(e,`cac:PartyName/cbc:Name`),n=d(e,`cac:PartyIdentification/cbc:ID`);r(`BR-17`,t.length>0&&!t.some(e=>c.has(e.text))&&!n.some(e=>l.has(e.text)),e)}for(let e of u(t,`cac:TaxRepresentativeParty`)){r(`BR-18`,_(e,`cac:PartyName/cbc:Name`)!==``,e),r(`BR-19`,p(e,`cac:PostalAddress`),e);for(let t of u(e,`cac:PostalAddress`))r(`BR-20`,_(t,`cac:Country/cbc:IdentificationCode`)!==``,t);r(`BR-56`,u(e,`cac:PartyTaxScheme`).some(e=>z(e)&&p(e,`cbc:CompanyID`)),e)}for(let t of e.lines){r(`BR-21`,_(t,`cbc:ID`)!==``,t);let e=f(t,`cbc:InvoicedQuantity`)??f(t,`cbc:CreditedQuantity`);r(`BR-22`,e!==void 0,t),r(`BR-23`,[...u(t,`cbc:InvoicedQuantity`),...u(t,`cbc:CreditedQuantity`)].some(e=>`unitCode`in e.attrs),e??t),r(`BR-24`,p(t,`cbc:LineExtensionAmount`),t),r(`BR-25`,_(t,`cac:Item/cbc:Name`)!==``,t);let a=f(t,`cac:Price/cbc:PriceAmount`);r(`BR-26`,a!==void 0,t);let o=B(a);a?o&&o.v<0n&&n(`BR-27`,a,`net price ${g(a)}`):n(`BR-27`,t,`no net price`);for(let e of d(t,`cac:Price/cac:AllowanceCharge/cbc:BaseAmount`)){let t=B(e);t&&t.v<0n&&n(`BR-28`,e,`gross price ${g(e)}`)}for(let e of u(t,`cac:InvoicePeriod`))C(`BR-30`,e),r(`BR-CO-20`,p(e,`cbc:StartDate`)||p(e,`cbc:EndDate`),e);for(let e of u(t,`cac:AllowanceCharge`)){let t=H(e);t===`allowance`?(r(`BR-41`,p(e,`cbc:Amount`),e),r(`BR-42`,i(e),e),r(`BR-CO-23`,i(e),e)):t===`charge`&&(r(`BR-43`,p(e,`cbc:Amount`),e),r(`BR-44`,i(e),e),r(`BR-CO-24`,i(e),e))}for(let e of d(t,`cac:Item/cac:StandardItemIdentification/cbc:ID`))r(`BR-64`,`schemeID`in e.attrs,e);for(let e of d(t,`cac:Item/cac:CommodityClassification/cbc:ItemClassificationCode`))r(`BR-65`,`listID`in e.attrs,e)}for(let e of u(t,`cac:InvoicePeriod`))C(`BR-29`,e),r(`BR-CO-19`,p(e,`cbc:StartDate`)||p(e,`cbc:EndDate`)||p(e,`cbc:DescriptionCode`),e);for(let e of U(t,`allowance`))r(`BR-31`,p(e,`cbc:Amount`),e),r(`BR-32`,a(e),e),r(`BR-33`,i(e),e),r(`BR-CO-21`,i(e),e);for(let e of U(t,`charge`))r(`BR-36`,p(e,`cbc:Amount`),e),r(`BR-37`,a(e),e),r(`BR-38`,i(e),e),r(`BR-CO-22`,i(e),e);for(let e of d(t,`cac:TaxTotal/cac:TaxSubtotal`)){let t=u(e,`cac:TaxCategory`).filter(z);r(`BR-45`,p(e,`cbc:TaxableAmount`),e),r(`BR-46`,p(e,`cbc:TaxAmount`),e),r(`BR-47`,t.some(e=>p(e,`cbc:ID`)),e),r(`BR-48`,t.some(e=>p(e,`cbc:Percent`))||t.some(e=>_(e,`cbc:ID`)===`O`),e)}for(let e of u(t,`cac:PaymentMeans`)){let t=_(e,`cbc:PaymentMeansCode`),n=t===`30`||t===`58`;if(r(`BR-49`,p(e,`cbc:PaymentMeansCode`),e),n){r(`BR-61`,p(e,`cac:PayeeFinancialAccount/cbc:ID`),e);for(let t of u(e,`cac:PayeeFinancialAccount`))r(`BR-50`,_(t,`cbc:ID`)!==``,t)}for(let t of d(e,`cac:CardAccount/cbc:PrimaryAccountNumberID`))r(`BR-51`,g(t).length<=10,t,`${g(t).length} characters given`)}for(let e of u(t,`cac:AdditionalDocumentReference`))r(`BR-52`,_(e,`cbc:ID`)!==``,e);for(let e of u(t,`cbc:TaxCurrencyCode`))m??=new Set(v(t,`cac:TaxTotal`).flatMap(e=>u(e,`cbc:TaxAmount`).map(e=>e.attrs.currencyID))),r(`BR-53`,m.has(g(e)),e,`no VAT total in ${g(e)}`);for(let e of v(t,`cac:AdditionalItemProperty`))r(`BR-54`,p(e,`cbc:Name`)&&p(e,`cbc:Value`),e);for(let e of u(t,`cac:BillingReference`))r(`BR-55`,p(e,`cac:InvoiceDocumentReference/cbc:ID`),e);for(let e of d(t,`cac:Delivery/cac:DeliveryLocation/cac:Address`))r(`BR-57`,p(e,`cac:Country/cbc:IdentificationCode`),e);for(let e of d(t,`cac:AccountingSupplierParty/cac:Party/cbc:EndpointID`))r(`BR-62`,`schemeID`in e.attrs,e);for(let e of d(t,`cac:AccountingCustomerParty/cac:Party/cbc:EndpointID`))r(`BR-63`,`schemeID`in e.attrs,e);let h=(e,t)=>{for(let r of t)ce(r.text.trim())>2&&n(e,r,`written as ${g(r)}`)},y=_(t,`cbc:DocumentCurrencyCode`),b=_(t,`cbc:TaxCurrencyCode`),x=v(t,`cac:TaxTotal`).flatMap(e=>u(e,`cbc:TaxAmount`));h(`BR-DEC-01`,d(U(t,`allowance`),`cbc:Amount`)),h(`BR-DEC-02`,d(U(t,`allowance`),`cbc:BaseAmount`)),h(`BR-DEC-05`,d(U(t,`charge`),`cbc:Amount`)),h(`BR-DEC-06`,d(U(t,`charge`),`cbc:BaseAmount`));for(let[e,n]of[[`BR-DEC-09`,`cbc:LineExtensionAmount`],[`BR-DEC-10`,`cbc:AllowanceTotalAmount`],[`BR-DEC-11`,`cbc:ChargeTotalAmount`],[`BR-DEC-12`,`cbc:TaxExclusiveAmount`],[`BR-DEC-14`,`cbc:TaxInclusiveAmount`],[`BR-DEC-16`,`cbc:PrepaidAmount`],[`BR-DEC-17`,`cbc:PayableRoundingAmount`],[`BR-DEC-18`,`cbc:PayableAmount`]])h(e,d(t,`cac:LegalMonetaryTotal/${n}`));y!==``&&h(`BR-DEC-13`,x.filter(e=>e.attrs.currencyID===y)),b!==``&&h(`BR-DEC-15`,x.filter(e=>e.attrs.currencyID===b)),h(`BR-DEC-19`,d(t,`cac:TaxTotal/cac:TaxSubtotal/cbc:TaxableAmount`)),h(`BR-DEC-20`,d(t,`cac:TaxTotal/cac:TaxSubtotal/cbc:TaxAmount`)),h(`BR-DEC-23`,d(e.lines,`cbc:LineExtensionAmount`));let S=t=>e.lines.flatMap(e=>u(e,`cac:AllowanceCharge`).filter(e=>H(e)===t));h(`BR-DEC-24`,d(S(`allowance`),`cbc:Amount`)),h(`BR-DEC-25`,d(S(`allowance`),`cbc:BaseAmount`)),h(`BR-DEC-27`,d(S(`charge`),`cbc:Amount`)),h(`BR-DEC-28`,d(S(`charge`),`cbc:BaseAmount`));function C(e,t){let r=_(t,`cbc:StartDate`),i=_(t,`cbc:EndDate`);K(r)&&K(i)&&i<r&&n(e,t,`starts ${r}, ends ${i}`)}},us=/(Amount|Quantity)$|^(Percent|MultiplierFactorNumeric)$/,ds=e=>e.length>60?`${e.slice(0,40)}… (${e.length} characters)`:e,ec=e=>{let{root:n,report:r}=e;for(let[e,t]of[[`cac:AccountingSupplierParty/cac:Party`,`the seller (AccountingSupplierParty/Party)`],[`cac:AccountingCustomerParty/cac:Party`,`the buyer (AccountingCustomerParty/Party)`],[`cac:LegalMonetaryTotal`,`the totals (LegalMonetaryTotal)`]])p(n,e)||r(`IX-STRUCT-01`,n,`${t} is missing`);for(let e of y(n))e.ns===t.cbc&&us.test(e.name)&&(e.children.length>0?r(`IX-NUM-01`,e,`${e.name} contains other elements`):A(e.text)===null&&r(`IX-NUM-01`,e,`"${ds(g(e))}" in ${e.name}`));let i=y(n).find(e=>e.ns===t.cac&&(e.name===`TaxCategory`||e.name===`ClassifiedTaxCategory`)&&[`L`,`M`,`B`].includes(_(e,`cbc:ID`)));i&&r(`IX-VAT-02`,i,`category ${_(i,`cbc:ID`)}`);let a=/* @__PURE__ */ new Set,o=null;for(let e of d(n,`cac:PaymentMeans/cac:PayeeFinancialAccount/cbc:ID`)){nt(g(e))===`bad`&&r(`IX-PAY-01`,e,`"${ds(g(e))}"`);let t=tt(g(e));t===``||a.has(t)||(a.add(t),a.size===21&&(o=e))}o&&r(`IX-PAY-04`,o,`${a.size} different accounts, ${a.size-20} of them not shown`);let s=/[\\p{Default_Ignorable_Code_Point}\\p{Cf}]/gu,c=/[^\\p{Script=Latin}\\p{Script=Common}\\p{Script=Inherited}]/u;for(let e of[`cac:AccountingSupplierParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName`,`cac:AccountingSupplierParty/cac:Party/cac:PartyName/cbc:Name`])for(let t of d(n,e)){let e=g(t),n=(e.replace(s,``).match(/[\\p{L}\\p{M}]+/gu)??[]).find(e=>/\\p{Script=Latin}/u.test(e)&&c.test(e)||/\\p{Script=Cyrillic}/u.test(e)&&/\\p{Script=Greek}/u.test(e)),i=e.match(s)?.[0];n?r(`IX-NAME-01`,t,`"${ds(n)}"`):i&&r(`IX-NAME-01`,t,`an invisible character, U+${(i.codePointAt(0)??0).toString(16).toUpperCase().padStart(4,`0`)}`)}let l=_(n,`cbc:IssueDate`),m=f(n,`cbc:DueDate`);m&&K(l)&&K(g(m))&&g(m)<l&&r(`IX-DATE-01`,m,`issued ${l}, due ${g(m)}`);let h=et(n),v=e=>{let t=V(e,`cbc:Percent`);return t?`${_(e,`cbc:ID`)} ${ie(t)}`:``},b,x=()=>{if(b)return b;b=/* @__PURE__ */ new Map;let e=e=>{for(let t of new Set(e.map(v)))t!==``&&b?.set(t,(b.get(t)??0)+1)};for(let t of h)e(d(t,`cac:Item/cac:ClassifiedTaxCategory`));for(let t of[...U(n,`allowance`),...U(n,`charge`)])e(u(t,`cac:TaxCategory`));return b};for(let e of d(n,`cac:TaxTotal/cac:TaxSubtotal`)){let t=u(e,`cac:TaxCategory`).filter(z)[0];if(!t)continue;let n=V(t,`cbc:Percent`),i=V(e,`cbc:TaxableAmount`),a=V(e,`cbc:TaxAmount`);if(!n||!i||!a||n.v===0n)continue;let o=x().get(v(t))??0,s=R(P(F(i),P(n,j(`0.01`))),2),c=F(N(F(a),s)),l=tc(j(`0.01`),P(j(`0.005`),{v:BigInt(o),s:0}));I(c,l)>0&&I(c,j(`1`))<0&&r(`IX-VAT-01`,f(e,`cbc:TaxAmount`)??e,`stated ${G(a)}, ${G(i)} x ${_(t,`cbc:Percent`)}% = ${G(s)}; the difference ${se(c,2)} is more than the ${se(R(l,2),2)} that rounding ${o} part(s) separately can explain`)}};function tc(e,t){return I(e,t)>=0?e:t}let nc=/* @__PURE__ */ new Set([`urn:fdc:peppol.eu:2017:poacc:billing:01:1.0`,`urn:peppol:france:billing:regulated`,`urn:peppol:france:billing:non-regulated`,`urn:peppol:bis:billing_with_response`]),rc=new Set(`71 80 82 84 102 218 219 326 331 380 382 383 384 386 388 389 393 395 553 575 623 780 817 870 875 876 877`.split(` `)),ic=new Set(`381 396 81 83 532`.split(` `)),ac=/* @__PURE__ */ new Set([`IssueDate`,`DueDate`,`TaxPointDate`,`StartDate`,`EndDate`,`ActualDeliveryDate`]),oc=/* @__PURE__ */ new Set([`Amount`,`BaseAmount`,`PriceAmount`,`TaxAmount`,`TaxableAmount`,`LineExtensionAmount`,`TaxExclusiveAmount`,`TaxInclusiveAmount`,`AllowanceTotalAmount`,`ChargeTotalAmount`,`PrepaidAmount`,`PayableRoundingAmount`,`PayableAmount`]),sc=j(`0.02`);function cc(e,t,n){return I(F(N(e,t)),n)<=0}let lc={"VATEX-EU-G":[`P0104`,`G`],"VATEX-EU-O":[`P0105`,`O`],"VATEX-EU-IC":[`P0106`,`K`],"VATEX-EU-AE":[`P0107`,`AE`],"VATEX-EU-D":[`P0108`,`E`],"VATEX-EU-F":[`P0109`,`E`],"VATEX-EU-I":[`P0110`,`E`],"VATEX-EU-J":[`P0111`,`E`]},uc=e=>{let t=e.credit?`CreditNote`:`Invoice`;for(let[n,r,i,a]of si)if(r===t)for(let t of i===``?[e.root]:d(e.root,i)){let r=u(t,a).length;r!==1&&e.report(`PEPPOL-EN16931-R${n}`,t,r===0?`${a} is missing`:`${a} appears ${r} times`)}},dc=e=>{if(uc(e),e.credit){let t=u(e.root,`cac:AdditionalDocumentReference`).filter(e=>_(e,`cbc:DocumentTypeCode`)===`50`);t[1]&&e.report(`PEPPOL-EN16931-R080`,t[1],`${t.length} project references`)}for(let t of y(e.root)){if(!x(t,`TaxCategory`))continue;let n=lc[_(t,`cbc:TaxExemptionReasonCode`).toUpperCase()],r=_(t,`cbc:ID`);n&&r!==n[1]&&e.report(`PEPPOL-EN16931-${n[0]}`,f(t,`cbc:ID`)??t,`category "${r}", the reason code needs "${n[1]}"`)}let{root:t,report:n}=e,r=y(t),i=e=>_(t,`${e}/cac:Party/cac:PostalAddress/cac:Country/cbc:IdentificationCode`).toUpperCase(),a=i(`cac:AccountingSupplierParty`),o=i(`cac:AccountingCustomerParty`),s=a===`DE`&&o===`DE`,c=f(t,`cbc:ProfileID`),l=c!==void 0&&nc.has(g(c));c||n(`PEPPOL-EN16931-R001`,t),l||n(`PEPPOL-EN16931-R007`,c??t,c?`"${g(c)}"`:`no business process`);let h=u(t,`cbc:Note`);h.length>1&&!s&&n(`PEPPOL-EN16931-R002`,h[1],`${h.length} notes`),!p(t,`cbc:BuyerReference`)&&!p(t,`cac:OrderReference/cbc:ID`)&&n(`PEPPOL-EN16931-R003`,t);let v=f(t,`cbc:CustomizationID`);{let e=g(v);(!e.startsWith(`urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0`)||e.includes(`::`))&&n(`PEPPOL-EN16931-R004`,v??t,v?`"${e}"`:`no specification identifier`)}for(let e of r){if(e.children.length===0&&m(e.text)===``&&n(`PEPPOL-EN16931-R008`,e),b(e,`InvoiceTypeCode`)){let t=g(e);l&&!rc.has(t)&&n(`PEPPOL-EN16931-P0100`,e,`code ${t}`),t!==`326`&&t!==`389`&&t!==`384`||s||t===`384`&&a===`SK`&&o===`SK`||n(`PEPPOL-EN16931-P0112`,e,`code ${t}`)}b(e,`CreditNoteTypeCode`)&&l&&!ic.has(g(e))&&n(`PEPPOL-EN16931-P0101`,e,`code ${g(e)}`),e.ns.endsWith(`CommonBasicComponents-2`)&&ac.has(e.name)&&(e.text.length===10&&K(e.text)||n(`PEPPOL-EN16931-F001`,e,`"${e.text}"`))}for(let e of d(t,`cac:AccountingCustomerParty/cac:Party`))p(e,`cbc:EndpointID`)||n(`PEPPOL-EN16931-R010`,e);for(let e of d(t,`cac:AccountingSupplierParty/cac:Party`))p(e,`cbc:EndpointID`)||n(`PEPPOL-EN16931-R020`,e);let S=f(t,`cbc:DocumentCurrencyCode`);{let e=S?.text;for(let t of r)t.ns.endsWith(`CommonBasicComponents-2`)&&oc.has(t.name)&&(t.name!==`TaxAmount`||!x(t.parent,`TaxTotal`)||p(t.parent,`cac:TaxSubtotal`))&&(e===void 0||t.attrs.currencyID!==e)&&n(`PEPPOL-EN16931-R051`,t,`currencyID "${t.attrs.currencyID??``}", invoice currency ${e===void 0?`missing`:`"${e}"`}`)}let C=u(t,`cac:TaxTotal`),w=C.filter(e=>p(e,`cac:TaxSubtotal`)),T=C.filter(e=>!p(e,`cac:TaxSubtotal`)),E=f(t,`cbc:TaxCurrencyCode`);if(w.length!==1&&n(`PEPPOL-EN16931-R053`,w[1]??t,`${w.length} tax totals with a breakdown`),T.length!==+!!E&&n(`PEPPOL-EN16931-R054`,T[0]??t,`${T.length} tax totals without a breakdown`),E){let e=e=>d(t,`cac:TaxTotal/cbc:TaxAmount`).find(t=>t.attrs.currencyID===e),r=e(g(E)),i=e(g(S)),a=B(r),o=B(i);!r||!i?n(`PEPPOL-EN16931-R055`,E,`no VAT total in ${r?g(S)||`the invoice currency`:g(E)}`):a&&o&&!(a.v<=0n&&o.v<=0n||a.v>=0n&&o.v>=0n)&&n(`PEPPOL-EN16931-R055`,E,`${G(o)} and ${G(a)}`),g(E)===g(S)&&n(`PEPPOL-EN16931-R005`,E)}for(let e of u(t,`cac:PaymentMeans`)){let t=_(e,`cbc:PaymentMeansCode`);t!==`49`&&t!==`59`||p(e,`cac:PaymentMandate/cbc:ID`)||n(`PEPPOL-EN16931-R061`,e)}let ee=[t,...e.lines].flatMap(e=>u(e,`cac:AllowanceCharge`));for(let e of ee){let t=f(e,`cbc:ChargeIndicator`),r=t?m(t.text):``;r!==`true`&&r!==`false`&&n(`PEPPOL-EN16931-R043`,t??e,`"${r}"`);let i=p(e,`cbc:MultiplierFactorNumeric`),a=p(e,`cbc:BaseAmount`);if(i&&!a&&n(`PEPPOL-EN16931-R041`,e),!i&&a&&n(`PEPPOL-EN16931-R042`,e),i&&a){let t=V(e,`cbc:MultiplierFactorNumeric`),r=V(e,`cbc:BaseAmount`),i=p(e,`cbc:Amount`)?V(e,`cbc:Amount`):D;if(t&&r&&i){let a=P(P(r,t),j(`0.01`));cc(i,a,sc)||n(`PEPPOL-EN16931-R040`,f(e,`cbc:Amount`)??e,`stated ${G(i)}, expected ${G(r)} x ${_(e,`cbc:MultiplierFactorNumeric`)}% = ${G(R(a,2))}`)}}}let O=_(t,`cac:InvoicePeriod/cbc:StartDate`),k=_(t,`cac:InvoicePeriod/cbc:EndDate`);for(let t of e.lines){let r=u(t,`cac:DocumentReference`);r.length>1&&n(`PEPPOL-EN16931-R100`,r[1]),r.length>0&&!r.some(e=>_(e,`cbc:DocumentTypeCode`)===`130`)&&n(`PEPPOL-EN16931-R101`,r[0]);for(let e of d(t,`cac:InvoicePeriod/cbc:StartDate`))K(O)&&K(g(e))&&g(e)<O&&n(`PEPPOL-EN16931-R110`,e,`line starts ${g(e)}, invoice period starts ${O}`);for(let e of d(t,`cac:InvoicePeriod/cbc:EndDate`))K(k)&&K(g(e))&&g(e)>k&&n(`PEPPOL-EN16931-R111`,e,`line ends ${g(e)}, invoice period ends ${k}`);let i=f(t,`cac:Price/cbc:PriceAmount`),a=B(i);for(let e of d(t,`cac:Price/cac:AllowanceCharge`)){_(e,`cbc:ChargeIndicator`)!==`false`&&n(`PEPPOL-EN16931-R044`,e);let t=V(e,`cbc:BaseAmount`),r=V(e,`cbc:Amount`);p(e,`cbc:BaseAmount`)&&t&&r&&a&&!L(a,N(t,r))&&n(`PEPPOL-EN16931-R046`,e,`net price ${g(i)}, gross price ${_(e,`cbc:BaseAmount`)} - discount ${_(e,`cbc:Amount`)}`)}let o=f(t,`cac:Price/cbc:BaseQuantity`),s=B(o);o&&s&&s.v<=0n&&n(`PEPPOL-EN16931-R121`,o,`base quantity ${g(o)}`);let c=f(t,e.credit?`cbc:CreditedQuantity`:`cbc:InvoicedQuantity`),l=f(t,`cbc:InvoicedQuantity`)??f(t,`cbc:CreditedQuantity`);o&&`unitCode`in o.attrs&&l&&o.attrs.unitCode!==(c?.attrs.unitCode??void 0)&&n(`PEPPOL-EN16931-R130`,o,`price per "${o.attrs.unitCode}", quantity in "${c?.attrs.unitCode??``}"`);let m=p(t,`cbc:LineExtensionAmount`)?V(t,`cbc:LineExtensionAmount`):D,h=c?B(c):j(`1`),v=p(t,`cac:Price/cbc:PriceAmount`)?V(t,`cac:Price/cbc:PriceAmount`):D,y=o&&s&&s.v!==0n?s:j(`1`),b=e=>{let n=W(d(u(t,`cac:AllowanceCharge`).filter(t=>_(t,`cbc:ChargeIndicator`)===e),`cbc:Amount`));return n?R(n,2):null},x=b(`true`),S=b(`false`);if(m&&h&&v&&x&&S&&(!o||s)&&I(F(N(P(M(N(m,x),S),y),P(h,v))),P(sc,F(y)))>0){let e=M(N(oe(P(h,v),y,2),S),x);n(`PEPPOL-EN16931-R120`,f(t,`cbc:LineExtensionAmount`)??t,`stated ${G(m)}, expected ${G(e)}`)}}},el={fatal:0,warning:1,info:2};function tl(e,t,n,r=``){let i=is(e);return{rule:e,source:i.source,severity:i.severity,message:i.text,detail:r,line:t,path:n}}let nl=/* @__PURE__ */ new Set([`IX-ORD-07`,`IX-ORD-10`]);function rl(e,t,n,r){let i=[...n].sort((e,t)=>el[e.severity]-el[t.severity]||Number(nl.has(e.rule))-Number(nl.has(t.rule))||e.line-t.line||e.rule.localeCompare(t.rule)),a={fatal:0,warning:0,info:0};for(let e of i)a[e.severity]+=1;return{kind:e,profile:t,findings:i,view:r,counts:a,verdict:a.fatal>0?`fail`:a.warning>0?`warnings`:`pass`}}function il(e,n={}){let r=n.profile??`peppol`,a;try{a=an(e,n.limits??nn)}catch(e){if(!(e instanceof J))throw e;return rl(`unreadable`,r,[tl(e.code===`malformed`||e.code===`empty`?`IX-XML-01`:`IX-XML-02`,e.line,``,e.message)],null)}let o=a.name===`Invoice`&&a.ns===t.inv,s=a.name===`CreditNote`&&a.ns===t.cn;if(!o&&!s){let e=a.name===`CrossIndustryInvoice`?`a UN/CEFACT CII invoice, which this version does not read`:`<${a.name}> in namespace "${a.ns}"`;return rl(`unreadable`,r,[tl(`IX-DOC-01`,a.line,`/`+a.name,`the root element is ${e}`)],null)}let c=[],l=/* @__PURE__ */ new Set,u=/* @__PURE__ */ new Map,d=/* @__PURE__ */ new Map,f={root:a,credit:s,lines:de(a),report:(e,t,n=``)=>{if((u.get(e)??0)>=25){d.set(e,(d.get(e)??0)+1);return}let r=E(t);n.length>300&&(n=`${n.slice(0,300)}… (${n.length} characters)`);let i=`${e}|${r}|${n}`;l.has(i)||(l.add(i),u.set(e,(u.get(e)??0)+1),c.push(tl(e,t.line,r,n)))}},p=e=>{try{e()}catch(e){c.push(tl(`IX-RUN-01`,0,``,e instanceof Error?e.message:String(e)))}},m=null;p(()=>i(n.timeLimitMs??1e4,()=>{ec(f),ls(f),oi(f),oo(f),cs(f),ro(f),r===`peppol`&&(dc(f),ca(f));for(let e of n.extraRules??[])e(f)})),p(()=>{m=st(a,s)});for(let[e,t]of d){let n=c.findLast(t=>t.rule===e);n&&(n.detail=`${n.detail}${n.detail===``?``:`; `}up to ${t} more findings of this rule are not listed`)}return rl(s?`credit-note`:`invoice`,r,c,m)}self.onmessage=e=>{let t=e.data;self.postMessage(`trade`in t?{key:t.key,reading:dn(t.source)}:{key:t.key,result:il(t.source,{profile:t.profile})})}})();',_f=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,gf],{type:`text/javascript;charset=utf-8`});function vf(e){let t;try{if(!(t=_f&&(self.URL||self.webkitURL).createObjectURL(_f)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(gf),{name:e?.name})}}var yf=15e3;function bf(e,t,n=yf,r=()=>void 0){let i=null,a=[],o=null,s=null,c=()=>{s!==null&&clearTimeout(s),s=null,i&&(i.onmessage=null,i.onerror=null,i.terminate()),i=null},l=e=>{s!==null&&clearTimeout(s),s=null,o=null,e(),d()},u=(e,n)=>{c(),l(`trade`in e?()=>r(e.key,{doc:null,code:`other`,message:n,line:0}):()=>t(e.key,function(e,t){return va(`unreadable`,e,[ga(`IX-RUN-01`,0,``,t)],null)}(e.profile,n)))};function d(){if(o)return;let c=a.shift();if(c){o=c;try{i??=e()}catch{u(c,`this browser could not start the background check`);return}i.onmessage=e=>{let n=e.data;if(!n||n.key!==c.key||o!==c)return;let{result:i,reading:a}=n;`trade`in c&&a&&l(()=>r(c.key,a)),!(`trade`in c)&&i&&l(()=>t(c.key,i))},i.onerror=()=>{o===c&&u(c,`the background check stopped with an error`)},s=setTimeout(()=>{o===c&&u(c,`the check did not answer in ${Math.round(n/1e3)} seconds and was stopped`)},n);try{i.postMessage(c)}catch{u(c,`the file could not be handed to the background check`)}}}return{want(e){if(a=[...e],o){let e=o,t=a.findIndex(t=>t.key===e.key);t>=0?a.splice(t,1):(c(),o=null)}d()},stop(){let e=[...o?[o.key]:[],...a.map(e=>e.key)];return c(),o=null,a=[],e},pending:()=>a.length+ +!!o,dispose(){c(),o=null,a=[]}}}var xf=60,Sf=()=>new vf({name:`invoice-check`}),Cf=(e,t)=>`${e}:${t}`,wf={name:``,kind:null,number:``,invoices:[],alone:null,problem:``};function Tf(e,t,n,r,i,a){let o=l.useRef(new Map),s=l.useRef(new Map),c=l.useRef(null),u=l.useRef(null),[d,f]=l.useState(0),[p,m]=l.useState(new Set);l.useEffect(()=>{let e=()=>{u.current??=setTimeout(()=>{u.current=null,f(e=>e+1)},xf)},t=bf(Sf,(t,n)=>{o.current.set(t,n),e()},void 0,(t,n)=>{s.current.set(t,n),e()});return c.current=t,()=>{t.dispose(),c.current=null,u.current!==null&&clearTimeout(u.current),u.current=null}},[]),l.useEffect(()=>{let n=new Set([...e,...i].map(e=>e.id));for(let e of[o.current,s.current])for(let t of e.keys())n.has(Number(t.slice(t.indexOf(`:`)+1)))||e.delete(t);let r=[];for(let e of i){let t=Cf(`trade`,e.id);!s.current.has(t)&&!p.has(t)&&r.push({key:t,source:e.source,trade:!0})}for(let n of[t,t===`peppol`?`en16931`:`peppol`])for(let t of e){let e=Cf(n,t.id);!o.current.has(e)&&!p.has(e)&&r.push({key:e,source:t.source,profile:n})}c.current?.want(r)},[e,i,t,p]);let h=l.useCallback(()=>{let e=c.current?.stop()??[];e.length>0&&m(t=>new Set([...t,...e]))},[]),g=l.useCallback(()=>m(new Set),[]);return l.useMemo(()=>{let c=[],l=e.map((e,n)=>{let r=Cf(t,e.id),i=o.current.get(r);return i&&c.push({at:n,item:{name:e.name,result:i}}),{id:e.id,name:e.name,state:i?`done`:p.has(r)?`stopped`:`waiting`,item:null,match:null}}),u=[],d=i.map(e=>{let t=Cf(`trade`,e.id),n=s.current.get(t)??null;return n?.doc&&u.push({name:e.name,doc:n.doc}),{id:e.id,name:e.name,state:n?`done`:p.has(t)?`stopped`:`waiting`,item:wf,file:n?.doc?u.length-1:-1,reading:n}}),f=hf(c.map(e=>e.item),n,r,{files:u,pairs:a}),m={...f,trade:function(e,t){let n=0;return e.map(({name:e,reading:r})=>r?.doc?t[n++]:{name:e,kind:null,number:``,invoices:[],alone:null,problem:r?r.message:`it was not read: the check was stopped before its turn`})}(d,f.trade)};c.forEach((e,t)=>{let n=l[e.at];n&&(n.item=m.items[t]??null,n.match=m.matches[t]??null)}),d.forEach((e,t)=>{e.item=m.trade[t]??wf});let _=[...l,...d].filter(e=>e.state!==`done`);return{rows:l,batch:m,trade:d,tradeFiles:u,unchecked:l.filter(e=>e.state!==`done`).map(e=>e.name),total:e.length+i.length,waiting:_.filter(e=>e.state===`waiting`).length,stopped:_.filter(e=>e.state===`stopped`).length,stop:h,resume:g}},[e,i,a,t,n,r,p,d,h,g])}var Ef=50,ep=2e6,tp=e=>e.filter(e=>!e.startsWith(`name:`)).map(e=>e.slice(e.indexOf(`:`)+1)).join(`, `);function np({sellers:e,t,onSave:n}){let[r,i]=l.useState(!1),[a,o]=l.useState(``),s=[...e.known],c=async n=>{if(!n)return;if(n.size>ep)return o(t(`sellersUnreadable`));let r=``;try{r=await n.text()}catch{return o(t(`sellersUnreadable`))}let i=e.load(r);i.readable?o(i.skipped>0?`${t(`sellersLoaded`)} ${t(`sellersSkipped`,{n:i.skipped})}`:t(`sellersLoaded`)):o(t(`sellersUnreadable`))};return J.jsxs(`details`,{className:`sellers`,children:[J.jsx(`summary`,{children:t(`sellersTitle`,{n:s.length})}),J.jsx(`p`,{className:`sellers-about`,children:t(`sellersAbout`)}),e.storage===`not-kept`&&J.jsx(`p`,{className:`sellers-trouble`,children:t(`sellersNotStored`)}),e.storage===`unreadable`&&J.jsx(`p`,{className:`sellers-trouble`,children:t(`sellersCorrupt`)}),s.length===0?J.jsx(`p`,{className:`sellers-empty`,children:t(`sellersEmpty`)}):J.jsxs(`ul`,{className:`sellers-list`,children:[s.slice(0,Ef).map(([n,r])=>J.jsxs(`li`,{children:[J.jsx(`p`,{className:`seller-name`,children:r.name||tp(r.ids)}),r.name!==``&&tp(r.ids)!==``&&J.jsx(`p`,{className:`seller-ids`,children:tp(r.ids)}),J.jsx(`ul`,{className:`seller-accounts`,children:[...r.accounts].map(([e,n])=>J.jsxs(`li`,{children:[J.jsx(`span`,{className:`mono`,children:e}),` `,J.jsx(`span`,{className:`seller-since`,children:t(`sellerSince`,{since:n})})]},e))}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,"aria-label":t(`sellerForgetLabel`,{name:r.name||tp(r.ids)}),onClick:()=>e.forget(n),children:t(`sellerForget`)})]},n)),s.length>Ef&&J.jsx(`li`,{className:`sellers-more`,children:t(`andMore`,{n:s.length-Ef})})]}),J.jsxs(`div`,{className:`sellers-actions`,children:[J.jsx(`button`,{type:`button`,className:`btn`,disabled:s.length===0,onClick:()=>n(e.text()),children:t(`sellersSave`)}),J.jsxs(`label`,{className:`btn file-btn`,children:[J.jsx(`input`,{type:`file`,accept:`.json,application/json`,onChange:e=>{let t=e.currentTarget.files?.[0];e.currentTarget.value=``,c(t)}}),t(`sellersLoad`)]}),s.length>0&&J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onBlur:()=>i(!1),onClick:()=>{if(!r)return i(!0);e.forgetAll(),i(!1),o(``)},children:r?t(`sellersForgetSure`,{n:s.length}):t(`sellersForgetAll`)})]}),J.jsx(`p`,{className:`sellers-note`,role:`status`,children:a})]})}var rp=`invoice-intelligence.known-sellers.v1`;function X(){try{let e=ie(window.localStorage.getItem(rp));return{known:e.register,storage:e.readable?`kept`:`unreadable`}}catch{return{known:new Map,storage:`not-kept`}}}function ip(){let[e,t]=l.useState(X),n=l.useRef(e.known);n.current=e.known;let r=l.useCallback(e=>{let r=`kept`;try{e.size===0?window.localStorage.removeItem(rp):window.localStorage.setItem(rp,re(e))}catch{r=`not-kept`}n.current=e,t({known:e,storage:r})},[]);l.useEffect(()=>{let e=e=>{(e.key===`invoice-intelligence.known-sellers.v1`||e.key===null)&&t(X())};return window.addEventListener(`storage`,e),()=>window.removeEventListener(`storage`,e)},[]);let i=l.useCallback(e=>{let t=ee(n.current,e,function(){let e=new Date,t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}());return t.register!==n.current&&r(t.register),!t.full},[r]),a=l.useCallback(e=>r(te(n.current,e)),[r]),o=l.useCallback(()=>r(new Map),[r]),s=l.useCallback(e=>{let t=ie(e);return t.readable&&t.register.size>0&&r(F(n.current,t.register)),{readable:t.readable&&e!==``,skipped:t.skipped}},[r]),c=l.useCallback(()=>re(n.current),[]);return{known:e.known,storage:e.storage,confirm:i,forget:a,forgetAll:o,load:s,text:c}}var ap=new Set([`accepted`,`returned`,`held`]),op=/^[0-9a-f]{64}$/,sp=/^\d{4}-\d{2}-\d{2}$/,cp=/^[A-Za-z0-9-]{1,40}$/,lp=/^[A-Za-z0-9-]{1,40}#[0-9a-f]{16}$/;async function up(e){let t=globalThis.crypto?.subtle;if(!t)return Te(e);try{let n=await t.digest(`SHA-256`,new TextEncoder().encode(e));return[...new Uint8Array(n)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}catch{return Te(e)}}var dp=e=>`${e.rule}#${(e.basis??``).slice(0,16)}`,fp=e=>[...new Set(e.findings.map(e=>e.rule))].sort().slice(0,600),pp=e=>[...new Set(e.findings.filter(e=>e.basis!==void 0).map(dp))].sort().slice(0,64);function mp(e,t,n,r,i){if(!op.test(t)||n===`accepted`&&r.view===null)return e;let a=new Map(e);if(a.delete(t),n){a.set(t,{choice:n,day:i,rules:fp(r),cross:pp(r)});for(let e of a.keys()){if(a.size<=5e3)break;a.delete(e)}}return a}function hp(e,t,n){let r=e.get(t);if(!r||r.choice===`accepted`&&n.view===null)return{choice:null,day:``,news:[]};let i=new Set(r.rules),a=new Set(r.cross),o=n.findings.filter(e=>e.basis===void 0?!i.has(e.rule):!a.has(dp(e)));return{choice:r.choice,day:r.day,news:[...new Set(o.map(e=>e.rule))].sort()}}function gp(e,t,n){let r=new Map(e);for(let[e,i]of t)op.test(e)&&n.has(e)&&!r.has(e)&&r.set(e,{choice:i.choice,day:i.day,rules:[],cross:[]});for(let e of r.keys()){if(r.size<=5e3)break;r.delete(e)}return r.size===e.size?e:r}function _p(e){let t=[...e].map(([e,t])=>({print:e,choice:t.choice,day:t.day,rules:t.rules,cross:t.cross}));return JSON.stringify({format:`invoice-intelligence/decisions`,version:2,decisions:t})}function vp(e){let t=new Map,n;if(e==null||e===``)return{decisions:t,readable:!0};if(typeof e!=`string`||e.length>2e7)return{decisions:t,readable:!1};try{n=JSON.parse(e)}catch{return{decisions:t,readable:!1}}let r=e=>typeof e==`object`&&!!e&&!Array.isArray(e);if(!r(n)||n.format!==`invoice-intelligence/decisions`||n.version!==1&&n.version!==2||!Array.isArray(n.decisions))return{decisions:t,readable:!1};for(let e of n.decisions.slice(-5e3)){if(!r(e)||typeof e.print!=`string`||!op.test(e.print)||!ap.has(e.choice)||typeof e.day!=`string`||!sp.test(e.day))continue;let i=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[],a=(n.version===1?i(e.seen).map(e=>e.split(`#`)[0]??``):i(e.rules)).filter(e=>cp.test(e)),o=n.version===1?[]:i(e.cross).filter(e=>lp.test(e));t.set(e.print,{choice:e.choice,day:e.day,rules:[...new Set(a)].sort().slice(0,600),cross:[...new Set(o)].sort().slice(0,64)})}return{decisions:t,readable:!0}}var yp=`invoice-intelligence.decisions.v1`;function bp(){try{return{decisions:vp(window.localStorage.getItem(yp)).decisions,ok:!0}}catch{return{decisions:new Map,ok:!1}}}function xp(e){let[t,n]=l.useState(bp),[r,i]=l.useState(new Map),[a,o]=l.useState(new Map),s=l.useRef(t.decisions);s.current=t.decisions;let c=l.useRef(r);c.current=r,l.useEffect(()=>{let t=!0;return(async()=>{let n=new Map,r=0;for(let a of e){let e=c.current.get(a.id);if(n.set(a.id,e??await up(a.source)),!t)return;e===void 0&&(r+=1)%25==0&&i(new Map(n))}t&&i(n)})(),()=>{t=!1}},[e]),l.useEffect(()=>{let e=e=>{(e.key===`invoice-intelligence.decisions.v1`||e.key===null)&&n(bp())};return window.addEventListener(`storage`,e),()=>window.removeEventListener(`storage`,e)},[]);let u=l.useCallback(e=>{let t=!0;try{e.size===0?window.localStorage.removeItem(yp):window.localStorage.setItem(yp,_p(e))}catch{t=!1}s.current=e,n({decisions:e,ok:t})},[]),d=l.useCallback((e,n)=>{let i=r.get(e),o=hp(t.decisions,i??``,n),s=o.choice===null&&i?a.get(i):void 0,c=s&&(s.choice!==`accepted`||n.view!==null)?{choice:s.choice,day:s.day}:null;return{...o,ready:i!==void 0,possible:i!==``,mark:c}},[r,t.decisions,a]),f=l.useCallback((e,t,n)=>{let r=c.current.get(e)??``,i=mp(s.current,r,t,n,function(){let e=new Date,t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}());i!==s.current&&u(i)},[u]),p=l.useCallback(()=>{o(new Map),u(new Map)},[u]),m=l.useCallback(e=>r.get(e),[r]),h=l.useCallback(()=>s.current,[]),g=l.useCallback(e=>{let t=new Map([...e].filter(([e])=>!s.current.has(e)));return o(t),t.size},[]),_=new Set(r.values()),v=[...a.keys()].filter(e=>_.has(e)&&!t.decisions.has(e)),y=()=>{let e=gp(s.current,a,_),t=e.size-s.current.size;return e!==s.current&&u(e),o(new Map),t},b=l.useCallback(()=>o(new Map),[]),x=r.size>0&&[...r.values()].every(e=>e===``);return{kept:t.decisions.size,remembered:t.ok&&!x,of:d,choose:f,forgetAll:p,printOf:m,all:h,offer:g,marks:v.length,takeOverMarks:y,dropMarks:b}}function Sp({t:e,files:t,onSave:n,onLoad:r}){let[i,a]=l.useState(!1);return J.jsxs(`details`,{className:`project`,children:[J.jsx(`summary`,{children:e(`projectTitle`)}),J.jsx(`p`,{className:`hint`,children:e(`projectAbout`)}),i?J.jsxs(`div`,{className:`project-warning`,role:`alert`,children:[J.jsx(`p`,{children:e(`projectWarning`,{n:t})}),J.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>{a(!1),n()},children:e(`projectSaveNow`)}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>a(!1),children:e(`projectCancel`)})]}):J.jsx(`button`,{type:`button`,className:`btn`,disabled:t===0,onClick:()=>a(!0),children:e(`projectSave`)}),J.jsx(wp,{label:e(`projectLoad`),onLoad:r})]})}var Cp=null;function wp({label:e,onLoad:t}){return J.jsx(`button`,{type:`button`,className:`btn project-pick`,onClick:()=>{Cp=document.createElement(`input`),Cp.type=`file`,Cp.accept=`.json,application/json`,Cp.onchange=()=>{let e=Cp?.files?.[0];Cp=null,e&&t(e)},Cp.click()},children:e})}function Tp({t:e,decisions:t,sellers:n,onClear:r}){let[i,a]=l.useState(!1),o=t===0&&n===0;return J.jsxs(`p`,{className:`stored`,children:[J.jsx(`span`,{children:o?e(`storedNothing`):e(`storedWhat`,{decisions:t,sellers:n})}),!o&&J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>{i&&r(),a(!i)},onBlur:()=>a(!1),children:e(i?`storedClearSure`:`storedClear`)})]})}var Ep={"too-many":`pdfWhyTooMany`,"too-large":`pdfWhyTooLarge`,unreadable:`pdfWhyUnreadable`,"not-invoice":`pdfWhyNotInvoice`,cii:`pdfWhyCii`};function em(e){return`skipped`in e.state?e.state.skipped:[]}function tm(e,t,n,r){let i=em(t),a=nm(e,t,n,r);return i.length===0?a:`${a} ${e(`pdfSkipped`,{list:i.slice(0,12).map(t=>`${t.name} (${e(Ep[t.why],{n:8})})`).join(`, `)})}${i.length>12?` ${e(`pdfSkippedMore`)}`:``}`}function nm(e,t,n,r){let i=t.state;switch(i.kind){case`invoice`:return e(i.attachments.length===1?`pdfInvoice`:`pdfInvoices`,{attachment:i.attachments.join(`, `),n:i.attachments.length});case`paper`:{let r={name:t.name,text:i.text},a=el(i.text),o=n.flatMap(e=>e.item?.result.view&&rl(r,e.name,e.item.result.view.number,a)?[e.name]:[]),s=o.length>3?`${o.slice(0,3).join(`, `)} +${o.length-3}`:o.join(`, `),c=o.length>0?e(`pdfPaperWith`,{names:s}):e(`pdfPaperAlone`);return i.fromProject?`${e(`pdfFromProject`)} ${c}${i.read===0?`; ${e(`pdfFromProjectPart`)}`:i.read<i.pages?`; ${e(`pdfPaperCut`,{read:i.read,pages:i.pages})}`:``}`:i.read<i.pages?`${c}; ${e(`pdfPaperCut`,{read:i.read,pages:i.pages})}`:c}case`other-xml`:return e(`pdfCii`,{attachment:i.attachment});case`scan`:return e(`pdfScan`,{pages:i.pages});case`protected`:return e(`pdfProtected`);case`damaged`:return e(`pdfDamaged`);case`too-big`:return e(`pdfTooBig`);case`too-slow`:return e(`pdfTooSlow`);case`not-kept`:return e(`pdfTooMany`,{n:r})}}function rm({t:e,pdfs:t,rows:n,kept:r,onRemove:i}){return t.length===0?null:J.jsxs(`details`,{className:`pdfs`,open:!0,children:[J.jsx(`summary`,{children:e(`pdfTitle`,{n:t.length})}),J.jsx(`p`,{className:`hint`,children:e(`pdfAbout`)}),J.jsx(`ul`,{children:t.map(t=>J.jsxs(`li`,{className:em(t).length>0?`pdf is-${t.state.kind} has-skipped`:`pdf is-${t.state.kind}`,"data-pdf":t.state.kind,"data-from":t.state.kind===`paper`&&t.state.fromProject?`project`:void 0,children:[J.jsx(`span`,{className:`pdf-name`,children:t.name}),J.jsx(`span`,{className:`pdf-state`,children:tm(e,t,n,r)}),J.jsx(`button`,{type:`button`,className:`pdf-remove`,"aria-label":e(`pdfRemove`,{name:t.name}),title:e(`pdfRemove`,{name:t.name}),onClick:()=>i(t.id),children:`×`})]},t.id))})]})}var im=1e3;function am(e,t){let n=new Set(e.files.map(e=>Te(e.source))),r=new Map([...e.decisions].filter(([e])=>n.has(e)));return JSON.stringify({format:`invoice-intelligence/project`,version:1,savedAt:t,warning:`This file contains the invoices themselves, their orders and delivery notes, the text read from their PDF copies, and your decisions about them. It is not encrypted.`,profile:e.profile,files:e.files.map(e=>({name:e.name,source:e.source})),trade:(e.trade??[]).slice(0,500).map(e=>({name:e.name,source:e.source})),papers:(e.papers??[]).slice(0,100).map(e=>({name:e.name,text:e.text.slice(0,fc),pages:e.pages,read:e.read,skipped:e.skipped.slice(0,13)})),decisions:JSON.parse(_p(r))})}var om=new Set([`too-many`,`too-large`,`unreadable`,`not-invoice`,`cii`]);function sm(e,t,n=`xml`){return vc(e,`file-${t+1}.${n}`)}function cm(e){if(typeof e!=`string`||e.length>6e7)return{project:null,skipped:0};let t;try{t=JSON.parse(e)}catch{return{project:null,skipped:0}}let n=e=>typeof e==`object`&&!!e&&!Array.isArray(e);if(!n(t)||t.format!==`invoice-intelligence/project`||t.version!==1||!Array.isArray(t.files))return{project:null,skipped:0};let r=[],i=[],a=0,o=(e,t)=>{let o=n(e)&&typeof e.name==`string`&&typeof e.source==`string`&&e.source.length<=5e6,s=o?e.source:``,c=o&&ot(s),l=c?i:r;!o||t&&!c||l.length>=500?a+=1:l.push({name:sm(e.name,l.length),source:s})};for(let[e,n]of[[t.files,!1],[Array.isArray(t.trade)?t.trade:[],!0]]){for(let t of e.slice(0,im))o(t,n);a+=Math.max(e.length-im,0)}let s=[],c=e=>typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=1e5?e:-1;for(let e of Array.isArray(t.papers)?t.papers:[]){if(!(n(e)&&typeof e.name==`string`&&typeof e.text==`string`&&e.text.length<=4e5&&s.length<100)){a+=1;continue}let t=c(e.pages),r=c(e.read),i=t>0&&r>0&&r<=t,o=[];for(let t of Array.isArray(e.skipped)?e.skipped.slice(0,13):[])n(t)&&typeof t.name==`string`&&typeof t.why==`string`&&om.has(t.why)&&o.push({name:vc(t.name,`attachment.xml`).slice(0,120),why:t.why});s.push({name:sm(e.name,s.length,`pdf`),text:wc(e.text).slice(0,fc),pages:i?t:0,read:i?r:0,skipped:o})}let l=r.map(e=>Te(e.source)),u=new Set(l),d=n(t.decisions)?vp(JSON.stringify(t.decisions)).decisions:new Map,f=new Map([...d].filter(([e])=>u.has(e)));return{project:{profile:t.profile===`en16931`?`en16931`:`peppol`,files:r,decisions:f,prints:l,papers:s,trade:i},skipped:a}}var lm=o(),um={again:`mtWhyAgain`,nothing:`mtWhyNothing`,several:`mtWhySeveral`,clash:`mtWhyClash`,near:`mtWhyNear`,absent:`mtWhyAbsent`,either:`mtWhyEither`},dm=e=>`ask-${e}`,fm=({quantity:e,unit:t},n)=>`${e} ${nn(t,n)}`.trim();function pm({t:e,lang:t,question:n,onAnswer:r}){let[i,a]=l.useState(``),o=l.useId(),s=n.of===`invoice`?dm(n.line):o,c=[...n.likely,...n.others],u=c.some(e=>e.doc!==c[0]?.doc||e.of!==c[0]?.of),d=i===`none`||c.some(e=>e.key===i)?i:``,f=n=>J.jsxs(`option`,{value:n.key,children:[u?e(n.of===`invoice`?`mtRefInvoice`:`mtRefOrder`,{n:n.id,doc:n.doc||e(`noNumber`)}):e(`mtLine`,{n:n.id}),`: `,[n.name,fm(n,t)].filter(e=>e!==``).join(`, `)]},n.key),p=e(n.of===`invoice`?`mtAskInvoice`:`mtAskNote`,{n:n.id,doc:n.doc||e(`noNumber`)});return J.jsx(`li`,{children:J.jsxs(`form`,{className:`ask`,"data-ask":n.of,onSubmit:e=>{e.preventDefault(),d!==``&&r(n.key,d)},children:[J.jsx(`label`,{htmlFor:s,children:p}),J.jsxs(`p`,{className:`ask-line`,children:[J.jsx(`strong`,{children:n.name||e(`notStated`)}),` `,fm(n,t)]}),J.jsx(`p`,{className:`hint`,children:e(um[n.why])}),J.jsxs(`div`,{className:`ask-do`,children:[J.jsxs(`select`,{id:s,value:d,onChange:e=>a(e.currentTarget.value),children:[J.jsx(`option`,{value:``,children:e(`mtChoose`)}),n.likely.length>0&&J.jsx(`optgroup`,{label:e(`mtLikely`),children:n.likely.map(f)}),n.others.length>0&&J.jsx(`optgroup`,{label:e(`mtOtherLines`),children:n.others.map(f)}),J.jsx(`option`,{value:En,children:e(n.of===`invoice`?`mtNoneOrder`:`mtNoneNote`)})]}),J.jsx(`button`,{type:`submit`,className:`btn`,disabled:d===``,"aria-label":`${e(`mtPair`)}: ${p}`,children:e(`mtPair`)})]}),n.more>0&&J.jsx(`p`,{className:`hint`,children:e(`mtOfferMore`,{n:n.more})})]})})}var mm={accepted:`wdAccept`,returned:`wdReturn`};function hm({t:e,about:t,word:n,onSay:r}){return J.jsx(`div`,{className:`settle`,role:`group`,"aria-label":t,children:[`accepted`,`returned`].map(i=>J.jsxs(`button`,{type:`button`,className:`btn`,"data-settle":i,"aria-pressed":n===i,"aria-label":`${e(mm[i])}: ${t}`,onClick:()=>r(n===i?null:i),children:[n===i&&J.jsx(eu,{}),e(mm[i])]},i))})}function gm({t:e,answers:t,onUndo:n}){if(t.length===0)return null;let r=t=>t.of===`document`?e(`mtAnswerDoc`,{doc:`${t.doc||e(`noNumber`)} (${t.name})`}):`${t.of===`invoice`?e(`mtRefInvoice`,{n:t.id}):e(`mtRefNote`,{doc:t.doc||e(`noNumber`),n:t.id})} → ${t.to===null?e(t.of===`invoice`?`mtNoneOrder`:`mtNoneNote`):t.to.of===`invoice`?e(`mtRefInvoice`,{n:t.to.id}):e(`mtRefOrder`,{doc:t.to.doc||e(`noNumber`),n:t.to.id})}`;return J.jsxs(`section`,{className:`answers`,"aria-label":e(`mtAnswers`,{n:t.length}),children:[J.jsx(`h4`,{children:e(`mtAnswers`,{n:t.length})}),J.jsx(`ul`,{children:t.map(t=>J.jsxs(`li`,{children:[J.jsx(`span`,{children:r(t)}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,"aria-label":`${e(`mtUndo`)}: ${r(t)}`,onClick:()=>n(t.key),children:e(`mtUndo`)})]},t.key))}),J.jsx(`p`,{className:`hint`,children:e(`mtKeptVisit`)})]})}var _m=5,vm={open:`mtRowOpen`,unlike:`mtRowUnlike`,held:`mtRowHeld`,waits:`mtRowWaits`,quantity:`mtRowQuantity`,agrees:`mtRowAgrees`,"order-only":`mtRowOrderOnly`,"note-only":`mtRowNoteOnly`,"no-order":`mtRowNoOrder`,alone:`mtRowAlone`},ym={accepted:`wdIsAccepted`,returned:`wdIsReturned`};function bm({t:e,lang:t,side:n,lines:r,sum:i,tone:a,priceTone:o,children:s}){let[c]=r;if(!c)return null;let l=r.length===1,u=l?c.quantity:i?W(i.value):``,d=[...new Set(r.map(e=>e.price))].filter(e=>e!==``),f=t=>`${t.doc===``?``:`${t.doc}, `}${e(`mtLine`,{n:t.id})}`;return J.jsxs(`td`,{role:`cell`,className:`paper is-${n}`,children:[l&&J.jsx(`p`,{className:`cell-line`,children:f(c)}),J.jsx(`p`,{className:`cell-name`,children:c.name||e(`notStated`)}),!l&&J.jsxs(`ul`,{className:`cell-parts`,children:[r.slice(0,_m).map((n,r)=>J.jsxs(`li`,{children:[f(n),`: `,`${n.quantity} ${nn(n.unit,t)}`.trim()||e(`notStated`)]},r)),r.length>_m&&J.jsx(`li`,{children:e(`andMore`,{n:r.length-_m})})]}),(l||u!==``)&&J.jsxs(`p`,{className:`cell-qty${a?` ${a}`:``}`,children:[u===``?e(`notStated`):J.jsx(`strong`,{children:u}),` `,nn(l?c.unit:i?.unit??``,t)]}),d.length>0&&J.jsx(`p`,{className:`cell-price${o?` ${o}`:``}`,children:d.slice(0,3).join(`, `)}),s]})}var xm=({side:e,children:t})=>J.jsx(`td`,{role:`cell`,className:`paper is-${e}`,children:J.jsx(`div`,{className:`cell-none`,children:t})}),Sm=(e,t=`, `)=>e.filter(e=>e!==``).join(t),Cm=({numbers:e})=>J.jsxs(`span`,{className:`paper-number`,children:[e.slice(0,3).map((t,n)=>J.jsxs(l.Fragment,{children:[n>0&&` `,J.jsx(`span`,{className:`nb`,children:n<Math.min(e.length,3)-1?`${t},`:t})]},n)),e.length>3&&` +${e.length-3}`]});function wm({t:e,side:t,title:n,numbers:r,children:i}){return J.jsxs(`th`,{role:`columnheader`,scope:`col`,className:`paper is-${t}`,children:[J.jsx(`span`,{className:`paper-kind`,children:n}),J.jsx(Cm,{numbers:r.map(t=>t||e(`noNumber`))}),i]})}function Tm({t:e,side:t,title:n,named:r,unread:i}){let a=r.some(e=>e.state===`several`)?`mtGhostSeveral`:r.some(e=>e.state===`other`)?`mtGhostOther`:r.length===0?`mtGhostNone`:i>0?`mtGhostUnread`:`mtGhostNamed`;return J.jsxs(`th`,{role:`columnheader`,scope:`col`,className:`ghost is-${t}`,children:[J.jsx(`span`,{className:`paper-kind`,children:n}),r.length>0&&J.jsx(Cm,{numbers:r.map(e=>e.number)}),J.jsx(`span`,{className:`paper-sub`,children:e(a)})]})}function Em({t:e,lang:t,view:n,match:r,files:i,unread:a,numberOf:o,said:s,onMark:c,asked:u,onAsk:d}){let[f,p]=l.useState(!1),m=l.useRef(null),h=()=>{let e=w.length;lm.flushSync(()=>p(!0)),m.current?.querySelectorAll(`tr`)[e]?.focus()},g=r.state===`compared`,_=r.state===`credit`,v=l.useMemo(()=>g?r.rows:n.lines.map((e,t)=>tr(t)),[g,r,n]),y=e=>r.named.filter(t=>t.kind===e&&t.state===`here`),b=e=>r.named.filter(t=>t.kind===e&&t.state!==`here`),[x,S]=[y(`order`),y(`despatch`)],C={order:x.length>1,despatch:S.length>1},w=f||v.length<=200?v:v.filter((e,t)=>t<200||e.differences.length>0),T=r.otherSeller>=0?i[r.otherSeller]?.doc:void 0,E=t=>{let n=y(t).map(e=>i[e.file].doc),r=Math.max(n.length,n.length===0?b(t).length:0)>1,[o,s]=t===`order`?[`order`,e(r?`mtOrders`:`mtOrder`)]:[`note`,e(r?`mtNotes`:`mtNote`)];if(n.length===0)return J.jsx(Tm,{t:e,side:o,title:s,named:b(t),unread:a});let[c]=n;return J.jsxs(wm,{t:e,side:o,title:s,numbers:n.map(e=>e.number),children:[n.length===1&&c&&J.jsx(`span`,{className:`paper-sub`,children:Sm([c.issueDate,(t===`order`?c.buyer:c.seller).name])}),t===`order`&&T&&J.jsxs(`span`,{className:`paper-sub`,children:[e(`seller`),`: `,J.jsx(`span`,{className:`is-ref`,children:T.seller.name})]})]})},D=n=>{let r=gr(n),i=r===`open`?n.lines.find(e=>u.has(e)):void 0;if(n.differences.length===0&&r!==`differs`){let t=r===`agrees`||r===`order-only`||r===`note-only`;return J.jsxs(J.Fragment,{children:[J.jsxs(`p`,{className:t?`gap-word is-fine`:`gap-word`,children:[t&&J.jsx(Cl,{verdict:`pass`,label:``}),e(vm[r])]}),i!==void 0&&J.jsx(`button`,{type:`button`,className:`btn gap-ask`,onClick:()=>d(i),children:e(`mtAskOpen`)})]})}return n.differences.map(r=>{let i=o.get(r)??0,a=r.money?_u(r.money):r.quantity&&n.invoiced?`+${vu({value:r.quantity,unit:n.invoiced.unit},t)}`:``,l=s(r),u=r.kind===`higher`?`mtRowHigher`:r.kind===`lower`?`mtRowLower`:r.kind===`unordered`?`mtNotOrdered`:`mtRowUnlike`;return J.jsxs(`p`,{className:`gap${r.kind===`lower`?` is-lower`:``}${a===``?` is-word`:``}${l===`accepted`?` is-accepted`:``}`,children:[J.jsx(`strong`,{children:a||e(u)}),J.jsx(`button`,{type:`button`,id:`mark-${i}`,className:`mark mark-${r.kind===`lower`?`info`:`warning`}${l===`accepted`?` is-settled`:``}`,onClick:()=>c(i),"aria-label":[e(`markLabel`,{n:i+1,rule:e(uu(ya[r.kind]))}),...l?[e(ym[l])]:[]].join(`, `),children:i+1}),l&&J.jsxs(`span`,{className:`gap-said`,children:[l===`accepted`&&J.jsx(Cl,{verdict:`pass`,label:``}),e(ym[l])]})]},i)})},O=a=>{let o=new Set(a.differences.map(e=>e.kind)),s=o.has(`ordered`)||o.has(`delivered`)||o.has(`together`),c=a.differences.some(e=>e.unlike.some(e=>e.what===`unit`||e.what===`number`)),l=o.has(`higher`)||o.has(`lower`),u=e=>s&&(Cu(e,a.invoiced)||o.has(`together`))?`is-ref`:c?`is-odd`:``,d=a.by===`reader`||a.by===`item`?J.jsx(`p`,{className:`cell-by`,children:e(a.by===`reader`?`mtByReader`:`mtByItem`)}):null,f=a.order?i[a.order.file].doc:null,p=a.order&&f?f.lines[a.order.line]:null,m=x.length===0?J.jsx(`td`,{role:`cell`,className:`ghost is-order`}):f&&p?J.jsx(bm,{t:e,lang:t,side:`order`,lines:[{...p,price:yu(p,f.currency,e,t),doc:C.order?f.number:``}],sum:null,tone:u(a.ordered),priceTone:l?`is-ref`:``,children:d}):J.jsxs(xm,{side:`order`,children:[e(a.open===null?a.unordered?`mtNotOrdered`:`mtRowNoOrder`:`mtRowOpen`),a.unordered&&d]}),h=S.length===0?J.jsx(`td`,{role:`cell`,className:`ghost is-note`}):a.notes.length>0?J.jsx(bm,{t:e,lang:t,side:`note`,lines:a.notes.map(e=>({...i[e.file].doc.lines[e.line],price:``,doc:C.despatch?i[e.file].doc.number:``})),sum:a.delivered,tone:u(a.delivered)}):J.jsx(xm,{side:`note`,children:e(a.open!==null||r.loose.length>0?`mtRowOpen`:a.delivered===null?`mtNoNoteFor`:`mtNotSent`)}),g=a.lines.map(e=>n.lines[e]),v=g.length===1?g[0].net:``;return J.jsxs(J.Fragment,{children:[!_&&m,!_&&h,J.jsx(bm,{t:e,lang:t,side:`invoice`,lines:g.map((r,i)=>({id:r.id||String((a.lines[i]??0)+1),name:r.name,quantity:r.quantity,unit:r.unit,price:yu(r,n.currency,e,t),doc:``})),sum:a.invoiced,tone:s||o.has(`unordered`)?`is-off`:c?`is-odd`:``,priceTone:l?`is-off`:``,children:v!==``&&J.jsxs(`p`,{className:`cell-net`,children:[e(`colNet`),` `,v]})})]})};return J.jsxs(`table`,{role:`table`,className:`papers-table`,"aria-label":e(`mtTableLabel`),children:[J.jsx(`thead`,{role:`rowgroup`,children:J.jsxs(`tr`,{role:`row`,className:`papers-row papers-head`,children:[!_&&E(`order`),!_&&E(`despatch`),J.jsx(wm,{t:e,side:`invoice`,title:e(n.kind===`credit-note`?`creditNote`:`invoice`),numbers:[n.number],children:J.jsxs(`span`,{className:`paper-sub`,children:[n.issueDate!==``&&`${n.issueDate}, `,J.jsx(`span`,{className:T?`is-off`:void 0,children:n.seller.name})]})}),g&&J.jsxs(`th`,{role:`columnheader`,scope:`col`,className:`gap-cell`,children:[J.jsx(`span`,{children:e(`mtDiff`)}),` `,J.jsx(`span`,{children:n.currency})]})]})}),w.length>0&&J.jsx(`tbody`,{role:`rowgroup`,ref:m,children:w.map(e=>J.jsxs(`tr`,{role:`row`,tabIndex:-1,className:`papers-row`,"data-say":g?gr(e):void 0,children:[O(e),g&&J.jsx(`td`,{role:`cell`,className:`gap-cell`,children:D(e)})]},e.lines[0]))}),w.length<v.length&&J.jsx(`tfoot`,{role:`rowgroup`,children:J.jsx(`tr`,{role:`row`,className:`rows-rest`,children:J.jsxs(`td`,{role:`cell`,colSpan:4,children:[J.jsx(`span`,{children:e(`rowsShown`,{shown:w.length,total:v.length})}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:h,children:e(`showAllRows`)})]})})})]})}var eh={differs:`mtDiffers`,open:`mtOpen`,agrees:`mtAgrees`,partly:`mtPartly`,missing:`mtMissing`,unnamed:`mtUnnamed`,credit:`creditNote`},th={"no-price":`mtNoPrice`,extra:`mtAdjusted`,unit:`mtPerOther`},nh=5,rh=10,ih=e=>{let t=e.vatId||e.registrationId||e.endpoint;return`${e.name||e.tradingName}${t===``?``:` (${t})`}`.trim()},ah=[[`accepted`,`wdAccepted`],[`returned`,`wdReturned`],[`open`,`wdOpen`]];function oh({t:e,lang:t,item:n,view:r,match:i,files:a,unread:o,pairs:s,onPair:c,settled:u,onSettle:d,decision:f,nameOf:p,spotlight:m,onReview:h,start:g}){let{noteBox:_,choose:v}=dd(f),y=l.useRef(null);fd(y);let[b,x]=l.useState(null),[S,C]=l.useState(!1),[w,T]=l.useState(null),E=_r(i),D=i.state===`compared`,O=l.useMemo(()=>mo(fo(r,i,a)),[r,i,a]),k=l.useMemo(()=>O.flatMap(e=>e.about===null||e.about===`extras`?[]:[{point:e,...e.about,severity:e.about.difference.kind===`lower`?`info`:`warning`}]),[O]),A=S?k:k.slice(0,300),j=l.useMemo(()=>new Map(k.map((e,t)=>[e.difference,t])),[k]),M=l.useMemo(()=>new Map(k.map(e=>[e.difference,_o(r,e.point,u)])),[k,r,u]),N=l.useMemo(()=>k.map(e=>M.get(e.difference)===`accepted`?`settled`:e.severity),[k,M]),P=l.useMemo(()=>yo(r,O,u),[r,O,u]),ee=P.accepted.n+P.returned.n,te=(t,n)=>t&&J.jsx(hm,{t:e,about:n,word:_o(r,t,u),onSay:e=>d(go(r,t),e)}),{asked:F,left:ne}=l.useMemo(()=>Tr(r,i,a),[r,i,a]),re=l.useMemo(()=>new Set(F.flatMap(e=>e.of===`invoice`?[e.line]:[])),[F]),ie=l.useMemo(()=>Er(r,i,a,s),[r,i,a,s]),ae=l.useMemo(()=>function(e,t){let n=new Set(e.rows.flatMap(e=>e.order?[`${e.order.file}#${e.order.line}`]:[]));return wr(e,`order`).reduce((e,n)=>e+t[n].doc.lines.length,0)-n.size}(i,a),[i,a]),oe=(e,t)=>{c(e,t),document.getElementById(`match-title`)?.focus()},se=l.useRef(null);l.useEffect(()=>{se.current!==null&&(od(`finding-${se.current}`),se.current=null)},[S]);let ce=e=>{if(e<A.length)return od(`finding-${e}`);se.current=e,C(!0)},le=e=>i.named.some(t=>t.kind===e&&t.state===`here`),ue=i.money&&i.money.v<0n?`mtBelow`:le(`order`)&&le(`despatch`)?`mtBeyondBoth`:le(`order`)?`mtBeyondOrder`:`mtBeyondNote`,de=i.named.filter(e=>e.state===`missing`).map(t=>`${e(t.kind===`order`?`mtOrder`:`mtNote`)} ${t.number}`),fe=[...de.slice(0,nh),...de.length>nh?[e(`andMore`,{n:de.length-nh})]:[]],pe=!!m&&D&&de.length===0;l.useEffect(()=>{if(!pe)return;let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;document.getElementById(`detail-title`)?.scrollIntoView({block:`start`,behavior:e?`auto`:`smooth`}),document.getElementById(`match-title`)?.focus({preventScroll:!0})},[pe]);let{extra:I}=i,L=I?.beyond?{...I,beyond:I.beyond,rule:ya[yn(I)]}:null,me=i.otherSeller>=0?a[i.otherSeller]?.doc:void 0,he=n.result.findings.filter(e=>!e.rule.startsWith(`IX-ORD-`)).length,R=k.length===0&&L===null,z=L===null&&k.length>0&&k.every(e=>e.difference.kind===`together`),B=D&&R&&i.rows.some(e=>e.open===null&&(e.ordered??e.delivered)!==null&&!e.held)&&J.jsx(`p`,{className:`match-say is-fine`,children:e(`mtNoDifference`)}),V=i.rows.every(e=>e.open===null),H=Object.keys(th).flatMap(t=>{let n=i.rows.filter(e=>e.unpriced===t).flatMap(e=>e.lines.map(e=>r.lines[e]?.id||String(e+1))),a=n.length>rh?` ${e(`andMore`,{n:n.length-rh})}`:``;return n.length===0?[]:[e(th[t],{lines:n.slice(0,rh).join(`, `)+a})]}),U=t=>t===null?e(`mtRowUnlike`):`${t.v===0n?W(t,2):_u(t)} ${r.currency}`.trim(),ge=new Set,_e=t=>{let n=[[`whyTitle`,hu(t)],[`doTitle`,gu(t)]].filter(([,e])=>!ge.has(e));for(let[,e]of n)ge.add(e);return n.length>0&&J.jsx(`dl`,{className:`finding-matter`,children:n.map(([t,n])=>J.jsxs(`div`,{children:[J.jsxs(`dt`,{children:[e(t),`:`]}),` `,J.jsx(`dd`,{children:e(n)})]},t))})};return J.jsxs(`div`,{ref:y,className:`detail-body match-body`,"data-outcome":E,children:[J.jsxs(`section`,{className:`findings`,"aria-labelledby":`match-title`,children:[J.jsx(`div`,{className:`findings-scroll`,children:J.jsxs(`div`,{children:[J.jsxs(`h3`,{id:`match-title`,tabIndex:-1,children:[e(D&&(me||!R)?`mtTitle`:eh[E]),` `,O.length>0&&J.jsx(`span`,{className:`findings-count is-warning`,children:O.length})]}),m&&J.jsxs(`p`,{className:`spotlight-note`,children:[J.jsxs(`strong`,{children:[e(`caseShown`),`.`]}),` `,m]}),i.state===`credit`&&J.jsx(`p`,{className:`match-say`,children:e(`mtStateCredit`)}),i.state===`unnamed`&&J.jsx(`p`,{className:`match-say`,children:e(`mtStateUnnamed`)}),i.state===`missing`&&de.length>0&&J.jsxs(J.Fragment,{children:[J.jsx(`p`,{className:`match-say`,children:e(`mtStateMissing`)}),J.jsx(`ul`,{className:`match-names`,children:fe.map(e=>J.jsx(`li`,{children:e},e))}),o>0&&J.jsx(`p`,{className:`match-say is-open`,children:e(`mtUnreadDocs`,{n:o})})]}),D&&i.rows.length===0&&J.jsx(`p`,{className:`match-say`,children:e(`mtNoLines`)}),D&&z&&J.jsx(`p`,{className:`match-say`,children:e(`mtOnlyTogether`)}),D&&!R&&!z&&J.jsxs(`div`,{className:`match-sum`,role:`group`,"aria-label":e(ue),children:[J.jsx(`p`,{children:i.money?e(ue):e(`mtNoMoney`)}),i.money&&J.jsxs(`p`,{className:`match-money`,children:[_u(i.money),` `,r.currency]}),i.rounded&&J.jsx(`p`,{className:`hint`,children:e(`mtRounded`)})]}),O.length>0&&J.jsx(`p`,{className:`hint`,role:`status`,"data-answered":ee,children:e(`wdCount`,{n:ee,all:O.length})}),!me&&B,i.named.filter(e=>e.state===`several`||e.state===`other`).map((t,n)=>J.jsx(`p`,{className:`match-say is-open`,children:e(t.state===`several`?`mtSeveralDocs`:`mtOtherFirms`,{number:t.number})},n)),F.length>0&&A.length>0&&J.jsx(`button`,{type:`button`,className:`btn match-jump`,onClick:()=>od(`asks-title`),children:e(`mtAskCount`,{n:F.length+ne})}),(!R||me)&&J.jsxs(`ol`,{className:`finding-list`,children:[me&&J.jsxs(`li`,{className:`finding finding-warning`,children:[J.jsx(`div`,{className:`finding-head`,children:J.jsx(`h4`,{children:e(uu(`IX-ORD-08`))})}),J.jsxs(`dl`,{className:`cmp cmp-total is-text`,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e(`mtSellerOrder`)}),J.jsx(`dd`,{children:ih(me.seller)})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e(`mtSellerInvoice`)}),J.jsx(`dd`,{children:ih(r.seller)})]})]}),_e(`IX-ORD-08`)]}),A.map(({point:n,row:o,difference:s,severity:c},l)=>J.jsxs(`li`,{id:`finding-${l}`,tabIndex:-1,className:`finding finding-${c}`,onPointerEnter:()=>x(l),onPointerLeave:()=>x(null),onFocus:()=>x(l),onBlur:()=>x(null),children:[J.jsxs(`div`,{className:`finding-head`,children:[J.jsx(`span`,{id:`issue-${l}`,className:`mark mark-${c}${M.get(s)===`accepted`?` is-settled`:``}`,children:l+1}),J.jsx(`h4`,{children:e(uu(ya[s.kind]))}),J.jsx(`button`,{type:`button`,className:`locate`,onClick:()=>od(`mark-${l}`),"aria-label":e(`showOnInvoice`,{n:l+1}),title:e(`showOnInvoice`,{n:l+1}),children:J.jsx(El,{})})]}),J.jsx(Su,{t:e,lang:t,view:r,files:a,row:o,difference:s,nameOf:p}),te(n,e(`wdAbout`,{n:l+1})),(le(`order`)||o.notes.length>0)&&J.jsx(`button`,{type:`button`,className:`btn btn-quiet pair-again`,"aria-expanded":w===s,onClick:()=>{lm.flushSync(()=>T(w===s?null:s)),document.querySelector(`#finding-${l} .ask select`)?.focus()},children:e(`mtAgain`)}),w===s&&J.jsx(`ol`,{className:`asks-again`,children:Tr(r,i,a,void 0,o).asked.map(n=>J.jsx(pm,{t:e,lang:t,question:n,onAnswer:oe},n.key))}),_e(ya[s.kind])]},l)),L&&J.jsxs(`li`,{className:`finding finding-${L.beyond.v>0n?`warning`:`info`}`,"data-extras":!0,children:[J.jsx(`div`,{className:`finding-head`,children:J.jsx(`h4`,{children:e(uu(L.rule))})}),J.jsxs(`div`,{className:`weighed`,children:[J.jsx(`p`,{className:`weighed-line`,children:[e(`docAllowances`),pi(r)].filter(e=>e!==``).join(`: `)}),J.jsxs(`dl`,{className:`cmp cmp-total`,children:[L.agreed&&L.money&&L.agreed.v!==0n&&J.jsxs(J.Fragment,{children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e(`mtOrdered`)}),J.jsx(`dd`,{className:`cmp-value`,children:U(L.agreed)})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e(`mtInvoiced`)}),J.jsx(`dd`,{className:`cmp-value`,children:U(L.money)})]})]}),J.jsxs(`div`,{className:`cmp-gap`,children:[J.jsx(`dt`,{children:e(`mtDiff`)}),J.jsx(`dd`,{children:U(L.beyond)})]})]})]}),te(O.find(e=>e.about===`extras`),e(`docAllowances`)),_e(L.rule)]})]}),me&&B,A.length<k.length&&J.jsxs(`p`,{className:`hint`,children:[e(`findingsShown`,{shown:A.length,total:k.length}),` `,J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>ce(A.length),children:e(`showAllRows`)})]}),ee>0&&J.jsxs(J.Fragment,{children:[J.jsx(`dl`,{className:`cmp cmp-total settled-parts`,"aria-label":e(`wdParts`),children:ah.filter(([e])=>P[e].n>0).map(([t,n])=>J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e(n,{n:P[t].n})}),J.jsx(`dd`,{className:`cmp-value`,children:P[t].money?`${_u(P[t].money)} ${r.currency}`.trim():e(`wdNoSum`)})]},t))}),ie.length===0&&J.jsx(`p`,{className:`hint`,children:e(`mtKeptVisit`)})]}),F.length>0&&J.jsxs(`section`,{className:`asks`,"aria-labelledby":`asks-title`,children:[J.jsx(`h4`,{id:`asks-title`,tabIndex:-1,children:e(`mtAskTitle`)}),J.jsx(`ol`,{children:F.map(n=>J.jsx(pm,{t:e,lang:t,question:n,onAnswer:oe},n.key))}),ne>0&&J.jsx(`p`,{className:`hint`,children:e(`mtAskLeft`,{n:ne})})]}),J.jsx(gm,{t:e,answers:ie,onUndo:e=>oe(e,null)}),D&&J.jsxs(`ul`,{className:`match-hints`,children:[de.length>0&&J.jsx(`li`,{className:`is-open`,children:e(`mtMissingDocs`,{names:fe.join(`, `)})}),de.length>0&&o>0&&J.jsx(`li`,{className:`is-open`,children:e(`mtUnreadDocs`,{n:o})}),I&&!I.beyond&&J.jsx(`li`,{className:`is-open`,children:e(`mtExtrasOpen`,{here:U(I.money),there:U(I.agreed)})}),H.map(e=>J.jsx(`li`,{children:e},e)),i.forOthers>0&&J.jsx(`li`,{children:e(`mtForOthers`,{n:i.forOthers})}),ae>0&&V&&J.jsx(`li`,{children:e(`mtNotInvoiced`,{n:ae})}),J.jsx(`li`,{children:e(`mtHintOwn`)})]}),!D&&i.state!==`credit`&&g,D&&J.jsx(sd,{note:f.note,t:e,box:_}),he>0&&J.jsxs(`p`,{className:`match-more`,children:[J.jsx(`span`,{children:e(`mtReviewMore`,{n:he})}),J.jsx(`button`,{type:`button`,className:`btn`,onClick:h,children:e(`mtReviewOpen`)})]})]})}),D&&J.jsx(ud,{item:n,decision:f,choose:v,t:e})]}),J.jsx(`div`,{className:`papers`,children:J.jsx(Em,{t:e,lang:t,view:r,match:i,files:a,unread:o,numberOf:j,said:e=>M.get(e)??null,onMark:ce,asked:re,onAsk:e=>od(dm(e))})}),A.length>0&&J.jsx(nd,{severities:N,version:`${n.name}|${A.length}|${t}|${s.size}|${F.length}|${N.slice(0,20).join()}`,active:b,paper:`.papers`})]})}var sh={copy:`mtAloneCopy`,"no-number":`mtAloneNoNumber`,several:`mtAloneSeveral`,other:`mtAloneOther`,passed:`mtAlonePassed`,"not-named":`mtAloneNotNamed`};function ch(e,{state:t,item:n},r){return t===`done`?n.kind===null?e(`mtDocUnreadable`,{why:n.problem}):n.alone===`not-named`&&r?e(`mtAloneUnchecked`):n.alone===null?e(`mtDocWith`,{names:n.invoices.length>3?`${n.invoices.slice(0,3).join(`, `)} +${n.invoices.length-3}`:n.invoices.join(`, `)}):e(sh[n.alone]):e(t===`stopped`?`rowStopped`:`mtDocWaiting`)}function lh({t:e,docs:t,unchecked:n,onRemove:r,onBelongs:i,canBelong:a}){let o=l.useRef(null);return t.length===0?null:J.jsxs(`details`,{className:`pdfs`,open:!0,children:[J.jsx(`summary`,{ref:o,children:e(`mtDocsTitle`,{n:t.length})}),J.jsx(`ul`,{children:t.map(s=>{let c=s.state===`done`&&(s.item.kind===null||s.item.alone!==null);return J.jsxs(`li`,{className:c?`pdf is-lone`:`pdf is-paper`,"data-doc":s.item.kind??(s.state===`done`?`unreadable`:`waiting`),"data-alone":s.item.alone??void 0,children:[J.jsx(`span`,{className:`pdf-name`,children:s.name}),J.jsxs(`span`,{className:`pdf-state`,children:[s.item.kind!==null&&J.jsxs(`strong`,{children:[e(s.item.kind===`order`?`mtOrder`:`mtNote`),` `,s.item.number||e(`noNumber`),`:`,` `]}),ch(e,s,n)]}),J.jsx(`button`,{type:`button`,className:`pdf-remove`,"aria-label":e(`pdfRemove`,{name:s.name}),title:e(`pdfRemove`,{name:s.name}),onClick:()=>{r(s.id),(t.length>1?o.current:document.getElementById(`detail-title`))?.focus()},children:`×`}),i&&s.file>=0&&a?.(s)&&J.jsx(`button`,{type:`button`,className:`btn pdf-do`,"aria-label":`${e(`mtBelongs`)}: ${s.name}`,onClick:()=>i(s.file),children:e(`mtBelongs`)})]},s.id)})})]})}var uh={differs:`differs`,open:`open`,agrees:`agrees`,partly:`missing`,missing:`missing`,unnamed:`none`,credit:`none`},dh=[[`differs`,`mtDiffers`],[`open`,`mtOpen`],[`agrees`,`mtAgrees`],[`missing`,`mtMissing`],[`none`,`mtNone`]];function fh({outcome:e,label:t}){return e===`agrees`?J.jsx(Cl,{verdict:`pass`,label:t}):e===`differs`||e===`open`?J.jsx(Cl,{verdict:`warnings`,label:t}):J.jsx(Tl,{label:t})}var ph=e=>e===`agrees`?`stamp-pass`:e===`differs`||e===`open`?`stamp-warnings`:`stamp-none`;function mh({t:e,lang:t,rows:n,selected:r,onSelect:i,trade:a,files:o,pairs:s,onPair:c,settled:u,onSettle:d,onBelongs:f,onRemoveDoc:p,decision:m,nameOf:h,spotlight:g,addFiles:_,progress:v,onExport:y,onSample:b,onReview:x,className:S}){let[C,w]=l.useState(`all`),T=l.useMemo(()=>{let e=n.map((e,t)=>({row:e,index:t,outcome:e.match?_r(e.match):null})),t=e=>e.row.match?.state===`compared`;return[...e.filter(t),...e.filter(e=>!t(e))]},[n]),E=e=>e===`all`?T:T.filter(t=>t.outcome!==null&&uh[t.outcome]===e),D=E(C);C!==`all`&&D.length===0&&w(`all`);let O=n[r],k=O?.item??null,A=k?.result.view??null,j=O?.match??null,M=j?_r(j):null,N=e=>{if(e.key!==`ArrowDown`&&e.key!==`ArrowUp`)return;let t=D[D.findIndex(e=>e.index===r)+(e.key===`ArrowDown`?1:-1)];t&&(e.preventDefault(),i(t.index,!1),e.currentTarget.querySelector(`[data-index="${t.index}"]`)?.focus())},P=(e,t,n)=>J.jsxs(`button`,{type:`button`,className:C===e?`chip is-on`:`chip`,"aria-pressed":C===e,onClick:()=>w(e),children:[t,` `,J.jsx(`span`,{children:n})]},e),ee=e=>A!==null&&j!==null&&j.state!==`credit`&&e.item.alone!==`copy`&&!j.named.some(t=>t.file===e.file)&&(e.item.alone!==null||j.state!==`compared`),te=J.jsxs(`div`,{className:`match-start`,children:[a.length===0&&J.jsxs(J.Fragment,{children:[J.jsx(`p`,{children:e(`mtStartText`)}),J.jsx(`div`,{className:`match-start-do`,children:_}),J.jsx(`p`,{className:`match-start-sample`,children:e(`mtStartSample`)}),J.jsx(`button`,{type:`button`,className:`btn btn-go btn-wide`,"data-demo":`match`,onClick:b,children:e(`mtTrySample`)})]}),a.length>0&&J.jsx(`div`,{className:`match-start-do`,children:_})]});return J.jsxs(`main`,{className:S,children:[J.jsxs(`aside`,{className:`index`,"aria-label":e(`mtListLabel`),children:[J.jsxs(`div`,{className:`index-head`,children:[J.jsxs(`div`,{className:`chips`,role:`group`,"aria-label":e(`filterLabel`),children:[P(`all`,e(`filterAll`),T.length),dh.map(([e,t])=>[e,t,E(e).length]).map(([t,n,r])=>r>0&&P(t,e(n),r))]}),v]}),J.jsx(`ul`,{className:`rows`,onKeyDown:N,children:D.map(({row:t,index:n,outcome:a})=>{let o=t.item?.result.view,s=e(a?eh[a]:t.item?`unreadableTitle`:t.state===`stopped`?`rowStopped`:`rowWaiting`);return J.jsx(`li`,{children:J.jsxs(`button`,{type:`button`,"data-index":n,"data-outcome":a??void 0,className:n===r?`row is-selected`:`row`,"aria-current":n===r?`true`:void 0,onClick:e=>{e.currentTarget.focus(),i(n)},children:[a?J.jsx(fh,{outcome:a,label:s}):J.jsx(wl,{state:t.state===`waiting`?`waiting`:`stopped`,label:s}),J.jsxs(`span`,{className:`row-text`,children:[J.jsx(`span`,{className:`row-name`,children:t.name}),o&&J.jsx(`span`,{className:`row-sub`,children:`${o.number||e(`noNumber`)}, ${o.seller.name}`}),J.jsx(`span`,{className:a?`row-sub`:`row-sub row-sub-open`,"aria-hidden":`true`,children:s})]}),t.match?.money&&t.match.money.v!==0n&&J.jsx(`span`,{className:`row-money`,children:_u(t.match.money)})]})},t.id)})}),J.jsxs(`div`,{className:`index-foot`,children:[_,T.some(e=>e.row.match?.state===`compared`)&&J.jsx(`button`,{type:`button`,className:`btn`,"data-export":`match`,disabled:y===null,onClick:()=>y?.(),children:e(`mtExport`)}),J.jsx(lh,{t:e,docs:a,unchecked:n.some(e=>e.state!==`done`),onRemove:p,onBelongs:e=>{f(e),document.getElementById(`match-title`)?.focus()},canBelong:ee})]})]}),O&&J.jsxs(`article`,{className:`detail`,"aria-labelledby":`detail-title`,children:[J.jsxs(`header`,{className:`detail-head`,children:[J.jsxs(`div`,{className:`detail-id`,children:[J.jsx(`p`,{className:`file-name`,children:O.name}),J.jsx(`h2`,{id:`detail-title`,tabIndex:-1,children:A?`${e(A.kind===`credit-note`?`creditNote`:`invoice`)} ${A.number||e(`noNumber`)}`:e(k?`unreadableTitle`:O.state===`stopped`?`stoppedTitle`:`waitingTitle`)})]}),M&&M!==`credit`&&J.jsx(`p`,{className:`stamp ${ph(M)}`,children:e(eh[M])})]}),k&&A&&j?J.jsx(oh,{t:e,lang:t,item:k,view:A,match:j,files:o,unread:a.filter(e=>e.state!==`done`).length,pairs:s,onPair:c,settled:u,onSettle:d,decision:m,nameOf:h,spotlight:g,onReview:x,start:te},O.id):J.jsx(`div`,{className:`detail-body is-single`,children:J.jsx(`section`,{className:`pending`,children:J.jsx(`p`,{children:e(k?`mtStateUnread`:O.state===`stopped`?`stoppedText`:`waitingText`)})})})]})]})}var hh=`modulepreload`,gh=function(e,t){return new URL(e,t).href},_h={},vh={},yh=function(e){return e.pathname.endsWith(`.css`)},bh=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},xh=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=gh(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=yh(i);return bh(_h,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?vh[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:hh,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete vh[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(vh[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Sh=5e6,Ch=500,wh={overview:`tabOverview`,review:`tabReview`,match:`tabMatch`},Th={pass:`verdictPass`,warnings:`verdictWarn`,fail:`verdictFail`},Eh=e=>[...pa.values()].filter(t=>t.source===e).length,eg=[`differs`,`open`,`partly`,`agrees`],tg=400;function ng({label:e,primary:t,big:n,onFiles:r}){return J.jsxs(`label`,{className:`btn file-btn${t?` btn-primary`:``}${n?` btn-big`:``}`,children:[J.jsx(`input`,{type:`file`,multiple:!0,accept:`.xml,application/xml,text/xml,.pdf,application/pdf`,onChange:e=>{let t=Array.from(e.currentTarget.files??[]);e.currentTarget.value=``,t.length>0&&r(t)}}),e]})}function rg(e,t,n,r=`invoice-check`){let i=URL.createObjectURL(new Blob([e],{type:t})),a=document.createElement(`a`);a.href=i,a.download=`${r}-${new Date().toISOString().slice(0,10)}.${n}`,document.body.append(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1e3)}var ig=class extends l.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){if(!this.state.failed)return this.props.children;let{lang:e}=document.documentElement,t=tc(e===`lv`||e===`ru`?e:`en`);return J.jsxs(`main`,{className:`broken`,children:[J.jsxs(`div`,{role:`alert`,children:[J.jsx(`h1`,{children:t(`brokenTitle`)}),J.jsx(`p`,{children:t(`brokenText`)})]}),J.jsx(`button`,{type:`button`,className:`btn btn-go`,onClick:()=>window.location.reload(),children:t(`brokenAgain`)})]})}},ag=document.getElementById(`root`);ag&&u.createRoot(ag).render(J.jsx(l.StrictMode,{children:J.jsx(ig,{children:J.jsx(function(){let[e,t]=l.useState(rc),[n,r]=l.useState(`peppol`),[i,a]=l.useState([]),[o,s]=l.useState(0),[c,u]=l.useState(!1),[p,m]=l.useState(`all`),[h,g]=l.useState(!1),[_,v]=l.useState(null),[b,x]=l.useState(!1),[S,C]=l.useState(`review`),[w,T]=l.useState([]),E=l.useRef(w);E.current=w;let[D,O]=l.useState(new Map),[k,A]=l.useState(new Map),[j,M]=l.useState(gd),[N,P]=l.useState(null),[ee,te]=l.useState([]),[F,ne]=l.useState(null),[re,ie]=l.useState([]),[ae,oe]=l.useState(null),se=l.useRef(1),le=l.useRef(re);le.current=re;let ue=l.useMemo(()=>re.flatMap(e=>e.state.kind===`paper`?[{name:e.name,text:e.state.text}]:[]),[re]),[de,fe]=l.useState(!1),pe=l.useRef(0),I=l.useRef(null),L=l.useRef(!1),me=l.useRef(1),he=l.useRef(i);he.current=i;let R=l.useMemo(()=>tc(e),[e]),z=ip(),B=Tf(i,n,z.known,ue,w,D),V=xp(i),H=B.batch,U=B.waiting>0,[ge,_e]=l.useState(!1);l.useEffect(()=>{if(!U){_e(!1);return}let e=window.setTimeout(()=>_e(!0),tg);return()=>window.clearTimeout(e)},[U]),l.useEffect(()=>{document.documentElement.lang=e;try{localStorage.setItem(`invoice-intelligence.lang`,e)}catch{}},[e]);let ve=l.useRef(null),ye=e=>{let t=document.getElementById(`detail-title`),n=window.matchMedia(`(max-width: 860px)`).matches;(n||e===`title`)&&t?.scrollIntoView({block:n?`start`:`nearest`}),e===`title`&&t?.focus({preventScroll:!0})};l.useEffect(()=>{ve.current&&ye(ve.current),ve.current=null},[o,S]),l.useEffect(()=>{let e=I.current;if(e===null||B.waiting>0||(I.current=null,L.current))return;let t=B.rows.findIndex((t,n)=>n>=e&&t.item?.result.verdict===`fail`);t>=0&&s(t)},[B]);let be=(e,t,n)=>{P(null);let r=e.filter(e=>!ot(e.source)),i=e.filter(e=>ot(e.source)),o=Math.max(500-E.current.length,0);i.length>o&&t.push(R(`tradeSkipped`,{n:500})),i.length>0&&T([...E.current,...i.slice(0,o).map(e=>({id:me.current++,name:e.name,source:e.source}))]),r.length===0&&he.current.length===0&&i.length>0&&t.push(R(`tradeOnly`));let c=he.current,l=Math.max(Ch-c.length,0);r.length>l&&t.push(R(`skippedMany`,{n:Ch}));let u=r.slice(0,l).map(e=>({id:me.current++,name:e.name,source:e.source}));if(u.length>0){let e=n?u.findIndex(e=>e.name===n.open):-1;I.current=c.length,L.current=e>=0,s(c.length+Math.max(e,0)),v(e>=0&&n?{id:u[e]?.id??-1,rule:n.rule,note:n.note}:null),e>=0&&n&&C(n.screen??`review`)}return a([...c,...u]),m(`all`),te(t),u.length},xe=async e=>{let t=[],n=[],r=[],i=[];for(let a of e.slice(0,Ch+100+500+1))try{/\.pdf$/i.test(a.name)||a.type===`application/pdf`||gc(new Uint8Array(await a.slice(0,1024).arrayBuffer()))?i.push(a):a.size>Sh?t.push(a.name):r.length<=Ch+500&&r.push({name:a.name,source:f(new Uint8Array(await a.arrayBuffer()))})}catch{n.push(a.name)}let a=[];S===`match`&&i.length>0&&a.push(R(`tradePdf`,{names:i.map(e=>e.name).join(`, `)})),t.length>0&&a.push(R(`skippedBig`,{names:t.join(`, `)})),n.length>0&&a.push(R(`skippedUnreadable`,{names:n.join(`, `)}));let o=[];if(i.length>0){let e=null;try{e=(await xh(async()=>{let{readPdf:e}=await import(`./read-1PIAjJaZ.js`);return{readPdf:e}},[],import.meta.url)).readPdf}catch{a.push(R(`pdfFailed`,{names:i.map(e=>e.name).join(`, `)}))}let t=Math.max(100-le.current.length,0);for(let[n,s]of(e?i:[]).entries()){oe({done:n,total:i.length});let c={kind:`damaged`};if(n>=t)c={kind:`not-kept`};else if(s.size>15e6)c={kind:`too-big`};else try{let t=await e?.(new Uint8Array(await s.arrayBuffer()));if(t?.kind===`invoice`){let e=t.found.length>1;for(let n of t.found)r.push({name:e?`${s.name} › ${n.attachment}`:s.name,source:n.source});c={kind:`invoice`,attachments:t.found.map(e=>e.attachment),skipped:t.skipped}}else t&&(c=t)}catch{c={kind:`damaged`}}let l={id:se.current++,name:s.name,state:c};c.kind===`not-kept`?a.push(`${s.name}: ${tm(R,l,[],100)}`):o.push(l)}oe(null)}o.length>0&&ie([...le.current,...o]);for(let e of o){let t=(e.state.kind===`paper`||e.state.kind===`invoice`)&&em(e).length===0;!t&&e.state.kind!==`paper`?a.push(`${e.name}: ${tm(R,e,[],100)}`):t||a.push(`${e.name}: ${R(`pdfSkipped`,{list:em(e).map(e=>e.name).join(`, `)})}`)}r.length===0&&he.current.length===0&&o.some(e=>e.state.kind===`paper`)&&a.push(R(`pdfOnly`)),r.length>0||he.current.length>0?be(r,a):te(a)},Se=e=>void be(e.files.flatMap(e=>sf.filter(t=>t.name===e)),[],e),W=()=>{let e=lf.find(e=>e.screen===`match`);e&&Se(e)},Ce=async()=>{let e=of.find(e=>e.name===uf.open);if(!e)return;be([e],[],uf);let{buildPdf:t}=await xh(async()=>{let{buildPdf:e}=await import(`./sample-Co15E1ZH.js`);return{buildPdf:e}},[],import.meta.url);await xe([new File([t({pages:[[...uf.lines]]})],uf.pdf,{type:`application/pdf`})])},we=async()=>{let{buildPdf:e}=await xh(async()=>{let{buildPdf:e}=await import(`./sample-Co15E1ZH.js`);return{buildPdf:e}},[],import.meta.url),t=Td.flatMap(({name:e,from:t})=>{let n=sf.find(e=>e.name===t);return n?[new File([n.source],e,{type:`text/xml`})]:[]}),n=Ed.map(({name:t,pages:n})=>new File([e({pages:n.map(e=>e===`drawing`?e:[...e])})],t,{type:`application/pdf`}));await xe([...t,...n]),ne(0)},Te=l.useRef(null);l.useEffect(()=>{if(F===null){Te.current=null;return}if(i.length===0)return ne(null);let e=ef[F];if(!e||Te.current===F)return;let t=i.findIndex(t=>t.name===e.file),n=i[t];if(e.file===null||n){if(Te.current=F,!n)return C(`review`);L.current=!0,m(`all`),P(null),C(e.screen??`review`),s(t),v(e.rule?{id:n.id,rule:e.rule,note:e.note}:null)}},[F,i.length]);let Ee=F!==null&&ef[F]?.file===null&&S===`review`;l.useEffect(()=>{Ee&&document.querySelector(`.pdfs`)?.scrollIntoView({block:`nearest`})},[Ee]);let et=()=>{let e=re.flatMap(e=>e.state.kind===`paper`?[{name:e.name,text:e.state.text,pages:e.state.pages,read:e.state.read,skipped:e.state.skipped}]:[]),t=e=>e.map(e=>({name:e.name,source:e.source})),r=am({profile:n,files:t(i),decisions:V.all(),papers:e,trade:t(w)},new Date().toISOString());r.length>6e7?te([R(`projectNotSaved`)]):rg(r,`application/json`,`json`,`invoice-project`)},tt=async e=>{if(e.size>6e7)return te([R(`projectTooBig`,{mb:Math.ceil(e.size/1e6)})]);let t=``;try{t=await e.text()}catch{return te([R(`projectUnreadable`)])}let{project:n,skipped:i}=cm(t);if(!n)return te([R(`projectUnreadable`)]);r(n.profile);let a=[],o=be([...n.files,...n.trade],a),s=new Set(n.prints.slice(0,o)),c=V.offer(new Map([...n.decisions].filter(([e])=>s.has(e)))),l=Math.max(100-le.current.length,0),u=n.papers.slice(0,l).map(e=>({id:se.current++,name:e.name,state:{kind:`paper`,text:e.text,pages:e.pages,read:e.read,skipped:e.skipped,fromProject:!0}}));u.length>0&&ie([...le.current,...u]);let d=[R(`projectLoaded`,{files:o})];c>0&&d.push(R(`projectDecisions`,{n:c})),i>0&&d.push(R(`projectSkipped`,{n:i})),te([...d,...a])},nt=()=>{V.forgetAll(),z.forgetAll();try{for(let e of Object.keys(window.localStorage))e.startsWith(`invoice-intelligence.`)&&window.localStorage.removeItem(e)}catch{}},rt=()=>{a(i.filter((e,t)=>t!==o)),s(Math.max(Math.min(o,i.length-2),0))},it=e=>ie(le.current.filter(t=>t.id!==e)),at=e=>T(E.current.filter(t=>t.id!==e)),G=(e,t)=>O(n=>{let r=new Map(n);return t===null?r.delete(e):r.set(e,t),r}),st=(e,t)=>A(n=>{let r=new Map(n);return t===null?r.delete(e):r.set(e,t),r}),ct=()=>{V.dropMarks(),ie([]),T([]),O(new Map),A(new Map),a([]),te([]),s(0),m(`all`),x(!1),P(null),C(`review`),M(gd),v(null)},lt=e=>Array.from(e.dataTransfer.types).includes(`Files`),ut={onDragEnter:e=>{lt(e)&&(e.preventDefault(),pe.current+=1,fe(!0))},onDragOver:e=>{lt(e)&&e.preventDefault()},onDragLeave:e=>{lt(e)&&(--pe.current,pe.current<=0&&(pe.current=0,fe(!1)))},onDrop:e=>{lt(e)&&(e.preventDefault(),pe.current=0,fe(!1),xe(Array.from(e.dataTransfer.files)))}},dt=V.of,ft=l.useMemo(()=>B.rows.map(e=>e.item?dt(e.id,e.item.result):null),[B.rows,dt]),pt=l.useMemo(()=>cl(B.rows.map(e=>e.item),o,ue),[B.rows,o,ue]),mt=V.printOf,ht=l.useMemo(()=>{let e=new Map;return B.rows.map((t,n)=>{let r=mt(t.id);if(!r)return-1;let i=e.get(r);return i===void 0&&e.set(r,n),i??-1})},[B.rows,mt]),gt=e=>(ht[e]??-1)>=0,_t=l.useMemo(()=>{let e=B.rows[o]?.item?.result.findings.find(e=>e.rule===`IX-DUP-01`)?.basis;return e?B.rows.flatMap((t,n)=>n!==o&&(ht[n]??-1)<0&&ft[n]?.choice===`accepted`&&t.item?.result.findings.some(t=>t.rule===`IX-DUP-01`&&t.basis===e)?[t.name]:[]):[]},[B.rows,o,ht,ft]),vt=ft.filter((e,t)=>e?.choice===`accepted`&&!gt(t)).length,yt=ft.filter((e,t)=>e?.choice===`returned`&&!gt(t)).length,bt=ft.filter((e,t)=>e?.choice===`held`&&!gt(t)).length,xt=i.length-ht.filter(e=>e>=0).length,St=xt-vt-yt,Ct=b&&vt+yt>0,wt=e=>{let t=B.rows.findIndex(t=>t.item===e),n=ft[t];return gt(t)?{choice:`copy of ${B.rows[ht[t]??-1]?.name??``}`,day:``}:n?.choice?{choice:n.news.length>0?`${n.choice}, look again`:n.choice,day:n.day}:n?.mark?{choice:`${n.mark.choice} in the project file, not confirmed here`,day:n.mark.day}:null},Tt=[...B.rows.keys()].map(e=>(o+1+e)%Math.max(B.rows.length,1)).filter(e=>e!==o&&B.rows[e]?.item&&!ft[e]?.choice&&!gt(e)),Et=Tt.find(e=>N?.has(B.rows[e]?.id??-1))??Tt[0]??-1,en=e=>{m(t=>t===`all`||B.rows[e]?.item?.result.verdict===t?t:`all`),P(t=>t?.has(B.rows[e]?.id??-1)?t:null),C(`review`),s(e)},tn=e=>{ve.current=`document`,L.current=!0,en(e)},nn=(e,t=!0)=>{if(L.current=!0,e===o)return t?ye(`document`):void 0;t&&(ve.current=`document`),s(e)},rn=()=>{if(!(e=>B.rows[e]?.match?.state===`compared`)(o)){let e=B.rows.map(e=>e.match?_r(e.match):null),t=eg.map(t=>e.indexOf(t)).find(e=>e>=0);t!==void 0&&(L.current=!0,s(t))}C(`match`)},an=vt+yt+bt>0||V.marks>0?wt:void 0,on=B.rows.map((e,t)=>({row:e,index:t,mine:ft[t]??null})).filter(({row:e,mine:t})=>(!N||N.has(e.id))&&(p===`all`||e.item?.result.verdict===p)&&(!Ct||!t?.choice||t.choice===`held`)),sn=e=>{if(e.key!==`ArrowDown`&&e.key!==`ArrowUp`)return;let t=on.findIndex(e=>e.index===o),n=on[t+(e.key===`ArrowDown`?1:-1)];n&&(e.preventDefault(),nn(n.index,!1),e.currentTarget.querySelector(`[data-index="${n.index}"]`)?.focus())},cn=l.useMemo(()=>ce(B.rows.map((e,t)=>({id:e.id,name:e.name,item:e.item,choice:ft[t]?.choice??null,news:(ft[t]?.news.length??0)>0,copy:(ht[t]??-1)>=0})),(e,t)=>uu(e.rule,t.result.view!==null&&y(e.rule,t.result.view)!==null)),[B.rows,ft,ht]),ln=e=>{let t=e[0];t&&(P(new Set(e.map(e=>e.id))),m(`all`),x(!1),ve.current=`document`,L.current=!0,s(t.index),C(`review`),window.scrollTo(0,0))},un=(e,t,n=`invoices`)=>{let r=t.flatMap(e=>{let{item:t,match:n}=B.rows[e.index]??{};return t?[{item:t,standing:e.held?`on hold`:e.standing,match:n}]:[]}),i=t.filter(e=>e.standing===`pending`).map(e=>e.file);e===`xlsx`?rg(xs(r,i,an,{files:B.tradeFiles,items:H.trade,settled:k}),`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,`xlsx`,n):rg(`﻿${Ss({items:r.map(e=>e.item)},i,an)}`,`text/csv;charset=utf-8`,`csv`,n)},dn=H.totals,fn=(e,t,n)=>J.jsxs(`button`,{type:`button`,className:p===e?`chip is-on`:`chip`,"aria-pressed":p===e,onClick:()=>m(e),children:[t,` `,J.jsx(`span`,{children:n})]}),K=B.rows[o],pn=(U&&ge||!U&&B.stopped>0)&&J.jsx(`div`,{className:`progress`,children:U?J.jsxs(J.Fragment,{children:[J.jsx(`span`,{children:R(`checking`,{done:B.total-B.waiting-B.stopped,total:B.total})}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:B.stop,children:R(`stopCheck`)})]}):J.jsxs(J.Fragment,{children:[J.jsx(`span`,{role:`status`,children:R(`stoppedCount`,{n:B.stopped})}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:B.resume,children:R(`checkRest`)})]})}),mn=e=>{(S===`match`?nn:tn)(e),ve.current=`title`},hn={...l.useMemo(()=>{let[t,n,r]=[K?.item??null,K?.match??null,B.tradeFiles];if(!t)return{note:{text:``,leftOut:0,accepted:0},leaning:null,marked:0};let i=uc(t,R,n&&{match:n,files:r,items:H.items,settled:k,lang:e}),{view:a,findings:o}=t.result;if(!a||!n)return{note:i,leaning:null,marked:0};let s=mo(fo(a,n,r));return{note:i,leaning:xo(o,a,s,k),marked:yo(a,s,k).returned.n}},[K?.item,K?.match,B.tradeFiles,H.items,k,R,e]),decided:ft[o]??{choice:null,day:``,news:[],ready:!1,possible:!0,mark:null},remembered:V.remembered,onChoose:e=>K?.item&&V.choose(K.id,e,K.item.result),onNext:Et>=0?()=>mn(Et):void 0,twins:_t,copyOf:gt(o)?{name:B.rows[ht[o]??-1]?.name??``,open:()=>mn(ht[o]??0)}:void 0};return J.jsxs(`div`,{className:`app`,...ut,children:[J.jsxs(`header`,{className:`top`,children:[J.jsxs(`div`,{className:`brand`,children:[J.jsx(iu,{}),J.jsx(`p`,{className:`maker`,children:`GARAGE 2050`}),J.jsx(`h1`,{children:`Invoice Intelligence`})]}),i.length>0&&J.jsx(`nav`,{className:`tabs`,"aria-label":R(`tabsLabel`),children:[`overview`,`review`,`match`].map(e=>J.jsx(`button`,{type:`button`,"data-screen":e,"aria-current":S===e?`page`:void 0,onClick:()=>e===`match`?rn():e===`review`?en(o):C(e),children:R(wh[e])},e))}),J.jsxs(`div`,{className:`controls`,children:[J.jsxs(`fieldset`,{className:`seg`,"aria-labelledby":`seg-profile`,children:[J.jsx(`legend`,{id:`seg-profile`,children:R(`checkAgainst`)}),J.jsxs(`label`,{children:[J.jsx(`input`,{type:`radio`,name:`profile`,checked:n===`peppol`,onChange:()=>r(`peppol`)}),J.jsx(`span`,{children:R(`profilePeppol`)})]}),J.jsxs(`label`,{children:[J.jsx(`input`,{type:`radio`,name:`profile`,checked:n===`en16931`,onChange:()=>r(`en16931`)}),J.jsx(`span`,{children:R(`profileEn`)})]})]}),J.jsxs(`fieldset`,{className:`seg`,"aria-labelledby":`seg-language`,children:[J.jsx(`legend`,{id:`seg-language`,children:R(`language`)}),J.jsxs(`label`,{children:[J.jsx(`input`,{type:`radio`,name:`lang`,checked:e===`en`,onChange:()=>t(`en`)}),J.jsx(`span`,{lang:`en`,children:`English`})]}),J.jsxs(`label`,{children:[J.jsx(`input`,{type:`radio`,name:`lang`,checked:e===`lv`,onChange:()=>t(`lv`)}),J.jsx(`span`,{lang:`lv`,children:`Latviešu`})]}),J.jsxs(`label`,{children:[J.jsx(`input`,{type:`radio`,name:`lang`,checked:e===`ru`,onChange:()=>t(`ru`)}),J.jsx(`span`,{lang:`ru`,children:`Русский`})]})]})]})]}),J.jsxs(`div`,{className:`notices`,role:`status`,children:[ae&&J.jsx(`p`,{children:R(`pdfReading`,{done:ae.done,total:ae.total})}),ee.map((e,t)=>J.jsx(`p`,{children:e},t))]}),i.length===0?J.jsxs(`main`,{className:`empty`,children:[J.jsx(`img`,{className:`empty-art`,src:df,alt:``,width:1140,height:800}),J.jsx(`h2`,{children:R(`heroTitle`)}),J.jsx(`p`,{className:`empty-text`,children:R(`heroText`)}),J.jsxs(`div`,{className:`starts`,children:[J.jsxs(`div`,{className:`start`,children:[J.jsx(`button`,{type:`button`,className:`btn btn-go btn-big`,"data-demo":`inbox`,onClick:()=>void we(),children:R(`tryDemo`)}),J.jsx(`p`,{className:`hint`,children:R(`tryDemoHint`)})]}),J.jsxs(`div`,{className:`start`,children:[J.jsx(ng,{big:!0,label:R(`useOwn`),onFiles:e=>void xe(e)}),J.jsx(`p`,{className:`hint`,children:R(`useOwnHint`)})]})]}),J.jsx(rm,{t:R,pdfs:re,rows:B.rows,kept:100,onRemove:it}),J.jsx(lh,{t:R,docs:B.trade,unchecked:!1,onRemove:at}),J.jsxs(`section`,{className:`how`,"aria-labelledby":`how-title`,children:[J.jsx(`h3`,{id:`how-title`,children:R(`howTitle`)}),J.jsxs(`ol`,{children:[J.jsxs(`li`,{children:[J.jsx(`strong`,{children:R(`how1Title`)}),J.jsx(`span`,{children:R(`how1Text`)})]}),J.jsxs(`li`,{children:[J.jsx(`strong`,{children:R(`how2Title`)}),J.jsx(`span`,{children:R(`how2Text`)})]}),J.jsxs(`li`,{children:[J.jsx(`strong`,{children:R(`how3Title`)}),J.jsx(`span`,{children:R(`how3Text`)})]})]})]}),J.jsxs(`dl`,{className:`facts`,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{children:R(`factLocalTitle`)}),J.jsx(`dd`,{children:R(`factLocalText`)})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:R(`factRulesTitle`,{n:pa.size})}),J.jsx(`dd`,{children:R(`factRulesText`,{en:Eh(`EN16931`),peppol:Eh(`PEPPOL`),own:Eh(`OWN`)})})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:R(`factCheckedTitle`)}),J.jsx(`dd`,{children:R(`factCheckedText`)})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:R(`factLimitTitle`)}),J.jsx(`dd`,{children:R(`factLimitText`)})]})]}),J.jsxs(`section`,{className:`cases`,"aria-labelledby":`cases-title`,children:[J.jsx(`h3`,{id:`cases-title`,children:R(`moreTitle`)}),J.jsx(`ul`,{children:lf.map(t=>J.jsx(`li`,{children:J.jsxs(`button`,{type:`button`,className:`case`,"data-case":t.id,onClick:()=>Se(t),children:[J.jsx(`span`,{className:`case-title`,children:R(t.title)}),J.jsx(`span`,{className:`case-text`,children:R(t.text)}),J.jsxs(`span`,{className:`case-files`,children:[R(`caseOpen`),`: `,nc(R,e,`files`,t.files.length)]})]})},t.id))})]}),J.jsxs(`div`,{className:`pdf-demo`,children:[J.jsx(`img`,{className:`pdf-demo-art`,src:ff,alt:``,width:640,height:448}),J.jsxs(`p`,{children:[J.jsx(`span`,{children:R(`pdfDemoText`)}),J.jsx(`button`,{type:`button`,className:`btn`,"data-demo":`pdf`,onClick:()=>void Ce(),children:R(`pdfDemoOpen`)})]})]}),J.jsxs(`div`,{className:`empty-actions`,children:[J.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>be(of,[]),children:R(`loadSamples`,{n:of.length})}),J.jsx(wp,{label:R(`projectLoad`),onLoad:e=>void tt(e)})]}),J.jsx(`p`,{className:`hint`,children:R(`samplesHint`)})]}):J.jsxs(J.Fragment,{children:[F!==null&&J.jsx(cf,{t:R,step:F,onStep:ne,onEnd:()=>ne(null),onDone:()=>{ne(null),C(`overview`)}}),S===`overview`?J.jsx(yd,{t:R,lang:e,entries:cn,look:j,onLook:M,stopped:B.stopped,onPause:B.stop,onResume:B.resume,onOpen:tn,onStart:ln,onExport:un,addFiles:J.jsx(ng,{label:R(`addFiles`),onFiles:e=>void xe(e)}),className:F===null?`overview`:`overview has-tour`}):S===`match`?J.jsx(mh,{t:R,lang:e,rows:B.rows,selected:o,onSelect:nn,trade:B.trade,files:B.tradeFiles,pairs:D,onPair:G,settled:k,onSettle:st,onBelongs:e=>{let t=K?.item?.result.view;t&&O(n=>er(n,t,B.tradeFiles,e))},onRemoveDoc:at,decision:hn,nameOf:e=>H.items[e]?.name??``,spotlight:_&&_.id===K?.id?R(_.note):null,addFiles:J.jsx(ng,{label:R(`addFiles`),onFiles:e=>void xe(e)}),progress:pn,onExport:U?null:()=>un(`xlsx`,cn,`order-comparison`),onSample:W,onReview:()=>{ve.current=`title`,en(o)},className:F===null?`work is-match`:`work is-match has-tour`}):J.jsxs(`main`,{className:F===null?`work`:`work has-tour`,children:[J.jsxs(`aside`,{className:`index`,"aria-label":R(`listLabel`),children:[J.jsxs(`div`,{className:`index-head`,children:[J.jsx(`p`,{className:`index-total`,children:nc(R,e,`files`,i.length)}),J.jsxs(`div`,{className:`chips`,role:`group`,"aria-label":R(`filterLabel`),children:[fn(`all`,R(`filterAll`),i.length),fn(`fail`,R(`filterFail`),dn.fail),fn(`warnings`,R(`filterWarn`),dn.warnings),fn(`pass`,R(`filterPass`),dn.pass)]}),N&&J.jsxs(`p`,{className:`queue-line`,children:[J.jsx(`span`,{children:R(`queueOn`,{files:nc(R,e,`files`,on.length)})}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>P(null),children:R(`queueOff`)})]}),V.marks>0&&J.jsxs(`p`,{className:`marks-line`,children:[J.jsx(`span`,{children:R(`marksLine`,{n:V.marks})}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>{c&&te([R(`marksTaken`,{n:V.takeOverMarks()})]),u(!c)},onBlur:()=>u(!1),children:c?R(`marksTakeSure`,{n:V.marks}):R(`marksTake`)}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:V.dropMarks,children:R(`marksDrop`)})]}),vt+yt+bt>0&&J.jsxs(`div`,{className:`decided-line`,children:[J.jsxs(`button`,{type:`button`,className:Ct?`chip-open is-on`:`chip-open`,"aria-pressed":Ct,onClick:()=>x(!Ct),children:[R(`filterOpen`),` `,J.jsx(`span`,{children:St})]}),J.jsxs(`p`,{className:St===0?`decided is-all`:`decided`,role:`status`,children:[J.jsx(`progress`,{max:xt,value:vt+yt,"aria-hidden":`true`}),J.jsxs(`span`,{children:[St===0?R(`decidedAll`,{total:xt,accepted:vt,returned:yt}):R(`decidedOf`,{done:vt+yt,total:xt}),bt>0&&`. ${R(`heldCount`,{n:bt})}`]})]})]}),pn]}),J.jsxs(`ul`,{className:`rows`,onKeyDown:sn,children:[on.map(({row:e,index:t,mine:n})=>J.jsx(`li`,{children:J.jsxs(`button`,{type:`button`,"data-index":t,className:t===o?`row is-selected`:`row`,"aria-current":t===o?`true`:void 0,onClick:e=>{e.currentTarget.focus(),nn(t)},children:[e.item?J.jsx(Cl,{verdict:e.item.result.verdict,label:R(Th[e.item.result.verdict])}):J.jsx(wl,{state:e.state===`stopped`?`stopped`:`waiting`,label:R(e.state===`stopped`?`rowStopped`:`rowWaiting`)}),J.jsxs(`span`,{className:`row-text`,children:[J.jsx(`span`,{className:`row-name`,children:e.name}),J.jsx(`span`,{className:e.item?`row-sub`:`row-sub row-sub-open`,children:e.item?e.item.result.view?`${e.item.result.view.number||R(`noNumber`)}, ${e.item.result.view.seller.name}`:R(`unreadableTitle`):R(e.state===`stopped`?`rowStopped`:`rowWaiting`)})]}),gt(t)?J.jsx(`span`,{className:`row-mine is-copy`,children:R(`rowCopy`)}):n?.choice&&J.jsx(`span`,{className:n.news.length>0?`row-mine is-news`:`row-mine is-${n.choice}`,children:R(n.news.length>0?`rowLookAgain`:n.choice===`accepted`?`rowAccepted`:n.choice===`held`?`rowHeld`:`rowReturned`)})||n?.mark&&J.jsx(`span`,{className:`row-mine is-project`,children:R(n.mark.choice===`accepted`?`rowMarkAccepted`:n.mark.choice===`held`?`rowMarkHeld`:`rowMarkReturned`)}),e.item&&e.item.result.findings.length>0&&J.jsx(`span`,{className:`row-count row-count-${e.item.result.verdict}`,children:e.item.result.findings.length})]})},e.id)),on.length===0&&J.jsx(`li`,{className:`rows-empty`,children:R(`emptyFilter`)})]}),J.jsxs(`div`,{className:`index-foot`,children:[J.jsx(ng,{label:R(`addFiles`),onFiles:e=>void xe(e)}),J.jsxs(`div`,{className:`report`,role:`group`,"aria-labelledby":`report-title`,children:[J.jsx(`p`,{id:`report-title`,children:R(`report`)}),J.jsx(`button`,{type:`button`,className:`btn`,disabled:U,onClick:()=>rg(`﻿${hs(H,B.unchecked,an)}`,`text/csv;charset=utf-8`,`csv`),children:R(`exportCsv`)}),J.jsx(`button`,{type:`button`,className:`btn`,disabled:U,onClick:()=>rg(Cs(H,new Date().toISOString(),B.unchecked,an),`application/json`,`json`),children:R(`exportJson`)}),J.jsx(`button`,{type:`button`,className:`btn`,disabled:U,onClick:()=>rg(`﻿${Ss(H,B.unchecked,an)}`,`text/csv;charset=utf-8`,`csv`,`invoice-list`),children:R(`exportList`)}),J.jsx(`p`,{className:`hint`,children:R(`exportListHint`)})]}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:ct,children:R(`clearList`)}),J.jsx(rm,{t:R,pdfs:re,rows:B.rows,kept:100,onRemove:it}),J.jsx(lh,{t:R,docs:B.trade,unchecked:B.unchecked.length>0,onRemove:at}),J.jsx(Sp,{t:R,files:i.length,onSave:et,onLoad:e=>void tt(e)}),J.jsx(np,{sellers:z,t:R,onSave:e=>rg(e,`application/json`,`json`,`confirmed-accounts`)}),V.kept>0&&J.jsxs(`p`,{className:`decisions-kept`,children:[J.jsx(`span`,{children:R(`decisionsKept`,{n:V.kept})}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:()=>{h&&V.forgetAll(),g(!h)},onBlur:()=>g(!1),children:h?R(`decisionsForgetSure`,{n:V.kept}):R(`decisionsForget`)})]})]})]}),K?.item&&J.jsx(pd,{item:K.item,t:R,lang:e,onRemove:rt,sellers:z,spotlight:_&&_.id===K.id?{rule:_.rule,text:R(_.note)}:null,compare:pt,decision:hn,files:B.tradeFiles,nameOf:e=>H.items[e]?.name??``,settled:k,onMatch:()=>{ve.current=`title`,C(`match`)}},`${K.id}-${n}`),K&&!K.item&&J.jsxs(`article`,{className:K.state===`stopped`?`detail`:`detail is-waiting`,"aria-labelledby":`detail-title`,children:[J.jsxs(`header`,{className:`detail-head`,children:[J.jsxs(`div`,{className:`detail-id`,children:[J.jsx(`p`,{className:`file-name`,children:K.name}),J.jsx(`h2`,{id:`detail-title`,tabIndex:-1,children:R(K.state===`stopped`?`stoppedTitle`:`waitingTitle`)})]}),J.jsx(`button`,{type:`button`,className:`btn btn-quiet`,onClick:rt,children:R(`remove`)})]}),J.jsx(`div`,{className:`detail-body is-single`,children:J.jsxs(`section`,{className:`pending`,children:[J.jsx(`p`,{children:R(K.state===`stopped`?`stoppedText`:`waitingText`)}),K.state===`stopped`&&J.jsx(`button`,{type:`button`,className:`btn btn-primary`,onClick:B.resume,children:R(`checkNow`)})]})})]})]})]}),J.jsxs(`footer`,{className:`foot`,children:[J.jsx(`p`,{children:R(`factLimitText`)}),J.jsx(`p`,{children:R(`footer`,{version:d})}),J.jsx(Tp,{t:R,decisions:V.kept,sellers:z.known.size,onClear:nt})]}),de&&J.jsx(`div`,{className:`drop-veil`,"aria-hidden":`true`,children:J.jsx(`p`,{children:R(`dropNow`)})})]})},{})})}));export{fc as a,vc as c,mc as i,_c as l,pc as n,wc as o,dc as r,gc as s,hc as t,f as u};