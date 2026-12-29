var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var ee=Array.isArray;function S(){}var C={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return T(e.type,t,e.props)}function E(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function D(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var O=/\/+/g;function ne(e,t){return typeof e==`object`&&e&&e.key!=null?D(``+e.key):t.toString(36)}function re(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(S,S):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function k(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,k(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ne(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(O,`$&/`)+`/`),k(o,r,i,``,function(e){return e})):o!=null&&(E(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(O,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ne(a,u),c+=k(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ne(a,u++),c+=k(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return k(re(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ie(e,t,n){if(e==null)return e;var r=[],i=0;return k(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ae(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var oe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},se={map:ie,forEach:function(e,t,n){ie(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ie(e,function(){t++}),t},toArray:function(e){return ie(e,function(e){return e})||[]},only:function(e){if(!E(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=se,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!w.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)w.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=E,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ae}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=C.T,n={};C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(S,oe)}catch(e){oe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}},e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.2.8`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.8`})),p=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=f()})),m=l(d(),1),h=m.use,g=typeof window<`u`?m.useLayoutEffect:m.useEffect;function _(e){let t=m.useRef({value:e,prev:null}),n=t.current.value;return e!==n&&(t.current={value:e,prev:n}),t.current.prev}function v(e,t,n={},r={}){m.useEffect(()=>{if(!e.current||r.disabled||typeof IntersectionObserver!=`function`)return;let i=new IntersectionObserver(([e])=>{t(e)},n);return i.observe(e.current),()=>{i.disconnect()}},[t,n,r.disabled,e])}function y(e){let t=m.useRef(null);return m.useImperativeHandle(e,()=>t.current,[]),t}function b(e){return e[e.length-1]}function x(e){return typeof e==`function`}function ee(e,t){return x(e)?e(t):e}var S=Object.prototype.hasOwnProperty,C=Object.prototype.propertyIsEnumerable;function w(e){for(let t in e)if(S.call(e,t))return!0;return!1}var T=()=>Object.create(null),te=(e,t)=>E(e,t,T);function E(e,t,n=()=>({}),r=0){if(e===t)return e;if(r>500)return t;let i=t,a=re(e)&&re(i);if(!a&&!(O(e)&&O(i)))return i;let o=a?e:D(e);if(!o)return i;let s=a?i:D(i);if(!s)return i;let c=o.length,l=s.length,u=a?Array(l):n(),d=0;for(let t=0;t<l;t++){let o=a?t:s[t],l=e[o],f=i[o];if(l===f){u[o]=l,(a?t<c:S.call(e,o))&&d++;continue}if(l===null||f===null||typeof l!=`object`||typeof f!=`object`){u[o]=f;continue}let p=E(l,f,n,r+1);u[o]=p,p===l&&d++}return c===l&&d===c?e:u}function D(e){let t=Object.getOwnPropertyNames(e);for(let n of t)if(!C.call(e,n))return!1;let n=Object.getOwnPropertySymbols(e);if(n.length===0)return t;let r=t;for(let t of n){if(!C.call(e,t))return!1;r.push(t)}return r}function O(e){if(!ne(e))return!1;let t=e.constructor;if(t===void 0)return!0;let n=t.prototype;return!(!ne(n)||!n.hasOwnProperty(`isPrototypeOf`))}function ne(e){return Object.prototype.toString.call(e)===`[object Object]`}function re(e){return Array.isArray(e)&&e.length===Object.keys(e).length}function k(e,t,n){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(!k(e[r],t[r],n))return!1;return!0}if(O(e)&&O(t)){let r=n?.ignoreUndefined??!0;if(n?.partial){for(let i in t)if((!r||t[i]!==void 0)&&!k(e[i],t[i],n))return!1;return!0}let i=0;if(!r)i=Object.keys(e).length;else for(let t in e)e[t]!==void 0&&i++;let a=0;for(let o in t)if((!r||t[o]!==void 0)&&(a++,a>i||!k(e[o],t[o],n)))return!1;return i===a}return!1}function ie(e){let t,n,r=new Promise((e,r)=>{t=e,n=r});return r.status=`pending`,r.resolve=n=>{r.status=`resolved`,r.value=n,t(n),e?.(n)},r.reject=e=>{r.status=`rejected`,n(e)},r}function ae(e){return typeof e?.message==`string`?e.message.startsWith(`Failed to fetch dynamically imported module`)||e.message.startsWith(`error loading dynamically imported module`)||e.message.startsWith(`Importing a module script failed`):!1}function oe(e){return!!(e&&typeof e==`object`&&typeof e.then==`function`)}var se=/[\x00-\x1f\x7f"<>`{}]/g;function ce(e){return e.replace(se,e=>`%`+e.charCodeAt(0).toString(16).toUpperCase().padStart(2,`0`))}function le(e){let t;try{t=decodeURI(e)}catch{t=e.replaceAll(/%[0-9A-F]{2}/gi,e=>{try{return decodeURI(e)}catch{return e}})}return ce(t)}var ue=[`http:`,`https:`,`mailto:`,`tel:`];function de(e,t){if(!e)return!1;try{let n=new URL(e);return!t.has(n.protocol)}catch{return!1}}function fe(e){if(!e||!/[%\\\x00-\x1f\x7f]/.test(e)&&!e.startsWith(`//`))return{path:e,handledProtocolRelativeURL:!1};let t=/%25|%5C/gi,n=0,r=``,i;for(;(i=t.exec(e))!==null;)r+=le(e.slice(n,i.index))+i[0],n=t.lastIndex;r+=le(n?e.slice(n):e);let a=!1;return r.startsWith(`//`)&&(a=!0,r=`/`+r.replace(/^\/+/,``)),{path:r,handledProtocolRelativeURL:a}}function pe(e){return/\s|[^\u0000-\u007F]/.test(e)?e.replace(/\s|[^\u0000-\u007F]/gu,encodeURIComponent):e}function me(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function A(){throw Error(`Invariant failed`)}function j(e){let t=new Map,n,r,i=e=>{e.next&&(e.prev?(e.prev.next=e.next,e.next.prev=e.prev,e.next=void 0,r&&(r.next=e,e.prev=r)):(e.next.prev=void 0,n=e.next,e.next=void 0,r&&(e.prev=r,r.next=e)),r=e)};return{get(e){let n=t.get(e);if(n)return i(n),n.value},set(a,o){if(t.size>=e&&n){let e=n;t.delete(e.key),e.next&&(n=e.next,e.next.prev=void 0),e===r&&(r=void 0)}let s=t.get(a);if(s)s.value=o,i(s);else{let e={key:a,value:o,prev:r};r&&(r.next=e),r=e,n||=e,t.set(a,e)}},clear(){t.clear(),n=void 0,r=void 0}}}var M=4,he=5;function ge(e){let t=e.indexOf(`{`);if(t===-1)return null;let n=e.indexOf(`}`,t);return n===-1||t+1>=e.length?null:[t,n]}function N(e,t,n=new Uint16Array(6)){let r=e.indexOf(`/`,t),i=r===-1?e.length:r,a=e.substring(t,i);if(!a||!a.includes(`$`))return n[0]=0,n[1]=t,n[2]=t,n[3]=i,n[4]=i,n[5]=i,n;if(a===`$`){let r=e.length;return n[0]=2,n[1]=t,n[2]=t,n[3]=r,n[4]=r,n[5]=r,n}if(a.charCodeAt(0)===36)return n[0]=1,n[1]=t,n[2]=t+1,n[3]=i,n[4]=i,n[5]=i,n;let o=ge(a);if(o){let[r,s]=o,c=a.charCodeAt(r+1);if(c===45){if(r+2<a.length&&a.charCodeAt(r+2)===36){let e=r+3,a=s;if(e<a)return n[0]=3,n[1]=t+r,n[2]=t+e,n[3]=t+a,n[4]=t+s+1,n[5]=i,n}}else if(c===36){let a=r+1,o=r+2;return o===s?(n[0]=2,n[1]=t+r,n[2]=t+a,n[3]=t+o,n[4]=t+s+1,n[5]=e.length,n):(n[0]=1,n[1]=t+r,n[2]=t+o,n[3]=t+s,n[4]=t+s+1,n[5]=i,n)}}return n[0]=0,n[1]=t,n[2]=t,n[3]=i,n[4]=i,n[5]=i,n}function P(e,t,n,r,i,a,o){o?.(n);let s=r;{let r=n.fullPath??n.from,o=r.length,c=n.options?.caseSensitive??e,l=n.options?.params?.parse??n.options?.parseParams;for(;s<o;){let e=N(r,s,t),o,u=s,d=e[5];switch(s=d+1,a++,e[0]){case 0:{let t=r.substring(e[2],e[3]);if(c){let e=i.static?.get(t);if(e)o=e;else{i.static??=new Map;let e=I(n.fullPath??n.from);e.parent=i,e.depth=a,o=e,i.static.set(t,e)}}else{let e=t.toLowerCase(),r=i.staticInsensitive?.get(e);if(r)o=r;else{i.staticInsensitive??=new Map;let t=I(n.fullPath??n.from);t.parent=i,t.depth=a,o=t,i.staticInsensitive.set(e,t)}}break}case 1:{let t=r.substring(u,e[1]),s=r.substring(e[4],d),f=c&&!!(t||s),p=t?f?t:t.toLowerCase():void 0,m=s?f?s:s.toLowerCase():void 0,h=!l&&i.dynamic?.find(e=>!e.parse&&e.caseSensitive===f&&e.prefix===p&&e.suffix===m);if(h)o=h;else{let e=ve(1,n.fullPath??n.from,f,p,m);o=e,e.depth=a,e.parent=i,i.dynamic??=[],i.dynamic.push(e)}break}case 3:{let t=r.substring(u,e[1]),s=r.substring(e[4],d),f=c&&!!(t||s),p=t?f?t:t.toLowerCase():void 0,m=s?f?s:s.toLowerCase():void 0,h=!l&&i.optional?.find(e=>!e.parse&&e.caseSensitive===f&&e.prefix===p&&e.suffix===m);if(h)o=h;else{let e=ve(3,n.fullPath??n.from,f,p,m);o=e,e.parent=i,e.depth=a,i.optional??=[],i.optional.push(e)}break}case 2:{let t=r.substring(u,e[1]),s=r.substring(e[4],d),l=c&&!!(t||s),f=t?l?t:t.toLowerCase():void 0,p=s?l?s:s.toLowerCase():void 0,m=ve(2,n.fullPath??n.from,l,f,p);o=m,m.parent=i,m.depth=a,i.wildcard??=[],i.wildcard.push(m)}}i=o}if(l&&n.children&&!n.isRoot&&n.id&&n.id.charCodeAt(n.id.lastIndexOf(`/`)+1)===95){let e=I(n.fullPath??n.from);e.kind=he,e.parent=i,a++,e.depth=a,i.pathless??=[],i.pathless.push(e),i=e}let u=(n.path||!n.children)&&!n.isRoot;if(u&&r.endsWith(`/`)){let e=I(n.fullPath??n.from);e.kind=M,e.parent=i,a++,e.depth=a,i.index=e,i=e}i.parse=l??null,i.priority=n.options?.params?.priority??0,u&&!i.route&&(i.route=n,i.fullPath=n.fullPath??n.from)}if(n.children)for(let r of n.children)P(e,t,r,s,i,a,o)}function _e(e,t){if(e.parse&&!t.parse)return-1;if(!e.parse&&t.parse)return 1;if(e.parse&&t.parse&&(e.priority||t.priority))return t.priority-e.priority;if(e.prefix&&t.prefix&&e.prefix!==t.prefix){if(e.prefix.startsWith(t.prefix))return-1;if(t.prefix.startsWith(e.prefix))return 1}if(e.suffix&&t.suffix&&e.suffix!==t.suffix){if(e.suffix.endsWith(t.suffix))return-1;if(t.suffix.endsWith(e.suffix))return 1}return e.prefix&&!t.prefix?-1:!e.prefix&&t.prefix?1:e.suffix&&!t.suffix?-1:!e.suffix&&t.suffix?1:e.caseSensitive&&!t.caseSensitive?-1:!e.caseSensitive&&t.caseSensitive?1:0}function F(e){if(e.pathless)for(let t of e.pathless)F(t);if(e.static)for(let t of e.static.values())F(t);if(e.staticInsensitive)for(let t of e.staticInsensitive.values())F(t);if(e.dynamic?.length){e.dynamic.sort(_e);for(let t of e.dynamic)F(t)}if(e.optional?.length){e.optional.sort(_e);for(let t of e.optional)F(t)}if(e.wildcard?.length){e.wildcard.sort(_e);for(let t of e.wildcard)F(t)}}function I(e){return{kind:0,depth:0,pathless:null,index:null,static:null,staticInsensitive:null,dynamic:null,optional:null,wildcard:null,route:null,fullPath:e,parent:null,parse:null,priority:0}}function ve(e,t,n,r,i){return{kind:e,depth:0,pathless:null,index:null,static:null,staticInsensitive:null,dynamic:null,optional:null,wildcard:null,route:null,fullPath:t,parent:null,parse:null,priority:0,caseSensitive:n,prefix:r,suffix:i}}function ye(e,t){let n=I(`/`),r=new Uint16Array(6);for(let t of e)P(!1,r,t,1,n,0);F(n),t.masksTree=n,t.flatCache=j(1e3)}function be(e,t){e||=`/`;let n=t.flatCache.get(e);if(n)return n;let r=R(e,t.masksTree);return t.flatCache.set(e,r),r}function xe(e,t,n,r,i){e||=`/`,r||=`/`;let a=t?`case\0${e}`:e,o=i.singleCache.get(a);return o||(o=I(`/`),P(t,new Uint16Array(6),{from:e},1,o,0),i.singleCache.set(a,o)),R(r,o,n)}function Se(e,t,n=!1){let r=n?e:`nofuzz\0${e}`,i=t.matchCache.get(r);if(i!==void 0)return i;e||=`/`;let a;try{a=R(e,t.segmentTree,n)}catch(e){if(e instanceof URIError)a=null;else throw e}return a&&(a.branch=Te(a.route)),t.matchCache.set(r,a),a}function L(e){return e===`/`?e:e.replace(/\/{1,}$/,``)}function Ce(e,t=!1,n){let r=I(e.fullPath),i=new Uint16Array(6),a={},o={},s=0;return P(t,i,e,1,r,0,e=>{if(n?.(e,s),e.id in a&&A(),a[e.id]=e,s!==0&&e.path){let t=L(e.fullPath);(!o[t]||e.fullPath.endsWith(`/`))&&(o[t]=e)}s++}),F(r),{processedTree:{segmentTree:r,singleCache:j(1e3),matchCache:j(1e3),flatCache:null,masksTree:null},routesById:a,routesByPath:o}}function R(e,t,n=!1){let r=e.split(`/`),i=De(e,r,t,n);if(!i)return null;let[a]=we(e,r,i);return{route:i.node.route,rawParams:a}}function we(e,t,n){let r=Ee(n.node),i=null,a=Object.create(null),o=n.extract?.part??0,s=n.extract?.node??0,c=n.extract?.path??0,l=n.extract?.segment??0;for(;s<r.length;o++,s++,c++,l++){let u=r[s];if(u.kind===M)break;if(u.kind===he){l--,o--,c--;continue}let d=t[o],f=c;if(d&&(c+=d.length),u.kind===1){i??=n.node.fullPath.split(`/`);let e=i[l],t=u.prefix?.length??0;if(e.charCodeAt(t)===123){let n=u.suffix?.length??0,r=e.substring(t+2,e.length-n-1),i=d.substring(t,d.length-n);a[r]=decodeURIComponent(i)}else{let t=e.substring(1);a[t]=decodeURIComponent(d)}}else if(u.kind===3){if(n.skipped&1<<s){o--,c=f-1;continue}i??=n.node.fullPath.split(`/`);let e=i[l],t=u.prefix?.length??0,r=u.suffix?.length??0,p=e.substring(t+3,e.length-r-1),m=u.suffix||u.prefix?d.substring(t,d.length-r):d;m&&(a[p]=decodeURIComponent(m))}else if(u.kind===2){let t=u,n=e.substring(f+(t.prefix?.length??0),e.length-(t.suffix?.length??0)),r=decodeURIComponent(n);a[`*`]=r,a._splat=r;break}}return n.rawParams&&Object.assign(a,n.rawParams),[a,{part:o,node:s,path:c,segment:l}]}function Te(e){let t=[e];for(;e.parentRoute;)e=e.parentRoute,t.push(e);return t.reverse(),t}function Ee(e){let t=Array(e.depth+1);do t[e.depth]=e,e=e.parent;while(e);return t}function De(e,t,n,r){if(e===`/`&&n.index)return{node:n.index,skipped:0};let i=!b(t),a=i&&e!==`/`,o=t.length-+!!i,s=[{node:n,index:1,skipped:0,depth:1,statics:0,dynamics:0,optionals:0}],c=null,l=null;for(;s.length;){let n=s.pop(),{node:i,index:u,skipped:d,depth:f,statics:p,dynamics:m,optionals:h}=n,{extract:g,rawParams:_}=n;if(i.kind===2&&i.route&&!je(l,n))continue;if(i.parse){if(!Ae(e,t,n))continue;_=n.rawParams,g=n.extract}r&&i.route&&i.kind!==M&&je(c,n)&&(c=n);let v=u===o;if(v&&(i.route&&(!a||i.kind===M||i.kind===2)&&je(l,n)&&(l=n),!i.optional&&!i.wildcard&&!i.index&&!i.pathless))continue;let y=v?void 0:t[u],b;if(v&&i.index){let n={node:i.index,index:u,skipped:d,depth:f+1,statics:p,dynamics:m,optionals:h,extract:g,rawParams:_},r=!0;if(i.index.parse&&(Ae(e,t,n)||(r=!1)),r){if(!m&&!h&&!d&&ke(p,o))return n;je(l,n)&&(l=n)}}if(i.wildcard)for(let e=i.wildcard.length-1;e>=0;e--){let n=i.wildcard[e],{prefix:r,suffix:a}=n;if(!(r&&(v||!(n.caseSensitive?y:b??=y.toLowerCase()).startsWith(r)))){if(a){if(v)continue;let e=t.slice(u).join(`/`).slice(-a.length);if((n.caseSensitive?e:e.toLowerCase())!==a)continue}s.push({node:n,index:o,skipped:d,depth:f+1,statics:p,dynamics:m,optionals:h,extract:g,rawParams:_})}}if(i.optional){let e=d|1<<f,t=f+1;for(let n=i.optional.length-1;n>=0;n--){let r=i.optional[n];s.push({node:r,index:u,skipped:e,depth:t,statics:p,dynamics:m,optionals:h,extract:g,rawParams:_})}if(!v)for(let e=i.optional.length-1;e>=0;e--){let n=i.optional[e],{prefix:r,suffix:a}=n;if(r||a){let e=n.caseSensitive?y:b??=y.toLowerCase();if(r&&!e.startsWith(r)||a&&!e.endsWith(a))continue}s.push({node:n,index:u+1,skipped:d,depth:t,statics:p,dynamics:m,optionals:h+Oe(o,u),extract:g,rawParams:_})}}if(!v&&i.dynamic&&y)for(let e=i.dynamic.length-1;e>=0;e--){let t=i.dynamic[e],{prefix:n,suffix:r}=t;if(n||r){let e=t.caseSensitive?y:b??=y.toLowerCase();if(n&&!e.startsWith(n)||r&&!e.endsWith(r))continue}s.push({node:t,index:u+1,skipped:d,depth:f+1,statics:p,dynamics:m+Oe(o,u),optionals:h,extract:g,rawParams:_})}if(!v&&i.staticInsensitive){let e=i.staticInsensitive.get(b??=y.toLowerCase());e&&s.push({node:e,index:u+1,skipped:d,depth:f+1,statics:p+Oe(o,u),dynamics:m,optionals:h,extract:g,rawParams:_})}if(!v&&i.static){let e=i.static.get(y);e&&s.push({node:e,index:u+1,skipped:d,depth:f+1,statics:p+Oe(o,u),dynamics:m,optionals:h,extract:g,rawParams:_})}if(i.pathless){let e=f+1;for(let t=i.pathless.length-1;t>=0;t--){let n=i.pathless[t];s.push({node:n,index:u,skipped:d,depth:e,statics:p,dynamics:m,optionals:h,extract:g,rawParams:_})}}}if(l)return l;if(r&&c){let n=c.index;for(let e=0;e<c.index;e++)n+=t[e].length;let r=n===e.length?`/`:e.slice(n);return c.rawParams??=Object.create(null),c.rawParams[`**`]=decodeURIComponent(r),c}return null}function Oe(e,t){return 2**(e-t-1)}function ke(e,t){return e===2**(t-1)-1}function Ae(e,t,n){let r,i;try{[r,i]=we(e,t,n)}catch{return null}if(n.rawParams=r,n.extract=i,!n.node.parse)return!0;try{if(n.node.parse(r)===!1)return null}catch{}return!0}function je(e,t){return!e||t.statics>e.statics||t.statics===e.statics&&(t.dynamics>e.dynamics||t.dynamics===e.dynamics&&(t.optionals>e.optionals||t.optionals===e.optionals&&((t.node.kind===M)>(e.node.kind===M)||t.node.kind===M==(e.node.kind===M)&&t.depth>e.depth)))}function Me(e){return Ne(e.filter(e=>e!==void 0).join(`/`))}function Ne(e){return e.replace(/\/{2,}/g,`/`)}function Pe(e){return e===`/`?e:e.replace(/^\/{1,}/,``)}function Fe(e){let t=e.length;return t>1&&e[t-1]===`/`?e.replace(/\/{1,}$/,``):e}function Ie(e){return Fe(Pe(e))}function Le(e,t){return e?.endsWith(`/`)&&e!==`/`&&e!==`${t}/`?e.slice(0,-1):e}function Re(e,t,n){return Le(e,n)===Le(t,n)}function ze({base:e,to:t,trailingSlash:n=`never`,cache:r}){let i=t.startsWith(`/`),a=!i&&t===`.`,o;if(r){o=i?t:a?e:e+`\0`+t;let n=r.get(o);if(n)return n}let s;if(a)s=e.split(`/`);else if(i)s=t.split(`/`);else{for(s=e.split(`/`);s.length>1&&b(s)===``;)s.pop();let n=t.split(`/`);for(let e=0,t=n.length;e<t;e++){let r=n[e];r===``?e?e===t-1&&s.push(r):s=[r]:r===`..`?s.pop():r===`.`||s.push(r)}}s.length>1&&(b(s)===``?n===`never`&&s.pop():n===`always`&&s.push(``));let c=Ne(s.join(`/`))||`/`;return o&&r&&r.set(o,c),c}function Be(e){let t=new Map(e.map(e=>[encodeURIComponent(e),e])),n=Array.from(t.keys()).map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`|`),r=new RegExp(n,`g`);return e=>e.replace(r,e=>t.get(e)??e)}function Ve(e,t,n){let r=t[e];return typeof r==`string`?e===`_splat`?/^[a-zA-Z0-9\-._~!/]*$/.test(r)?r:r.split(`/`).map(e=>Ue(e,n)).join(`/`):Ue(r,n):r}function He({path:e,params:t,decoder:n,...r}){let i=!1,a=Object.create(null);if(!e||e===`/`)return{interpolatedPath:`/`,usedParams:a,isMissingParams:i};if(!e.includes(`$`))return{interpolatedPath:e,usedParams:a,isMissingParams:i};let o=e.length,s=0,c,l=``;for(;s<o;){let r=s;c=N(e,r,c);let o=c[5];if(s=o+1,r===o)continue;let u=c[0];if(u===0){l+=`/`+e.substring(r,o);continue}if(u===2){let s=t._splat;a._splat=s,a[`*`]=s;let u=e.substring(r,c[1]),d=e.substring(c[4],o);if(!s){i=!0,(u||d)&&(l+=`/`+u+d);continue}let f=Ve(`_splat`,t,n);l+=`/`+u+f+d;continue}if(u===1){let s=e.substring(c[2],c[3]);!i&&!(s in t)&&(i=!0),a[s]=t[s];let u=e.substring(r,c[1]),d=e.substring(c[4],o),f=Ve(s,t,n)??`undefined`;l+=`/`+u+f+d;continue}if(u===3){let i=e.substring(c[2],c[3]),s=t[i];if(s==null)continue;a[i]=s;let u=e.substring(r,c[1]),d=e.substring(c[4],o),f=Ve(i,t,n)??``;l+=`/`+u+f+d;continue}}return e.endsWith(`/`)&&(l+=`/`),{usedParams:a,interpolatedPath:l||`/`,isMissingParams:i}}function Ue(e,t){let n=encodeURIComponent(e);return t?.(n)??n}var We=`Error preloading route! ☝️`,Ge=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),Ke=o(((e,t)=>{t.exports=Ge()})),qe=Ke();function Je({children:e,fallback:t=null}){return Ye()?(0,qe.jsx)(m.Fragment,{children:e}):(0,qe.jsx)(m.Fragment,{children:t})}function Ye(){return m.useSyncExternalStore(Xe,()=>!0,()=>!1)}function Xe(){return()=>{}}var Ze=m.createContext(null);function Qe(e){return m.useContext(Ze)}var $e=o((e=>{var t=d();function n(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var r=typeof Object.is==`function`?Object.is:n,i=t.useState,a=t.useEffect,o=t.useLayoutEffect,s=t.useDebugValue;function c(e,t){var n=t(),r=i({inst:{value:n,getSnapshot:t}}),c=r[0].inst,u=r[1];return o(function(){c.value=n,c.getSnapshot=t,l(c)&&u({inst:c})},[e,n,t]),a(function(){return l(c)&&u({inst:c}),e(function(){l(c)&&u({inst:c})})},[e]),s(n),n}function l(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!r(e,n)}catch{return!0}}function u(e,t){return t()}var f=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?u:c;e.useSyncExternalStore=t.useSyncExternalStore===void 0?f:t.useSyncExternalStore})),et=o(((e,t)=>{t.exports=$e()})),tt=o((e=>{var t=d(),n=et();function r(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var i=typeof Object.is==`function`?Object.is:r,a=n.useSyncExternalStore,o=t.useRef,s=t.useEffect,c=t.useMemo,l=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,r,u){var d=o(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=c(function(){function e(e){if(!a){if(a=!0,o=e,e=r(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return s=t}return s=e}if(t=s,i(o,e))return t;var n=r(e);return u!==void 0&&u(t,n)?(o=e,t):(o=e,s=n)}var a=!1,o,s,c=n===void 0?null:n;return[function(){return e(t())},c===null?void 0:function(){return e(c())}]},[t,n,r,u]);var p=a(e,d[0],d[1]);return s(function(){f.hasValue=!0,f.value=p},[p]),l(p),p}})),nt=o(((e,t)=>{t.exports=tt()}))();function rt(e,t){return e===t}function it(e,t,n=rt){let r=(0,m.useCallback)(t=>{if(!e)return()=>{};let{unsubscribe:n}=e.subscribe(t);return n},[e]),i=(0,m.useCallback)(()=>e?.get(),[e]);return(0,nt.useSyncExternalStoreWithSelector)(r,i,i,t,n)}var at=l(p(),1);function ot(e,t){let n=Qe(),r=y(t),{activeProps:i,inactiveProps:a,activeOptions:o,to:s,preload:c,preloadDelay:l,preloadIntentProximity:u,hashScrollIntoView:d,replace:f,startTransition:p,resetScroll:h,viewTransition:g,children:_,target:b,disabled:x,style:S,className:C,onClick:w,onBlur:T,onFocus:te,onMouseEnter:E,onMouseLeave:D,onTouchStart:O,ignoreBlocker:ne,params:re,search:ie,hash:ae,state:oe,mask:se,reloadDocument:ce,unsafeRelative:le,from:ue,_fromLocation:fe,...pe}=e,me=Ye(),A=m.useMemo(()=>e,[n,e.from,e._fromLocation,e.hash,e.to,e.search,e.params,e.state,e.mask,e.unsafeRelative]),j=it(n.stores.location,e=>e,(e,t)=>e.href===t.href),M=m.useMemo(()=>{let e={_fromLocation:j,...A};return n.buildLocation(e)},[n,j,A]),he=M.maskedLocation?M.maskedLocation.publicHref:M.publicHref,ge=M.maskedLocation?M.maskedLocation.external:M.external,N=m.useMemo(()=>ht(he,ge,n.history,x),[x,ge,he,n.history]),P=m.useMemo(()=>{if(N?.external)return de(N.href,n.protocolAllowlist)?void 0:N.href;if(!gt(s)&&typeof s==`string`&&s.indexOf(`:`)!==-1)try{return new URL(s),de(s,n.protocolAllowlist)?void 0:s}catch{}},[s,N,n.protocolAllowlist]),_e=m.useMemo(()=>{if(P)return!1;if(o?.exact){if(!Re(j.pathname,M.pathname,n.basepath))return!1}else{let e=Le(j.pathname,n.basepath),t=Le(M.pathname,n.basepath);if(!(e.startsWith(t)&&(e.length===t.length||e[t.length]===`/`)))return!1}return(o?.includeSearch??!0)&&!k(j.search,M.search,{partial:!o?.exact,ignoreUndefined:!o?.explicitUndefined})?!1:!o?.includeHash||me&&j.hash===M.hash},[o?.exact,o?.explicitUndefined,o?.includeHash,o?.includeSearch,j,P,me,M.hash,M.pathname,M.search,n.basepath]),F=_e?ee(i,{})??ct:st,I=_e?st:ee(a,{})??st,ve=[C,F.className,I.className].filter(Boolean).join(` `),ye=(S||F.style||I.style)&&{...S,...F.style,...I.style},[be,xe]=m.useState(!1),Se=m.useRef(!1),L=e.reloadDocument||P?!1:c??n.options.defaultPreload,Ce=l??n.options.defaultPreloadDelay??0,R=m.useCallback(()=>{n.preloadRoute({...A,_builtLocation:M}).catch(e=>{console.warn(e),console.warn(We)})},[n,A,M]);v(r,m.useCallback(e=>{e?.isIntersecting&&R()},[R]),pt,{disabled:!!x||L!==`viewport`}),m.useEffect(()=>{Se.current||!x&&L===`render`&&(R(),Se.current=!0)},[x,R,L]);let we=e=>{let t=e.currentTarget.getAttribute(`target`),r=b===void 0?t:b;if(!x&&!vt(e)&&!e.defaultPrevented&&(!r||r===`_self`)&&e.button===0){e.preventDefault(),(0,at.flushSync)(()=>{xe(!0)});let t=n.subscribe(`onResolved`,()=>{t(),xe(!1)});n.navigate({...A,replace:f,resetScroll:h,hashScrollIntoView:d,startTransition:p,viewTransition:g,ignoreBlocker:ne})}};if(P)return{...pe,ref:r,href:P,..._&&{children:_},...b&&{target:b},...x&&{disabled:x},...S&&{style:S},...C&&{className:C},...w&&{onClick:w},...T&&{onBlur:T},...te&&{onFocus:te},...E&&{onMouseEnter:E},...D&&{onMouseLeave:D},...O&&{onTouchStart:O}};let Te=e=>{if(x||L!==`intent`)return;if(!Ce){R();return}let t=e.currentTarget;if(ft.has(t))return;let n=setTimeout(()=>{ft.delete(t),R()},Ce);ft.set(t,n)},Ee=e=>{x||L!==`intent`||R()},De=e=>{if(x||!L||!Ce)return;let t=e.currentTarget,n=ft.get(t);n&&(clearTimeout(n),ft.delete(t))};return{...pe,...F,...I,href:N?.href,ref:r,onClick:mt([w,we]),onBlur:mt([T,De]),onFocus:mt([te,Te]),onMouseEnter:mt([E,Te]),onMouseLeave:mt([D,De]),onTouchStart:mt([O,Ee]),disabled:!!x,target:b,...ye&&{style:ye},...ve&&{className:ve},...x&&lt,..._e&&ut,...me&&be&&dt}}var st={},ct={className:`active`},lt={role:`link`,"aria-disabled":!0},ut={"data-status":`active`,"aria-current":`page`},dt={"data-transitioning":`transitioning`},ft=new WeakMap,pt={rootMargin:`100px`},mt=e=>t=>{for(let n of e)if(n){if(t.defaultPrevented)return;n(t)}};function ht(e,t,n,r){if(!r)return t?{href:e,external:!0}:{href:n.createHref(e)||`/`,external:!1}}function gt(e){if(typeof e!=`string`)return!1;let t=e.charCodeAt(0);return t===47?e.charCodeAt(1)!==47:t===46}var _t=m.forwardRef((e,t)=>{let{_asChild:n,...r}=e,{type:i,...a}=ot(r,t),o=typeof r.children==`function`?r.children({isActive:a[`data-status`]===`active`}):r.children;if(!n){let{disabled:e,...t}=a;return m.createElement(`a`,t,o)}return m.createElement(n,a,o)});function vt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}var yt='---\ntitle: Introduction\ndescription: Zuv is a statically typed, LLVM-backed language built so code reads like chat.\ngroup: Getting Started\n---\n\n# Introduction\n\n**Zuv** is a statically typed, LLVM-compiled programming language with parenthesis-free syntax, compile-time ownership and borrow checking, native OS threads, async/await with promises, C FFI, and metaprogramming.\n\n```zv\nimp str, arr\n\nMAX_ITEMS = 100\n\nmain {\n    prnt "Welcome to Zuv!"\n\n    items = [10, 20]\n    items.push 30\n    lg items.len\n\n    msg = "Hello World"\n    if msg.contains "World" {\n        lg msg.len\n    }\n}\n```\n\n## Why Zuv\n\n- **Minimal syntax ceremony**: Direct assignments are mutable by default, `UPPER_CASE` names are constants, parentheses are optional on calls/conditions/functions, and `->` returns values.\n- **Static safety, zero GC**: Ownership and borrow checking (`&` and `&let`) catch invalid mutations and escapes at compile time, while `unsafe` blocks unlock raw pointers and manual memory control.\n- **Native machine code**: Compiles directly through LLVM-C and LLD into native executables or C-compatible shared libraries (`--cdylib`).\n- **Concurrency built in**: Multi-threaded work-stealing async (`asc` / `awt`), single-threaded event-loop coroutines (`@st` / `ascST`), first-class promises (`new Prm`, `Prm.all`, `Prm.race`, `Prm.allSettled`), OS threads (`wrk` / `spn` / `jn`), mutexes (`mtx`), channels (`chan`), and atomics (`atmc`).\n- **Systems & FFI ready**: Link static `.lib` and dynamic `.dll`/`.so`/`.dylib` libraries with `extern`, load symbols dynamically with `ffi`, export symbols with `pub extern "C"`, and use built-in `fs`, `os`, `net`, `dns`, `http`, `ipc`, `term`, `pty`, and `os/signal`.\n\n## Documentation map\n\n- **Getting Started**: Installation, Build from Source, Quick Start\n- **Language**: Language Tour, Types & Operators, Functions & Generics, Memory Safety, Error Handling & Meta, Concurrency & Async\n- **Deep Dive**: Syntax & Scoping, Comments & Logging, Numbers & BigInt, Strings & Templates, Arrays, Conditions, Pattern Matching (`sw`), Loops & Iteration, Objects & `obj` Types, Destructuring/Spread/Rest, Globals (`glb`), Operators & Precedence\n- **Ecosystem**: Modules & C FFI\n- **Standard Library**: Overview + dedicated pages for `str`, `arr`, `fs`, `os`, `time`, `math`, `debug`, `net`/`dns`/`http`, `ipc`/`mmap`, `term`/`pty`, and `os/signal`\n- **Internals & Community**: Compiler Architecture & Diagnostics, Contributing\n',bt='---\ntitle: Installation\ndescription: Download zuv-windows-x64.zip from GitHub Releases, extract zuv.exe and lld-link.exe, and add Zuv to your PATH on Windows.\ngroup: Getting Started\n---\n\n# Installation\n\nDownload the prebuilt release archive from [GitHub Releases](https://github.com/zuv-lang/zuv/releases).\n\n## 1. Download and extract\n\nDownload **`zuv-windows-x64.zip`** from **[github.com/zuv-lang/zuv/releases](https://github.com/zuv-lang/zuv/releases)**.\n\nThe archive contains two files:\n\n- `zuv.exe` — the Zuv compiler and CLI\n- `lld-link.exe` — the LLVM linker used to emit native executables and shared libraries\n\nYou can run both files directly from the extracted folder (`.\\zuv.exe run main.zv`), **or** install them into the default location so `zuv` works from any terminal:\n\n```text\nC:\\Users\\<username>\\zuv\\bin\\\n├── zuv.exe\n└── lld-link.exe\n```\n\n*(Replace `<username>` with your Windows username, or use `%USERPROFILE%\\zuv\\bin`.)*\n\n## 2. Add `zuv\\bin` to your `PATH`\n\n### Option A: PowerShell (recommended)\n\nCreate the folder (if it does not exist), copy both extracted files there, and add it persistently to your User `PATH`:\n\n```powershell\n# Create the install directory\nNew-Item -ItemType Directory -Force -Path "$HOME\\zuv\\bin"\n\n# Copy zuv.exe and lld-link.exe from the extracted zip folder\nCopy-Item .\\zuv.exe, .\\lld-link.exe "$HOME\\zuv\\bin" -Force\n\n# Add to User PATH persistently (avoids duplicate entries)\n$bin = "$HOME\\zuv\\bin"\n$current = [Environment]::GetEnvironmentVariable("Path", "User")\nif (($current -split \';\') -notcontains $bin) {\n    [Environment]::SetEnvironmentVariable("Path", "$current;$bin", "User")\n}\n```\n\n### Option B: Windows Settings GUI\n\n1. Press `Win + R`, type `sysdm.cpl`, and press **Enter**.\n2. Open the **Advanced** tab and click **Environment Variables...**.\n3. Under **User variables**, select `Path` and click **Edit...**.\n4. Click **New** and add `C:\\Users\\<username>\\zuv\\bin`.\n5. Click **OK** to save and restart your terminal.\n\n## 3. Verify installation\n\nOpen a new PowerShell or Command Prompt window and run:\n\n```powershell\nzuv --help\n```\n\n## CLI commands\n\n| Command | Usage | Description | Status |\n| :--- | :--- | :--- | :--- |\n| `build` | `zuv build [file.zv]` | Compile into a native executable or shared library | Implemented |\n| `run` | `zuv run [file.zv]` | Compile and execute immediately (`zuv file.zv` shortcut) | Implemented |\n| `check` | `zuv check [file.zv]` | Fast syntax, type, and borrow check without linking | Implemented |\n| `checkall` | `zuv checkall` | Batch-check all test files | Implemented |\n| `test` | `zuv test [filter]` | Run automated `*.test.zv` test suites | Implemented |\n| `verify` | `zuv verify` | Run the 19-stage self-hosting verification suite | Implemented |\n| `fmt` | `zuv fmt [file.zv]` | Auto-format indentation | Stub |\n| `init` | `zuv init [name]` | Scaffold `zuv.yml` and starter `src/main.zv` | Stub |\n| `lsp` | `zuv lsp` | Language Server Protocol over `stdin`/`stdout` | Stub |\n\n## `zuv build` flags\n\n| Flag | Description |\n| :--- | :--- |\n| `-o, --output <file>` | Output filename (defaults to `output.exe` or `output.dll`) |\n| `--release, -r, -O3` | Enable `-O3` release optimizations |\n| `--cdylib, --lib` | Emit a shared dynamic library (`.dll` / `.so` / `.dylib`) with C exports |\n| `--emit-llvm, -S` | Emit textual LLVM IR (`output.ll`) |\n| `--target <target>` | Cross-compile an object file (e.g. `linux-x64`, `linux-arm64`, `macos-arm64`) |\n\n## Editor support\n\nInstall the [Zuv VS Code Extension](https://marketplace.visualstudio.com/items?itemName=zuv-lang.vscode-zuv) from the Visual Studio Marketplace for `.zv` syntax highlighting.\n\nWant to compile the self-hosting compiler yourself? See [Build from Source](/docs/build-from-source/).\n',xt=`---
title: Build from Source
description: Clone the Zuv repository, download the bootstrap release binary from GitHub Releases, and compile the self-hosting compiler.
group: Getting Started
---

# Build from Source

Building Zuv's self-hosting compiler from source also requires downloading the bootstrap release archive from **[GitHub Releases](https://github.com/zuv-lang/zuv/releases)**.

## Prerequisites

1. **Release bootstrap archive (\`zuv-windows-x64.zip\`)** from [github.com/zuv-lang/zuv/releases](https://github.com/zuv-lang/zuv/releases), containing:
   - \`zuv.exe\`
   - \`lld-link.exe\`
2. **Git** to clone the source repository.
3. Optional: install **LLVM 22.1.8** if you plan to work with LLVM toolchains directly.

Follow the [Installation](/docs/installation/) guide to place \`zuv.exe\` and \`lld-link.exe\` in \`C:\\Users\\<username>\\zuv\\bin\` (on your \`PATH\`), or keep them next to your build command.

## 1. Clone the repository

\`\`\`powershell
git clone https://github.com/zuv-lang/zuv.git
cd zuv
\`\`\`

### Repository layout

\`\`\`text
zuv/
├── zuv.yml              # Project configuration
├── tests/               # Automated *.test.zv test suite
└── src/
    └── bootstrap/       # Self-hosting Zuv compiler source
        ├── tokens.zv
        ├── lexer.zv
        ├── parser/
        ├── checker/
        ├── codegen/
        ├── cli.zv
        └── main.zv
\`\`\`

## 2. Build the self-hosting compiler

Using the downloaded \`zuv.exe\` (either on \`PATH\` or from the extracted folder alongside \`lld-link.exe\`):

\`\`\`powershell
zuv build src/bootstrap/main.zv -o zuv_selfhost.exe
\`\`\`

To replace your installed \`zuv.exe\` with the newly built self-hosting compiler:

\`\`\`powershell
Copy-Item .\\zuv_selfhost.exe "$HOME\\zuv\\bin\\zuv.exe" -Force
\`\`\`

## 3. Run checks and tests

\`\`\`powershell
# With the installed/bootstrap compiler
zuv test
zuv checkall

# With the newly built self-hosting compiler
.\\zuv_selfhost.exe test
.\\zuv_selfhost.exe checkall
.\\zuv_selfhost.exe verify
\`\`\`

*(Note: negative diagnostic tests such as \`redecl_error.test.zv\` and \`semantic_errors.test.zv\` are expected to report compile errors.)*

## 4. Common build workflows

\`\`\`powershell
# Build a single program
zuv build tests/functions.test.zv -o my_app.exe

# Build and run immediately
zuv run tests/functions.test.zv

# Release build (-O3)
zuv build src/main.zv --release -o my_app.exe

# Shared C library (.dll / .so / .dylib)
zuv build math.zv --cdylib -o math.dll

# Emit textual LLVM IR (output.ll)
zuv build src/main.zv --emit-llvm

# Cross-compile an object file (.o) — linking requires a target sysroot
zuv build src/main.zv --target linux-x64 -o output_linux.o
zuv build src/main.zv --target linux-arm64 -o output_arm64.o
zuv build src/main.zv --target macos-arm64 -o output_macos.o
\`\`\`
`,St=`---
title: Quick Start
description: Write, run, and understand variables, constants, functions, and control flow in Zuv.
group: Getting Started
---

# Quick Start

Write a \`.zv\` file and run it directly with \`zuv run\`.

## Hello, Zuv

\`\`\`zv
main {
    prnt "Hello, Zuv!"
    lg "Standard log output"
    inf "System status operational"
    wrn "Resource usage is high"
    err "Unhandled exception occurred"
}
\`\`\`

Parentheses are optional on calls, so both \`prnt "hi"\` and \`prnt("hi")\` work.

## Variables, constants, and \`let\`

Direct assignment declares a variable that is **mutable by default**:

\`\`\`zv
count = 0
count = count + 10

greeting = "Hello"
greeting = greeting + " World"
\`\`\`

Identifiers written in **ALL-CAPS (\`UPPER_CASE\`)** are **immutable constants** by default (arrays and objects still allow interior mutation):

\`\`\`zv
ABC = 10
ABC_ABA1 = 20

ARRAY = [1]
ARRAY.push 3

OBJECT = { a: 111 }
OBJECT.a = 222
\`\`\`

Use \`let\` when you explicitly want an ALL-CAPS binding to be mutable (it is also valid on normal identifiers):

\`\`\`zv
let MUTABLE_BLOCK = 30
MUTABLE_BLOCK = 40

let status = Status.Active
\`\`\`

Uninitialized variables default to \`nil\`:

\`\`\`zv
value
vNum: num
if value == nil {
    prnt "value is nil"
}
\`\`\`

## Functions

Zuv supports both parenthesis-free declarations (using \`::\` for return types) and parenthesized declarations (using \`:\` for return types):

\`\`\`zv
addPF a: num, b: num :: num {
    -> a + b
}

add(a: num, b: num): num {
    -> a + b
}

double n => n * 2

main {
    prnt addPF 3, 4
    prnt add(10, 20)
    prnt double 21
}
\`\`\`

## Control flow at a glance

\`\`\`zv
score = 88

if score >= 90 {
    prnt "A"
} els if score >= 80 {
    prnt "B"
} els {
    prnt "C"
}

sw score {
    100 => prnt "Perfect"
    _ => prnt "Keep going"
}
\`\`\`

## Next steps

- Explore the [Language Tour](/docs/language-tour/) for loops, objects, destructuring, and modern operators.
- Check [Types & Operators](/docs/types-and-operators/) for primitives, aliases, enums, and precedence.
- Check [Functions & Generics](/docs/functions-and-generics/) for arrows, rest parameters, and generic functions.
`,Ct=`---
title: Language Tour
description: Comments, control flow, pattern matching, arrays, strings, objects, destructuring, and globals in Zuv.
group: Language
---

# Language Tour

This page walks through everyday Zuv syntax verified directly against the test suite.

## Comments and logging

*Deep dive: [Comments & Logging](/docs/comments-and-logging/).*

\`\`\`zv
x = 10 // End-of-line comment
y = x + /* inline comment */ 20

prnt "Plain output"
lg "Standard log"
inf "Info log"
wrn "Warning log"
err "Error log"
\`\`\`

## Conditionals (\`if\` / \`els if\` / \`els\`)

*Deep dive: [Conditions](/docs/conditions/).*

Parentheses around conditions and braces around single-statement bodies are optional:

\`\`\`zv
if x > 10 {
    prnt "big"
} els if (x == 10) {
    prnt "ten"
} els {
    prnt "small"
}

if x > 5 prnt "single-line if ok"
if x < 0 prnt "negative" els prnt "non-negative"
\`\`\`

## Loops (\`wh\`, \`fr\`, \`in\`, \`of\`, \`brk\`, \`cont\`)

*Deep dive: [Loops & Iteration](/docs/loops/).*

\`\`\`zv
// While loop (single-statement braces optional)
count = 0
wh count < 5 {
    count = count + 1
}
wh count < 8 count = count + 1

// C-style for loop with cont & brk
fr i = 0; i < 5; i++ {
    if i == 1 { cont }
    if i == 3 { brk }
    lg i
}

// Iterate values with fr ... of
nums = [10, 20, 30]
fr item of nums {
    lg item
}
fr item, idx of nums {
    lg idx, item
}

// Iterate keys / indices with fr ... in
rec = { name: "Ada", role: "dev" }
fr key in rec {
    lg key
}
fr key, val in rec {
    lg key, val
}
fr idx, el in nums {
    lg idx, el
}
\`\`\`

## Pattern matching (\`sw\`)

*Deep dive: [Pattern Matching (sw)](/docs/pattern-matching/).*

Use \`sw\` as a statement or expression with block or single-expression arms and \`_\` as the wildcard:

\`\`\`zv
sw statusCode {
    200 => { inf "Status 200 OK" }
    404 => prnt "Not found"
    _ => { lg "Unknown status" }
}

describeStatus status => sw status {
    200 => "OK"
    _ => "Unknown"
}
\`\`\`

\`sw\` also matches strings, booleans, and enum variants (qualified or bare):

\`\`\`zv
sw s {
    "bye" => prnt "goodbye"
    "hi" => prnt "hello"
    _ => prnt "other"
}

sw status {
    Pending => prnt "bare Pending"
    Status.Active => prnt "qualified Active"
}
\`\`\`

## Arrays

*Deep dive: [Arrays](/docs/arrays/) · Standard library: [Arrays (\`std/arr\`)](/docs/std-arr/).*

\`\`\`zv
empty = []
nums = [10, 20, 30]
nums.push 40
last = nums.pop
lg nums.len
lg nums.cap
lg nums[0]

// Nested arrays
matrix = [[1, 2], [3, 4]]
matrix[1][0] = 99

// Typed arrays
numbers: num[] = [1, 2, 3]
\`\`\`

## Strings and templates

*Deep dive: [Strings & Templates](/docs/strings/) · Standard library: [Strings (\`std/str\`)](/docs/std-str/).*

Double quotes, single quotes, and backtick template strings (multiline + \`\${...}\` interpolation) are supported. Adding strings and numbers coerces automatically:

\`\`\`zv
dog = "fox"
age = 3
msg = "Hello World"
single = 'default'
multi = \`Line 1
Line 2\`
interp = \`Age: \${age + 1} for \${dog}\`

lg msg.len
lg msg.contains "World"
lg msg.sub 6, 5
lg msg.slice 0, 5
lg msg.chr 0
lg msg.concat "!"
lg msg.eq "Hello World"
lg msg[0]

lg "Hello " + 2026
lg 5 + " cats"
\`\`\`

## Objects, \`obj\`, methods, and \`new\`

*Deep dive: [Objects & obj Types](/docs/objects/).*

Anonymous objects and shorthand fields:

\`\`\`zv
pt = { x: 12, y: 34 }
pt.x = 99
shorthand = { name, age }
\`\`\`

Structured \`obj\` types support typed fields, inline arrow/static methods, \`self\`, and external method attachment:

\`\`\`zv
obj User {
    name: str,
    age: num,
    fullLabel: ::str => { -> self.name },
    create: n, a => { -> User{ name: n, age: a } },
    greet,
    hello: greet
}

// Attach methods externally
User.bumpAge a: num {
    self.age = self.age + a
    -> self
}
User.sayBye = sayBye

// Instantiation forms
u0 = User{ name: "Alice", age: 30 }
u1 = new User{ name: "Alice", age: 28 }
u2 = new User("Bob", 35)
u3 = new User "Charlie", 42
u4 = new User()
u5 = User::create "Ada", 30

lbl = u2.fullLabel // zero-arg method without ()
\`\`\`

## Destructuring, spread, and rest

*Deep dive: [Destructuring, Spread & Rest](/docs/destructuring-and-spread/).*

\`\`\`zv
{ name, age } = u
[first, second] = coords
q, r = divmod 10, 3

combined = [1, 2, ...other, 5]
safe = [9, ...nil]
admin = { ...user, role: "admin" }
\`\`\`

## Global variables and \`glb\`

*Deep dive: [Global Variables & glb](/docs/globals/).*

Top-level variables are accessible inside functions, and \`glb\` provides a shared global object:

\`\`\`zv
counter = 10
incrementCounter { counter = counter + 5 }

glb.appName = "zuv"
glb.count = 42
setFromFunc { glb.fromFunc = 99 }
\`\`\`
`,wt='---\ntitle: Types & Operators\ndescription: Primitives, integer widths, BigInt, symbols, type aliases, unions, intersections, enums, casts, and every operator in Zuv.\ngroup: Language\n---\n\n# Types & Operators\n\nZuv is statically typed with type inference, explicit width integers, unions, intersections, enums, and modern safety operators.\n\n## Primitive and special types\n\n| Category | Types |\n| :--- | :--- |\n| General numeric | `num`, `int`, `float`, `f32` |\n| Signed integers | `i8`, `i16`, `i32`, `i64`, `i128` |\n| Unsigned integers | `u8`, `u16`, `u32`, `u64`, `u128` |\n| Text & logic | `str`, `bool` (`true`, `false`) |\n| Memory & pointers | `byte`, `ptr`, `*byte`, `*num` |\n| Special | `void`, `any`, `nil`, `und` |\n\n`nil` and `und` are distinct (`u != n`) and both are falsy.\n\n## Number literals\n\n```zv\ndec = 42\nflt = 3.14159\n\n// Bases\nhex = 0xFF\nhexUpper = 0X10\nbin = 0b1010\nbinUpper = 0B1111\noct = 0o755\noctUpper = 0O10\n\n// Scientific notation\ns1 = 123e2\ns2 = 1.5e2\ns3 = 10e+3\ns4 = 5e-1\ns5 = 1E3\n\n// Special floats\nbad = nan\nposInf = Infinity\nnegInf = 0 - Infinity\n\n// Arbitrary-precision BigInt\nbig1 = 123n\nbig2 = 1234567890123456789012345n\nbig3 = BigInt "123"\nbig4 = BigInt 456\n```\n\n## Typed declarations and symbols\n\n```zv\na: i8 = 42\nnewvari64: i64\nnumbers: num[] = [1, 2, 3]\nuser: User = { name: "Rohit", age: 25 }\nmatrix: Matrix[][] = [[10, 20]]\n\nk = sym "key"\nlg typ k // "sym"\n```\n\n## Type aliases, unions, intersections, and tuples\n\nBoth `typ` and `type` declare type aliases:\n\n```zv\ntyp Address = {\n    city: str\n    zip: num\n}\ntyp Matrix = num | i8 | bool | str | Address\ntyp Skill = [str]\ntyp Grid = [[str, str], [num, num]]\n\ntype User = Named & Aged\ntype UserWithId = Named & Aged & { id: num }\n```\n\n## Type inspection (`typ`) and casts (`as`)\n\n```zv\nlg typ "text"      // "str"\nlg typ (1 == 1)    // "bool"\nlg typ 42          // "num"\n\nn = 3.7 as i32\np = 0 as *byte\nroundtrip = 9.9 as i32 as num\n```\n\n## Enums\n\n```zv\nenum Status {\n    Pending,\n    Active,\n    Archived\n}\n\ns = Status.Active\n// typ Status == "obj", typ Status.Active == "i8", Status.Pending == 0\n```\n\n## Complete operator reference\n\n| Category | Operators | Notes |\n| :--- | :--- | :--- |\n| Arithmetic | `+`, `-`, `*`, `/`, `%`, `**` | `**` is right-associative (`2 ** 3 ** 2 == 512`); `+` coerces `str + num` |\n| Inc / Dec | `++`, `--` | Prefix and postfix (`x++`, `++x`, `x--`, `--x`) |\n| Assignment | `=`, `+=`, `-=`, `*=`, `/=`, `%=`, `**=`, `&=`, `\\|=`, `^=` | Direct `=` declares mutable binding unless `UPPER_CASE` |\n| Comparison | `==`, `!=`, `<`, `<=`, `>`, `>=` | `==`/`!=` are strict across types (except `bool` with `0`/`1`) |\n| Logical | `&&`, `\\|\\|`, `!`, `and`, `or`, `not` | Both symbol and word forms supported |\n| Bitwise | `&`, `\\|`, `^`, `~`, `<<`, `>>`, `>>>` | Logical right shift with `>>>` |\n| Conditional | `cond ? thenVal : elseVal` | Right-associative |\n| Nullish | `??` | Triggers only on `nil` or `und` (right-associative) |\n| Optional chaining | `?.`, `?.[ ]` | Returns `nil` when receiver is `nil`/`und` or out of bounds |\n| Spread / rest | `...` | Arrays, objects, and rest parameters |\n| Borrow / pointer | `&`, `&let`, `*` | Immutable borrow, mutable borrow, dereference |\n| Layout size | `size byte`, `size i64`, `size ptr` | Byte size of type |\n\n```zv\na = nil ?? 42\nb = und ?? 7\nc = nil ?? nil ?? 3\n\nid = user?.profile?.id\nitem = list?.[0]\n\ntier = score >= 90 ? "gold" : score >= 75 ? "silver" : "bronze"\n```\n',Tt=`---
title: Functions & Generics
description: Parenthesis-free and parenthesized functions, arrows, default/optional/rest parameters, multi-returns, and generics.
group: Language
---

# Functions & Generics

Functions in Zuv can be declared with or without parentheses, passed as values, written as concise arrows, and parameterized with generic type parameters \`<T>\`.

## Declarations and return types

- **Parenthesized declarations** use a single colon (\`:\`) for return types.
- **Parenthesis-free declarations** use a double colon (\`::\`) for return types.

\`\`\`zv
// Parenthesized
add(a: num, b: num): num {
    -> a + b
}
sayHello(): void {
    lg "sayHello() invoked"
}
addNoTypes(a, b) {
    -> a + b
}

// Parenthesis-free
addPF a: num, b: num :: num {
    -> a + b
}
sayFree :: void {
    lg "sayFree invoked"
}
factorial n {
    if n <= 1 { -> 1 }
    -> n * factorial (n - 1)
}
\`\`\`

Both \`->\` and \`ret\` return values, and functions can return multiple values unpacked via destructuring:

\`\`\`zv
divmod a, b {
    -> qVal, rVal
}
q, r = divmod 10, 3

makePair<T, U>(x: T, y: U): [T, U] {
    ret [x, y]
}
\`\`\`

## Calls and first-class functions

Parentheses are optional at call sites. Zero-argument functions can be invoked bare or with \`()\`, and functions can be assigned to variables:

\`\`\`zv
r1 = add(10.5, 20.25)
r2 = addPF 3.45, 2.73
sayFree
w = workerTask()

alias = double
lg alias 21
\`\`\`

## Default, optional, and rest parameters

\`\`\`zv
print_user_default user: User, type: str='default' {
    lg type
}
print_user_optional user: User, type?: str {
    lg type
}
print_user_optional_without_type user, type? {
    lg type
}
print_user_optional_with_default user, type ='default' {
    lg type
}

sumAll ...nums {
    total = 0
    fr n of nums {
        total = total + n
    }
    -> total
}

sumPref a, ...rest {
    acc = a
    fr n of rest {
        acc = acc + n
    }
    -> acc
}
\`\`\`

## Arrow functions and lambdas

\`\`\`zv
double n => n * 2
getAnswer => 42
greet name :: str => { -> "hi " + name }

multi a, b =>
    c = a * 2
    -> c + b

createUser name, age, role => {
    name: name,
    age: age,
    role: role,
    isActive: true
}

doubleFn = x => x * 2
addFn = (a, b) => a + b
variadic = ...args => {
    lg args.len
}
\`\`\`

## Generics

Generic functions use angle brackets \`<T>\` / \`<T, U>\` with optional explicit type arguments at call sites:

\`\`\`zv
identity<T> x: T :: T {
    -> x
}
v1 = identity<num> 777
v2 = identity 777

identity2<T>(x: T): T {
    -> x
}
v3 = identity2<num>(777)

pair<T, U>(x: T, y: U): [T, U] {
    ret [x, y]
}
\`\`\`
`,Et=`---
title: Memory Safety
description: Compile-time ownership, borrowing with & and &let, bounds checking, unsafe blocks, and raw memory intrinsics.
group: Language
---

# Memory Safety

Zuv pairs compile-time ownership and borrow checking with zero garbage collection, while providing explicit \`unsafe\` blocks for low-level systems work.

## Borrowing (\`&\` and \`&let\`)

Use \`&\` for an immutable borrow and \`&let\` for a mutable borrow:

\`\`\`zv
val = 10
counter = 50
counter = counter + 10

refVal = &val       // immutable borrow
refMut = &let counter // mutable borrow

*refMut = 80
lg counter // 80
\`\`\`

Attempting to mutate through an immutable borrow or mutate a binding while it is borrowed triggers a compile-time diagnostic (\`E0203\` / \`E0204\`).

## Bounds checking & array safety

Array indexing is bounds-checked at runtime, and growth uses geometric capacity expansion. Arrays expose \`.len\` and \`.cap\` (also available via \`len arr\` and \`cap arr\`).

## \`unsafe\` blocks and raw memory

Raw pointer dereferences and manual allocation must appear inside an \`unsafe { ... }\` block (otherwise \`E0205\` is emitted):

\`\`\`zv
unsafe {
    ptr = malloc 64 as *byte
    *ptr = 42
    val = *ptr
    free ptr
}

unsafe {
    p1 = mem.alloc 16
    mem.set p1, 65, 10
    p1_expanded = mem.realloc p1, 64
    p2 = mem.alloc 64
    mem.cp p2, p1_expanded, 10
    mem.free p1_expanded
    mem.free p2
}

unsafe {
    p0 = &arr[0]
    mem.cp &dst[0], &src[0], 32
}

size_byte = size byte
size_ptr = size ptr
\`\`\`

## Related compiler error codes

- \`E0201\` — Duplicate declaration in scope
- \`E0202\` — Undefined identifier, or use/borrow of a moved value
- \`E0203\` — Cannot mutate immutable binding, constant, or immutable borrow
- \`E0204\` — Borrow conflict or lifetime escape violation
- \`E0205\` — Raw pointer dereference or memory intrinsic outside \`unsafe { ... }\`
`,Dt=`---
title: Error Handling & Meta
description: Exceptions with try/cth/fin/thr, panic, debug backtraces, attributes, decorators, and macros in Zuv.
group: Language
---

# Error Handling & Meta

Zuv combines structured exceptions and panic backtraces with attributes, decorators, and compile-time macros.

## Exceptions (\`try\` / \`cth\` / \`fin\` / \`thr\`)

\`\`\`zv
try {
    thr "boom"
} cth ex {
    caught = 1
    prnt ex
} fin {
    cleaned = 1
}
\`\`\`

Use \`try\` / \`cth\` around \`awt\` to handle rejected promises:

\`\`\`zv
try {
    x = awt prom4
    lg x
} cth e {
    lg e
}
\`\`\`

## Panics and stack diagnostics

\`panic\` aborts the process (exit code \`101\`) with a diagnostic backtrace, and \`exit\` terminates with an explicit status code:

\`\`\`zv
panic "fatal error in failTask"
exit 0
\`\`\`

Inspect runtime stack traces using \`debug\`:

\`\`\`zv
bt = debug.backtrace()
lg bt.len
debug.dumpStack()
\`\`\`

## Attributes (\`@...\`)

Attributes annotate functions and \`obj\` declarations:

\`\`\`zv
@inline
fastAdd a, b {
    -> a + b
}

@inline(always)
fastMul a, b {
    -> a * b
}

@noinline
slowCalc x {
    -> x * 2
}

@test
@inline
multiAttrFunc a {
    -> a + 100
}

@derive(Debug, Clone)
obj Point { x: num, y: num }

@custom(42, "metadata")
obj Config { mode: str }
\`\`\`

## Decorators

Decorators work on \`obj\` types (1 param), methods (2 params: \`method, meta\`), factories, and free functions:

\`\`\`zv
// Class / obj decorator (1 param)
LogClass cls {
    cls.email = "default@example.com"
}

@LogClass
obj User {
    name: str
}

// Method decorator (2 params)
Log method, meta {
    -> ...args => {
        lg \`Calling \${meta.name}\`
        -> method ...args
    }
}

// Decorator factory
Route endpoint {
    -> (m, ctxObj) => {
        lg \`\${ctxObj.name} -> \${endpoint}\`
        -> m
    }
}

// Free-function decorator
@Deprecated
oldHelper x {
    -> x * 2
}
\`\`\`

## Macros (\`macro\` and \`#param\`)

Macros expand inline and support \`#param\` stringification of argument ASTs:

\`\`\`zv
macro logVal name {
    prnt ("Value of " + #name + ": " + (toStr name))
}

macro minVal a, b {
    a < b ? a : b
}

m = minVal(50, 30)
m2 = minVal 15, 25
\`\`\`
`,Ot=`---
title: Concurrency & Async
description: Multi-threaded async/await, single-threaded event loop (@st/ascST), promises, OS threads, mutexes, channels, and atomics.
group: Language
---

# Concurrency & Async

Zuv provides both high-level async/await with first-class promises and low-level OS concurrency primitives.

## Async/await (\`asc\`, \`awt\`)

Async functions run on a multi-threaded work-stealing pool by default and support block or arrow bodies:

\`\`\`zv
asc fetchStatus {
    status = 200
    -> status
}

res = awt fetchStatus

asc handleInMultiThreaded3 =>
    res = awt prom1
    lg res
    -> true
\`\`\`

## Single-threaded event loop (\`@st\` / \`ascST\`)

Opt into the single-threaded event loop with either \`@st\` or \`ascST\`:

\`\`\`zv
@st
asc handleInSingleThreaded {
    res = awt prom1
    lg res
}
handleInSingleThreaded

ascST handleInSingleThreaded2 {
    res = awt prom1
    lg res
}
handleInSingleThreaded2
\`\`\`

## Promises (\`new Prm\`) and combinators

\`\`\`zv
prom1 = new Prm res, rej => {
    res 250
}

prom2 = new Prm res, rej =>
    res 250

prom3 = new Prm res, rej =>
    x = 250
    res 250

prom4 = new Prm resp, rej => {
    rej false
}

// Handle rejection
try {
    x = awt prom4
} cth e {
    lg e
}

// Combinators
both = awt Prm.all [prom1, prom2, prom3]
winner = awt Prm.race [prom1, prom2, prom3]
settled = awt Prm.allSettled [prom1, prom2, prom3]
\`\`\`

## Async file I/O

\`\`\`zv
imp fs

prmWrite = fs.wFAsync(testPath, testData)
bytesWritten = awt prmWrite

prmRead = fs.rFAsync(testPath)
readData = awt prmRead

fs.rm testPath
\`\`\`

## OS threads (\`imp thrd\`, \`wrk\`, \`spn\`, \`jn\`)

\`\`\`zv
imp thrd

wrk workerTask {
    lg "Worker Thread Started!"
    -> 0
}

hThread = spn workerTask
jn hThread

myPid = thrd.pid()   // or pid()
myPPid = thrd.ppid() // or ppid()
\`\`\`

## Mutexes (\`mtx\`)

\`\`\`zv
m = mtx.create()
mtx.lck(m)
mtx.unlck(m)

// Method syntax
m.lck()
m.unlck()
m.destroy()
\`\`\`

## Channels (\`chan\`)

\`\`\`zv
ch = chan.create(8)
chan.snd(ch, 100)
ch.snd(200)

r1 = chan.rcv(ch)
r2 = ch.rcv()
ch.cls()
\`\`\`

## Hardware atomics (\`atmc\`)

\`\`\`zv
buf = [0, 0, 0, 0]
atmc.store(buf, 10)
v0 = atmc.load(buf)
old1 = atmc.add(buf, 5)
old2 = atmc.sub(buf, 3)

casFail = atmc.cas(buf, 999, 50) // 0 on failure
casSucc = atmc.cas(buf, 12, 50)  // 1 on success
\`\`\`
`,kt=`---
title: Syntax & Scoping
description: Deep dive into parenthesis-free vs parenthesized syntax, comments, mutability, UPPER_CASE constants, let, shadowing, globals, and exports.
group: Deep Dive
---

# Syntax & Scoping

Zuv removes unnecessary syntactic noise while keeping lexical scoping, constant bindings, and module visibility explicit and compiler-enforced.

## Parenthesis-free and parenthesized forms

Parentheses are optional on function declarations, calls, \`if\` conditions, and \`wh\` loops:

\`\`\`zv
// Parenthesis-free (use :: for return type)
addPF a: num, b: num :: num { -> a + b }
sayFree :: void { lg "hello" }

// Parenthesized (use : for return type)
add(a: num, b: num): num { -> a + b }
sayHello(): void { lg "hello" }

// Both call forms work
prnt "Hello"
prnt("Hello")
r1 = addPF 3, 4
r2 = add(10, 20)
sayFree
\`\`\`

## Comments

\`\`\`zv
x = 10 // Single-line end-of-line comment
y = x + /* inline block comment */ 20
\`\`\`

## Bindings, mutability, and \`UPPER_CASE\` constants

- **Direct assignment** (\`count = 0\`) creates a **mutable** variable.
- **ALL-CAPS identifiers** (\`ABC = 10\`, \`MAX_BUFFER = 64\`) are **immutable bindings** (\`E0203\` on reassignment).
- **Interior mutability**: if an ALL-CAPS binding holds an array or object, its elements and properties can still be mutated.
- **Explicit \`let\`**: prefixing an ALL-CAPS name with \`let\` makes the binding mutable (\`let MUTABLE_BLOCK = 30\`). \`let\` is also valid on normal identifiers.
- **Uninitialized declarations**: default to \`nil\`.

\`\`\`zv
count = 0
count = count + 10

ABC = 10
ARRAY = [1]
ARRAY.push 3
OBJECT = { a: 111 }
OBJECT.a = 222

let MUTABLE_BLOCK = 30
MUTABLE_BLOCK = 40

uninit
vNum: num
// uninit == nil
\`\`\`

## Block scoping and shadowing

Assigning to an existing name in the same block mutates it; child blocks \`{ ... }\` can introduce local bindings:

\`\`\`zv
x = 10
if x == 10 {
    x = 20
}

testScope {
    LOCAL_CONST = 50
    let LOCAL_MUT = 60
    LOCAL_MUT = 70
}
\`\`\`

## Top-level globals and \`glb\`

Top-level variables are readable and writable from functions, and \`glb\` exposes a global namespace object:

\`\`\`zv
counter = 10
incrementCounter { counter = counter + 5 }

glb.appName = "zuv"
glb.count = 42
setFromFunc { glb.fromFunc = 99 }
\`\`\`

## Capitalization-based export visibility

Module exports follow Go-style naming:

- **Exported**: identifiers starting with an uppercase letter (\`AppVersion\`, \`AddNumbers\`, \`MultiplyNumbers\`).
- **Private**: identifiers starting with a lowercase letter (\`internalDiff\`, \`calcLocalSquare\`). Attempting to import a private symbol fails with \`E0301\`.
`,At=`---
title: Comments & Logging
description: Deep dive into single-line and inline block comments plus Zuv's built-in logging calls (prnt, lg, inf, wrn, err).
group: Deep Dive
---

# Comments & Logging

Zuv supports C-style comments and five built-in output/logging calls with optional parentheses.

## Comments

Single-line (\`//\`) and inline/block (\`/* ... */\`) comments are supported anywhere whitespace is valid:

\`\`\`zv
x = 10 // End-of-line comment
y = x + /* inline comment */ 20

/* Multi-line
   block comment */
\`\`\`

## Built-in logging calls

| Call | Purpose |
| :--- | :--- |
| \`prnt\` | Plain standard output |
| \`lg\` | Standard log message |
| \`inf\` | Informational status message |
| \`wrn\` | Warning message |
| \`err\` | Error message |

Parentheses are optional on every logging call:

\`\`\`zv
prnt "Print output message"
lg "Standard lg message"
inf "System status operational"
wrn "Resource usage is high"
err "Unhandled exception occurred"

prnt("Parenthesized prnt")
lg("Parenthesized lg")
\`\`\`

## Combining values

Strings coerce numbers automatically with \`+\`, or you can use backtick interpolation:

\`\`\`zv
count = 3
prnt "Items: " + count
lg \`Total items: \${count}\`
\`\`\`
`,jt='---\ntitle: Numbers & BigInt\ndescription: Deep dive into num, float, f32, fixed-width integers (i8–u128), number bases, scientific notation, NaN/Infinity, BigInt, and casts.\ngroup: Deep Dive\n---\n\n# Numbers & BigInt\n\nZuv supports general floating-point numbers, explicit fixed-width signed and unsigned integers, alternate bases, scientific notation, IEEE 754 special values, and arbitrary-precision `BigInt`.\n\n## Numeric types\n\n| Category | Types |\n| :--- | :--- |\n| General | `num`, `int`, `float`, `f32` |\n| Signed integers | `i8`, `i16`, `i32`, `i64`, `i128` |\n| Unsigned integers | `u8`, `u16`, `u32`, `u64`, `u128` |\n| Byte | `byte` |\n\n```zv\na: i8 = 42\nn64: i64\nf: f32 = 1.5\nx = 100.1\n```\n\n`typ` reports the exact runtime type string (`"num"`, `"i8"`..`"u128"`, `"f32"`, `"bigint"`).\n\n## Number bases\n\nHexadecimal, binary, and octal literals accept both lowercase and uppercase prefixes:\n\n```zv\nh1 = 0xFF\nh2 = 0X10\nb1 = 0b1010\nb2 = 0B1111\no1 = 0o755\no2 = 0O10\n```\n\n## Scientific notation\n\n```zv\ns1 = 123e2\ns2 = 1.5e2\ns3 = 10e+3\ns4 = 5e-1\ns5 = 1E3\n```\n\n## Special float values (`nan`, `Infinity`)\n\n```zv\nnotANum = nan\nposInf = Infinity\nnegInf = 0 - Infinity\n```\n\n## Arbitrary-precision `BigInt`\n\nUse the `n` suffix or the `BigInt` constructor:\n\n```zv\nb1 = 123n\nb2 = 1234567890123456789012345n\nb3 = BigInt "123"\nb4 = BigInt 456\nlg typ b1 // "bigint"\n```\n\n## Casting (`as`) and layout size (`size`)\n\n```zv\ni = 3.7 as i32\np = 0 as *byte\nback = 9.9 as i32 as num\n\nsb = size byte\nsi = size i64\nsp = size ptr\n```\n\n## Related standard library\n\nSee [Math (`mth`)](/docs/std-math/) for rounding, trigonometry, powers, logarithms, constants, and random numbers.\n',Mt='---\ntitle: Strings & Templates\ndescription: Deep dive into string literals, template interpolation, multiline strings, indexing, implicit coercion, symbols, nil, and und.\ngroup: Deep Dive\n---\n\n# Strings & Templates\n\nStrings in Zuv support double quotes, single quotes, multiline backtick templates, expression interpolation, bracket indexing, and fluent dot methods.\n\n## Literal forms\n\n```zv\ndbl = "Hello Zuv"\nsgl = \'default\'\nquoted = `He\'s often called "Johnny"`\n\nmulti = `Line 1\nLine 2\nLine 3`\n```\n\n## Template interpolation (`${...}`)\n\nAny expression can be interpolated inside backticks:\n\n```zv\ndog = "bulldog"\nage = 4\ninterp = `The quick brown fox jumps over the lazy ${dog} of age ${age + 1}`\nlabel = `name: ${u.name}`\n```\n\n## Implicit `str + num` coercion\n\nConcatenating a string and number with `+` coerces automatically in either order:\n\n```zv\na = "Hello " + 2000000\nb = 5 + " cats"\n```\n\n## Bracket indexing and length\n\n```zv\ngreeting = "hello"\nch0 = greeting[0]\nch1 = greeting[1]\nlen = greeting.len\n```\n\n## Interned symbols (`sym`)\n\nSymbols create unique interned string identifiers:\n\n```zv\nk = sym "key"\nlg typ k // "sym"\n```\n\n## `nil` vs `und`\n\nUninitialized variables default to `nil`. `nil` and `und` are distinct values (`u != n`) and both are falsy:\n\n```zv\nnewstr\nif newstr == nil {\n    prnt "newstr is nil"\n}\n```\n\n## Related standard library\n\nSee [Strings (`std/str`)](/docs/std-str/) for `.len`, `.contains`, `.sub`, `.slice`, `.chr`, `.concat`, and `.eq`.\n',Nt=`---
title: Arrays
description: Deep dive into array literals, typed and nested arrays, indexing, mutation, spread, geometric growth, and bounds checking.
group: Deep Dive
---

# Arrays

Zuv arrays are dynamically resizable, bounds-checked sequences with geometric capacity growth and zero garbage collection.

## Literals, indexing, and mutation

\`\`\`zv
empty = []
nums = [10, 20, 30]

first = nums[0]
nums[1] = 25

nums.push 40
last = nums.pop
lg nums.len
lg nums.cap
\`\`\`

\`len nums\` and \`cap nums\` also work as standalone functions.

## Nested and typed arrays

\`\`\`zv
matrix = [[1, 2], [3, 4]]
matrix[1][0] = 99

numbers: num[] = [1, 2, 3]
grid: Matrix[][] = [[10, 20]]
\`\`\`

## Arrays of objects and strings

\`\`\`zv
people = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 }
]
lg people[0].name
lg people[0].age

text_items = ["kind", "val", "line"]
lg text_items[0], text_items.len
\`\`\`

## Spread and optional indexing

\`\`\`zv
other = [3, 4]
combined = [1, 2, ...other, 5]
safe = [9, ...nil]

maybe = list?.[0] // returns nil if receiver is nil/und or out of bounds
\`\`\`

## Safety and memory

Array indexing is bounds-checked at runtime. For raw memory operations on array buffers (\`&arr[0]\`), use an \`unsafe { ... }\` block as covered in [Memory Safety](/docs/memory-safety/).

See also: [Arrays (\`std/arr\`)](/docs/std-arr/) and [Loops & Iteration](/docs/loops/).
`,Pt='---\ntitle: Conditions & Pattern Matching\ndescription: Deep dive into if/els if/els, single-line conditionals, strict equality, ternary, nullish coalescing, optional chaining, and sw matching.\ngroup: Deep Dive\n---\n\n# Conditions & Pattern Matching\n\nZuv provides concise branching with `if` / `els if` / `els`, expression-oriented ternary and nullish operators, optional chaining, and `sw` pattern matching.\n\n## `if` / `els if` / `els`\n\nParentheses around conditions and braces around single-statement branches are optional:\n\n```zv\nif x > 10 {\n    prnt "high"\n} els if (grade >= 80) {\n    prnt "B"\n} els {\n    prnt "other"\n}\n\nif checkVal > 10 prnt "single-line if ok"\nif checkVal < 0 prnt "neg" els prnt "non-neg"\n```\n\n## Strict equality (`==`, `!=`)\n\n`==` and `!=` are strict across types, except `bool` compares equal to `0` / `1` (`true == 1`, `false == 0`).\n\n`nil` and `und` are distinct (`und != nil`), and both evaluate as falsy.\n\n## Ternary (`? :`)\n\nRight-associative conditional expression:\n\n```zv\nv = false ? 1 : true ? 2 : 3 // 2\ntier = score >= 90 ? "gold" : "standard"\n```\n\n## Nullish coalescing (`??`)\n\nRight-associative fallback triggered **only** by `nil` or `und`:\n\n```zv\na = nil ?? 42\nb = und ?? 7\nf = nil ?? nil ?? 3\n```\n\n## Optional chaining (`?.`, `?.[ ]`)\n\nSafely navigate nullable objects and arrays without crashing — returns `nil` when the receiver is `nil` / `und` or out of bounds:\n\n```zv\nid = user?.profile?.id\nfirst = list?.[0]\n```\n\n## Pattern matching (`sw`)\n\n`sw` works as both a statement and an expression, supporting numbers, strings, booleans, enum variants (qualified or bare), block or expression arms, and the `_` wildcard:\n\n```zv\nsw statusCode {\n    200 => { inf "Status 200 OK" }\n    404 => prnt "Not found"\n    _ => { lg "Unknown status" }\n}\n\ns = "hi"\nsw s {\n    "bye" => { prnt "goodbye" }\n    "hi" => { prnt "hello" }\n    _ => { prnt "default" }\n}\n\nsw t {\n    Pending => { prnt "bare Pending" }\n    Status.Active => { prnt "qualified Active" }\n}\n\ndescribeStatus status => sw status {\n    200 => "OK"\n    _ => "Unknown"\n}\n```\n',Ft=`---
title: Pattern Matching (sw)
description: Deep dive into Zuv's sw pattern matching — statement and expression forms, primitives, strings, booleans, enums, and wildcard arms.
group: Deep Dive
---

# Pattern Matching (\`sw\`)

\`sw\` matches a value against literal or enum variant arms using \`=>\` and the wildcard \`_\`. It works as both a statement and an expression.

## Block and single-expression arms

\`\`\`zv
sayThree msg {
    prnt msg
}

n = 2
sw n {
    1 => {
        prnt "num One"
    }
    2 => {
        prnt "num Two ok"
    }
    _ => {
        prnt "num Default"
    }
}

// Single-expression arms (braces optional)
k = 3
sw k {
    1 => prnt "One"
    2 => prnt "Two"
    3 => sayThree "expr Three ok"
    _ => prnt "Default"
}
\`\`\`

## Strings and booleans

\`\`\`zv
s = "hi"
sw s {
    "bye" => prnt "goodbye"
    "hi" => prnt "hello"
    _ => prnt "other"
}

b = true
sw b {
    false => prnt "no"
    true => prnt "yes"
    _ => prnt "default"
}
\`\`\`

## Enum matching (bare or qualified)

\`\`\`zv
enum Status {
    Pending,
    Active,
    Archived
}

t = Status.Active
sw t {
    Pending => prnt "bare Pending"
    Status.Active => prnt "qualified Active"
    _ => prnt "other"
}
\`\`\`

## Expression form (inside arrow functions)

\`\`\`zv
describeStatus status => sw status {
    200 => "OK"
    404 => "Not Found"
    _ => "Unknown"
}
\`\`\`

See also: [Conditions](/docs/conditions/).
`,It=`---
title: Loops & Iteration
description: Deep dive into wh loops, C-style fr loops, fr...of value iteration, fr...in key/index iteration, brk, and cont.
group: Deep Dive
---

# Loops & Iteration

Zuv uses \`wh\` for conditional loops and \`fr\` for C-style, value (\`of\`), and key/index (\`in\`) iteration.

## \`wh\` (while) loops

\`\`\`zv
count = 0
wh count < 5 {
    count = count + 1
}

// Single-statement body without braces
wh count < 8 count = count + 1
\`\`\`

## C-style \`fr\` loops with \`brk\` and \`cont\`

\`\`\`zv
fr i = 0; i < 5; i++ {
    if i == 1 { cont }
    if i == 3 { brk }
    lg i
}
\`\`\`

## Value iteration (\`fr ... of\`)

Use \`of\` to iterate array values (optionally capturing the index as the second binding):

\`\`\`zv
nums = [10, 20, 30]

fr item of nums {
    lg item
}

fr item, idx of nums {
    lg idx, item
}
\`\`\`

## Key and index iteration (\`fr ... in\`)

Use \`in\` to iterate object keys or array indices (optionally capturing the value as the second binding):

\`\`\`zv
rec = { name: "Ada", role: "dev" }

fr key in rec {
    lg key
}

fr key, val in rec {
    lg key, val
}

nums = [10, 20, 30]
fr idx, el in nums {
    lg idx, el
}
\`\`\`

## Rest-parameter loops

\`\`\`zv
sumAll ...nums {
    total = 0
    fr n of nums {
        total = total + n
    }
    -> total
}
\`\`\`
`,Lt=`---
title: Objects & obj Types
description: Deep dive into anonymous objects, shorthand fields, structured obj declarations, methods, self, static calls (::), new, and external methods.
group: Deep Dive
---

# Objects & \`obj\` Types

Zuv supports lightweight anonymous object literals as well as structured \`obj\` definitions with typed fields, methods, \`self\`, static calls, and external method attachment.

## Anonymous objects and shorthand

\`\`\`zv
pt = { x: 12, y: 34 }
pt.x = 99

name = "Ada"
age = 30
user = { name, age }
\`\`\`

## Structured \`obj\` definitions

Define typed fields, inline arrow or static methods, and shorthand method bindings:

\`\`\`zv
obj User {
    name: str,
    age: num,
    fullLabel: ::str => { -> self.name },
    create: n, a => { -> User{ name: n, age: a } },
    arrowMethod: i => users[i],
    greet,
    hello: greet
}
\`\`\`

## External method and property attachment

Attach new methods or function properties after declaring the \`obj\`:

\`\`\`zv
User.bumpAge a: num {
    self.age = self.age + a
    -> self
}

User.sayBye = sayBye
\`\`\`

## Instantiation forms and \`new\`

\`\`\`zv
u0 = User{ name: "Alice", age: 30 }
u1 = new User{ name: "Alice", age: 28 }
u2 = new User("Bob", 35)
u3 = new User "Charlie", 42
u4 = new User()
u5 = new User({ name: "Alice", age: 28 }).save
u6 = User::create "Ada", 30
\`\`\`

## Method calls

Zero-argument methods can be invoked without \`()\`, and static calls use \`::\`:

\`\`\`zv
lbl = u2.fullLabel
User.add "Ada", 30, true, 1001
\`\`\`

## Decorators and attributes on \`obj\`

\`\`\`zv
@derive(Debug, Clone)
obj Point { x: num, y: num }

@LogClass
obj Service { name: str }
\`\`\`

See also: [Destructuring & Spread](/docs/destructuring-and-spread/) and [Error Handling & Meta](/docs/error-handling-and-meta/).
`,Rt=`---
title: Destructuring, Spread & Rest
description: Deep dive into object/array/multi-return destructuring, spread syntax on arrays and objects, and rest parameters.
group: Deep Dive
---

# Destructuring, Spread & Rest

Zuv makes unpacking objects, arrays, and multi-return values concise, and supports \`...\` for both spreading and variadic rest parameters.

## Object and array destructuring

\`\`\`zv
u = { name: "Ada", age: 30 }
{ name, age } = u

coords = [12, 34]
[x, y] = coords
\`\`\`

## Multi-value return unpacking

Functions can return multiple values separated by commas:

\`\`\`zv
divmod a, b {
    -> qVal, rVal
}

q, r = divmod 10, 3
\`\`\`

## Spread syntax (\`...\`)

Spread works in both array and object literals. Spreading \`nil\` inside an array is safe:

\`\`\`zv
other = [3, 4]
combined = [1, 2, ...other, 5]
safe = [9, ...nil]

admin = { ...user, role: "admin" }
\`\`\`

## Rest parameters (\`...params\`)

Collect extra call arguments into an array inside functions or lambdas:

\`\`\`zv
sumAll ...nums {
    total = 0
    fr n of nums {
        total = total + n
    }
    -> total
}

sumPref a, ...rest {
    acc = a
    fr n of rest {
        acc = acc + n
    }
    -> acc
}

variadic = ...args => {
    lg args.len
}
\`\`\`
`,zt=`---
title: Global Variables & glb
description: Deep dive into top-level module globals, reading/mutating globals from functions, and the shared glb object.
group: Deep Dive
---

# Global Variables & \`glb\`

Zuv supports top-level variables accessible from functions as well as the built-in \`glb\` namespace object for dynamic global state.

## Top-level variables

Top-level variables declared outside \`main\` can be read and mutated from functions:

\`\`\`zv
counter = 10

incrementCounter {
    counter = counter + 5
}

main {
    incrementCounter
    lg counter // 15
}
\`\`\`

## ALL-CAPS constants at module scope

Remember that ALL-CAPS names without \`let\` are immutable constants (interior mutation of arrays/objects is still permitted):

\`\`\`zv
APP_PORT = 8080
let MUTABLE_LIMIT = 100
MUTABLE_LIMIT = 200
\`\`\`

## Shared \`glb\` object

Attach and mutate global properties on \`glb\` from anywhere, including inside functions:

\`\`\`zv
glb.appName = "zuv"
glb.count = 42

setFromFunc {
    glb.fromFunc = 99
}

main {
    setFromFunc
    lg glb.appName
    lg glb.count
    lg glb.fromFunc
}
\`\`\`

See also: [Syntax & Scoping](/docs/syntax/).
`,Bt='---\ntitle: Operators & Precedence\ndescription: Deep dive into every Zuv operator — arithmetic, exponentiation, compound assignment, logical, bitwise, nullish, optional chaining, spread, borrow, and type operators.\ngroup: Deep Dive\n---\n\n# Operators & Precedence\n\nComplete reference of operators and punctuators verified in the Zuv test suite.\n\n## Arithmetic and exponentiation\n\n- `+`, `-`, `*`, `/`, `%`, `**`\n- `**` is right-associative: `2 ** 3 ** 2 == 512`\n- `+` coerces `str + num` and `num + str`\n\n## Increment and decrement\n\nBoth prefix and postfix forms are supported:\n\n```zv\nx++\n++x\nx--\n--x\n```\n\n## Assignment and compound assignment\n\n`=`, `+=`, `-=`, `*=`, `/=`, `%=`, `**=`, `&=`, `|=`, `^=`\n\n## Comparison\n\n`==`, `!=`, `<`, `<=`, `>`, `>=`\n\n`==` and `!=` are strict across types except `bool` with `0`/`1`.\n\n## Logical\n\nBoth symbol and keyword forms are supported:\n\n- Symbol: `&&`, `||`, `!`\n- Word: `and`, `or`, `not`\n\n## Bitwise\n\n`&`, `|`, `^`, `~`, `<<`, `>>`, `>>>` (unsigned / logical right shift)\n\n## Conditional, nullish, and optional access\n\n- Ternary: `cond ? a : b` (right-associative)\n- Nullish coalescing: `a ?? b` (triggers only on `nil` or `und`, right-associative)\n- Optional property access: `obj?.prop?.sub`\n- Optional indexing: `arr?.[0]`\n\n## Spread, rest, borrow, and pointer operators\n\n- Spread / rest: `[1, ...other, 5]`, `{ ...user, role: "admin" }`, `sumAll ...nums`\n- Borrow: `&val` (immutable), `&let counter` (mutable)\n- Dereference: `*ptr` (requires `unsafe { ... }` for raw pointers)\n\n## Type and layout operators\n\n- `typ expr` — runtime type name string (`"num"`, `"str"`, `"bool"`, `"arr"`, `"obj"`, `"nil"`, `"und"`, `"bigint"`, `"sym"`, `"i8"`..`"u128"`, `"f32"`)\n- `expr as Type` — explicit cast (`3.7 as i32`, `0 as *byte`)\n- `size Type` — byte size (`size byte`, `size i64`, `size ptr`)\n- Union (`|`) and intersection (`&`) in `typ` / `type` aliases\n\n## Punctuators\n\n| Token | Role |\n| :--- | :--- |\n| `:` | Variable/param annotation, parenthesized return type, object field separator, ternary |\n| `::` | Parenthesis-free return type, static method call (`User::create`) |\n| `->` | Return value / return type in some contexts |\n| `=>` | Arrow function body, `sw` match arm |\n| `?` | Optional parameter (`type?: str`), ternary |\n| `#` | Macro parameter AST stringification (`#name`) |\n| `@` | Attributes and decorators (`@inline`, `@st`, `@LogClass`) |\n| `< >` | Generic parameters and type arguments (`identity<T>`) |\n| `_` | Wildcard arm in `sw` |\n',Vt='---\ntitle: Modules & C FFI\ndescription: Module imports, capitalization-based exports, extern static/dynamic C FFI, runtime ffi loading, and shared library exports.\ngroup: Ecosystem\n---\n\n# Modules & C FFI\n\nZuv uses Go-style capitalization for module visibility and offers three zero-overhead ways to interoperate with C/C++ libraries.\n\n## Imports and export visibility\n\n```zv\nimp arr\nimp arr frm "std/arr"\nimp AddNumbers frm tests/my_helper\nimp AddNumbers, MultiplyNumbers frm tests/my_helper\n```\n\n- **Capitalized identifiers** (`AppVersion`, `AddNumbers`, `MultiplyNumbers`) are exported from a module.\n- **Lowercase identifiers** (`internalDiff`, `calcLocalSquare`) are private to their module. Importing an unexported symbol emits `E0301`.\n\n## Link-time C FFI (`extern`)\n\nDeclare functions from static `.lib` archives or dynamic `.dll`/`.so`/`.dylib` libraries individually or in grouped blocks:\n\n```zv\nextern "msvcrt.lib" puts s: str :: num\nextern "user32.lib" GetSystemMetrics nIndex: num :: num\n\nextern "kernel32.lib" {\n    GetCurrentProcessId :: num\n    Sleep ms: num :: void\n}\n\nextern "test_math.dll" {\n    add a: num, b: num :: num\n    multiply a: num, b: num :: num\n}\n\nmain {\n    puts "Hello from C"\n    pid = GetCurrentProcessId\n    screenWidth = GetSystemMetrics 0\n    Sleep 10\n    sum = add 10, 25\n}\n```\n\n## Runtime dynamic FFI (`ffi`)\n\nLoad shared libraries at runtime without an import `.lib`:\n\n```zv\nk32 = ffi.ld "kernel32.dll"\nif k32 != 0 {\n    dynPidFn = ffi.sym k32, "GetCurrentProcessId"\n    if dynPidFn != 0 {\n        dynPid = ffi.call dynPidFn\n        prnt dynPid\n    }\n    ffi.cls k32\n}\n```\n\nAliases: `ffi.load` (`ffi.ld`) and `ffi.close` (`ffi.cls`).\n\n## Exporting shared libraries (`pub extern "C"`)\n\nExport C-ABI functions from Zuv and build with `zuv build --cdylib` (or `--lib`):\n\n```zv\npub extern "C" {\n    add a: num, b: num :: num {\n        -> a + b\n    }\n\n    multiply a: num, b: num :: num {\n        -> a * b\n    }\n}\n\npub extern "C" calculateTax price: num, rate: num :: num {\n    -> price * rate\n}\n```\n\n```bash\nzuv build math.zv --cdylib -o math.dll    # Windows (.dll + .lib)\nzuv build math.zv --cdylib -o libmath.so  # Linux\nzuv build math.zv --cdylib -o libmath.dylib # macOS\n```\n\n## FFI type mapping\n\n| Zuv Type | C / LLVM ABI Type |\n| :--- | :--- |\n| `num` (math/DLL) | `double` |\n| `num` (Win32 API) | `i32` (`int`, `DWORD`, `UINT`) |\n| `str` | `const char*` (null-terminated UTF-8) |\n| `ptr` | `void*` (`HANDLE`, `HWND`) |\n| `bool` | `i1` (`bool` / `BOOL`) |\n| `i64` / `u64` | `int64_t` / `size_t` |\n| `i32` / `u32` | `int32_t` / `int` |\n| `i16` / `u16` | `int16_t` / `short` |\n| `i8` / `u8` / `byte` | `int8_t` / `char` |\n| `void` | `void` |\n',Ht='---\ntitle: Overview\ndescription: Index of every Zuv standard library module with links to dedicated reference pages.\ngroup: Standard Library\n---\n\n# Standard Library Overview\n\nBrowse the dedicated reference page for each standard library module and systems subsystem:\n\n| Module | Import | Description |\n| :--- | :--- | :--- |\n| [`str`](/docs/std-str/) | `imp str` | String methods (`.len`, `.contains`, `.sub`, `.slice`, `.chr`, `.concat`, `.eq`), indexing, and templates |\n| [`arr`](/docs/std-arr/) | `imp arr` | Dynamic arrays (`.len`, `.cap`, `.push`, `.pop`), nesting, object arrays, and indexing |\n| [`fs`](/docs/std-fs/) | `imp fs` | Files, `stat`, directories, temp files, symlinks, watchers, FDs, streams, vectored & async I/O |\n| [`os`](/docs/std-os/) | `imp os` | Process `args`, `cwd`, env vars, host/CPU/RAM info, platform constants, and `sh` |\n| [`time`](/docs/std-time/) | `imp time` | Epoch ms/sec (`nw`, `unx`), monotonic ns (`mono`), and sleep (`sl`) |\n| [`math`](/docs/std-math/) | built-in / `mth` | Rounding, roots, powers, trig, logs, `mth.rand`, and constants (`PI`, `E`, `SQRT2`) |\n| [`debug`](/docs/std-debug/) | built-in | Stack backtraces (`debug.backtrace`, `debug.dumpStack`), `panic`, and `exit` |\n| [`net` / `dns` / `http`](/docs/std-net/) | `imp net, dns, http, ws frm "std/net"` | TCP/UDP sockets, server/client I/O, DNS lookups, and HTTP helpers |\n| [`ipc` & `mmap`](/docs/std-ipc/) | `imp ipc frm "ipc"` | Named mutexes, semaphores, events, shared memory, `mmap`/`munmap`, and named pipes |\n| [`term` & `pty`](/docs/std-term-pty/) | `imp term frm "term"`, `imp pty frm "pty"` | Raw terminal mode, sizes, key input, ANSI colors, and pseudo-terminals |\n| [`os/signal`](/docs/std-signal/) | `imp signal frm "os/signal"` | Signal handlers, `signal.raise`, channel notifications, `ignore`, and `reset` |\n\nFor concurrency primitives (`Prm`, `mtx`, `chan`, `atmc`, `thrd`), see [Concurrency & Async](/docs/concurrency/). For `extern`, `ffi`, and `pub extern "C"`, see [Modules & C FFI](/docs/modules-and-ffi/).\n',Ut=`---
title: Strings (str)
description: Reference for Zuv's std/str module — .len, .contains, .sub, .slice, .chr, .concat, .eq, indexing, and templates.
group: Standard Library
---

# Strings (\`std/str\`)

Import with \`imp str\`.

## Methods & properties

| Member | Example | Description |
| :--- | :--- | :--- |
| \`.len\` | \`text.len\` | String length |
| \`.contains\` | \`text.contains "Zuv"\` | Substring presence check |
| \`.sub\` | \`text.sub 6, 3\` | Substring \`(start, len)\` |
| \`.slice\` | \`text.slice 0, 5\` | Slice \`(start, end)\` |
| \`.chr\` | \`text.chr 0\` | Character at index |
| \`.concat\` | \`text.concat " - Fast"\` | Return concatenated string |
| \`.eq\` | \`text.eq "Hello"\` | String equality check |

## Full example

\`\`\`zv
imp str

text = "Hello Zuv Standard Library"

l1 = text.len
has1 = text.contains "Zuv"
s1 = text.sub 6, 3
sl1 = text.slice 0, 5
c1 = text.chr 0
c2 = text.chr 6
res1 = text.concat " - Fast"
match1 = text.eq "Hello Zuv Standard Library"
mismatch = text.eq "Other String"

// Bracket indexing
greeting = "hello"
char0 = greeting[0]
char1 = greeting[1]

// Template literals, multiline, and interpolation
quoted = \`He's often called "Johnny"\`
multi = \`Line 1
Line 2
Line 3\`
dog = "bulldog"
age = 4
interp = \`The quick brown fox jumps over the lazy \${dog} of age \${age + 1}\`

// Uninitialized string defaults to nil
newstr
if newstr == nil {
    prnt "newstr is nil"
}
newstr = "Hello Zuv"
prnt newstr
\`\`\`

See also: [Strings & Templates Deep Dive](/docs/strings/).
`,Wt=`---
title: Arrays (arr)
description: Reference for Zuv's std/arr module — .len, .cap, .push, .pop, indexing, nested arrays, and object arrays.
group: Standard Library
---

# Arrays (\`std/arr\`)

Import with \`imp arr\` (or \`imp arr frm "std/arr"\`).

## Methods & properties

| Member | Example | Description |
| :--- | :--- | :--- |
| \`[i]\` | \`numbers[0]\` | Bounds-checked element read/write |
| \`.len\` / \`len\` | \`numbers.len\` | Element count |
| \`.cap\` / \`cap\` | \`numbers.cap\` | Allocated capacity |
| \`.push\` | \`numbers.push 40\` | Append element (geometric growth) |
| \`.pop\` | \`numbers.pop\` | Remove and return last element |

## Full example

\`\`\`zv
imp arr

numbers = [10, 20, 30]
i0 = numbers[0]
l1 = numbers.len

numbers.push 40
numbers.push 50
p1 = numbers.pop
p2 = numbers.pop

// Text arrays
text_items = ["kind", "val", "line"]
lg text_items[0], text_items.len

// Object arrays
people = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 }
]
lg people[0].name
lg people[0].age

// Nested & typed arrays
empty = []
matrix = [[1, 2], [3, 4]]
matrix[1][0] = 99
typed: num[] = [1, 2, 3]
\`\`\`

See also: [Loops & Iteration](/docs/loops/) for \`fr ... of\` and \`fr ... in\`, and [Memory Safety](/docs/memory-safety/) for bounds checks.
`,Gt=`---
title: File System (fs)
description: Reference for Zuv's std/fs module — files, stat, directories, temp files, symlinks, watchers, FDs, streams, vectored I/O, and async I/O.
group: Standard Library
---

# File System (\`std/fs\`)

Import with \`imp fs\`.

## High-level file operations

| Function | Example | Description |
| :--- | :--- | :--- |
| \`wF\` | \`wF path, text\` | Write string to file |
| \`appF\` | \`appF path, text\` | Append string to file |
| \`rF\` | \`rF path\` | Read file contents |
| \`fE\` | \`fE path\` | Check whether path exists |
| \`cpF\` | \`cpF src, dst\` | Copy file |
| \`mvF\` | \`mvF old, new\` | Move / rename file |
| \`rmF\` / \`fs.rm\` | \`rmF path\` | Delete file or directory |
| \`realP\` | \`realP path\` | Resolve canonical absolute path |
| \`acc\` | \`acc path, 4\` | Access check (mode bitmask) |
| \`truncF\` | \`truncF path, 5\` | Truncate file to byte length |
| \`utime\` | \`utime path, atime, mtime\` | Update access/modification timestamps |
| \`chmod\` | \`chmod path, 511\` | Update file permissions |

## File metadata (\`stat\`)

\`\`\`zv
imp fs

st = stat "test_fs_unit.txt"
// st.size, st.isFile, st.isDirectory, st.mode, st.ino, st.dev
// st.mtimeMs, st.ctimeMs, st.birthtimeMs
// st.mtime, st.ctime, st.birthtime
\`\`\`

## Directories, temp files, symlinks & watcher

\`\`\`zv
imp fs

mkD "my_dir"
tmp_path = mkTmp
symL "target.txt", "link.txt"
sym_target = rLink "link.txt"
entries = opnDir "."
lg entries.len
wtch "my_dir"
\`\`\`

## Low-level file descriptors, streams & vectored I/O

\`\`\`zv
imp fs

// _O_RDWR | _O_CREAT = 2 | 256 = 258
fd = opn "fd_test.txt", 258
bytes_written = wAt fd, "Direct Descriptor I/O", 0
read_chunk = rAt fd, 6, 0
cls fd

strm_content = rStrm "test_fs_unit.txt"
wStrm "test_fs_unit.txt", strm_content

wVec fd, ["hello", "world"]
rVec fd, 2
\`\`\`

## Async file I/O

\`\`\`zv
imp fs

prmWrite = fs.wFAsync(testPath, testData)
bytesWritten = awt prmWrite

prmRead = fs.rFAsync(testPath)
readData = awt prmRead

fs.rm testPath
\`\`\`
`,Kt='---\ntitle: OS & Shell (os)\ndescription: Reference for Zuv\'s std/os module — CLI args, working directory, env vars, CPU/RAM/host info, platform constants, and sh.\ngroup: Standard Library\n---\n\n# OS & Shell (`std/os`)\n\nImport with `imp os`.\n\n## Arguments, working directory & environment\n\n```zv\nimp os\n\n// Process arguments\nlg args.len\nlg os.args.len\nlg args[0] // executable path\nlg args[1] // source script path\n\n// Working directory\ncur1 = os.cwd\ncur2 = cwd\n\n// Environment variables\nsetenv "ZUV_TEST_ENV_VAR", "ZuvRocks2026"\nval = os.env "ZUV_TEST_ENV_VAR"\n```\n\n## System info & platform constants\n\n| Property / Function | Description |\n| :--- | :--- |\n| `os.typ`, `os.rel`, `os.arch`, `plt` | OS type, release, architecture, and target triple |\n| `os.totMem`, `os.freMem` | Total and free physical RAM (bytes) |\n| `os.cpus`, `os.par` | CPU core count and thread parallelism |\n| `os.host`, `os.uInfo` | System hostname and current username |\n| `os.home`, `os.tmpDir` | User home and system temp directories |\n| `os.endian`, `os.eol`, `os.devNull` | Endianness, line ending string, and null device path |\n| `os.uptm`, `os.getPri` | System uptime (seconds) and process scheduling priority |\n\n## Running shell commands (`sh`)\n\n```zv\ncode = sh("\\"" + args[0] + "\\" child")\n```\n',qt=`---
title: Time (time)
description: Reference for Zuv's std/time module — epoch ms (nw/time.now), epoch sec (unx/time.unix), monotonic ns (mono), and sleep.
group: Standard Library
---

# Time (\`std/time\`)

Import with \`imp time\` (or \`imp time frm "time"\`).

## Clocks & sleep

| Short form | Property / Call | Unit |
| :--- | :--- | :--- |
| \`nw\` | \`time.now\` | Unix epoch milliseconds |
| \`unx\` | \`time.unix\` | POSIX epoch seconds |
| \`mono\` | \`time.mono\` | High-resolution monotonic nanoseconds |
| \`sl ms\` | \`time.sleep ms\` | Sleep duration in milliseconds |

## Example

\`\`\`zv
imp time

start_ms = nw
now_prop = time.now

epoch_sec = unx
unix_prop = time.unix

mono_start = mono
mono_prop = time.mono

sl 25
mono_end = mono
end_ms = nw

elapsed_mono = mono_end - mono_start
elapsed_ms = end_ms - start_ms

time.sleep 10
\`\`\`
`,Jt="---\ntitle: Math (mth)\ndescription: Reference for Zuv's built-in math intrinsics (mth / Math / bare) — rounding, sqrt/pow, trig, logs, rand, and constants.\ngroup: Standard Library\n---\n\n# Math (`mth` / `Math`)\n\nMath intrinsics are available bare or via the `mth.` prefix.\n\n## Functions\n\n| Category | Functions |\n| :--- | :--- |\n| Rounding & sign | `abs`, `ceil`, `floor`, `round`, `trunc` |\n| Powers & roots | `sqrt`, `pow` |\n| Bounds | `max`, `min` |\n| Trigonometry | `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `atan2` |\n| Logs & exp | `log`, `exp` |\n| Random | `mth.rand` (returns value in `[0, 1)`) |\n\n## Constants\n\n- `PI` / `mth.PI` / `Math.PI`\n- `E` / `mth.E`\n- `mth.SQRT2`\n\n## Example\n\n```zv\na1 = abs -42\na2 = mth.abs -15.5\nc1 = ceil 3.2\nf1 = floor 3.8\nr1 = round 3.6\nt1 = trunc -3.9\n\ns1 = sqrt 16\ns2 = mth.sqrt 25\np1 = pow 2, 3\np2 = mth.pow 3, 2\n\nmx = max 10, 20\nmn = mth.min 5, 3\n\nsn = sin 0\ncs = cos 0\ntn = tan 0\nasn = asin 0\nacs = acos 1\natn = atan 0\natn2 = atan2 0, 1\n\nl1 = log 1\ne1 = exp 0\nrnd = mth.rand\n```\n\nSee also: [Numbers & BigInt Deep Dive](/docs/numbers/).\n",Yt=`---
title: Debug (debug)
description: Reference for Zuv's std/debug runtime stack unwinding — debug.backtrace(), debug.dumpStack(), panic, and exit.
group: Standard Library
---

# Debug (\`std/debug\`)

Built-in runtime stack unwinding and abort utilities.

## Functions

- \`debug.backtrace()\` — captures the active call stack frames (array with \`.len\`).
- \`debug.dumpStack()\` — prints the formatted stack trace.
- \`panic "message"\` — aborts execution with exit code \`101\`.
- \`exit code\` — exits the process with the given status code.

## Example

\`\`\`zv
inner_worker {
    bt = debug.backtrace()
    if bt.len > 0 {
        prnt "backtrace captured successfully"
    }
    debug.dumpStack()
    -> 42
}

outer_caller {
    -> inner_worker()
}

ans = outer_caller()
\`\`\`

\`\`\`zv
panic "fatal error in failTask"
\`\`\`

See also: [Error Handling & Meta](/docs/error-handling-and-meta/).
`,Xt=`---
title: Networking (net, dns, http)
description: Reference for Zuv's std/net module — TCP/UDP sockets, server/client I/O, DNS lookups, and HTTP request/response helpers.
group: Standard Library
---

# Networking (\`std/net\`)

Import with \`imp net, dns, http, ws frm "std/net"\` (or \`imp net frm "net"\`).

## TCP & UDP sockets (\`net\`)

\`\`\`zv
imp net, dns, http, ws frm "std/net"

tcp = net.tcpSock()
udp = net.udpSock()
net.setTimeout tcp, 500
net.setNonBlocking tcp, 1

srv = net.tcpSrv 58921
cli = net.tcpCli "127.0.0.1", 58921
sent = net.send cli, "PING"
conn = net.accept srv
rcvd = net.recv conn, 16
net.close conn
\`\`\`

For named pipes (\`net.listen "pipe"\`, \`net.conn "pipe"\`), see [IPC & \`mmap\`](/docs/std-ipc/).

## DNS (\`dns\`)

\`\`\`zv
ip = dns.lookup "localhost"
host = dns.reverseLookup "127.0.0.1"
\`\`\`

## HTTP helpers (\`http\`)

\`\`\`zv
res = http.fmtRes 200, "application/json", "{\\"status\\":\\"ok\\"}"
req = http.parseReq rawReq
// Fields: req.method, req.path, req.body, req.version
\`\`\`
`,Zt=`---
title: IPC & mmap (ipc)
description: Reference for Zuv's IPC primitives — named mutexes, semaphores, events, shared memory, file mmap/munmap, and named pipes.
group: Standard Library
---

# IPC & \`mmap\` (\`ipc\`)

Import with \`imp ipc frm "ipc"\` (and \`imp net frm "net"\` for named pipes).

## Named mutex

\`\`\`zv
imp ipc frm "ipc"

mtx = ipc.mutex "zuv_ipc_mtx_test"
lockOk = ipc.lock mtx
tryOk = ipc.tryLock mtx
unOk = ipc.unlock mtx
ipc.close mtx
\`\`\`

## Named semaphore

\`\`\`zv
sem = ipc.sem "zuv_ipc_sem_test", 1, 2
sWaitOk = ipc.semWait sem, 100
sPostOk = ipc.semPost sem, 1
sTryOk = ipc.semTryWait sem
ipc.close sem
\`\`\`

## Named event

\`\`\`zv
evt = ipc.event "zuv_ipc_evt_test", 1, 0
eSetOk = ipc.eventSet evt
eWaitOk = ipc.eventWait evt, 100
eResetOk = ipc.eventReset evt
ipc.close evt
\`\`\`

## Shared memory (\`ipc.shm\`)

\`\`\`zv
shm = ipc.shm "zuv_ipc_shm_test", 4096
bytesWritten = ipc.write shm, 0, "Hello Shared Memory!"
readStr = ipc.readStr shm, 0

shmOpened = ipc.openShm "zuv_ipc_shm_test", 4096
flushRes = ipc.flush shm, 4096
unmapRes = ipc.unmap shm
\`\`\`

## File memory mapping (\`mmap\` / \`munmap\`)

\`\`\`zv
fmap = mmap "tests/mmap_sample.txt", 35
fContent = ipc.readStr fmap, 0
unmapFileRes = munmap fmap
\`\`\`

## Named pipes

\`\`\`zv
imp net frm "net"

pipeServer = net.listen "pipe", pipeName
pipeClient = net.conn "pipe", pipeName
acceptedClient = net.accept pipeServer
sentBytes = net.send pipeClient, "ping from pipe client"
receivedMsg = net.recv pipeServer, 1024
net.close pipeClient
net.close pipeServer
\`\`\`
`,Qt=`---
title: Terminal & PTY (term, pty)
description: Reference for Zuv's term and pty modules — raw mode, terminal size, key input, ANSI styling, and pseudo-terminals.
group: Standard Library
---

# Terminal & PTY (\`term\`, \`pty\`)

Import with \`imp term frm "term"\` and \`imp pty frm "pty"\`.

## Terminal (\`term\`)

\`\`\`zv
imp term frm "term"

// Raw mode
term.isRaw()
term.makeRaw()
term.restore()

// Dimensions
w = term.width()
h = term.height()
sz = term.size()

// Non-blocking key input
if term.hasKey() {
    k = term.readKey(0)
}

// ANSI colors and styling
prnt term.color "green", "SUCCESS"
prnt term.bold "BOLD_TEXT"
prnt term.red "RED_TEXT"
prnt term.green "GREEN_TEXT"
prnt term.yellow "YELLOW_TEXT"
prnt term.blue "BLUE_TEXT"
prnt term.cyan "CYAN_TEXT"
term.reset()
\`\`\`

## Pseudo-terminal (\`pty\`)

\`\`\`zv
imp pty frm "pty"

p = pty.open 80, 24
pty.resize p, 100, 30
pty.close p

sp = pty.spawn "cmd.exe /c echo pty_spawn_ok", 80, 24
out = pty.read sp, 4096
pty.close sp
\`\`\`
`,$t=`---
title: OS Signals (os/signal)
description: Reference for Zuv's os/signal module — callbacks, signal.raise, channel-based signal.notify, ignore, and reset.
group: Standard Library
---

# OS Signals (\`os/signal\`)

Import with \`imp signal frm "os/signal"\`.

## Handlers, raising & channel notifications

\`\`\`zv
imp signal frm "os/signal"

handleInt sig { caughtInt = 1 }
signal.on "INT", handleInt
signal.on "HUP", () => { caughtHup = 1 }
signal.on 21, () => { caughtBreak = 1 }

signal.raise "INT"
signal.raise 21

// Allocate a new channel automatically
sigChan = signal.notify "TERM"
receivedSig = chan.rcv sigChan

// Or pass an existing channel
myChan = chan.create 10
signal.notify myChan, "USR1"
usrSig = chan.rcv myChan

// Ignore or reset signals
signal.ignore "QUIT"
signal.reset "USR2"
\`\`\`

See also: [Concurrency & Async](/docs/concurrency/) for \`chan\`.
`,en="---\ntitle: Compiler Architecture\ndescription: Self-hosting Zuv compiler pipeline, LLVM-C/LLD emission, CLI workflow, and diagnostic error codes.\ngroup: Internals\n---\n\n# Compiler Architecture\n\nZuv compiles source code into native executables and shared libraries through a self-hosting compiler under `src/bootstrap/`, backed by LLVM-C and LLD.\n\n## Pipeline stages\n\n1. **Lexer & scanner** (`E0001–E0099`) — Tokenizes `.zv` files, literals, comments, templates, and operators.\n2. **Parser** (`E0100–E0199`) — Builds the AST supporting parenthesis-free and parenthesized syntax (`src/bootstrap/parser/`).\n3. **Scope, ownership & borrow checker** (`E0200–E0299`) — Enforces scope rules, `UPPER_CASE` constants, `&` / `&let` borrows, lifetimes, and `unsafe` boundaries (`src/bootstrap/checker/borrow.zv`, `src/BorrowChecker.cpp`).\n4. **Semantic & type checker** (`E0300–E0399`) — Validates types, operator operands, call arity, and capitalization export visibility (`src/bootstrap/checker/infer.zv`, `src/bootstrap/checker/checker.zv`).\n5. **Metaprogramming & macros** (`E0400–E0499`) — Handles attributes, decorators, and macro expansion.\n6. **LLVM IR codegen & linker** (`E0500–E0699`) — Emits native object files (and optional textual `output.ll` via `--emit-llvm`) and links via LLD (`lld-link.exe`, `ld.lld`, or `ld64.lld`).\n\n## Diagnostic format\n\n```text\nerror[E0204]: Cannot mutate 'count' while it is borrowed\n  --> src/main.zv:5:5\n   |\n 5 |     count = count + 1\n   |     ^^^^^\n   = help: cannot assign to borrowed variable; release active reference first\n```\n\n## Active error codes\n\n| Code | Meaning |\n| :--- | :--- |\n| `E0101` | Expected valid expression or top-level declaration |\n| `E0102` | Expected specific token, delimiter, or identifier |\n| `E0201` | Duplicate declaration in scope |\n| `E0202` | Undefined identifier or use/borrow of a moved value |\n| `E0203` | Cannot mutate immutable binding, `UPPER_CASE` constant, or immutable borrow |\n| `E0204` | Borrow conflict or lifetime escape violation |\n| `E0205` | Raw pointer dereference or memory intrinsic outside `unsafe { ... }` |\n| `E0301` | Cannot import unexported (lowercase) symbol from external module |\n| `E0302` | Property/field does not exist on object type |\n| `E0303` | Unary operator requires numeric operand |\n| `E0304` | Arithmetic operator requires numeric operands |\n| `E0305` | Comparison operator requires comparable types |\n| `E0306` | Type mismatch in assignment, initialization, or argument |\n| `E0307` | Invalid array index type (must be numeric) |\n| `E0308` | Function call argument count mismatch |\n\n## Verification commands\n\n```bash\nzuv check path/to/file.zv\nzuv checkall\nzuv test\nzuv verify\n```\n",tn=`---
title: Contributing
description: How to test, verify, and contribute changes to the Zuv compiler and documentation.
group: Community
---

# Contributing

Contributions to Zuv, its documentation, and editor tooling are welcome.

## Workflow

1. Fork and clone [zuv-lang/zuv](https://github.com/zuv-lang/zuv) or [zuv-lang/zuv-docs](https://github.com/zuv-lang/zuv-docs).
2. Make focused changes with tests in \`tests/*.test.zv\`.
3. Verify your changes with:

\`\`\`bash
zuv checkall
zuv test
zuv verify
\`\`\`

4. Open a pull request explaining the behavior change and linking relevant test output.

## Good first areas

- Adding missing \`*.test.zv\` coverage and negative diagnostic tests (\`E0101\`–\`E0308\`)
- Expanding docs examples in \`zuv-lang/zuv-docs\`
- Standard library ergonomics (\`str\`, \`arr\`, \`fs\`, \`os\`, \`net\`, \`ipc\`, \`term\`, \`pty\`)
- Formatter (\`zuv fmt\`), project scaffolding (\`zuv init\`), and LSP tooling

## Links

- **Compiler & Language:** [github.com/zuv-lang/zuv](https://github.com/zuv-lang/zuv)
- **Documentation Source:** [github.com/zuv-lang/zuv-docs](https://github.com/zuv-lang/zuv-docs)
- **Website:** [zuv-lang.github.io](https://zuv-lang.github.io/)
- **Tools & VS Code Extension:** [github.com/zuv-lang/zuv-tools](https://github.com/zuv-lang/zuv-tools)
`,nn=`# zuv-docs
`,rn={};function an(e){let t=rn[e];if(t)return t;t=rn[e]=[];for(let e=0;e<128;e++){let n=String.fromCharCode(e);t.push(n)}for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t[r]=`%`+(`0`+r.toString(16).toUpperCase()).slice(-2)}return t}function on(e,t){typeof t!=`string`&&(t=on.defaultChars);let n=an(t);return e.replace(/(%[a-f0-9]{2})+/gi,function(e){let t=``;for(let r=0,i=e.length;r<i;r+=3){let a=parseInt(e.slice(r+1,r+3),16);if(a<128){t+=n[a];continue}if((a&224)==192&&r+3<i){let n=parseInt(e.slice(r+4,r+6),16);if((n&192)==128){let e=a<<6&1984|n&63;t+=e<128?`��`:String.fromCharCode(e),r+=3;continue}}if((a&240)==224&&r+6<i){let n=parseInt(e.slice(r+4,r+6),16),i=parseInt(e.slice(r+7,r+9),16);if((n&192)==128&&(i&192)==128){let e=a<<12&61440|n<<6&4032|i&63;t+=e<2048||e>=55296&&e<=57343?`���`:String.fromCharCode(e),r+=6;continue}}if((a&248)==240&&r+9<i){let n=parseInt(e.slice(r+4,r+6),16),i=parseInt(e.slice(r+7,r+9),16),o=parseInt(e.slice(r+10,r+12),16);if((n&192)==128&&(i&192)==128&&(o&192)==128){let e=a<<18&1835008|n<<12&258048|i<<6&4032|o&63;e<65536||e>1114111?t+=`����`:(e-=65536,t+=String.fromCharCode(55296+(e>>10),56320+(e&1023))),r+=9;continue}}t+=`�`}return t})}on.defaultChars=`;/?:@&=+$,#`,on.componentChars=``;var sn={};function cn(e){let t=sn[e];if(t)return t;t=sn[e]=[];for(let e=0;e<128;e++){let n=String.fromCharCode(e);/^[0-9a-z]$/i.test(n)?t.push(n):t.push(`%`+(`0`+e.toString(16).toUpperCase()).slice(-2))}for(let n=0;n<e.length;n++)t[e.charCodeAt(n)]=e[n];return t}function ln(e,t,n){typeof t!=`string`&&(n=t,t=ln.defaultChars),n===void 0&&(n=!0);let r=cn(t),i=``;for(let t=0,a=e.length;t<a;t++){let o=e.charCodeAt(t);if(n&&o===37&&t+2<a&&/^[0-9a-f]{2}$/i.test(e.slice(t+1,t+3))){i+=e.slice(t,t+3),t+=2;continue}if(o<128){i+=r[o];continue}if(o>=55296&&o<=57343){if(o>=55296&&o<=56319&&t+1<a){let n=e.charCodeAt(t+1);if(n>=56320&&n<=57343){i+=encodeURIComponent(e[t]+e[t+1]),t++;continue}}i+=`%EF%BF%BD`;continue}i+=encodeURIComponent(e[t])}return i}ln.defaultChars=`;/?:@&=+$,-_.!~*'()#`,ln.componentChars=`-_.!~*'()`;function un(e){let t=``;return t+=e.protocol||``,t+=e.slashes?`//`:``,t+=e.auth?e.auth+`@`:``,e.hostname&&e.hostname.indexOf(`:`)!==-1?t+=`[`+e.hostname+`]`:t+=e.hostname||``,t+=e.port?`:`+e.port:``,t+=e.pathname||``,t+=e.search||``,t+=e.hash||``,t}function dn(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}var fn=/^([a-z0-9.+-]+:)/i,pn=/:[0-9]*$/,mn=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,hn=[`%`,`/`,`?`,`;`,`#`,`'`,`{`,`}`,`|`,`\\`,`^`,"`",`<`,`>`,`"`,"`",` `,`\r`,`
`,`	`],gn=[`/`,`?`,`#`],_n=255,vn=/^[+a-z0-9A-Z_-]{0,63}$/,yn=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,bn={javascript:!0,"javascript:":!0},xn={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0};function Sn(e,t){if(e&&e instanceof dn)return e;let n=new dn;return n.parse(e,t),n}dn.prototype.parse=function(e,t){let n,r,i,a=e;if(a=a.trim(),!t&&e.split(`#`).length===1){let e=mn.exec(a);if(e)return this.pathname=e[1],e[2]&&(this.search=e[2]),this}let o=fn.exec(a);if(o&&(o=o[0],n=o.toLowerCase(),this.protocol=o,a=a.substr(o.length)),(t||o||a.match(/^\/\/[^@\/]+@[^@\/]+/))&&(i=a.substr(0,2)===`//`,i&&!(o&&bn[o])&&(a=a.substr(2),this.slashes=!0)),!bn[o]&&(i||o&&!xn[o])){let e=-1;for(let t=0;t<gn.length;t++)r=a.indexOf(gn[t]),r!==-1&&(e===-1||r<e)&&(e=r);let t,n;n=e===-1?a.lastIndexOf(`@`):a.lastIndexOf(`@`,e),n!==-1&&(t=a.slice(0,n),a=a.slice(n+1),this.auth=t),e=-1;for(let t=0;t<hn.length;t++)r=a.indexOf(hn[t]),r!==-1&&(e===-1||r<e)&&(e=r);e===-1&&(e=a.length),a[e-1]===`:`&&e--;let i=a.slice(0,e);a=a.slice(e),this.parseHost(i),this.hostname=this.hostname||``;let o=this.hostname[0]===`[`&&this.hostname[this.hostname.length-1]===`]`;if(!o){let e=this.hostname.split(/\./);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n&&!n.match(vn)){let r=``;for(let e=0,t=n.length;e<t;e++)n.charCodeAt(e)>127?r+=`x`:r+=n[e];if(!r.match(vn)){let r=e.slice(0,t),i=e.slice(t+1),o=n.match(yn);o&&(r.push(o[1]),i.unshift(o[2])),i.length&&(a=i.join(`.`)+a),this.hostname=r.join(`.`);break}}}}this.hostname.length>_n&&(this.hostname=``),o&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}let s=a.indexOf(`#`);s!==-1&&(this.hash=a.substr(s),a=a.slice(0,s));let c=a.indexOf(`?`);return c!==-1&&(this.search=a.substr(c),a=a.slice(0,c)),a&&(this.pathname=a),xn[n]&&this.hostname&&!this.pathname&&(this.pathname=``),this},dn.prototype.parseHost=function(e){let t=pn.exec(e);t&&(t=t[0],t!==`:`&&(this.port=t.substr(1)),e=e.substr(0,e.length-t.length)),e&&(this.hostname=e)};var Cn=s({decode:()=>on,encode:()=>ln,format:()=>un,parse:()=>Sn}),wn=s({Any:()=>Tn,Cc:()=>En,Cf:()=>Dn,P:()=>On,S:()=>kn,Z:()=>An}),Tn=/[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,En=/[\0-\x1F\x7F-\x9F]/,Dn=/[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,On=/[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B4E\u1B4F\u1B5A-\u1B60\u1B7D-\u1B7F\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDD6E\uDEAD\uDED0\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9\uDFD4\uDFD5\uDFD7\uDFD8]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09\uDFE1]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDD6D-\uDD6F\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD839\uDDFF|\uD83A[\uDD5E\uDD5F]/,kn=/[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C1\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2429\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E5\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBD2\uFD40-\uFD4F\uFD90\uFD91\uFDC8-\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD803[\uDD8E\uDD8F\uDED1-\uDED8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDC00-\uDCEF\uDCFA-\uDCFC\uDD00-\uDEB3\uDEBA-\uDED0\uDEE0-\uDEF0\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED8\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0-\uDCBB\uDCC0\uDCC1\uDCD0-\uDCD8\uDD00-\uDE57\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE8A\uDE8E-\uDEC6\uDEC8\uDECD-\uDEDC\uDEDF-\uDEEA\uDEEF-\uDEF8\uDF00-\uDF92\uDF94-\uDFEF\uDFFA]/,An=/[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/,jn=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]);function Mn(e){return e>=55296&&e<=57343||e>1114111?65533:jn.get(e)??e}function Nn(e){let t=atob(e),n=t.length&-2,r=new Uint16Array(n/2);for(let e=0,i=0;e<n;e+=2){let n=t.charCodeAt(e),a=t.charCodeAt(e+1);r[i++]=n|a<<8}return r}var Pn=Nn(`QR08ALkAAgH6AYsDNQR2BO0EPgXZBQEGLAbdBxMISQrvCmQLfQurDKQNLw4fD4YPpA+6D/IPAAAAAAAAAAAAAAAAKhBMEY8TmxUWF2EYLBkxGuAa3RsJHDscWR8YIC8jSCSIJcMl6ie3Ku8rEC0CLjoupS7kLgAIRU1hYmNmZ2xtbm9wcnN0dVQAWgBeAGUAaQBzAHcAfgCBAIQAhwCSAJoAoACsALMAbABpAGcAO4DGAMZAUAA7gCYAJkBjAHUAdABlADuAwQDBQHIiZXZlAAJhAAFpeW0AcgByAGMAO4DCAMJAEGRyAADgNdgE3XIAYQB2AGUAO4DAAMBA8CFoYZFj4SFjcgBhZAAAoFMqAAFncIsAjgBvAG4ABGFmAADgNdg43fAlbHlGdW5jdGlvbgCgYSBpAG4AZwA7gMUAxUAAAWNzpACoAHIAAOA12Jzc6SFnbgCgVCJpAGwAZABlADuAwwDDQG0AbAA7gMQAxEAABGFjZWZvcnN1xQDYANoA7QDxAPYA+QD8AAABY3LJAM8AayNzbGFzaAAAoBYidgHTANUAAKDnKmUAZAAAoAYjeQARZIABY3J0AOAA5QDrAGEidXNlAACgNSLuI291bGxpcwCgLCFhAJJjcgAA4DXYBd1wAGYAAOA12Dnd5SF2ZdhiYwDyAOoAbSJwZXEAAKBOIgAHSE9hY2RlZmhpbG9yc3UXARoBHwE6AVIBVQFiAWQBZgGCAakB6QHtAfIBYwB5ACdkUABZADuAqQCpQIABY3B5ACUBKAE1AfUhdGUGYWmg0iJ0KGFsRGlmZmVyZW50aWFsRAAAoEUhbCJleXMAAKAtIQACYWVpb0EBRAFKAU0B8iFvbgxhZABpAGwAO4DHAMdAcgBjAAhhbiJpbnQAAKAwIm8AdAAKYQABZG5ZAV0BaSJsbGEAuGB0I2VyRG90ALdg8gA5AWkAp2NyImNsZQAAAkRNUFRwAXQBeQF9AW8AdAAAoJkiaSJudXMAAKCWIuwhdXMAoJUiaSJtZXMAAKCXIm8AAAFjc4cBlAFrKndpc2VDb250b3VySW50ZWdyYWwAAKAyImUjQ3VybHkAAAFEUZwBpAFvJXVibGVRdW90ZQAAoB0gdSJvdGUAAKAZIAACbG5wdbABtgHNAdgBbwBuAGWgNyIAoHQqgAFnaXQAvAHBAcUB8iJ1ZW50AKBhIm4AdAAAoC8i7yV1ckludGVncmFsAKAuIgABZnLRAdMBAKACIe8iZHVjdACgECJuLnRlckNsb2Nrd2lzZUNvbnRvdXJJbnRlZ3JhbAAAoDMi7yFzcwCgLypjAHIAAOA12J7ccABDoNMiYQBwAACgTSKABURKU1phY2VmaW9zAAsCEgIVAhgCGwIsAjQCOQI9AnMCfwNvoEUh9CJyYWhkAKARKWMAeQACZGMAeQAFZGMAeQAPZIABZ3JzACECJQIoAuchZXIAoCEgcgAAoKEhaAB2AACg5CoAAWF5MAIzAvIhb24OYRRkbAB0oAciYQCUY3IAAOA12AfdAAFhZkECawIAAWNtRQJnAvIjaXRpY2FsAAJBREdUUAJUAl8CYwJjInV0ZQC0YG8AdAFZAloC2WJiJGxlQWN1dGUA3WJyImF2ZQBgYGkibGRlANxi7yFuZACgxCJmJWVyZW50aWFsRAAAoEYhcAR9AgAAAAAAAIECjgIAABoDZgAA4DXYO91EoagAhQKJAm8AdAAAoNwgcSJ1YWwAAKBQIuIhbGUAA0NETFJVVpkCqAK1Au8C/wIRA28AbgB0AG8AdQByAEkAbgB0AGUAZwByAGEA7ADEAW8AdAKvAgAAAACwAqhgbiNBcnJvdwAAoNMhAAFlb7kC0AJmAHQAgAFBUlQAwQLGAs0CciJyb3cAAKDQIekkZ2h0QXJyb3cAoNQhZQDlACsCbgBnAAABTFLWAugC5SFmdAABQVLcAuECciJyb3cAAKD4J+kkZ2h0QXJyb3cAoPon6SRnaHRBcnJvdwCg+SdpImdodAAAAUFU9gL7AnIicm93AACg0iFlAGUAAKCoInAAQQIGAwAAAAALA3Iicm93AACg0SFvJHduQXJyb3cAAKDVIWUlcnRpY2FsQmFyAACgJSJuAAADQUJMUlRhJAM2AzoDWgNxA3oDciJyb3cAAKGTIUJVLAMwA2EAcgAAoBMpcCNBcnJvdwAAoPUhciJldmUAEWPlIWZ00gJDAwAASwMAAFIDaSVnaHRWZWN0b3IAAKBQKWUkZVZlY3RvcgAAoF4p5SJjdG9yQqC9IWEAcgAAoFYpaSJnaHQA1AFiAwAAaQNlJGVWZWN0b3IAAKBfKeUiY3RvckKgwSFhAHIAAKBXKWUAZQBBoKQiciJyb3cAAKCnIXIAcgBvAPcAtAIAAWN0gwOHA3IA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YwAAoN8i4SFycnCgtiEAoD0pgKIqImJjZG9zACsVMBU6FT4VQRVyImNhcAAAoEgqAAFhdTQVNxVwAACgRipwAACgSipvAHQAAKCNInIAAKBFKgDgKiIA/gACYWxydksVURVuFXMVcgByAG2gtyEAoDwpeQCAAWV2dwBYFWUVaRVxAHACXxUAAAAAYxVyAGUA4wAXFXUA4wAZFWUAZQAAoM4iZSJkZ2UAAKDPImUAbgA7gKQApEBlI2Fycm93AAABbHJ7FX8V5SFmdACgtiFpImdodAAAoLchZQDkAG0VAAFjaYsVkRVvAG4AaQBuAPQAkwFuAHQAAKAxImwiY3R5AACgLSOACUFIYWJjZGVmaGlqbG9yc3R1d3oAuBW7Fb8V1RXgFegV+RUKFhUWHxZUFlcWZRbFFtsW7xb7FgUXChdyAPIAtAJhAHIAAKBlKQACZ2xyc8YVyhXOFdAV5yFlcgCgICDlIXRoAKA4IfIA9QxoAHagECAAoKMiawHZFd4VYSJyb3cAAKAPKWEA4wBfAgABYXnkFecV8iFvbg9hNGQAoUYhYW/tFfQVAAFnciEC8RVyAACgyiF0InNlcQAAoHcqgAFnbG0A/xUCFgUWO4CwALBAdABhALRjcCJ0eXYAAKCxKQABaXIOFhIW8yFodACgfykA4DXYId1hAHIAAAFschsWHRYAoMMhAKDCIYACYWVnc3YAKBauAjYWOhY+Fm0AAKHEIm9zLhY0Fm4AZABzoMQi9SFpdACgZiZhIm1tYQDdY2kAbgAAoPIiAKH3AGlvQxZRFmQAZQAAgfcAO29KFksW90BuI3RpbWVzAACgxyJuAPgAUBZjAHkAUmRjAG8CXhYAAAAAYhZyAG4AAKAeI28AcAAAoA0jgAJscHR1dwBuFnEWdRaSFp4W7CFhciRgZgAA4DXYVd0AotkCZW1wc30WhBaJFo0WcQBkoFAibwB0AACgUSJpIm51cwAAoDgi7CF1cwCgFCLxInVhcmUAoKEiYgBsAGUAYgBhAHIAdwBlAGQAZwDlANcAbgCAAWFkaAClFqoWtBZyAHIAbwD3APUMbwB3AG4AYQByAHIAbwB3APMA8xVhI3Jwb29uAAABbHK8FsAWZQBmAPQAHBZpAGcAaAD0AB4WYgHJFs8WawBhAHIAbwD3AJILbwLUFgAAAADYFnIAbgAAoB8jbwBwAACgDCOAAWNvdADhFukW7BYAAXJ55RboFgDgNdi53FVkbAAAoPYp8iFvaxFhAAFkcvMW9xZvAHQAAKDxImkA5qC/JVsSAAFhaP8WAhdyAPIANQNhAPIA1wvhIm5nbGUAoKYpAAFjaQ4XEBd5AF9k5yJyYXJyAKD/JwAJRGFjZGVmZ2xtbm9wcXJzdHV4MRc4F0YXWxcyBF4XaRd5F40XrBe0F78X2RcVGCEYLRg1GEAYAAFEbzUXgRZvAPQA+BUAAWNzPBdCF3UAdABlADuA6QDpQPQhZXIAoG4qAAJhaW95TRdQF1YXWhfyIW9uG2FyAGOgViI7gOoA6kDsIW9uAKBVIk1kbwB0ABdhAAFEcmIXZhdvAHQAAKBSIgDgNdgi3XKhmipuF3QXYQB2AGUAO4DoAOhAZKCWKm8AdAAAoJgqgKGZKmlscwCAF4UXhxfuInRlcnMAoOcjAKATIWSglSpvAHQAAKCXKoABYXBzAJMXlheiF2MAcgATYXQAeQBzogUinxcAAAAAoRdlAHQAAKAFInAAMaADIDMBqRerFwCgBCAAoAUgAAFnc7AXsRdLYXAAAKACIAABZ3C4F7sXbwBuABlhZgAA4DXYVt2AAWFscwDFF8sXzxdyAHOg1SJsAACg4yl1AHMAAKBxKmkAAKG1A2x21RfYF28AbgC1Y/VjAAJjc3V24BfoF/0XEBgAAWlv5BdWF3IAYwAAoFYiaQLuFwAAAADwF+0ADQThIW50AAFnbPUX+Rd0AHIAAKCWKuUhc3MAoJUqgAFhZWkAAxgGGAoYbABzAD1gcwB0AACgXyJ2AESgYSJEAACgeCrwImFyc2wAoOUpAAFEYRkYHRhvAHQAAKBTInIAcgAAoHEpgAFjZGkAJxgqGO0XcgAAoC8hbwD0AIwCAAFhaDEYMhi3YzuA8ADwQAABbXI5GD0YbAA7gOsA60BvAACgrCCAAWNpcABGGEgYSxhsACFgcwD0ACwEAAFlb08YVxhjAHQAYQB0AGkAbwDuABoEbgBlAG4AdABpAGEAbADlADME4Ql1GAAAgRgAAIMYiBgAAAAAoRilGAAAqhgAALsYvhjRGAAA1xgnGWwAbABpAG4AZwBkAG8AdABzAGUA8QBlF3kARGRtImFsZQAAoEAmgAFpbHIAjRiRGJ0Y7CFpZwCgA/tpApcYAAAAAJoYZwAAoAD7aQBnAACgBPsA4DXYI93sIWlnAKAB++whaWcA4GYAagCAAWFsdACvGLIYthh0AACgbSZpAGcAAKAC+24AcwAAoLElbwBmAJJh8AHCGAAAxhhmAADgNdhX3QABYWvJGMwYbADsAGsEdqDUIgCg2SphI3J0aW50AACgDSoAAWFv2hgiGQABY3PeGB8ZsQPnGP0YBRkSGRUZAAAdGbID7xjyGPQY9xj5GAAA+xg7gL0AvUAAoFMhO4C8ALxAAKBVIQCgWSEAoFshswEBGQAAAxkAoFQhAKBWIbQCCxkOGQAAAAAQGTuAvgC+QACgVyEAoFwhNQAAoFghtgEZGQAAGxkAoFohAKBdITgAAKBeIWwAAKBEIHcAbgAAoCIjYwByAADgNdi73IAIRWFiY2RlZmdpamxub3JzdHYARhlKGVoZXhlmGWkZkhmWGZkZnRmgGa0ZxhnLGc8Z4BkjGmygZyIAoIwqgAFjbXAAUBlTGVgZ9SF0ZfVhbQBhAOSgswM6FgCghipyImV2ZQAfYQABaXliGWUZcgBjAB1hM2RvAHQAIWGAoWUibHFzAMYEcBl6GfGhZSLOBAAAdhlsAGEAbgD0AN8EgKF+KmNkbACBGYQZjBljAACgqSpvAHQAb6CAKmyggioAoIQqZeDbIgD+cwAAoJQqcgAA4DXYJN3noGsirATtIWVsAKA3IWMAeQBTZIChdyJFYWoApxmpGasZAKCSKgCgpSoAoKQqAAJFYWVztBm2Gb0ZwhkAoGkicABwoIoq8iFveACgiipxoIgq8aCIKrUZaQBtAACg5yJwAGYAAOA12FjdYQB2AOUAYwIAAWNp0xnWGXIAAKAKIW0AAKFzImVs3BneGQCgjioAoJAqAIM+ADtjZGxxco0E6xn0GfgZ/BkBGgABY2nvGfEZAKCnKnIAAKB6Km8AdAAAoNci0CFhcgCglSl1ImVzdAAAoHwqgAJhZGVscwAKGvQZFhrVBCAa8AEPGgAAFBpwAHIAbwD4AFkZcgAAoHgpcQAAAWxxxAQbGmwAZQBzAPMASRlpAO0A5AQAAWVuJxouGnIjdG5lcXEAAOBpIgD+xQAsGgAFQWFiY2Vma29zeUAaQxpmGmoabRqDGocalhrCGtMacgDyAMwCAAJpbG1yShpOGlAaVBpyAHMA8ABxD2YAvWBpAGwA9AASBQABZHJYGlsaYwB5AEpkAKGUIWN3YBpkGmkAcgAAoEgpAKCtIWEAcgAAoA8h6SFyYyVhgAFhbHIAcxp7Gn8a8iF0c3WgZSZpAHQAAKBlJuwhaXAAoCYg4yFvbgCguSJyAADgNdgl3XMAAAFld4wakRphInJvdwAAoCUpYSJyb3cAAKAmKYACYW1vcHIAnxqjGqcauhq+GnIAcgAAoP8h9CFodACgOyJrAAABbHKsGrMaZSRmdGFycm93AACgqSHpJGdodGFycm93AKCqIWYAAOA12Fnd4iFhcgCgFSCAAWNsdADIGswa0BpyAADgNdi93GEAcwDoAGka8iFvaydhAAFicNca2xr1IWxsAKBDIOghZW4AoBAg4Qr2GgAA/RoAAAgbExsaGwAAIRs7GwAAAAA+G2IbmRuVG6sbAACyG80b0htjAHUAdABlADuA7QDtQAChYyBpeQEbBhtyAGMAO4DuAO5AOGQAAWN4CxsNG3kANWRjAGwAO4ChAKFAAAFmcssCFhsA4DXYJt1yAGEAdgBlADuA7ADsQIChSCFpbm8AJxsyGzYbAAFpbisbLxtuAHQAAKAMKnQAAKAtIuYhaW4AoNwpdABhAACgKSHsIWlnM2GAAWFvcABDG1sbXhuAAWNndABJG0sbWRtyACthgAFlbHAAcQVRG1UbaQBuAOUAyAVhAHIA9AByBWgAMWFmAACgtyJlAGQAtWEAoggiY2ZvdGkbbRt1G3kb4SFyZQCgBSFpAG4AdKAeImkAZQAAoN0pZABvAPQAWxsAoisiY2VscIEbhRuPG5QbYQBsAACguiIAAWdyiRuNG2UAcgDzACMQ4wCCG2EicmhrAACgFyryIW9kAKA8KgACY2dwdJ8boRukG6gbeQBRZG8AbgAvYWYAAOA12FrdYQC5Y3UAZQBzAHQAO4C/AL9AAAFjabUbuRtyAADgNdi+3G4AAKIIIkVkc3bCG8QbyBvQAwCg+SJvAHQAAKD1Inag9CIAoPMiaaBiIOwhZGUpYesB1hsAANkbYwB5AFZkbAA7gO8A70AAA2NmbW9zdeYb7hvyG/Ub+hsFHAABaXnqG+0bcgBjADVhOWRyAADgNdgn3eEhdGg3YnAAZgAA4DXYW93jAf8bAAADHHIAAOA12L/c8iFjeVhk6yFjeVRkAARhY2ZnaGpvcxUcGhwiHCYcKhwtHDAcNRzwIXBhdqC6A/BjAAFleR4cIRzkIWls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ZmdobG1vcHJzdHV3CiwNLBEsHSwnLDEsQCxLLFIsYix6LIQsjyzLLOgs7Sz/LAotcgDyAAkDYQByAACgYykAAWNyFSwbLHUAdABlADuA+gD6QPIACQ1yAOMBIywAACUseQBeZHYAZQBtYQABaXkrLDAscgBjADuA+wD7QENkgAFhYmgANyw6LD0scgDyANEO7CFhY3FhYQDyAOAOAAFpckQsSCzzIWh0AKB+KQDgNdgy3XIAYQB2AGUAO4D5APlAYQFWLF8scgAAAWxyWixcLACgvyEAoL4hbABrAACggCUAAWN0Zix2LG8CbCwAAAAAcyxyAG4AZaAcI3IAAKAcI28AcAAAoA8jcgBpAACg+CUAAWFsfiyBLGMAcgBrYTuAqACoQAABZ3CILIssbwBuAHNhZgAA4DXYZt0AA2FkaGxzdZksniynLLgsuyzFLHIAcgBvAPcACQ1vAHcAbgBhAHIAcgBvAPcA2A5hI3Jwb29uAAABbHKvLLMsZQBmAPQAWyxpAGcAaAD0AF0sdQDzAKYOaQAAocUDaGzBLMIs0mNvAG4AxWPwI2Fycm93cwCgyCGAAWNpdADRLOEs5CxvAtcsAAAAAN4scgBuAGWgHSNyAACgHSNvAHAAAKAOI24AZwBvYXIAaQAAoPklYwByAADgNdjK3IABZGlyAPMs9yz6LG8AdAAAoPAi7CFkZWlhaQBmoLUlAKC0JQABYW0DLQYtcgDyAMosbAA7gPwA/EDhIm5nbGUAoKcpgAdBQkRhY2RlZmxub3Byc3oAJy0qLTAtNC2bLZ0toS2/LcMtxy3TLdgt3C3gLfwtcgDyABADYQByAHag6CoAoOkqYQBzAOgA/gIAAW5yOC08LechcnQAoJwpgANla25wcnN0AJkpSC1NLVQtXi1iLYItYQBwAHAA4QAaHG8AdABoAGkAbgDnAKEXgAFoaXIAoSmzJFotbwBwAPQAdCVooJUh7wD4JgABaXVmLWotZwBtAOEAuygAAWJwbi14LXMjZXRuZXEAceCKIgD+AODLKgD+cyNldG5lcQBx4IsiAP4A4MwqAP4AAWhyhi2KLWUAdADhABIraSNhbmdsZQAAAWxyki2WLeUhZnQAoLIiaSJnaHQAAKCzInkAMmThIXNoAKCiIoABZWxyAKcttC24LWKiKCKuLQAAAACyLWEAcgAAoLsicQAAoFoi7CFpcACg7iIAAWJ0vC1eD2EA8gBfD3IAAOA12DPddAByAOkAlS1zAHUAAAFicM0t0C0A4IIi0iAA4IMi0iBwAGYAAOA12GfdcgBvAPAAWQt0AHIA6QCaLQABY3XkLegtcgAA4DXYy9wAAWJw7C30LW4AAAFFZXUt8S0A4IoiAP5uAAABRWV/LfktAOCLIgD+6SJnemFnAKCaKYADY2Vmb3BycwANLhAuJS4pLiMuLi40LukhcmN1YQABZGkULiEuAAFiZxguHC5hAHIAAKBfKmUAcaAnIgCgWSLlIXJwAKAYIXIAAOA12DTdcABmAADgNdho3WWgQCJhAHQA6ABqD2MAcgAA4DXYzNzjCuQRUC4AAFQuAABYLmIuAAAAAGMubS5wLnQuAAAAAIguki4AAJouJxIqEnQAcgDpAB0ScgAA4DXYNd0AAUFhWy5eLnIA8gDnAnIA8gCTB75jAAFBYWYuaS5yAPIA4AJyAPIAjAdhAPAAeh5pAHMAAKD7IoABZHB0APgReS6DLgABZmx9LoAuAOA12GnddQDzAP8RaQBtAOUABBIAAUFhiy6OLnIA8gDuAnIA8gCaBwABY3GVLgoScgAA4DXYzdwAAXB0nS6hLmwAdQDzACUScgDpACASAARhY2VmaW9zdbEuvC7ELsguzC7PLtQu2S5jAAABdXm2LrsudABlADuA/QD9QE9kAAFpecAuwy5yAGMAd2FLZG4AO4ClAKVAcgAA4DXYNt1jAHkAV2RwAGYAAOA12GrdYwByAADgNdjO3AABY23dLt8ueQBOZGwAO4D/AP9AAAVhY2RlZmhpb3N38y73Lv8uAi8MLxAvEy8YLx0vIi9jInV0ZQB6YQABYXn7Lv4u8iFvbn5hN2RvAHQAfGEAAWV0Bi8KL3QAcgDmAB8QYQC2Y3IAAOA12DfdYwB5ADZk5yJyYXJyAKDdIXAAZgAA4DXYa91jAHIAAOA12M/cAAFqbiYvKC8AoA0gagAAoAwg`),z;(function(e){e[e.VALUE_LENGTH=49152]=`VALUE_LENGTH`,e[e.FLAG13=8192]=`FLAG13`,e[e.BRANCH_LENGTH=8064]=`BRANCH_LENGTH`,e[e.JUMP_TABLE=127]=`JUMP_TABLE`})(z||={});var B;(function(e){e[e.NUM=35]=`NUM`,e[e.SEMI=59]=`SEMI`,e[e.EQUALS=61]=`EQUALS`,e[e.ZERO=48]=`ZERO`,e[e.NINE=57]=`NINE`,e[e.LOWER_A=97]=`LOWER_A`,e[e.LOWER_F=102]=`LOWER_F`,e[e.LOWER_X=120]=`LOWER_X`,e[e.LOWER_Z=122]=`LOWER_Z`,e[e.UPPER_A=65]=`UPPER_A`,e[e.UPPER_F=70]=`UPPER_F`,e[e.UPPER_Z=90]=`UPPER_Z`})(B||={});var Fn=32;function In(e){return e>=B.ZERO&&e<=B.NINE}function Ln(e){return e>=B.UPPER_A&&e<=B.UPPER_F||e>=B.LOWER_A&&e<=B.LOWER_F}function Rn(e){return e>=B.UPPER_A&&e<=B.UPPER_Z||e>=B.LOWER_A&&e<=B.LOWER_Z||In(e)}function zn(e){return e===B.EQUALS||Rn(e)}var V;(function(e){e[e.EntityStart=0]=`EntityStart`,e[e.NumericStart=1]=`NumericStart`,e[e.NumericDecimal=2]=`NumericDecimal`,e[e.NumericHex=3]=`NumericHex`,e[e.NamedEntity=4]=`NamedEntity`})(V||={});var H;(function(e){e[e.Legacy=0]=`Legacy`,e[e.Strict=1]=`Strict`,e[e.Attribute=2]=`Attribute`})(H||={});var Bn=class{decodeTree;emitCodePoint;errors;constructor(e,t,n){this.decodeTree=e,this.emitCodePoint=t,this.errors=n}state=V.EntityStart;consumed=1;result=0;treeIndex=0;excess=1;decodeMode=H.Strict;runConsumed=0;startEntity(e){this.decodeMode=e,this.state=V.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1,this.runConsumed=0}write(e,t){switch(this.state){case V.EntityStart:return e.charCodeAt(t)===B.NUM?(this.state=V.NumericStart,this.consumed+=1,this.stateNumericStart(e,t+1)):(this.state=V.NamedEntity,this.stateNamedEntity(e,t));case V.NumericStart:return this.stateNumericStart(e,t);case V.NumericDecimal:return this.stateNumericDecimal(e,t);case V.NumericHex:return this.stateNumericHex(e,t);case V.NamedEntity:return this.stateNamedEntity(e,t)}}stateNumericStart(e,t){return t>=e.length?-1:(e.charCodeAt(t)|Fn)===B.LOWER_X?(this.state=V.NumericHex,this.consumed+=1,this.stateNumericHex(e,t+1)):(this.state=V.NumericDecimal,this.stateNumericDecimal(e,t))}stateNumericHex(e,t){for(;t<e.length;){let n=e.charCodeAt(t);if(In(n)||Ln(n)){let e=n<=B.NINE?n-B.ZERO:(n|Fn)-B.LOWER_A+10;this.result=this.result*16+e,this.consumed++,t++}else return this.emitNumericEntity(n,3)}return-1}stateNumericDecimal(e,t){for(;t<e.length;){let n=e.charCodeAt(t);if(In(n))this.result=this.result*10+(n-B.ZERO),this.consumed++,t++;else return this.emitNumericEntity(n,2)}return-1}emitNumericEntity(e,t){if(this.consumed<=t)return this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(e===B.SEMI)this.consumed+=1;else if(this.decodeMode===H.Strict)return 0;return this.emitCodePoint(Mn(this.result),this.consumed),this.errors&&(e!==B.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(e,t){let{decodeTree:n}=this,r=n[this.treeIndex],i=(r&z.VALUE_LENGTH)>>14;for(;t<e.length;){if(i===0&&(r&z.FLAG13)!==0){let a=(r&z.BRANCH_LENGTH)>>7;if(this.runConsumed===0){let n=r&z.JUMP_TABLE;if(e.charCodeAt(t)!==n)return this.result===0?0:this.emitNotTerminatedNamedEntity();t++,this.excess++,this.runConsumed++}for(;this.runConsumed<a;){if(t>=e.length)return-1;let r=this.runConsumed-1,i=n[this.treeIndex+1+(r>>1)],a=r%2==0?i&255:i>>8&255;if(e.charCodeAt(t)!==a)return this.runConsumed=0,this.result===0?0:this.emitNotTerminatedNamedEntity();t++,this.excess++,this.runConsumed++}this.runConsumed=0,this.treeIndex+=1+(a>>1),r=n[this.treeIndex],i=(r&z.VALUE_LENGTH)>>14}if(t>=e.length)break;let a=e.charCodeAt(t);if(a===B.SEMI&&i!==0&&(r&z.FLAG13)!==0)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);if(this.treeIndex=Hn(n,r,this.treeIndex+Math.max(1,i),a),this.treeIndex<0)return this.result===0||this.decodeMode===H.Attribute&&(i===0||zn(a))?0:this.emitNotTerminatedNamedEntity();if(r=n[this.treeIndex],i=(r&z.VALUE_LENGTH)>>14,i!==0){if(a===B.SEMI)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);this.decodeMode!==H.Strict&&(r&z.FLAG13)===0&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}t++,this.excess++}return-1}emitNotTerminatedNamedEntity(){let{result:e,decodeTree:t}=this,n=(t[e]&z.VALUE_LENGTH)>>14;return this.emitNamedEntityData(e,n,this.consumed),this.errors?.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(e,t,n){let{decodeTree:r}=this;return this.emitCodePoint(t===1?r[e]&~(z.VALUE_LENGTH|z.FLAG13):r[e+1],n),t===3&&this.emitCodePoint(r[e+2],n),n}end(){switch(this.state){case V.NamedEntity:return this.result!==0&&(this.decodeMode!==H.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case V.NumericDecimal:return this.emitNumericEntity(0,2);case V.NumericHex:return this.emitNumericEntity(0,3);case V.NumericStart:return this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case V.EntityStart:return 0}}};function Vn(e){let t=``,n=new Bn(e,e=>t+=String.fromCodePoint(e));return function(e,r){let i=0,a=0;for(;(a=e.indexOf(`&`,a))>=0;){t+=e.slice(i,a),n.startEntity(r);let o=n.write(e,a+1);if(o<0){i=a+n.end();break}i=a+o,a=o===0?i+1:i}let o=t+e.slice(i);return t=``,o}}function Hn(e,t,n,r){let i=(t&z.BRANCH_LENGTH)>>7,a=t&z.JUMP_TABLE;if(i===0)return a!==0&&r===a?n:-1;if(a){let t=r-a;return t<0||t>=i?-1:e[n+t]-1}let o=i+1>>1,s=0,c=i-1;for(;s<=c;){let t=s+c>>>1,i=e[n+(t>>1)]>>(t&1)*8&255;if(i<r)s=t+1;else if(i>r)c=t-1;else return e[n+o+t]}return-1}var Un=Vn(Pn);function Wn(e){return Un(e,H.Strict)}var Gn=class{src_Any=Tn.source;src_Cc=En.source;src_Z=An.source;src_P=On.source;src_ZPCc=[this.src_Z,this.src_P,this.src_Cc].join(`|`);src_ZCc=[this.src_Z,this.src_Cc].join(`|`);cache={};opts={maxLength:1e4,urlAuth:!1,schema_names:[]};constructor(e={}){this.opts={...this.opts,...e}}set(e={}){return this.opts={...this.opts,...e},this.cache={},this}escapeRE(e){return e.replace(/[.?*+^$[\]\\(){}|-]/g,`\\$&`)}nestedPairRE(e,t,n=4){let r=this.escapeRE(e),i=this.escapeRE(t),a=`(?:(?!${this.src_ZCc}|${r}|${i}).)`,o=`${r}${a}{0,1000}${i}`;for(let e=2;e<=n;e++)o=`${r}(?:${a}|${o}){0,1000}${i}`;return o}get_text_separators(){return this.cache.text_separators??=/[><\uff5c]/}get_pseudo_letter(){return this.cache.src_pseudo_letter??=RegExp(`(?:(?!${this.get_text_separators().source}|${this.src_ZPCc})${this.src_Any})`)}get_ipv4_addr(){return this.cache.src_ip4??=RegExp(`(?:(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])[.]){3}(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])`)}get_ipv6_addr(){let e=`[0-9A-Fa-f]{1,4}`,t=`(?:(?:${e}:${e})|${this.get_ipv4_addr().source})`;return this.cache.src_ip6_addr??=RegExp(`(?:(?:${e}:){6}${t}|::(?:${e}:){5}${t}|(?:${e})?::(?:${e}:){4}${t}|(?:(?:${e}:){0,1}${e})?::(?:${e}:){3}${t}|(?:(?:${e}:){0,2}${e})?::(?:${e}:){2}${t}|(?:(?:${e}:){0,3}${e})?::${e}:${t}|(?:(?:${e}:){0,4}${e})?::${t}|(?:(?:${e}:){0,5}${e})?::${e}|(?:(?:${e}:){0,6}${e})?::)`)}get_ipv6_url_host(){return this.cache.src_ip6_host??=RegExp(`\\[${this.get_ipv6_addr().source}\\]`)}get_ipv6_mail_host(){return this.cache.src_ipv6_mail_host??=RegExp(`\\[IPv6:${this.get_ipv6_addr().source}\\]`)}get_auth(){return this.cache.src_auth??=RegExp(`(?:(?:(?!${this.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`)}get_port(){return this.cache.src_port??=RegExp(`(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?`)}get_host_terminator(){return this.cache.src_host_terminator??=RegExp(`(?=$|${this.get_text_separators().source}|${this.src_ZPCc})(?!${this.opts[`---`]?`-(?!--)|`:`-|`}_|:\\d|\\.-|\\.(?!$|${this.src_ZPCc}))`)}get_path_terminator(){return this.cache.src_path_terminator??=RegExp(`${this.src_ZPCc}|${this.get_text_separators().source}`)}get_path(){return this.cache.src_path??=RegExp(`(?:[/?#](?:${this.nestedPairRE(`[`,`]`)}|${this.nestedPairRE(`(`,`)`)}|${this.nestedPairRE(`{`,`}`)}|\\"(?:(?!${this.src_ZCc}|["]).){1,100}\\"|\\'(?:(?!${this.src_ZCc}|[']).){1,100}\\'|\\'(?=${this.get_pseudo_letter().source}|[-])|\\.{2,20}[:]?[a-zA-Z0-9%/&]|\\.(?!${this.src_ZCc}|[.]|$)|`+(this.opts[`---`]?`\\-(?!--(?:[^-]|$))(?:-{0,19})|`:`\\-{1,20}|`)+`,(?!${this.src_ZCc}|$)|;(?!${this.src_ZCc}|$)|\\!{1,20}(?!${this.src_ZCc}|[!]|$)|\\?(?!${this.src_ZCc}|[?]|$)|`+this.get_path_extra().source+`[\\\\/:%@#&=_~*]|(?!${this.get_path_terminator().source}).){1,${this.opts.maxLength}}|\\/)?`)}get_mail_name(){return this.cache.src_mail_name??=RegExp("[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9](?:[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9]|[.](?=[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9])){0,63}")}get_xn(){return this.cache.src_xn??=RegExp(`xn--[a-z0-9\\-]{1,59}`)}get_tld(){if(this.cache.tld)return this.cache.tld;let e=[...new Set(this.opts.tlds||[])].sort().reverse().join(`|`);return this.cache.tld=RegExp(`${e||`$#none#$`}|${this.get_xn().source}`),this.cache.tld}get_domain_root(){return this.cache.src_domain_root??=RegExp(`(?:`+this.get_xn().source+`|${this.get_pseudo_letter().source}{1,63})`)}get_domain(){return this.cache.src_domain??=RegExp(`(?:`+this.get_xn().source+`|(?:${this.get_pseudo_letter().source})|(?:${this.get_pseudo_letter().source}(?:-|${this.get_pseudo_letter().source}){0,61}${this.get_pseudo_letter().source}))`)}get_url_host_port(){return this.cache.url_host_port??=RegExp(`(?:`+this.get_ipv6_url_host().source+`|(?:(?:(?:${this.get_domain().source})\\.){0,10}${this.get_domain().source}))`+this.get_port().source+this.get_host_terminator().source)}get_fuzzy_url_host_port(){return this.cache.fuzzy_url_host_port??=RegExp(`(?:`+(this.opts.fuzzyIP?this.get_ipv4_addr().source+`|`:``)+`(?:(?:(?:${this.get_domain().source})\\.){1,10}(?:${this.get_tld().source})))`+this.get_host_terminator().source)}get_mail_host(){return this.cache.src_mail_host??=RegExp(`(?:`+this.get_ipv6_mail_host().source+`|(?:(?:(?:${this.get_domain().source})\\.){0,4}${this.get_domain().source}))`+this.get_host_terminator().source)}get_fuzzy_mail_host(){return this.cache.src_fuzzy_mail_host??=RegExp(`(?:`+this.get_ipv6_mail_host().source+`|(?:(?:(?:${this.get_domain().source})[.]){1,4}${this.get_domain_root().source}))`+this.get_host_terminator().source)}get_path_extra(){return this.cache.src_path_extra??=RegExp(``)}get_fuzzy_mail_host_search(){return this.cache.mail_fuzzy_host_search??=RegExp(`@${this.get_fuzzy_mail_host().source}`,`ig`)}get_fuzzy_link_search(){return this.cache.link_fuzzy_search??=RegExp(`(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uff5c]|${this.src_ZPCc}))(?:(?![$+<=>^\`|\uff5c])${this.get_fuzzy_url_host_port().source}${this.get_path().source})`,`ig`)}get_http_validator(){return this.cache.http_validator??=RegExp(`\\/\\/`+(this.opts.urlAuth?this.get_auth().source:``)+this.get_url_host_port().source+this.get_path().source,`iy`)}get_relative_proto_validator(){return this.cache.relative_proto_validator??=RegExp((this.opts.urlAuth?this.get_auth().source:``)+`(?:localhost|${this.get_ipv6_url_host().source}|(?:(?:${this.get_domain().source})[.]){1,10}${this.get_domain_root().source})`+this.get_port().source+this.get_host_terminator().source+this.get_path().source,`iy`)}get_mail_name_validator(){return this.cache.mail_name_validator??=RegExp(`(?:^|${this.get_text_separators().source}|"|\\(|${this.src_ZCc})(${this.get_mail_name().source})$`)}get_mailto_validator(){return this.cache.mailto_validator??=RegExp(`${this.get_mail_name().source}@${this.get_mail_host().source}`,`iy`)}get_schema_names(){return this.cache.schema_names??=new RegExp((this.opts.schema_names||[]).map(e=>this.escapeRE(e)).join(`|`))}get_schema_search(){return this.cache.schema_search??=RegExp(`(^|(?!_)(?:[><\uff5c]|${this.src_ZPCc}))(${this.get_schema_names().source})`,`ig`)}get_schema_at_start(){return this.cache.schema_at_start??=RegExp(`^${this.get_schema_search().source}`,`i`)}},Kn={validate:(e,t,n)=>{let r=n.re.get_http_validator();r.lastIndex=t;let i=r.exec(e);return i?i[0].length:0},normalize:(e,t)=>t.normalize(e)},qn={"http:":Kn,"https:":Kn,"ftp:":Kn,"//":{validate:function(e,t,n){let r=n.re.get_relative_proto_validator();r.lastIndex=t;let i=r.exec(e);return i?t>=3&&e[t-3]===`:`||t>=3&&e[t-3]===`/`?0:i[0].length:0},normalize:(e,t)=>t.normalize(e)},"mailto:":{validate:function(e,t,n){let r=n.re.get_mailto_validator();r.lastIndex=t;let i=r.exec(e);return i?i[0].length:0},normalize:(e,t)=>t.normalize(e)}},Jn=`a:cdefgilmnoqrstuwxz|b:abdefghijmnorstvwyz|c:acdfghiklmnoruvwxyz|d:ejkmoz|e:cegrstu|f:ijkmor|g:abdefghilmnpqrstuwy|h:kmnrtu|i:delmnoqrst|j:emop|k:eghimnprwyz|l:abcikrstuvy|m:acdeghklmnopqrstuvwxyz|n:acefgilopruz|o:m|p:aefghklmnrstwy|q:a|r:eosuw|s:abcdeghijklmnortuvxyz|t:cdfghjklmnortvwz|u:agksyz|v:aceginu|w:fs|y:et|z:amw`,Yn=`biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф`;function Xn(){let e=Yn.split(`|`);return Jn.split(`|`).forEach(t=>{let n=t.indexOf(`:`),r=t.slice(0,n);for(let i of t.slice(n+1))e.push(r+i)}),e}var Zn={fuzzyLink:!1,fuzzyEmail:!0,fuzzyIP:!1,"---":!1,tlds:Xn(),urlAuth:!1,maxLength:1e4},Qn=class{schema;index;lastIndex;raw;text;url;constructor(e,t,n,r){let i=e.slice(n,r);this.schema=t.toLowerCase(),this.index=n,this.lastIndex=r,this.raw=i,this.text=i,this.url=i}},$n=class{__opts__;__schemas__;re;constructor(e={}){let{rebuilder:t,...n}=e;this.__opts__={...Zn,...n},this.__schemas__={...qn},this.re=t||new Gn,this.re.set({...this.__opts__,schema_names:Object.keys(this.__schemas__)})}add(e,t=null){if(!t)delete this.__schemas__[e];else{let n={normalize:(e,t)=>t.normalize(e),...t};this.__schemas__[e]=n}return this.re.set({...this.__opts__,schema_names:Object.keys(this.__schemas__)}),this}set(e={}){return this.__opts__={...this.__opts__,...e},this.re.set({...this.__opts__,schema_names:Object.keys(this.__schemas__)}),this}test(e){if(!e.length)return!1;let t,n;for(n=this.re.get_schema_search(),n.lastIndex=0;(t=n.exec(e))!==null;)if(this.testSchemaAt(e,t[2],n.lastIndex))return!0;if(this.__opts__.fuzzyLink&&this.__schemas__[`http:`]&&(n=this.re.get_fuzzy_link_search(),n.lastIndex=0,n.exec(e)!==null))return!0;if(this.__opts__.fuzzyEmail&&this.__schemas__[`mailto:`]&&e.indexOf(`@`)>=0){let n=this.re.get_fuzzy_mail_host_search(),r=this.re.get_mail_name_validator();for(n.lastIndex=0;(t=n.exec(e))!==null;){let n=e.slice(Math.max(0,t.index-65),t.index);if(r.test(n))return!0}}return!1}testSchemaAt(e,t,n){return this.__schemas__[t.toLowerCase()]?this.__schemas__[t.toLowerCase()].validate(e.slice(0,n+this.__opts__.maxLength),n,this):0}match(e){let t=[],n=this.re.get_schema_search(),r,i,a,o,s,c,l=!1,u=!1,d=!1,f=0;if(!e.length)return null;for(n.lastIndex=0,this.__opts__.fuzzyLink&&this.__schemas__[`http:`]&&(r=this.re.get_fuzzy_link_search(),r.lastIndex=0),this.__opts__.fuzzyEmail&&this.__schemas__[`mailto:`]&&(i=this.re.get_fuzzy_mail_host_search(),i.lastIndex=0,a=this.re.get_mail_name_validator());;){let p=Math.max(f-1,0);if(i&&a&&!d&&(!s||s.index<f))for(i.lastIndex<p&&(i.lastIndex=p);;){let t=i.exec(e);if(!t){d=!0,s=void 0;break}let n=a.exec(e.slice(Math.max(0,t.index-65),t.index));if(n){if(s={schema:`mailto:`,index:t.index-n[1].length,lastIndex:t.index+t[0].length},s.index>=f)break;i.lastIndex<p&&(i.lastIndex=p)}}if(r&&!u&&(!o||o.index<f))for(r.lastIndex<p&&(r.lastIndex=p);;){let t=r.exec(e);if(!t){u=!0,o=void 0;break}if(o={schema:``,index:t.index+t[1].length,lastIndex:t.index+t[0].length},o.index>=f)break;r.lastIndex<p&&(r.lastIndex=p)}let m=s;(!m||o&&(o.index<m.index||o.index===m.index&&o.lastIndex>m.lastIndex))&&(m=o);let h;if(!l)for(;;){if(!c){n.lastIndex<p&&(n.lastIndex=p);let t=n.exec(e);if(!t){l=!0;break}c={schema:t[2],index:t.index+t[1].length,lastIndex:t.index+t[0].length}}if(c.index<f){c=void 0;continue}if(m&&c.index>m.index)break;let t=c;c=void 0;let r=this.testSchemaAt(e,t.schema,t.lastIndex);if(r){h={schema:t.schema,index:t.index,lastIndex:t.lastIndex+r};break}}let g=h;if((!g||s&&(s.index<g.index||s.index===g.index&&s.lastIndex>g.lastIndex))&&(g=s),(!g||o&&(o.index<g.index||o.index===g.index&&o.lastIndex>g.lastIndex))&&(g=o),!g)break;g===s?s=void 0:g===o&&(o=void 0);let _=new Qn(e,g.schema,g.index,g.lastIndex);_.schema?this.__schemas__[_.schema].normalize(_,this):this.normalize(_),t.push(_),f=g.lastIndex}return t.length?t:null}matchAtStart(e){if(!e.length)return null;let t=this.re.get_schema_at_start().exec(e);if(!t)return null;let n=this.testSchemaAt(e,t[2],t[0].length);if(!n)return null;let r=new Qn(e,t[2],t.index+t[1].length,t.index+t[0].length+n);return this.__schemas__[r.schema].normalize(r,this),r}tlds(e,t=!1){return e=Array.isArray(e)?e:[e],t?this.__opts__.tlds=this.__opts__.tlds.concat(e):this.__opts__.tlds=e,this.re.set({...this.__opts__,schema_names:Object.keys(this.__schemas__)}),this}normalize(e){e.schema||(e.url=`http://${e.url}`),e.schema===`mailto:`&&!/^mailto:/i.test(e.url)&&(e.url=`mailto:${e.url}`)}},U=2147483647,W=36,er=1,tr=26,nr=38,rr=700,ir=72,ar=128,or=`-`,sr=/^xn--/,cr=/[^\0-\x7F]/,lr=/[\x2E\u3002\uFF0E\uFF61]/g,ur={overflow:`Overflow: input needs wider integers to process`,"not-basic":`Illegal input >= 0x80 (not a basic code point)`,"invalid-input":`Invalid input`},dr=35,G=Math.floor,fr=String.fromCharCode;function K(e){throw RangeError(ur[e])}function pr(e,t){let n=[],r=e.length;for(;r--;)n[r]=t(e[r]);return n}function mr(e,t){let n=e.split(`@`),r=``;n.length>1&&(r=n[0]+`@`,e=n[1]),e=e.replace(lr,`.`);let i=pr(e.split(`.`),t).join(`.`);return r+i}function hr(e){let t=[],n=0,r=e.length;for(;n<r;){let i=e.charCodeAt(n++);if(i>=55296&&i<=56319&&n<r){let r=e.charCodeAt(n++);(r&64512)==56320?t.push(((i&1023)<<10)+(r&1023)+65536):(t.push(i),n--)}else t.push(i)}return t}var gr=e=>String.fromCodePoint(...e),_r=function(e){return e>=48&&e<58?26+(e-48):e>=65&&e<91?e-65:e>=97&&e<123?e-97:W},vr=function(e,t){return e+22+75*(e<26)-((t!=0)<<5)},yr=function(e,t,n){let r=0;for(e=n?G(e/rr):e>>1,e+=G(e/t);e>455;r+=W)e=G(e/dr);return G(r+36*e/(e+nr))},br=function(e){let t=[],n=e.length,r=0,i=ar,a=ir,o=e.lastIndexOf(or);o<0&&(o=0);for(let n=0;n<o;++n)e.charCodeAt(n)>=128&&K(`not-basic`),t.push(e.charCodeAt(n));for(let s=o>0?o+1:0;s<n;){let o=r;for(let t=1,i=W;;i+=W){s>=n&&K(`invalid-input`);let o=_r(e.charCodeAt(s++));o>=W&&K(`invalid-input`),o>G((U-r)/t)&&K(`overflow`),r+=o*t;let c=i<=a?er:i>=a+tr?tr:i-a;if(o<c)break;let l=W-c;t>G(U/l)&&K(`overflow`),t*=l}let c=t.length+1;a=yr(r-o,c,o==0),G(r/c)>U-i&&K(`overflow`),i+=G(r/c),r%=c,t.splice(r++,0,i)}return String.fromCodePoint(...t)},xr=function(e){let t=[];e=hr(e);let n=e.length,r=ar,i=0,a=ir;for(let n of e)n<128&&t.push(fr(n));let o=t.length,s=o;for(o&&t.push(or);s<n;){let n=U;for(let t of e)t>=r&&t<n&&(n=t);let c=s+1;n-r>G((U-i)/c)&&K(`overflow`),i+=(n-r)*c,r=n;for(let n of e)if(n<r&&++i>U&&K(`overflow`),n===r){let e=i;for(let n=W;;n+=W){let r=n<=a?er:n>=a+tr?tr:n-a;if(e<r)break;let i=e-r,o=W-r;t.push(fr(vr(r+i%o,0))),e=G(i/o)}t.push(fr(vr(e,0))),a=yr(i,c,s===o),i=0,++s}++i,++r}return t.join(``)},Sr={version:`2.3.1`,ucs2:{decode:hr,encode:gr},decode:br,encode:xr,toASCII:function(e){return mr(e,function(e){return cr.test(e)?`xn--`+xr(e):e})},toUnicode:function(e){return mr(e,function(e){return sr.test(e)?br(e.slice(4).toLowerCase()):e})}},Cr=Object.defineProperty,wr=(e,t)=>{let n={};for(var r in e)Cr(n,r,{get:e[r],enumerable:!0});return t||Cr(n,Symbol.toStringTag,{value:`Module`}),n},Tr=wr({arrayReplaceAt:()=>Dr,asciiTrim:()=>Jr,callable:()=>Er,escapeHtml:()=>q,escapeRE:()=>Vr,fromCodePoint:()=>kr,isMdAsciiPunct:()=>Gr,isPunctChar:()=>Ur,isPunctCharCode:()=>Wr,isSpace:()=>J,isValidEntityCode:()=>Or,isWhiteSpace:()=>Hr,lib:()=>Yr,normalizeReference:()=>Kr,unescapeAll:()=>Fr,unescapeMd:()=>Pr});function Er(e){let t=function(...n){return Reflect.construct(e,n,new.target&&new.target!==t?new.target:e)};return Object.defineProperty(t,"name",{value:e.name}),Object.setPrototypeOf(t,e),t.prototype=e.prototype,t}function Dr(e,t,n){return[].concat(e.slice(0,t),n,e.slice(t+1))}function Or(e){return!(e>=55296&&e<=57343||e>=64976&&e<=65007||(e&65535)==65535||(e&65535)==65534||e>=0&&e<=8||e===11||e>=14&&e<=31||e>=127&&e<=159||e>1114111)}function kr(e){if(e>65535){e-=65536;let t=55296+(e>>10),n=56320+(e&1023);return String.fromCharCode(t,n)}return String.fromCharCode(e)}var Ar=/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,jr=RegExp(`${Ar.source}|&([a-z#][a-z0-9]{1,31});`,`gi`),Mr=/^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;function Nr(e,t){if(t.charCodeAt(0)===35&&Mr.test(t)){let n=t[1].toLowerCase()===`x`?parseInt(t.slice(2),16):parseInt(t.slice(1),10);return Or(n)?kr(n):e}let n=Wn(e);return n===e?e:n}function Pr(e){return e.indexOf(`\\`)<0?e:e.replace(Ar,`$1`)}function Fr(e){return e.indexOf(`\\`)<0&&e.indexOf(`&`)<0?e:e.replace(jr,function(e,t,n){return t||Nr(e,n)})}var Ir=/[&<>"]/,Lr=/[&<>"]/g,Rr={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`};function zr(e){return Rr[e]}function q(e){return Ir.test(e)?e.replace(Lr,zr):e}var Br=/[.?*+^$[\]\\(){}|-]/g;function Vr(e){return e.replace(Br,`\\$&`)}function J(e){switch(e){case 9:case 32:return!0}return!1}function Hr(e){if(e>=8192&&e<=8202)return!0;switch(e){case 9:case 10:case 11:case 12:case 13:case 32:case 160:case 5760:case 8239:case 8287:case 12288:return!0}return!1}function Ur(e){return On.test(e)||kn.test(e)}function Wr(e){return Ur(kr(e))}function Gr(e){switch(e){case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 124:case 125:case 126:return!0;default:return!1}}function Kr(e){return e=e.trim().replace(/\s+/g,` `),e.toLowerCase().toUpperCase()}function qr(e){return e===32||e===9||e===10||e===13}function Jr(e){let t=0;for(;t<e.length&&qr(e.charCodeAt(t));t++);let n=e.length-1;for(;n>=t&&qr(e.charCodeAt(n));n--);return e.slice(t,n+1)}var Yr={mdurl:Cn,ucmicro:wn};function Xr(e,t,n){let r,i,a,o,s=e.posMax,c=e.pos;for(e.pos=t+1,r=1;e.pos<s;){if(a=e.src.charCodeAt(e.pos),a===93&&(r--,r===0)){i=!0;break}if(o=e.pos,e.md.inline.skipToken(e),a===91){if(o===e.pos-1)r++;else if(n)return e.pos=c,-1}}let l=-1;return i&&(l=e.pos),e.pos=c,l}function Zr(e,t,n){let r,i=t,a={ok:!1,pos:0,str:``};if(e.charCodeAt(i)===60){for(i++;i<n;){if(r=e.charCodeAt(i),r===10||r===60)return a;if(r===62)return a.pos=i+1,a.str=Fr(e.slice(t+1,i)),a.ok=!0,a;if(r===92&&i+1<n){i+=2;continue}i++}return a}let o=0;for(;i<n&&(r=e.charCodeAt(i),!(r===32||r<32||r===127));){if(r===92&&i+1<n){if(e.charCodeAt(i+1)===32){i++;continue}i+=2;continue}if(r===40&&(o++,o>32))return a;if(r===41){if(o===0)break;o--}i++}return t===i||o!==0?a:(a.str=Fr(e.slice(t,i)),a.pos=i,a.ok=!0,a)}function Qr(e,t,n,r){let i,a=t,o={ok:!1,can_continue:!1,pos:0,str:``,marker:0};if(r)o.str=r.str,o.marker=r.marker;else{if(a>=n)return o;let r=e.charCodeAt(a);if(r!==34&&r!==39&&r!==40)return o;t++,a++,r===40&&(r=41),o.marker=r}for(;a<n;){if(i=e.charCodeAt(a),i===o.marker)return o.pos=a+1,o.str+=Fr(e.slice(t,a)),o.ok=!0,o;if(i===40&&o.marker===41)return o;i===92&&a+1<n&&a++,a++}return o.can_continue=!0,o.str+=Fr(e.slice(t,a)),o}var $r=wr({parseLinkDestination:()=>Zr,parseLinkLabel:()=>Xr,parseLinkTitle:()=>Qr});function ei(e){"@babel/helpers - typeof";return ei=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},ei(e)}function ti(e,t){if(ei(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(ei(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function ni(e){var t=ti(e,`string`);return ei(t)==`symbol`?t:t+``}function Y(e,t,n){return(t=ni(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var X=class{constructor(e,t,n){Y(this,`map`,null),Y(this,`level`,0),Y(this,`children`,null),Y(this,`content`,``),Y(this,`markup`,``),Y(this,`info`,``),Y(this,`block`,!1),Y(this,`hidden`,!1),this.type=e,this.tag=t,this.attrs=null,this.nesting=n,this.meta=null}attrIndex(e){if(!this.attrs)return-1;let t=this.attrs;for(let n=0,r=t.length;n<r;n++)if(t[n][0]===e)return n;return-1}attrPush(e){this.attrs?this.attrs.push(e):this.attrs=[e]}attrSet(e,t){let n=this.attrIndex(e),r=[e,t];n<0?this.attrPush(r):this.attrs[n]=r}attrGet(e){let t=this.attrIndex(e),n=null;return t>=0&&(n=this.attrs[t][1]),n}attrJoin(e,t){let n=this.attrIndex(e);n<0?this.attrPush([e,t]):this.attrs[n][1]=`${this.attrs[n][1]} ${t}`}},ri=class{constructor(){Y(this,`__rules__`,[]),Y(this,`__cache__`,null)}__find__(e){for(let t=0;t<this.__rules__.length;t++)if(this.__rules__[t].name===e)return t;return-1}__compile__(){let e=new Set;this.__rules__.forEach(t=>{t.enabled&&t.alt.forEach(t=>{t&&e.add(t)})}),this.__cache__=Object.create(null),this.__cache__[``]=[],this.__rules__.forEach(e=>{e.enabled&&this.__cache__[``].push(e.fn)}),e.forEach(e=>{this.__cache__[e]=[],this.__rules__.forEach(t=>{t.enabled&&t.alt.indexOf(e)>=0&&this.__cache__[e].push(t.fn)})})}at(e,t,n={}){let r=this.__find__(e);if(r===-1)throw Error(`Parser rule not found: ${e}`);this.__rules__[r].fn=t,this.__rules__[r].alt=n.alt||[],this.__cache__=null}before(e,t,n,r={}){let i=this.__find__(e);if(i===-1)throw Error(`Parser rule not found: ${e}`);this.__rules__.splice(i,0,{name:t,enabled:!0,fn:n,alt:r.alt||[]}),this.__cache__=null}after(e,t,n,r={}){let i=this.__find__(e);if(i===-1)throw Error(`Parser rule not found: ${e}`);this.__rules__.splice(i+1,0,{name:t,enabled:!0,fn:n,alt:r.alt||[]}),this.__cache__=null}push(e,t,n={}){this.__rules__.push({name:e,enabled:!0,fn:t,alt:n.alt||[]}),this.__cache__=null}enable(e,t=!1){Array.isArray(e)||(e=[e]);let n=[];return e.forEach(e=>{let r=this.__find__(e);if(r<0){if(t)return;throw Error(`Rules manager: invalid rule name ${e}`)}this.__rules__[r].enabled=!0,n.push(e)}),this.__cache__=null,n}enableOnly(e,t=!1){Array.isArray(e)||(e=[e]),this.__rules__.forEach(e=>{e.enabled=!1}),this.enable(e,t)}disable(e,t=!1){Array.isArray(e)||(e=[e]);let n=[];return e.forEach(e=>{let r=this.__find__(e);if(r<0){if(t)return;throw Error(`Rules manager: invalid rule name ${e}`)}this.__rules__[r].enabled=!1,n.push(e)}),this.__cache__=null,n}getRules(e){return this.__cache__||this.__compile__(),this.__cache__[e]||[]}},Z={};Z.code_inline=function(e,t,n,r,i){let a=e[t];return`<code${i.renderAttrs(a)}>${q(a.content)}</code>`},Z.code_block=function(e,t,n,r,i){let a=e[t];return`<pre${i.renderAttrs(a)}><code>${q(e[t].content)}</code></pre>\n`},Z.fence=function(e,t,n,r,i){let a=e[t],o=a.info?Fr(a.info).trim():``,s=``,c=``;if(o){let e=o.split(/(\s+)/g);s=e[0],c=e.slice(2).join(``)}let l;if(l=n.highlight&&n.highlight(a.content,s,c)||q(a.content),l.indexOf(`<pre`)===0)return l+`
`;if(o){let e=a.attrIndex(`class`),t=a.attrs?a.attrs.slice():[];e<0?t.push([`class`,`${n.langPrefix}${s}`]):(t[e]=[t[e][0],t[e][1]],t[e][1]+=` ${n.langPrefix}${s}`);let r={attrs:t};return`<pre><code${i.renderAttrs(r)}>${l}</code></pre>\n`}return`<pre><code${i.renderAttrs(a)}>${l}</code></pre>\n`},Z.image=function(e,t,n,r,i){let a=e[t];return a.attrs[a.attrIndex(`alt`)][1]=i.renderInlineAsText(a.children,n,r),i.renderToken(e,t,n)},Z.hardbreak=function(e,t,n){return n.xhtmlOut?`<br />
`:`<br>
`},Z.softbreak=function(e,t,n){return n.breaks?n.xhtmlOut?`<br />
`:`<br>
`:`
`},Z.text=function(e,t){return q(e[t].content)},Z.html_block=function(e,t){return e[t].content},Z.html_inline=function(e,t){return e[t].content};var ii=class{constructor(){Y(this,`rules`,Object.assign({},Z))}renderAttrs(e){let t,n,r;if(!e.attrs)return``;for(r=``,t=0,n=e.attrs.length;t<n;t++)r+=` ${q(e.attrs[t][0])}="${q(String(e.attrs[t][1]))}"`;return r}renderToken(e,t,n){let r=e[t],i=``;if(r.hidden)return``;let a=t-1;for(;a>=0&&e[a].hidden&&e[a].nesting===0;)a--;r.block&&r.nesting!==-1&&a>=0&&e[a].hidden&&e[a].nesting===-1&&(i+=`
`),i+=(r.nesting===-1?`</`:`<`)+r.tag,i+=this.renderAttrs(r),r.nesting===0&&n.xhtmlOut&&(i+=` /`);let o=!1;if(r.block&&(o=!0,r.nesting===1)){let n=t+1;for(;n<e.length&&e[n].hidden&&e[n].nesting===0;)n++;if(n<e.length){let t=e[n];(t.type===`inline`||t.hidden||t.nesting===-1&&t.tag===r.tag)&&(o=!1)}}return i+=o?`>
`:`>`,i}renderInline(e,t,n){let r=``,i=this.rules;for(let a=0,o=e.length;a<o;a++){let o=e[a].type;i[o]===void 0?r+=this.renderToken(e,a,t):r+=i[o](e,a,t,n,this)}return r}renderInlineAsText(e,t,n){let r=``;for(let i=0,a=e.length;i<a;i++)switch(e[i].type){case`text`:case`code_inline`:r+=e[i].content;break;case`image`:r+=this.renderInlineAsText(e[i].children,t,n);break;case`html_inline`:case`html_block`:r+=e[i].content;break;case`softbreak`:case`hardbreak`:r+=`
`}return r}render(e,t,n){let r=``,i=this.rules;for(let a=0,o=e.length;a<o;a++){let o=e[a].type;o===`inline`?r+=this.renderInline(e[a].children,t,n):i[o]===void 0?r+=this.renderToken(e,a,t):r+=i[o](e,a,t,n,this)}return r}},ai=class{constructor(e,t,n){Y(this,`tokens`,[]),Y(this,`inlineMode`,!1),Y(this,`Token`,X),this.src=e,this.env=n,this.md=t}},oi=/\r\n?|\n/g,si=/\0/g;function ci(e){let t;t=e.src.replace(oi,`
`),t=t.replace(si,`�`),e.src=t}function li(e){let t;e.inlineMode?(t=new e.Token(`inline`,``,0),t.content=e.src,t.map=[0,1],t.children=[],e.tokens.push(t)):e.md.block.parse(e.src,e.md,e.env,e.tokens)}function ui(e){let t=e.tokens,n=0;for(let e=0;e<t.length;e++)t[e].type!==`reference_definition`&&(e!==n&&(t[n]=t[e]),n++);t.length!==n&&(t.length=n)}function di(e){let t=e.tokens;for(let n=0,r=t.length;n<r;n++){let r=t[n];r.type===`inline`&&e.md.inline.parse(r.content,e.md,e.env,r.children)}}function fi(e){return/^<a[>\s]/i.test(e)}function pi(e){return/^<\/a\s*>/i.test(e)}function mi(e){let t=e.tokens;if(e.md.options.linkify)for(let n=0,r=t.length;n<r;n++){if(t[n].type!==`inline`||!e.md.linkify.test(t[n].content))continue;let r=t[n].children,i=0;for(let a=r.length-1;a>=0;a--){let o=r[a];if(o.type===`link_close`){for(a--;r[a].level!==o.level&&r[a].type!==`link_open`;)a--;continue}if(o.type===`html_inline`&&(fi(o.content)&&i>0&&i--,pi(o.content)&&i++),!(i>0)&&o.type===`text`&&e.md.linkify.test(o.content)){let i=o.content,s=e.md.linkify.match(i),c=[],l=o.level,u=0;s.length>0&&s[0].index===0&&a>0&&r[a-1].type===`text_special`&&(s=s.slice(1));for(let t=0;t<s.length;t++){let n=s[t].url,r=e.md.normalizeLink(n);if(!e.md.validateLink(r))continue;let a=s[t].text;a=s[t].schema?s[t].schema===`mailto:`&&!/^mailto:/i.test(a)?e.md.normalizeLinkText(`mailto:${a}`).replace(/^mailto:/,``):e.md.normalizeLinkText(a):e.md.normalizeLinkText(`http://${a}`).replace(/^http:\/\//,``);let o=s[t].index;if(o>u){let t=new e.Token(`text`,``,0);t.content=i.slice(u,o),t.level=l,c.push(t)}let d=new e.Token(`link_open`,`a`,1);d.attrs=[[`href`,r]],d.level=l++,d.markup=`linkify`,d.info=`auto`,c.push(d);let f=new e.Token(`text`,``,0);f.content=a,f.level=l,c.push(f);let p=new e.Token(`link_close`,`a`,-1);p.level=--l,p.markup=`linkify`,p.info=`auto`,c.push(p),u=s[t].lastIndex}if(u<i.length){let t=new e.Token(`text`,``,0);t.content=i.slice(u),t.level=l,c.push(t)}t[n].children=r=Dr(r,a,c)}}}}var hi=/\+-|\.\.|\?\?\?\?|!!!!|,,|--/,gi=/\((c|tm|r)\)/i,_i=/\((c|tm|r)\)/gi,vi={c:`©`,r:`®`,tm:`™`};function yi(e,t){return vi[t.toLowerCase()]}function bi(e){let t=0;for(let n=e.length-1;n>=0;n--){let r=e[n];r.type===`text`&&!t&&(r.content=r.content.replace(_i,yi)),r.type===`link_open`&&r.info===`auto`&&t--,r.type===`link_close`&&r.info===`auto`&&t++}}function xi(e){let t=0;for(let n=e.length-1;n>=0;n--){let r=e[n];r.type===`text`&&!t&&hi.test(r.content)&&(r.content=r.content.replace(/\+-/g,`±`).replace(/\.{2,}/g,`…`).replace(/([?!])…/g,`$1..`).replace(/([?!]){4,}/g,`$1$1$1`).replace(/,{2,}/g,`,`).replace(/(^|[^-])---(?=[^-]|$)/gm,`$1—`).replace(/(^|\s)--(?=\s|$)/gm,`$1–`).replace(/(^|[^-\s])--(?=[^-\s]|$)/gm,`$1–`)),r.type===`link_open`&&r.info===`auto`&&t--,r.type===`link_close`&&r.info===`auto`&&t++}}function Si(e){let t;if(e.md.options.typographer)for(t=e.tokens.length-1;t>=0;t--)e.tokens[t].type===`inline`&&(gi.test(e.tokens[t].content)&&bi(e.tokens[t].children),hi.test(e.tokens[t].content)&&xi(e.tokens[t].children))}var Ci=/['"]/,wi=/['"]/g,Ti=`’`;function Ei(e,t,n,r){e[t]||(e[t]=[]),e[t].push({pos:n,ch:r})}function Di(e,t){let n=``,r=0;t.sort((e,t)=>e.pos-t.pos);for(let i=0;i<t.length;i++){let a=t[i];n+=e.slice(r,a.pos)+a.ch,r=a.pos+1}return n+e.slice(r)}function Oi(e,t){let n,r=[],i={};for(let a=0;a<e.length;a++){let o=e[a],s=e[a].level;for(n=r.length-1;n>=0&&!(r[n].level<=s);n--);if(r.length=n+1,o.type!==`text`)continue;let c=o.content,l=0,u=c.length;OUTER:for(;l<u;){wi.lastIndex=l;let o=wi.exec(c);if(!o)break;let d=!0,f=!0;l=o.index+1;let p=o[0]===`'`,m=32;if(o.index-1>=0)m=c.charCodeAt(o.index-1);else for(n=a-1;n>=0&&e[n].type!==`softbreak`&&e[n].type!==`hardbreak`;n--)if(e[n].content){m=e[n].content.charCodeAt(e[n].content.length-1);break}let h=32;if(l<u)h=c.charCodeAt(l);else for(n=a+1;n<e.length&&e[n].type!==`softbreak`&&e[n].type!==`hardbreak`;n++)if(e[n].content){h=e[n].content.charCodeAt(0);break}let g=Gr(m)||Wr(m),_=Gr(h)||Wr(h),v=Hr(m),y=Hr(h);if(y?d=!1:_&&(v||g||(d=!1)),v?f=!1:g&&(y||_||(f=!1)),h===34&&o[0]===`"`&&m>=48&&m<=57&&(f=d=!1),d&&f&&(d=g,f=_),!d&&!f){p&&Ei(i,a,o.index,Ti);continue}if(f)for(n=r.length-1;n>=0;n--){let e=r[n];if(r[n].level<s)break;if(e.single===p&&r[n].level===s){e=r[n];let s,c;p?(s=t.md.options.quotes[2],c=t.md.options.quotes[3]):(s=t.md.options.quotes[0],c=t.md.options.quotes[1]),Ei(i,a,o.index,c),Ei(i,e.token,e.pos,s),r.length=n;continue OUTER}}d?r.push({token:a,pos:o.index,single:p,level:s}):f&&p&&Ei(i,a,o.index,Ti)}}Object.keys(i).forEach(function(t){let n=Number(t);e[n].content=Di(e[n].content,i[t])})}function ki(e){if(e.md.options.typographer)for(let t=e.tokens.length-1;t>=0;t--)e.tokens[t].type!==`inline`||!Ci.test(e.tokens[t].content)||Oi(e.tokens[t].children,e)}function Ai(e){let t,n,r=e.length;for(t=0;t<r;t++)e[t].type===`text_special`&&(e[t].type=`text`);for(t=n=0;t<r;t++)e[t].type===`text`&&t+1<r&&e[t+1].type===`text`?e[t+1].content=e[t].content+e[t+1].content:(t!==n&&(e[n]=e[t]),n++);t!==n&&(e.length=n)}function ji(e){let t,n,r=e.tokens,i=r.length;for(let e=0;e<i;e++){if(r[e].type!==`inline`)continue;let i=r[e].children,a=i.length;for(t=0;t<a;t++)i[t].type===`text_special`&&(i[t].type=`text`),i[t].children&&Ai(i[t].children);for(t=n=0;t<a;t++)i[t].type===`text`&&t+1<a&&i[t+1].type===`text`?i[t+1].content=i[t].content+i[t+1].content:(t!==n&&(i[n]=i[t]),n++);t!==n&&(i.length=n)}}var Mi=[[`normalize`,ci],[`block`,li],[`strip_references`,ui],[`inline`,di],[`linkify`,mi],[`replacements`,Si],[`smartquotes`,ki],[`text_join`,ji]],Ni=class{constructor(){Y(this,`ruler`,new ri),Y(this,`State`,ai);for(let e=0;e<Mi.length;e++)this.ruler.push(Mi[e][0],Mi[e][1])}process(e){let t=this.ruler.getRules(``);for(let n=0,r=t.length;n<r;n++)t[n](e)}},Pi=class{constructor(e,t,n,r){Y(this,`bMarks`,[]),Y(this,`eMarks`,[]),Y(this,`tShift`,[]),Y(this,`sCount`,[]),Y(this,`bsCount`,[]),Y(this,`blkIndent`,0),Y(this,`line`,0),Y(this,`lineMax`,0),Y(this,`tight`,!1),Y(this,`listIndent`,-1),Y(this,`parentType`,`root`),Y(this,`level`,0),Y(this,`Token`,X),this.src=e,this.md=t,this.env=n,this.tokens=r;let i=this.src;for(let e=0,t=0,n=0,r=0,a=i.length,o=!1;t<a;t++){let s=i.charCodeAt(t);if(!o){if(J(s)){n++,s===9?r+=4-r%4:r++;continue}o=!0}(s===10||t===a-1)&&(s!==10&&t++,this.bMarks.push(e),this.eMarks.push(t),this.tShift.push(n),this.sCount.push(r),this.bsCount.push(0),o=!1,n=0,r=0,e=t+1)}this.bMarks.push(i.length),this.eMarks.push(i.length),this.tShift.push(0),this.sCount.push(0),this.bsCount.push(0),this.lineMax=this.bMarks.length-1}push(e,t,n){let r=new X(e,t,n);return r.block=!0,n<0&&this.level--,r.level=this.level,n>0&&this.level++,this.tokens.push(r),r}isEmpty(e){return this.bMarks[e]+this.tShift[e]>=this.eMarks[e]}skipEmptyLines(e){for(let t=this.lineMax;e<t&&!(this.bMarks[e]+this.tShift[e]<this.eMarks[e]);e++);return e}skipSpaces(e){for(let t=this.src.length;e<t&&J(this.src.charCodeAt(e));e++);return e}skipSpacesBack(e,t){if(e<=t)return e;for(;e>t;)if(!J(this.src.charCodeAt(--e)))return e+1;return e}skipChars(e,t){for(let n=this.src.length;e<n&&this.src.charCodeAt(e)===t;e++);return e}skipCharsBack(e,t,n){if(e<=n)return e;for(;e>n;)if(t!==this.src.charCodeAt(--e))return e+1;return e}getLines(e,t,n,r){if(e>=t)return``;let i=Array(t-e);for(let a=0,o=e;o<t;o++,a++){let e=0,s=this.bMarks[o],c=s,l;for(l=o+1<t||r?this.eMarks[o]+1:this.eMarks[o];c<l&&e<n;){let t=this.src.charCodeAt(c);if(J(t))t===9?e+=4-(e+this.bsCount[o])%4:e++;else if(c-s<this.tShift[o])e++;else break;c++}e>n?i[a]=Array(e-n+1).join(` `)+this.src.slice(c,l):i[a]=this.src.slice(c,l)}return i.join(``)}},Fi=65536;function Ii(e,t){let n=e.bMarks[t]+e.tShift[t],r=e.eMarks[t];return e.src.slice(n,r)}function Li(e){let t=[],n=e.length,r=0,i=e.charCodeAt(r),a=!1,o=0,s=``;for(;r<n;)i===124&&(a?(s+=e.substring(o,r-1),o=r):(t.push(s+e.substring(o,r)),s=``,o=r+1)),a=i===92,r++,i=e.charCodeAt(r);return t.push(s+e.substring(o)),t}function Ri(e,t,n,r){if(t+2>n)return!1;let i=t+1;if(e.sCount[i]<e.blkIndent||e.sCount[i]-e.blkIndent>=4)return!1;let a=e.bMarks[i]+e.tShift[i];if(a>=e.eMarks[i])return!1;let o=e.src.charCodeAt(a++);if(o!==124&&o!==45&&o!==58||a>=e.eMarks[i])return!1;let s=e.src.charCodeAt(a++);if(s!==124&&s!==45&&s!==58&&!J(s)||o===45&&J(s))return!1;for(;a<e.eMarks[i];){let t=e.src.charCodeAt(a);if(t!==124&&t!==45&&t!==58&&!J(t))return!1;a++}let c=Ii(e,t+1),l=c.split(`|`),u=[];for(let e=0;e<l.length;e++){let t=l[e].trim();if(!t){if(e===0||e===l.length-1)continue;return!1}if(!/^:?-+:?$/.test(t))return!1;t.charCodeAt(t.length-1)===58?u.push(t.charCodeAt(0)===58?`center`:`right`):t.charCodeAt(0)===58?u.push(`left`):u.push(``)}if(c=Ii(e,t).trim(),c.indexOf(`|`)===-1||e.sCount[t]-e.blkIndent>=4)return!1;l=Li(c),l.length&&l[0]===``&&l.shift(),l.length&&l[l.length-1]===``&&l.pop();let d=l.length;if(d===0||d!==u.length)return!1;if(r)return!0;let f=e.parentType;e.parentType=`table`;let p=e.md.block.ruler.getRules(`blockquote`),m=e.push(`table_open`,`table`,1),h=[t,0];m.map=h;let g=e.push(`thead_open`,`thead`,1);g.map=[t,t+1];let _=e.push(`tr_open`,`tr`,1);_.map=[t,t+1];for(let t=0;t<l.length;t++){let n=e.push(`th_open`,`th`,1);u[t]&&(n.attrs=[[`style`,`text-align:${u[t]}`]]);let r=e.push(`inline`,``,0);r.content=l[t].trim(),r.children=[],e.push(`th_close`,`th`,-1)}e.push(`tr_close`,`tr`,-1),e.push(`thead_close`,`thead`,-1);let v,y=0;for(i=t+2;i<n&&!(e.sCount[i]<e.blkIndent);i++){let r=!1;for(let t=0,a=p.length;t<a;t++)if(p[t](e,i,n,!0)){r=!0;break}if(r||(c=Ii(e,i).trim(),!c)||e.sCount[i]-e.blkIndent>=4||(l=Li(c),l.length&&l[0]===``&&l.shift(),l.length&&l[l.length-1]===``&&l.pop(),y+=d-l.length,y>Fi))break;if(i===t+2){let n=e.push(`tbody_open`,`tbody`,1);n.map=v=[t+2,0]}let a=e.push(`tr_open`,`tr`,1);a.map=[i,i+1];for(let t=0;t<d;t++){let n=e.push(`td_open`,`td`,1);u[t]&&(n.attrs=[[`style`,`text-align:${u[t]}`]]);let r=e.push(`inline`,``,0);r.content=l[t]?l[t].trim():``,r.children=[],e.push(`td_close`,`td`,-1)}e.push(`tr_close`,`tr`,-1)}return v&&(e.push(`tbody_close`,`tbody`,-1),v[1]=i),e.push(`table_close`,`table`,-1),h[1]=i,e.parentType=f,e.line=i,!0}function zi(e,t,n){if(e.sCount[t]-e.blkIndent<4)return!1;let r=t+1,i=r;for(;r<n;){if(e.isEmpty(r)){r++;continue}if(e.sCount[r]-e.blkIndent>=4){r++,i=r;continue}break}e.line=i;let a=e.push(`code_block`,`code`,0);return a.content=e.getLines(t,i,4+e.blkIndent,!1)+`
`,a.map=[t,e.line],!0}function Bi(e,t,n,r){let i=e.bMarks[t]+e.tShift[t],a=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4||i+3>a)return!1;let o=e.src.charCodeAt(i);if(o!==126&&o!==96)return!1;let s=i;i=e.skipChars(i,o);let c=i-s;if(c<3)return!1;let l=e.src.slice(s,i),u=e.src.slice(i,a);if(o===96&&u.indexOf(String.fromCharCode(o))>=0)return!1;if(r)return!0;let d=t,f=!1;for(;d++,!(d>=n||(i=s=e.bMarks[d]+e.tShift[d],a=e.eMarks[d],i<a&&e.sCount[d]<e.blkIndent));)if(e.src.charCodeAt(i)===o&&!(e.sCount[d]-e.blkIndent>=4)&&(i=e.skipChars(i,o),!(i-s<c)&&(i=e.skipSpaces(i),!(i<a)))){f=!0;break}c=e.sCount[t],e.line=d+ +!!f;let p=e.push(`fence`,`code`,0);return p.info=u,p.content=e.getLines(t+1,d,c,!0),p.markup=l,p.map=[t,e.line],!0}function Vi(e,t,n,r){let i=e.bMarks[t]+e.tShift[t],a=e.eMarks[t],o=e.lineMax;if(e.sCount[t]-e.blkIndent>=4||e.src.charCodeAt(i)!==62)return!1;if(r)return!0;let s=[],c=[],l=[],u=[],d=e.md.block.ruler.getRules(`blockquote`),f=e.parentType;e.parentType=`blockquote`;let p=!1,m;for(m=t;m<n;m++){let t=e.sCount[m]<e.blkIndent;if(i=e.bMarks[m]+e.tShift[m],a=e.eMarks[m],i>=a)break;if(e.src.charCodeAt(i++)===62&&!t){let t=e.sCount[m]+1,n,r;e.src.charCodeAt(i)===32?(i++,t++,r=!1,n=!0):e.src.charCodeAt(i)===9?(n=!0,(e.bsCount[m]+t)%4==3?(i++,t++,r=!1):r=!0):n=!1;let o=t;for(s.push(e.bMarks[m]),e.bMarks[m]=i;i<a;){let t=e.src.charCodeAt(i);if(J(t))t===9?o+=4-(o+e.bsCount[m]+ +!!r)%4:o++;else break;i++}p=i>=a,c.push(e.bsCount[m]),e.bsCount[m]=e.sCount[m]+1+ +!!n,l.push(e.sCount[m]),e.sCount[m]=o-t,u.push(e.tShift[m]),e.tShift[m]=i-e.bMarks[m];continue}if(p)break;let r=!1;for(let t=0,i=d.length;t<i;t++)if(d[t](e,m,n,!0)){r=!0;break}if(r){e.lineMax=m,e.blkIndent!==0&&(s.push(e.bMarks[m]),c.push(e.bsCount[m]),u.push(e.tShift[m]),l.push(e.sCount[m]),e.sCount[m]-=e.blkIndent);break}s.push(e.bMarks[m]),c.push(e.bsCount[m]),u.push(e.tShift[m]),l.push(e.sCount[m]),e.sCount[m]=-1}let h=e.blkIndent;e.blkIndent=0;let g=e.push(`blockquote_open`,`blockquote`,1);g.markup=`>`;let _=[t,0];g.map=_,e.md.block.tokenize(e,t,m);let v=e.push(`blockquote_close`,`blockquote`,-1);v.markup=`>`,e.lineMax=o,e.parentType=f,_[1]=e.line;for(let n=0;n<u.length;n++)e.bMarks[n+t]=s[n],e.tShift[n+t]=u[n],e.sCount[n+t]=l[n],e.bsCount[n+t]=c[n];return e.blkIndent=h,!0}function Hi(e,t,n,r){let i=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4)return!1;let a=e.bMarks[t]+e.tShift[t],o=e.src.charCodeAt(a++);if(o!==42&&o!==45&&o!==95)return!1;let s=1;for(;a<i;){let t=e.src.charCodeAt(a++);if(t!==o&&!J(t))return!1;t===o&&s++}if(s<3)return!1;if(r)return!0;e.line=t+1;let c=e.push(`hr`,`hr`,0);return c.map=[t,e.line],c.markup=Array(s+1).join(String.fromCharCode(o)),!0}function Ui(e,t){let n=e.eMarks[t],r=e.bMarks[t]+e.tShift[t],i=e.src.charCodeAt(r++);return i!==42&&i!==45&&i!==43||r<n&&!J(e.src.charCodeAt(r))?-1:r}function Wi(e,t){let n=e.bMarks[t]+e.tShift[t],r=e.eMarks[t],i=n;if(i+1>=r)return-1;let a=e.src.charCodeAt(i++);if(a<48||a>57)return-1;for(;;){if(i>=r)return-1;if(a=e.src.charCodeAt(i++),a>=48&&a<=57){if(i-n>=10)return-1;continue}if(a===41||a===46)break;return-1}return i<r&&(a=e.src.charCodeAt(i),!J(a))?-1:i}function Gi(e,t){let n=e.level+2;for(let r=t+2,i=e.tokens.length-2;r<i;r++)e.tokens[r].level===n&&e.tokens[r].type===`paragraph_open`&&(e.tokens[r+2].hidden=!0,e.tokens[r].hidden=!0,r+=2)}function Ki(e,t,n,r){let i,a,o,s,c=t,l=!0;if(e.sCount[c]-e.blkIndent>=4||e.listIndent>=0&&e.sCount[c]-e.listIndent>=4&&e.sCount[c]<e.blkIndent)return!1;let u=!1;r&&e.parentType===`paragraph`&&e.sCount[c]>=e.blkIndent&&(u=!0);let d,f,p;if((p=Wi(e,c))>=0){if(d=!0,o=e.bMarks[c]+e.tShift[c],f=Number(e.src.slice(o,p-1)),u&&f!==1)return!1}else if((p=Ui(e,c))>=0)d=!1;else return!1;if(u&&e.skipSpaces(p)>=e.eMarks[c])return!1;if(r)return!0;let m=e.src.charCodeAt(p-1),h=e.tokens.length;d?(s=e.push(`ordered_list_open`,`ol`,1),f!==1&&(s.attrs=[[`start`,f]])):s=e.push(`bullet_list_open`,`ul`,1);let g=[c,0];s.map=g,s.markup=String.fromCharCode(m);let _=!1,v=e.md.block.ruler.getRules(`list`),y=e.parentType;for(e.parentType=`list`;c<n;){a=p,i=e.eMarks[c];let t=e.sCount[c]+p-(e.bMarks[c]+e.tShift[c]),r=t;for(;a<i;){let t=e.src.charCodeAt(a);if(t===9)r+=4-(r+e.bsCount[c])%4;else if(t===32)r++;else break;a++}let u=a,f;f=u>=i?1:r-t,f>4&&(f=1);let h=t+f;s=e.push(`list_item_open`,`li`,1),s.markup=String.fromCharCode(m);let g=[c,0];s.map=g,d&&(s.info=e.src.slice(o,p-1));let y=e.tight,b=e.tShift[c],x=e.sCount[c],ee=e.listIndent;if(e.listIndent=e.blkIndent,e.blkIndent=h,e.tight=!0,e.tShift[c]=u-e.bMarks[c],e.sCount[c]=r,u>=i&&e.isEmpty(c+1)?e.line=Math.min(e.line+2,n):e.md.block.tokenize(e,c,n),(!e.tight||_)&&(l=!1),_=e.line-c>1&&e.isEmpty(e.line-1),e.blkIndent=e.listIndent,e.listIndent=ee,e.tShift[c]=b,e.sCount[c]=x,e.tight=y,s=e.push(`list_item_close`,`li`,-1),s.markup=String.fromCharCode(m),c=e.line,g[1]=c,c>=n||e.sCount[c]<e.blkIndent||e.sCount[c]-e.blkIndent>=4)break;let S=!1;for(let t=0,r=v.length;t<r;t++)if(v[t](e,c,n,!0)){S=!0;break}if(S)break;if(d){if(p=Wi(e,c),p<0)break;o=e.bMarks[c]+e.tShift[c]}else if(p=Ui(e,c),p<0)break;if(m!==e.src.charCodeAt(p-1))break}return s=d?e.push(`ordered_list_close`,`ol`,-1):e.push(`bullet_list_close`,`ul`,-1),s.markup=String.fromCharCode(m),g[1]=c,e.line=c,e.parentType=y,l&&Gi(e,h),!0}function qi(e,t,n,r){let i=e.bMarks[t]+e.tShift[t],a=e.eMarks[t],o=t+1;if(e.sCount[t]-e.blkIndent>=4||e.src.charCodeAt(i)!==91)return!1;function s(t){let n=e.lineMax;if(t>=n||e.isEmpty(t))return null;let r=!1;if(e.sCount[t]-e.blkIndent>3&&(r=!0),e.sCount[t]<0&&(r=!0),!r){let r=e.md.block.ruler.getRules(`reference`),i=e.parentType;e.parentType=`reference`;let a=!1;for(let i=0,o=r.length;i<o;i++)if(r[i](e,t,n,!0)){a=!0;break}if(e.parentType=i,a)return null}let i=e.bMarks[t]+e.tShift[t],a=e.eMarks[t];return e.src.slice(i,a+1)}let c=e.src.slice(i,a+1);a=c.length;let l=-1;for(i=1;i<a;i++){let e=c.charCodeAt(i);if(e===91)return!1;if(e===93){l=i;break}if(e===10){let e=s(o);e!==null&&(c+=e,a=c.length,o++)}else if(e===92&&(i++,i<a&&c.charCodeAt(i)===10)){let e=s(o);e!==null&&(c+=e,a=c.length,o++)}}if(l<0||c.charCodeAt(l+1)!==58)return!1;for(i=l+2;i<a;i++){let e=c.charCodeAt(i);if(e===10){let e=s(o);e!==null&&(c+=e,a=c.length,o++)}else if(!J(e))break}let u=e.md.helpers.parseLinkDestination(c,i,a);if(!u.ok)return!1;let d=e.md.normalizeLink(u.str);if(!e.md.validateLink(d))return!1;i=u.pos;let f=i,p=o,m=i;for(;i<a;i++){let e=c.charCodeAt(i);if(e===10){let e=s(o);e!==null&&(c+=e,a=c.length,o++)}else if(!J(e))break}let h=e.md.helpers.parseLinkTitle(c,i,a);for(;h.can_continue;){let t=s(o);if(t===null)break;c+=t,i=a,a=c.length,o++,h=e.md.helpers.parseLinkTitle(c,i,a,h)}let g;for(i<a&&m!==i&&h.ok?(g=h.str,i=h.pos):(g=``,i=f,o=p);i<a&&J(c.charCodeAt(i));)i++;if(i<a&&c.charCodeAt(i)!==10&&g)for(g=``,i=f,o=p;i<a&&J(c.charCodeAt(i));)i++;if(i<a&&c.charCodeAt(i)!==10)return!1;let _=Kr(c.slice(1,l));if(!_)return!1;if(r)return!0;e.env.references===void 0&&(e.env.references={}),e.env.references[_]===void 0&&(e.env.references[_]={title:g,href:d});let v=e.push(`reference_definition`,``,0);v.map=[t,o],v.hidden=!0;let y=Object.create(null);return y.label=_,v.meta=y,e.line=o,!0}var Ji=`address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(`.`),Yi=`<[A-Za-z][A-Za-z0-9\\-]*(?:\\s+[a-zA-Z_:][a-zA-Z0-9:._-]*(?:\\s*=\\s*(?:[^"'=<>\`\\x00-\\x20]+|'[^']*'|"[^"]*"))?)*\\s*\\/?>`,Xi=`<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>`,Zi=RegExp(`^(?:${Yi}|${Xi}|<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->|<[?][\\s\\S]*?[?]>|<![A-Za-z][^>]*>|<!\\[CDATA\\[[\\s\\S]*?\\]\\]>)`),Qi=RegExp(`^(?:${Yi}|${Xi})`),Q=[[/^<(script|pre|style|textarea)(?=(\s|>|$))/i,/<\/(script|pre|style|textarea)>/i,!0],[/^<!--/,/-->/,!0],[/^<\?/,/\?>/,!0],[/^<![A-Za-z]/,/>/,!0],[/^<!\[CDATA\[/,/\]\]>/,!0],[RegExp(`^</?(${Ji.join(`|`)})(?=(\\s|/?>|$))`,`i`),/^$/,!0],[RegExp(`${Qi.source}\\s*$`),/^$/,!1]];function $i(e,t,n,r){let i=e.bMarks[t]+e.tShift[t],a=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4||!e.md.options.html||e.src.charCodeAt(i)!==60)return!1;let o=e.src.slice(i,a),s=0;for(;s<Q.length&&!Q[s][0].test(o);s++);if(s===Q.length)return!1;if(r)return Q[s][2];let c=t+1,l=Q[s][1].test(``);if(!Q[s][1].test(o)){for(;c<n&&!(e.sCount[c]<e.blkIndent&&(l||!e.isEmpty(c)));c++)if(i=e.bMarks[c]+e.tShift[c],a=e.eMarks[c],o=e.src.slice(i,a),Q[s][1].test(o)){o.length!==0&&c++;break}}e.line=c;let u=e.push(`html_block`,``,0);return u.map=[t,c],u.content=e.getLines(t,c,e.blkIndent,!0),!0}function ea(e,t,n,r){let i=e.bMarks[t]+e.tShift[t],a=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4)return!1;let o=e.src.charCodeAt(i);if(o!==35||i>=a)return!1;let s=1;for(o=e.src.charCodeAt(++i);o===35&&i<a&&s<=6;)s++,o=e.src.charCodeAt(++i);if(s>6||i<a&&!J(o))return!1;if(r)return!0;a=e.skipSpacesBack(a,i);let c=e.skipCharsBack(a,35,i);c>i&&J(e.src.charCodeAt(c-1))&&(a=c),e.line=t+1;let l=e.push(`heading_open`,`h${s}`,1);l.markup=`########`.slice(0,s),l.map=[t,e.line];let u=e.push(`inline`,``,0);u.content=Jr(e.src.slice(i,a)),u.map=[t,e.line],u.children=[];let d=e.push(`heading_close`,`h${s}`,-1);return d.markup=`########`.slice(0,s),!0}function ta(e,t,n){let r=e.md.block.ruler.getRules(`paragraph`);if(e.sCount[t]-e.blkIndent>=4)return!1;let i=e.parentType;e.parentType=`paragraph`;let a=0,o,s=t+1;for(;s<n&&!e.isEmpty(s);s++){if(e.sCount[s]-e.blkIndent>3)continue;if(e.sCount[s]>=e.blkIndent){let t=e.bMarks[s]+e.tShift[s],n=e.eMarks[s];if(t<n&&(o=e.src.charCodeAt(t),(o===45||o===61)&&(t=e.skipChars(t,o),t=e.skipSpaces(t),t>=n))){a=o===61?1:2;break}}if(e.sCount[s]<0)continue;let t=!1;for(let i=0,a=r.length;i<a;i++)if(r[i](e,s,n,!0)){t=!0;break}if(t)break}if(!a)return e.parentType=i,!1;let c=Jr(e.getLines(t,s,e.blkIndent,!1));e.line=s+1;let l=e.push(`heading_open`,`h${a}`,1);l.markup=String.fromCharCode(o),l.map=[t,e.line];let u=e.push(`inline`,``,0);u.content=c,u.map=[t,e.line-1],u.children=[];let d=e.push(`heading_close`,`h${a}`,-1);return d.markup=String.fromCharCode(o),e.parentType=i,!0}function na(e,t,n){let r=e.md.block.ruler.getRules(`paragraph`),i=e.parentType,a=t+1;for(e.parentType=`paragraph`;a<n&&!e.isEmpty(a);a++){if(e.sCount[a]-e.blkIndent>3||e.sCount[a]<0)continue;let t=!1;for(let i=0,o=r.length;i<o;i++)if(r[i](e,a,n,!0)){t=!0;break}if(t)break}let o=Jr(e.getLines(t,a,e.blkIndent,!1));e.line=a;let s=e.push(`paragraph_open`,`p`,1);s.map=[t,e.line];let c=e.push(`inline`,``,0);return c.content=o,c.map=[t,e.line],c.children=[],e.push(`paragraph_close`,`p`,-1),e.parentType=i,!0}var ra=[[`table`,Ri,[`paragraph`,`reference`]],[`code`,zi],[`fence`,Bi,[`paragraph`,`reference`,`blockquote`,`list`]],[`blockquote`,Vi,[`paragraph`,`reference`,`blockquote`,`list`]],[`hr`,Hi,[`paragraph`,`reference`,`blockquote`,`list`]],[`list`,Ki,[`paragraph`,`reference`,`blockquote`]],[`reference`,qi],[`html_block`,$i,[`paragraph`,`reference`,`blockquote`]],[`heading`,ea,[`paragraph`,`reference`,`blockquote`]],[`lheading`,ta],[`paragraph`,na]],ia=class{constructor(){Y(this,`ruler`,new ri),Y(this,`State`,Pi);for(let e=0;e<ra.length;e++)this.ruler.push(ra[e][0],ra[e][1],{alt:(ra[e][2]||[]).slice()})}tokenize(e,t,n){let r=this.ruler.getRules(``),i=r.length,a=e.md.options.maxNesting,o=t,s=!1;for(;o<n&&(e.line=o=e.skipEmptyLines(o),!(o>=n||e.sCount[o]<e.blkIndent));){if(e.level>=a){e.line=n;break}let t=e.line,c=!1;for(let a=0;a<i;a++)if(c=r[a](e,o,n,!1),c){if(t>=e.line)throw Error(`block rule didn't increment state.line`);break}if(!c)throw Error(`none of the block rules matched`);e.tight=!s,e.isEmpty(e.line-1)&&(s=!0),o=e.line,o<n&&e.isEmpty(o)&&(s=!0,o++,e.line=o)}}parse(e,t,n,r){if(!e)return;let i=new this.State(e,t,n,r);this.tokenize(i,i.line,i.lineMax)}},aa=class{constructor(e,t,n,r){Y(this,`pos`,0),Y(this,`level`,0),Y(this,`pending`,``),Y(this,`pendingLevel`,0),Y(this,`cache`,{}),Y(this,`backticks`,{}),Y(this,`backticksScanned`,!1),Y(this,`linkLevel`,0),Y(this,`delimiters`,[]),Y(this,`_prev_delimiters`,[]),Y(this,`Token`,X),this.src=e,this.env=n,this.md=t,this.tokens=r,this.tokens_meta=Array(r.length),this.posMax=this.src.length}pushPending(){let e=new X(`text`,``,0);return e.content=this.pending,e.level=this.pendingLevel,this.tokens.push(e),this.pending=``,e}push(e,t,n){this.pending&&this.pushPending();let r=new X(e,t,n),i;return n<0&&(this.level--,this.delimiters=this._prev_delimiters.pop()),r.level=this.level,n>0&&(this.level++,this._prev_delimiters.push(this.delimiters),this.delimiters=[],i={delimiters:this.delimiters}),this.pendingLevel=this.level,this.tokens.push(r),this.tokens_meta.push(i),r}scanDelims(e,t){let n=this.posMax,r=this.src.charCodeAt(e),i;if(e===0)i=32;else if(e===1)i=this.src.charCodeAt(0),(i&63488)==55296&&(i=65533);else if(i=this.src.charCodeAt(e-1),(i&64512)==56320){let t=this.src.charCodeAt(e-2);i=(t&64512)==55296?65536+(t-55296<<10)+(i-56320):65533}else(i&64512)==55296&&(i=65533);let a=e;for(;a<n&&this.src.charCodeAt(a)===r;)a++;let o=a-e,s=a<n?this.src.charCodeAt(a):32;if((s&64512)==55296){let e=this.src.charCodeAt(a+1);s=(e&64512)==56320?65536+(s-55296<<10)+(e-56320):65533}else(s&64512)==56320&&(s=65533);let c=Gr(i)||Wr(i),l=Gr(s)||Wr(s),u=Hr(i),d=Hr(s),f=!d&&(!l||u||c),p=!u&&(!c||d||l);return{can_open:f&&(t||!p||c),can_close:p&&(t||!f||l),length:o}}};function oa(e){switch(e){case 10:case 33:case 35:case 36:case 37:case 38:case 42:case 43:case 45:case 58:case 60:case 61:case 62:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 125:case 126:return!0;default:return!1}}function sa(e,t){let n=e.pos;for(;n<e.posMax&&!oa(e.src.charCodeAt(n));)n++;return n!==e.pos&&(t||(e.pending+=e.src.slice(e.pos,n)),e.pos=n,!0)}var ca=/(?:^|[^a-z0-9.+-])([a-z][a-z0-9.+-]*)$/i;function la(e,t){if(!e.md.options.linkify||e.linkLevel>0)return!1;let n=e.pos,r=e.posMax;if(n+3>r||e.src.charCodeAt(n)!==58||e.src.charCodeAt(n+1)!==47||e.src.charCodeAt(n+2)!==47)return!1;let i=e.pending.match(ca);if(!i)return!1;let a=i[1],o=e.md.linkify.matchAtStart(e.src.slice(n-a.length));if(!o)return!1;let s=o.url;if(s.length<=a.length)return!1;let c=s.length;for(;c>0&&s.charCodeAt(c-1)===42;)c--;c!==s.length&&(s=s.slice(0,c));let l=e.md.normalizeLink(s);if(!e.md.validateLink(l))return!1;if(!t){e.pending=e.pending.slice(0,-a.length);let t=e.push(`link_open`,`a`,1);t.attrs=[[`href`,l]],t.markup=`linkify`,t.info=`auto`;let n=e.push(`text`,``,0);n.content=e.md.normalizeLinkText(s);let r=e.push(`link_close`,`a`,-1);r.markup=`linkify`,r.info=`auto`}return e.pos+=s.length-a.length,!0}function ua(e,t){let n=e.pos;if(e.src.charCodeAt(n)!==10)return!1;let r=e.pending.length-1,i=e.posMax;if(!t){if(r>=0&&e.pending.charCodeAt(r)===32){if(r>=1&&e.pending.charCodeAt(r-1)===32){let t=r-1;for(;t>=1&&e.pending.charCodeAt(t-1)===32;)t--;e.pending=e.pending.slice(0,t),e.push(`hardbreak`,`br`,0)}else e.pending=e.pending.slice(0,-1),e.push(`softbreak`,`br`,0)}else e.push(`softbreak`,`br`,0)}for(n++;n<i&&J(e.src.charCodeAt(n));)n++;return e.pos=n,!0}var da=[];for(let e=0;e<256;e++)da.push(0);`\\!"#$%&'()*+,./:;<=>?@[]^_\`{|}~-`.split(``).forEach(function(e){da[e.charCodeAt(0)]=1});function fa(e,t){let n=e.pos,r=e.posMax;if(e.src.charCodeAt(n)!==92||(n++,n>=r))return!1;let i=e.src.charCodeAt(n);if(i===10){for(t||e.push(`hardbreak`,`br`,0),n++;n<r&&(i=e.src.charCodeAt(n),J(i));)n++;return e.pos=n,!0}if(i===32){if(!t){let t=e.push(`text_special`,``,0);t.content=`\\`,t.markup=`\\`,t.info=`escape`}return e.pos=n,!0}let a=e.src[n];if(i>=55296&&i<=56319&&n+1<r){let t=e.src.charCodeAt(n+1);t>=56320&&t<=57343&&(a+=e.src[n+1],n++)}let o=`\\`+a;if(!t){let t=e.push(`text_special`,``,0);t.content=i<256&&da[i]!==0?a:o,t.markup=o,t.info=`escape`}return e.pos=n+1,!0}function pa(e,t){let n=e.pos;if(e.src.charCodeAt(n)!==96)return!1;let r=n;n++;let i=e.posMax;for(;n<i&&e.src.charCodeAt(n)===96;)n++;let a=e.src.slice(r,n),o=a.length;if(e.backticksScanned&&(e.backticks[o]||0)<=r)return t||(e.pending+=a),e.pos+=o,!0;let s=n,c;for(;(c=e.src.indexOf("`",s))!==-1;){for(s=c+1;s<i&&e.src.charCodeAt(s)===96;)s++;let r=s-c;if(r===o){if(!t){let t=e.push(`code_inline`,`code`,0);t.markup=a,t.content=e.src.slice(n,c).replace(/\n/g,` `).replace(/^ (.+) $/,`$1`)}return e.pos=s,!0}e.backticks[r]=c}return e.backticksScanned=!0,t||(e.pending+=a),e.pos+=o,!0}function ma(e,t){let n=e.pos,r=e.src.charCodeAt(n);if(t||r!==126)return!1;let i=e.scanDelims(e.pos,!0),a=i.length,o=String.fromCharCode(r);if(a<2)return!1;let s;a%2&&(s=e.push(`text`,``,0),s.content=o,a--);for(let t=0;t<a;t+=2)s=e.push(`text`,``,0),s.content=o+o,e.delimiters.push({marker:r,length:0,token:e.tokens.length-1,end:-1,open:i.can_open,close:i.can_close});return e.pos+=i.length,!0}function ha(e,t){let n,r=[],i=t.length;for(let a=0;a<i;a++){let i=t[a];if(i.marker!==126||i.end===-1)continue;let o=t[i.end];n=e.tokens[i.token],n.type=`s_open`,n.tag=`s`,n.nesting=1,n.markup=`~~`,n.content=``,n=e.tokens[o.token],n.type=`s_close`,n.tag=`s`,n.nesting=-1,n.markup=`~~`,n.content=``,e.tokens[o.token-1].type===`text`&&e.tokens[o.token-1].content===`~`&&r.push(o.token-1)}for(;r.length;){let t=r.pop(),i=t+1;for(;i<e.tokens.length&&e.tokens[i].type===`s_close`;)i++;i--,t!==i&&(n=e.tokens[i],e.tokens[i]=e.tokens[t],e.tokens[t]=n)}}function ga(e){let t=e.tokens_meta,n=e.tokens_meta.length;ha(e,e.delimiters);for(let r=0;r<n;r++){let n=t[r]?.delimiters;n&&ha(e,n)}}var _a={tokenize:ma,postProcess:ga};function va(e,t){let n=e.pos,r=e.src.charCodeAt(n);if(t||r!==95&&r!==42)return!1;let i=e.scanDelims(e.pos,r===42);for(let t=0;t<i.length;t++){let t=e.push(`text`,``,0);t.content=String.fromCharCode(r),e.delimiters.push({marker:r,length:i.length,token:e.tokens.length-1,end:-1,open:i.can_open,close:i.can_close})}return e.pos+=i.length,!0}function ya(e,t){let n=t.length;for(let r=n-1;r>=0;r--){let n=t[r];if(n.marker!==95&&n.marker!==42||n.end===-1)continue;let i=t[n.end],a=r>0&&t[r-1].end===n.end+1&&t[r-1].marker===n.marker&&t[r-1].token===n.token-1&&t[n.end+1].token===i.token+1,o=String.fromCharCode(n.marker),s=e.tokens[n.token];s.type=a?`strong_open`:`em_open`,s.tag=a?`strong`:`em`,s.nesting=1,s.markup=a?o+o:o,s.content=``;let c=e.tokens[i.token];c.type=a?`strong_close`:`em_close`,c.tag=a?`strong`:`em`,c.nesting=-1,c.markup=a?o+o:o,c.content=``,a&&(e.tokens[t[r-1].token].content=``,e.tokens[t[n.end+1].token].content=``,r--)}}function ba(e){let t=e.tokens_meta,n=e.tokens_meta.length;ya(e,e.delimiters);for(let r=0;r<n;r++){let n=t[r]?.delimiters;n&&ya(e,n)}}var xa={tokenize:va,postProcess:ba};function Sa(e,t){let n,r,i,a,o=``,s=``,c=e.pos,l=!0;if(e.src.charCodeAt(e.pos)!==91)return!1;let u=e.pos,d=e.posMax,f=e.pos+1,p=e.md.helpers.parseLinkLabel(e,e.pos,!0);if(p<0)return!1;let m=p+1;if(m<d&&e.src.charCodeAt(m)===40){for(l=!1,m++;m<d&&(n=e.src.charCodeAt(m),!(!J(n)&&n!==10));m++);if(m>=d)return!1;if(c=m,i=e.md.helpers.parseLinkDestination(e.src,m,e.posMax),i.ok){for(o=e.md.normalizeLink(i.str),e.md.validateLink(o)?m=i.pos:o=``,c=m;m<d&&(n=e.src.charCodeAt(m),!(!J(n)&&n!==10));m++);if(i=e.md.helpers.parseLinkTitle(e.src,m,e.posMax),m<d&&c!==m&&i.ok)for(s=i.str,m=i.pos;m<d&&(n=e.src.charCodeAt(m),!(!J(n)&&n!==10));m++);}(m>=d||e.src.charCodeAt(m)!==41)&&(l=!0),m++}if(l){if(e.env.references===void 0)return!1;if(m<d&&e.src.charCodeAt(m)===91?(c=m+1,m=e.md.helpers.parseLinkLabel(e,m),m>=0?r=e.src.slice(c,m++):m=p+1):m=p+1,r||=e.src.slice(f,p),r=Kr(r),a=e.env.references[r],!a)return e.pos=u,!1;o=a.href,s=a.title}if(!t){e.pos=f,e.posMax=p;let t=e.push(`link_open`,`a`,1),n=[[`href`,o]];if(t.attrs=n,s&&n.push([`title`,s]),r){let e=Object.create(null);e.label=r,t.meta=e}e.linkLevel++,e.md.inline.tokenize(e),e.linkLevel--,e.push(`link_close`,`a`,-1)}return e.pos=m,e.posMax=d,!0}function Ca(e,t){let n,r,i,a,o,s,c,l,u=``,d=e.pos,f=e.posMax;if(e.src.charCodeAt(e.pos)!==33||e.src.charCodeAt(e.pos+1)!==91)return!1;let p=e.pos+2,m=e.md.helpers.parseLinkLabel(e,e.pos+1,!1);if(m<0)return!1;if(a=m+1,a<f&&e.src.charCodeAt(a)===40){for(a++;a<f&&(n=e.src.charCodeAt(a),!(!J(n)&&n!==10));a++);if(a>=f)return!1;for(l=a,s=e.md.helpers.parseLinkDestination(e.src,a,e.posMax),s.ok&&(u=e.md.normalizeLink(s.str),e.md.validateLink(u)?a=s.pos:u=``),l=a;a<f&&(n=e.src.charCodeAt(a),!(!J(n)&&n!==10));a++);if(s=e.md.helpers.parseLinkTitle(e.src,a,e.posMax),a<f&&l!==a&&s.ok)for(c=s.str,a=s.pos;a<f&&(n=e.src.charCodeAt(a),!(!J(n)&&n!==10));a++);else c=``;if(a>=f||e.src.charCodeAt(a)!==41)return e.pos=d,!1;a++}else{if(e.env.references===void 0)return!1;if(a<f&&e.src.charCodeAt(a)===91?(l=a+1,a=e.md.helpers.parseLinkLabel(e,a),a>=0?i=e.src.slice(l,a++):a=m+1):a=m+1,i||=e.src.slice(p,m),i=Kr(i),o=e.env.references[i],!o)return e.pos=d,!1;u=o.href,c=o.title}if(!t){r=e.src.slice(p,m);let t=[];e.md.inline.parse(r,e.md,e.env,t);let n=e.push(`image`,`img`,0),a=[[`src`,u],[`alt`,``]];if(n.attrs=a,n.children=t,n.content=r,c&&a.push([`title`,c]),i){let e=Object.create(null);e.label=i,n.meta=e}}return e.pos=a,e.posMax=f,!0}var wa=/^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,Ta=/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;function Ea(e,t){let n=e.pos;if(e.src.charCodeAt(n)!==60)return!1;let r=e.pos,i=e.posMax;for(;;){if(++n>=i)return!1;let t=e.src.charCodeAt(n);if(t===60)return!1;if(t===62)break}let a=e.src.slice(r+1,n);if(Ta.test(a)){let n=e.md.normalizeLink(a);if(!e.md.validateLink(n))return!1;if(!t){let t=e.push(`link_open`,`a`,1);t.attrs=[[`href`,n]],t.markup=`autolink`,t.info=`auto`;let r=e.push(`text`,``,0);r.content=e.md.normalizeLinkText(a);let i=e.push(`link_close`,`a`,-1);i.markup=`autolink`,i.info=`auto`}return e.pos+=a.length+2,!0}if(wa.test(a)){let n=e.md.normalizeLink(`mailto:${a}`);if(!e.md.validateLink(n))return!1;if(!t){let t=e.push(`link_open`,`a`,1);t.attrs=[[`href`,n]],t.markup=`autolink`,t.info=`auto`;let r=e.push(`text`,``,0);r.content=e.md.normalizeLinkText(a);let i=e.push(`link_close`,`a`,-1);i.markup=`autolink`,i.info=`auto`}return e.pos+=a.length+2,!0}return!1}function Da(e){return/^<a[>\s]/i.test(e)}function Oa(e){return/^<\/a\s*>/i.test(e)}function ka(e){let t=e|32;return t>=97&&t<=122}function Aa(e,t){if(!e.md.options.html)return!1;let n=e.posMax,r=e.pos;if(e.src.charCodeAt(r)!==60||r+2>=n)return!1;let i=e.src.charCodeAt(r+1);if(i!==33&&i!==63&&i!==47&&!ka(i))return!1;let a=e.src.slice(r).match(Zi);if(!a)return!1;if(!t){let t=e.push(`html_inline`,``,0);t.content=a[0],Da(t.content)&&e.linkLevel++,Oa(t.content)&&e.linkLevel--}return e.pos+=a[0].length,!0}var ja=/^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,Ma=/^&([a-z][a-z0-9]{1,31});/i;function Na(e,t){let n=e.pos,r=e.posMax;if(e.src.charCodeAt(n)!==38||n+1>=r)return!1;if(e.src.charCodeAt(n+1)===35){let r=e.src.slice(n).match(ja);if(r){if(!t){let t=r[1][0].toLowerCase()===`x`?parseInt(r[1].slice(1),16):parseInt(r[1],10),n=e.push(`text_special`,``,0);n.content=Or(t)?kr(t):kr(65533),n.markup=r[0],n.info=`entity`}return e.pos+=r[0].length,!0}}else{let r=e.src.slice(n).match(Ma);if(r){let n=Wn(r[0]);if(n!==r[0]){if(!t){let t=e.push(`text_special`,``,0);t.content=n,t.markup=r[0],t.info=`entity`}return e.pos+=r[0].length,!0}}}return!1}function Pa(e){let t={},n=e.length;if(!n)return;let r=0,i=-2,a=[];for(let o=0;o<n;o++){let n=e[o];if(a.push(0),(e[r].marker!==n.marker||i!==n.token-1)&&(r=o),i=n.token,n.length=n.length||0,!n.close)continue;t.hasOwnProperty(n.marker)||(t[n.marker]=[-1,-1,-1,-1,-1,-1]);let s=t[n.marker][(n.open?3:0)+n.length%3],c=r-a[r]-1,l=c;for(;c>s;c-=a[c]+1){let t=e[c];if(t.marker===n.marker&&t.open&&t.end<0){let r=!1;if((t.close||n.open)&&(t.length+n.length)%3==0&&(t.length%3!=0||n.length%3!=0)&&(r=!0),!r){let r=c>0&&!e[c-1].open?a[c-1]+1:0;a[o]=o-c+r,a[c]=r,n.open=!1,t.end=o,t.close=!1,l=-1,i=-2;break}}}l!==-1&&(t[n.marker][(n.open?3:0)+(n.length||0)%3]=l)}}function Fa(e){let t=e.tokens_meta,n=e.tokens_meta.length;Pa(e.delimiters);for(let e=0;e<n;e++){let n=t[e]?.delimiters;n&&Pa(n)}}function Ia(e){let t,n,r=0,i=e.tokens,a=e.tokens.length;for(t=n=0;t<a;t++)i[t].nesting<0&&r--,i[t].level=r,i[t].nesting>0&&r++,i[t].type===`text`&&t+1<a&&i[t+1].type===`text`?i[t+1].content=i[t].content+i[t+1].content:(t!==n&&(i[n]=i[t]),n++);t!==n&&(i.length=n)}var La=[[`text`,sa],[`linkify`,la],[`newline`,ua],[`escape`,fa],[`backticks`,pa],[`strikethrough`,_a.tokenize],[`emphasis`,xa.tokenize],[`link`,Sa],[`image`,Ca],[`autolink`,Ea],[`html_inline`,Aa],[`entity`,Na]],Ra=[[`balance_pairs`,Fa],[`strikethrough`,_a.postProcess],[`emphasis`,xa.postProcess],[`fragments_join`,Ia]],za=class{constructor(){Y(this,`ruler`,new ri),Y(this,`ruler2`,new ri),Y(this,`State`,aa);for(let e=0;e<La.length;e++)this.ruler.push(La[e][0],La[e][1]);for(let e=0;e<Ra.length;e++)this.ruler2.push(Ra[e][0],Ra[e][1])}skipToken(e){let t=e.pos,n=this.ruler.getRules(``),r=n.length,i=e.md.options.maxNesting,a=e.cache;if(a[t]!==void 0){e.pos=a[t];return}let o=!1;if(e.level<i){for(let i=0;i<r;i++)if(e.level++,o=n[i](e,!0),e.level--,o){if(t>=e.pos)throw Error(`inline rule didn't increment state.pos`);break}}else e.pos=e.posMax;o||e.pos++,a[t]=e.pos}tokenize(e){let t=this.ruler.getRules(``),n=t.length,r=e.posMax,i=e.md.options.maxNesting;for(;e.pos<r;){let a=e.pos,o=!1;if(e.level<i){for(let r=0;r<n;r++)if(o=t[r](e,!1),o){if(a>=e.pos)throw Error(`inline rule didn't increment state.pos`);break}}if(o){if(e.pos>=r)break;continue}e.pending+=e.src[e.pos++]}e.pending&&e.pushPending()}parse(e,t,n,r){let i=new this.State(e,t,n,r);this.tokenize(i);let a=this.ruler2.getRules(``),o=a.length;for(let e=0;e<o;e++)a[e](i)}},Ba={default:{options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:`language-`,linkify:!1,typographer:!1,quotes:`“”‘’`,highlight:null,maxNesting:100},components:{core:{},block:{},inline:{}}},zero:{options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:`language-`,linkify:!1,typographer:!1,quotes:`“”‘’`,highlight:null,maxNesting:20},components:{core:{rules:[`normalize`,`block`,`strip_references`,`inline`,`text_join`]},block:{rules:[`paragraph`]},inline:{rules:[`text`],rules2:[`balance_pairs`,`fragments_join`]}}},commonmark:{options:{html:!0,xhtmlOut:!0,breaks:!1,langPrefix:`language-`,linkify:!1,typographer:!1,quotes:`“”‘’`,highlight:null,maxNesting:20},components:{core:{rules:[`normalize`,`block`,`strip_references`,`inline`,`text_join`]},block:{rules:[`blockquote`,`code`,`fence`,`heading`,`hr`,`html_block`,`lheading`,`list`,`reference`,`paragraph`]},inline:{rules:[`autolink`,`backticks`,`emphasis`,`entity`,`escape`,`html_inline`,`image`,`link`,`newline`,`text`],rules2:[`balance_pairs`,`emphasis`,`fragments_join`]}}}},Va=/^(vbscript|javascript|file|data):/,Ha=/^data:image\/(gif|png|jpeg|webp);/,Ua=[`http:`,`https:`,`mailto:`],$=class{validateLink(e){let t=e.trim().toLowerCase();return!Va.test(t)||Ha.test(t)}normalizeLink(e){let t=Sn(e,!0);if(t.hostname&&(!t.protocol||Ua.indexOf(t.protocol)>=0))try{t.hostname=Sr.toASCII(t.hostname)}catch{}return ln(un(t))}normalizeLinkText(e){let t=Sn(e,!0);if(t.hostname&&(!t.protocol||Ua.indexOf(t.protocol)>=0))try{t.hostname=Sr.toUnicode(t.hostname)}catch{}return on(un(t),on.defaultChars+`%`)}constructor(...e){Y(this,`inline`,new za),Y(this,`block`,new ia),Y(this,`core`,new Ni),Y(this,`renderer`,new ii),Y(this,`linkify`,new $n),Y(this,`utils`,Tr),Y(this,`helpers`,Object.assign({},$r));let[t,n]=e;typeof t==`string`?(this.configure(t),n&&this.set(n)):(this.configure(`default`),this.set(t||{}))}set(e){return Object.assign(this.options,e),this}configure(e){let t;if(typeof e==`string`){let n=e;if(t=Ba[n],!t)throw Error(`Wrong 'markdown-it' preset "${n}", check name`)}else t=e;if(!t)throw Error("Wrong `markdown-it` preset, can't be empty");t.options&&(this.options={...t.options});let n=t.components;if(n){[`core`,`block`,`inline`].forEach(e=>{let t=n[e]?.rules;t&&this[e].ruler.enableOnly(t)});let e=n.inline?.rules2;e&&this.inline.ruler2.enableOnly(e)}return this}enable(e,t=!1){let n=[];Array.isArray(e)||(e=[e]),[`core`,`block`,`inline`].forEach(t=>{n=n.concat(this[t].ruler.enable(e,!0))}),n=n.concat(this.inline.ruler2.enable(e,!0));let r=e.filter(e=>n.indexOf(e)<0);if(r.length&&!t)throw Error(`MarkdownIt. Failed to enable unknown rule(s): ${r}`);return this}disable(e,t=!1){let n=[];Array.isArray(e)||(e=[e]),[`core`,`block`,`inline`].forEach(t=>{n=n.concat(this[t].ruler.disable(e,!0))}),n=n.concat(this.inline.ruler2.disable(e,!0));let r=e.filter(e=>n.indexOf(e)<0);if(r.length&&!t)throw Error(`MarkdownIt. Failed to disable unknown rule(s): ${r}`);return this}use(e,...t){return e.apply(e,[this,...t]),this}parse(e,t){if(typeof e!=`string`)throw Error(`Input data should be a String`);let n=new this.core.State(e,this,t);return this.core.process(n),n.tokens}render(e,t={}){return this.renderer.render(this.parse(e,t),this.options,t)}parseInline(e,t){let n=new this.core.State(e,this,t);return n.inlineMode=!0,this.core.process(n),n.tokens}renderInline(e,t={}){return this.renderer.render(this.parseInline(e,t),this.options,t)}};Y($,`Token`,X),Y($,`Ruler`,ri),Y($,`Renderer`,ii),Y($,`ParserCore`,Ni),Y($,`StateCore`,ai),Y($,`ParserBlock`,ia),Y($,`StateBlock`,Pi),Y($,`ParserInline`,za),Y($,`StateInline`,aa);var Wa=new(Er($))({html:!0,linkify:!0,typographer:!0}),Ga=`prnt.lg.inf.wrn.err.let.ret.typ.type.obj.enum.new.self.glb.wh.fr.brk.cont.sw.try.cth.fin.thr.asc.ascST.awt.spn.jn.wrk.imp.frm.if.els.in.of.main.macro.pub.extern.unsafe.malloc.free.size.as.and.or.not.true.false.nil.und.nan.Infinity.panic.exit.toStr.sym.BigInt.Prm`.split(`.`),Ka=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`);function qa(e){return Ka(e).split(/(\/\/[^\n]*|&quot;[^\n]*?&quot;|"[^"\n]*")/g).map(e=>e?e.startsWith(`//`)?`<span class="tok-comment">${e}</span>`:e.startsWith(`&quot;`)||e.startsWith(`"`)?`<span class="tok-string">${e}</span>`:e.replace(/\b(\d+)\b/g,`<span class="tok-num">$1</span>`).replace(RegExp(`\\b(${Ga.join(`|`)})\\b`,`g`),`<span class="tok-key">$1</span>`).replace(/(-&gt;|=&gt;|::|&amp;let|&amp;|\?\?|\?\.)/g,`<span class="tok-op">$1</span>`):``).join(``)}Wa.options.highlight=(e,t)=>`<pre class="code-block" data-lang="${Ka(t||`text`)}"><code>${t===`text`?Ka(e):qa(e)}</code></pre>`;function Ja(e){return e.toLowerCase().replace(/[^\w\s-]/g,``).trim().replace(/\s+/g,`-`)}function Ya(e){let t=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(e),n={};if(!t)return{data:n,body:e};for(let e of(t[1]??``).split(/\r?\n/)){let t=e.indexOf(`:`);t!==-1&&(n[e.slice(0,t).trim()]=e.slice(t+1).trim().replace(/^["']|["']$/g,``))}return{data:n,body:e.slice(t[0].length)}}var Xa=Object.entries(Object.assign({"../content/docs/01-introduction.md":yt,"../content/docs/02-installation.md":bt,"../content/docs/03-build-from-source.md":xt,"../content/docs/04-quick-start.md":St,"../content/docs/05-language-tour.md":Ct,"../content/docs/06-types-and-operators.md":wt,"../content/docs/07-functions-and-generics.md":Tt,"../content/docs/08-memory-safety.md":Et,"../content/docs/09-error-handling-and-meta.md":Dt,"../content/docs/10-concurrency.md":Ot,"../content/docs/11-syntax.md":kt,"../content/docs/12-comments-and-logging.md":At,"../content/docs/13-numbers.md":jt,"../content/docs/14-strings.md":Mt,"../content/docs/15-arrays.md":Nt,"../content/docs/16-conditions.md":Pt,"../content/docs/17-pattern-matching.md":Ft,"../content/docs/18-loops.md":It,"../content/docs/19-objects.md":Lt,"../content/docs/20-destructuring-and-spread.md":Rt,"../content/docs/21-globals.md":zt,"../content/docs/22-operators.md":Bt,"../content/docs/23-modules-and-ffi.md":Vt,"../content/docs/24-standard-library.md":Ht,"../content/docs/25-std-str.md":Ut,"../content/docs/26-std-arr.md":Wt,"../content/docs/27-std-fs.md":Gt,"../content/docs/28-std-os.md":Kt,"../content/docs/29-std-time.md":qt,"../content/docs/30-std-math.md":Jt,"../content/docs/31-std-debug.md":Yt,"../content/docs/32-std-net.md":Xt,"../content/docs/33-std-ipc.md":Zt,"../content/docs/34-std-term-pty.md":Qt,"../content/docs/35-std-signal.md":$t,"../content/docs/36-compiler.md":en,"../content/docs/37-contributing.md":tn,"../content/docs/README.md":nn})).filter(([e])=>e.split(`/`).pop()?.toLowerCase()!==`readme.md`).map(([e,t])=>{let n=e.split(`/`).pop().replace(/\.md$/,``),r=/^(\d+)-/.exec(n),i=n.replace(/^\d+-/,``),{data:a,body:o}=Ya(t),s=Array.from(o.matchAll(/^(#{2,3})\s+(.+)$/gm)).map(e=>({level:(e[1]??``).length,text:(e[2]??``).trim(),id:Ja((e[2]??``).trim())})),c=Wa.render(o);for(let e of s)c=c.replace(RegExp(`<h${e.level}>(${e.text.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)})</h${e.level}>`),`<h${e.level} id="${e.id}">$1</h${e.level}>`);return{slug:i,title:a.title??i,description:a.description??``,group:a.group??`Docs`,order:r?Number(r[1]??999):999,html:c,headings:s}}).sort((e,t)=>e.order-t.order),Za=Xa.reduce((e,t)=>{let n=e.find(e=>e.group===t.group);return n?n.items.push(t):e.push({group:t.group,items:[t]}),e},[]),Qa=e=>Xa.find(t=>t.slug===e),$a=e=>{let t=Xa.findIndex(t=>t.slug===e);return{prev:t>0?Xa[t-1]:void 0,next:t>=0?Xa[t+1]:void 0}};export{fe as A,E as B,ye as C,ue as D,A as E,de as F,d as G,g as H,ae as I,o as K,oe as L,pe as M,ee as N,me as O,w as P,b as R,xe as S,j as T,_ as U,h as V,p as W,Pe as _,_t as a,be as b,Ze as c,Ne as d,Be as f,Ie as g,ze as h,Qa as i,k as j,ie as k,Je as l,Me as m,Xa as n,it as o,He as p,l as q,$a as r,Qe as s,Za as t,Ke as u,Fe as v,Ce as w,Se as x,Te as y,te as z};