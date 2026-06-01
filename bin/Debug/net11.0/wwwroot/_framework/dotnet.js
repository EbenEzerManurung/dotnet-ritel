//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

const e=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,8,1,6,0,6,64,25,11,11])),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),n=Symbol.for("wasm promise_control");function r(e,o){let t=null;const r=new Promise(function(n,r){t={isDone:!1,promise:null,resolve:o=>{t.isDone||(t.isDone=!0,n(o),e&&e())},reject:e=>{t.isDone||(t.isDone=!0,r(e),o&&o())}}});t.promise=r;const s=r;return s[n]=t,{promise:s,promise_control:t}}function s(e){return e[n]}function i(e){e&&function(e){return void 0!==e[n]}(e)||We(!1,"Promise is not controllable")}const a="__mono_message__",l=["debug","log","trace","warn","info","error"],c="MONO_WASM: ";let d,u,f,m,g,p;function h(e){m=e}function b(e){if(Se.diagnosticTracing){const o="function"==typeof e?e():e;console.debug(c+o)}}function w(e,...o){console.info(c+e,...o)}function y(e,...o){console.info(e,...o)}function v(e,...o){console.warn(c+e,...o)}function _(e,...o){if(o&&o.length>0&&o[0]&&"object"==typeof o[0]){if(o[0].silent)return;if(o[0].toString)return void console.error(c+e,o[0].toString())}console.error(c+e,...o)}function j(e,o,t){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}o(t?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){f.error(`proxyConsole failed: ${e}`)}}}function x(e,o,t){u=o,m=e,f={...o};const n=`${t}/console`.replace("https://","wss://").replace("http://","ws://");d=new WebSocket(n),d.addEventListener("error",E),d.addEventListener("close",A),function(){for(const e of l)u[e]=j(`console.${e}`,T,!0)}()}function R(e){let o=30;const t=()=>{d?0==d.bufferedAmount||0==o?(e&&y(e),function(){for(const e of l)u[e]=j(`console.${e}`,f.log,!1)}(),d.removeEventListener("error",E),d.removeEventListener("close",A),d.close(1e3,e),d=void 0):(o--,globalThis.setTimeout(t,100)):e&&f&&f.log(e)};t()}function T(e){d&&d.readyState===WebSocket.OPEN?d.send(e):f.log(e)}function E(e){f.error(`[${m}] proxy console websocket error: ${e}`,e)}function A(e){f.debug(`[${m}] proxy console websocket closed: ${e}`,e)}function D(){Se.preferredIcuAsset=k(Se.config);let e="invariant"==Se.config.globalizationMode;if(!e)if(Se.preferredIcuAsset)Se.diagnosticTracing&&b("ICU data archive(s) available, disabling invariant mode");else{if("custom"===Se.config.globalizationMode||"all"===Se.config.globalizationMode||"sharded"===Se.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw _(`ERROR: ${e}`),new Error(e)}Se.diagnosticTracing&&b("ICU data archive(s) not available, using invariant globalization mode"),e=!0,Se.preferredIcuAsset=null}const o="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",t=Se.config.environmentVariables;if(void 0===t[o]&&e&&(t[o]="1"),void 0===t.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(t.TZ=e)}catch(e){w("failed to detect timezone, will fallback to UTC")}}function k(e){var o;if((null===(o=e.resources)||void 0===o?void 0:o.icu)&&"invariant"!=e.globalizationMode){const o=e.applicationCulture||(ke?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale);e.applicationCulture||(e.applicationCulture=o);const t=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(t.length>=1)return t[0].name}else o&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const o=e.split("-")[0];return"en"===o||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(o)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(o)):n="icudt.dat";if(n)for(let e=0;e<t.length;e++){const o=t[e];if(o.virtualPath===n)return o.name}}return e.globalizationMode="invariant",null}(new Date).valueOf();const C=class{constructor(e){this.url=e}toString(){return this.url}};async function M(e,o){try{const t="function"==typeof globalThis.fetch;if(Te){const n=e.startsWith("file://");if(!n&&t)return globalThis.fetch(e,o||{credentials:"same-origin"});g||(p=await import(/*! webpackIgnore: true */"url"),g=await import(/*! webpackIgnore: true */"fs")),n&&(e=p.fileURLToPath(e));const r=await g.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(t)return globalThis.fetch(e,o||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(o){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o},text:()=>{throw o}}}throw new Error("No fetch implementation available")}const P=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,S=/[a-zA-Z]:[\\/]/;function U(e){return Te||Ce?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||S.test(e):P.test(e)}let I,O=0;const $=[],N=[],L=new Map,z={"js-module-threads":!0,"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},W={...z,"js-module-library-initializer":!0},F={...z,dotnetwasm:!0,heap:!0,manifest:!0},V={...W,manifest:!0},B={...W,dotnetwasm:!0},H={dotnetwasm:!0,symbols:!0},J={...W,dotnetwasm:!0,symbols:!0},q={symbols:!0};function Q(e){return!("icu"==e.behavior&&e.name!=Se.preferredIcuAsset)}function Z(e,o,t){null!=o||(o=[]),We(1==o.length,`Expect to have one ${t} asset in resources`);const n=o[0];return n.behavior=t,G(n),e.push(n),n}function G(e){F[e.behavior]&&L.set(e.behavior,e)}function K(e){We(F[e],`Unknown single asset behavior ${e}`);const o=L.get(e);if(o&&!o.resolvedUrl)if(o.resolvedUrl=Se.locateFile(o.name),z[o.behavior]){const e=fe(o);e?("string"!=typeof e&&We(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),o.resolvedUrl=e):o.resolvedUrl=ae(o.resolvedUrl,o.behavior)}else if("dotnetwasm"!==o.behavior)throw new Error(`Unknown single asset behavior ${e}`);return o}function X(e){const o=K(e);return We(o,`Single asset for ${e} not found`),o}let Y=!1;async function ee(){if(!Y){Y=!0,Se.diagnosticTracing&&b("mono_download_assets");try{const e=[],o=[],t=(e,o)=>{!J[e.behavior]&&Q(e)&&Se.expected_instantiated_assets_count++,!B[e.behavior]&&Q(e)&&(Se.expected_downloaded_assets_count++,o.push(re(e)))};for(const o of $)t(o,e);for(const e of N)t(e,o);Se.allDownloadsQueued.promise_control.resolve(),Promise.all([...e,...o]).then(()=>{Se.allDownloadsFinished.promise_control.resolve()}).catch(e=>{throw Se.err("Error in mono_download_assets: "+e),Ge(1,e),e}),await Se.runtimeModuleLoaded.promise;const n=async e=>{const o=await e;if(o.buffer){if(!J[o.behavior]){o.buffer&&"object"==typeof o.buffer||We(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof o.resolvedUrl&&We(!1,"resolvedUrl must be string");const e=o.resolvedUrl,t=await o.buffer,n=new Uint8Array(t);me(o),await Pe.beforeOnRuntimeInitialized.promise,await Pe.afterInstantiateWasm.promise,Pe.instantiate_asset(o,e,n)}}else H[o.behavior]?("symbols"===o.behavior&&(await Pe.instantiate_symbols_asset(o),me(o)),H[o.behavior]&&++Se.actual_downloaded_assets_count):(o.isOptional||We(!1,"Expected asset to have the downloaded buffer"),!B[o.behavior]&&Q(o)&&Se.expected_downloaded_assets_count--,!J[o.behavior]&&Q(o)&&Se.expected_instantiated_assets_count--)},r=[],s=[];for(const o of e)r.push(n(o));for(const e of o)s.push(n(e));Promise.all(r).then(()=>{De||Pe.coreAssetsInMemory.promise_control.resolve()}).catch(e=>{throw Se.err("Error in mono_download_assets: "+e),Ge(1,e),e}),Promise.all(s).then(async()=>{De||(await Pe.coreAssetsInMemory.promise,Pe.allAssetsInMemory.promise_control.resolve())}).catch(e=>{throw Se.err("Error in mono_download_assets: "+e),Ge(1,e),e})}catch(e){throw Se.err("Error in mono_download_assets: "+e),e}}}let oe=!1;function te(){if(oe)return;oe=!0;const e=Se.config,o=[];if(e.assets)for(const o of e.assets)"object"!=typeof o&&We(!1,`asset must be object, it was ${typeof o} : ${o}`),"string"!=typeof o.behavior&&We(!1,"asset behavior must be known string"),"string"!=typeof o.name&&We(!1,"asset name must be string"),o.resolvedUrl&&"string"!=typeof o.resolvedUrl&&We(!1,"asset resolvedUrl could be string"),o.hash&&"string"!=typeof o.hash&&We(!1,"asset resolvedUrl could be string"),o.pendingDownload&&"object"!=typeof o.pendingDownload&&We(!1,"asset pendingDownload could be object"),o.isCore?$.push(o):N.push(o),G(o);else if(e.resources){const t=e.resources;t.wasmNative||We(!1,"resources.wasmNative must be defined"),t.jsModuleNative||We(!1,"resources.jsModuleNative must be defined"),t.jsModuleRuntime||We(!1,"resources.jsModuleRuntime must be defined"),Z(N,t.wasmNative,"dotnetwasm"),Z(o,t.jsModuleNative,"js-module-native"),Z(o,t.jsModuleRuntime,"js-module-runtime"),t.jsModuleDiagnostics&&Z(o,t.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,o,t)=>{const n=e;n.behavior=o,t?(n.isCore=!0,$.push(n)):N.push(n)};if(t.coreAssembly)for(let e=0;e<t.coreAssembly.length;e++)n(t.coreAssembly[e],"assembly",!0);if(t.assembly)for(let e=0;e<t.assembly.length;e++)n(t.assembly[e],"assembly",!t.coreAssembly);if(0!=e.debugLevel&&Se.isDebuggingSupported()){if(t.corePdb)for(let e=0;e<t.corePdb.length;e++)n(t.corePdb[e],"pdb",!0);if(t.pdb)for(let e=0;e<t.pdb.length;e++)n(t.pdb[e],"pdb",!t.corePdb)}if(e.loadAllSatelliteResources&&t.satelliteResources)for(const e in t.satelliteResources)for(let o=0;o<t.satelliteResources[e].length;o++){const r=t.satelliteResources[e][o];r.culture=e,n(r,"resource",!t.coreAssembly)}if(t.coreVfs)for(let e=0;e<t.coreVfs.length;e++)n(t.coreVfs[e],"vfs",!0);if(t.vfs)for(let e=0;e<t.vfs.length;e++)n(t.vfs[e],"vfs",!t.coreVfs);const r=k(e);if(r&&t.icu)for(let e=0;e<t.icu.length;e++){const o=t.icu[e];o.name===r&&n(o,"icu",!1)}if(t.wasmSymbols)for(let e=0;e<t.wasmSymbols.length;e++)n(t.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let o=0;o<e.appsettings.length;o++){const t=e.appsettings[o],n=ge(t);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||N.push({name:t,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...$,...N,...o]}async function ne(e){const o=await re(e);return await o.pendingDownloadInternal.response,o.buffer}async function re(e){try{return await se(e)}catch(o){if(!Se.enableDownloadRetry)throw o;if(Ce||Te)throw o;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw o;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw o;if(o&&404==o.status)throw o;e.pendingDownloadInternal=void 0,await Se.allDownloadsQueued.promise;try{return Se.diagnosticTracing&&b(`Retrying download '${e.name}'`),await se(e)}catch(o){return e.pendingDownloadInternal=void 0,await new Promise(e=>globalThis.setTimeout(e,100)),Se.diagnosticTracing&&b(`Retrying download (2) '${e.name}' after delay`),await se(e)}}}async function se(e){for(;I;)await I.promise;try{++O,O==Se.maxParallelDownloads&&(Se.diagnosticTracing&&b("Throttling further parallel downloads"),I=r());const o=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const o=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>o,json:()=>JSON.parse(new TextDecoder("utf-8").decode(o)),text:()=>{throw new Error("NotImplementedException")},headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const o=e.loadRemote&&Se.config.remoteSources?Se.config.remoteSources:[""];let t;for(let n of o){n=n.trim(),"./"===n&&(n="");const o=ie(e,n);e.name===o?Se.diagnosticTracing&&b(`Attempting to download '${o}'`):Se.diagnosticTracing&&b(`Attempting to download '${o}' for ${e.name}`);try{e.resolvedUrl=o;const n=de(e);if(e.pendingDownloadInternal=n,t=await n.response,!t||!t.ok)continue;return t}catch(e){t||(t={ok:!1,url:o,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&Se.config.ignorePdbLoadErrors;if(t||We(!1,`Response undefined ${e.name}`),!n){const o=new Error(`download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`);throw o.status=t.status,o}w(`optional download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`)}(e);return o?(H[e.behavior]||(e.buffer=await o.arrayBuffer(),++Se.actual_downloaded_assets_count),e):e}finally{if(--O,I&&O==Se.maxParallelDownloads-1){Se.diagnosticTracing&&b("Resuming more parallel downloads");const e=I;I=void 0,e.promise_control.resolve()}}}function ie(e,o){let t;return null==o&&We(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?t=e.resolvedUrl:(t=""===o?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:o+e.name,t=ae(Se.locateFile(t),e.behavior)),t&&"string"==typeof t||We(!1,"attemptUrl need to be path or url string"),t}function ae(e,o){return Se.modulesUniqueQuery&&V[o]&&(e+=Se.modulesUniqueQuery),e}let le=0;const ce=new Set;function de(e){try{e.resolvedUrl||We(!1,"Request's resolvedUrl must be set");const o=function(e){let o=e.resolvedUrl;if(Se.loadBootResource){const t=fe(e);if(t instanceof Promise)return t;"string"==typeof t&&(o=t)}const t={};return e.cache?t.cache=e.cache:Se.config.disableNoCacheFetch||(t.cache="no-cache"),e.useCredentials?t.credentials="include":!Se.config.disableIntegrityCheck&&e.hash&&(t.integrity=e.hash),Se.fetch_like(o,t)}(e),t={name:e.name,url:e.resolvedUrl,response:o};return ce.add(e.name),t.response.then(()=>{"assembly"==e.behavior&&Se.loadedAssemblies.push(e.name),le++,Se.onDownloadResourceProgress&&Se.onDownloadResourceProgress(le,ce.size)}),t}catch(o){const t={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(t)}}}const ue={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs","js-module-threads":"dotnetjs"};function fe(e){var o;if(Se.loadBootResource){const t=null!==(o=e.hash)&&void 0!==o?o:"",n=e.resolvedUrl,r=ue[e.behavior];if(r){const o=Se.loadBootResource(r,e.name,n,t,e.behavior);return"string"==typeof o?function(e){return"string"!=typeof e&&We(!1,"url must be a string"),!U(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}(o):o}}}function me(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function ge(e){let o=e.lastIndexOf("/");return o>=0&&o++,e.substring(o)}async function pe(e){e&&await Promise.all((null!=e?e:[]).map(e=>async function(e){try{const o=e.name;if(!e.moduleExports){const t=ae(Se.locateFile(o),"js-module-library-initializer");Se.diagnosticTracing&&b(`Attempting to import '${t}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */t)}Se.libraryInitializers.push({scriptName:o,exports:e.moduleExports})}catch(o){v(`Failed to import library initializer '${e}': ${o}`)}}(e)))}async function he(e,o){if(!Se.libraryInitializers)return;const t=[];for(let n=0;n<Se.libraryInitializers.length;n++){const r=Se.libraryInitializers[n];r.exports[e]&&t.push(be(r.scriptName,e,()=>r.exports[e](...o)))}await Promise.all(t)}async function be(e,o,t){try{await t()}catch(t){throw v(`Failed to invoke '${o}' on library initializer '${e}': ${t}`),Ge(1,t),t}}function we(e,o){if(e===o)return e;const t={...o};return void 0!==t.assets&&t.assets!==e.assets&&(t.assets=[...e.assets||[],...t.assets||[]]),void 0!==t.resources&&(t.resources=ve(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},t.resources)),void 0!==t.environmentVariables&&(t.environmentVariables={...e.environmentVariables||{},...t.environmentVariables||{}}),void 0!==t.runtimeOptions&&t.runtimeOptions!==e.runtimeOptions&&(t.runtimeOptions=[...e.runtimeOptions||[],...t.runtimeOptions||[]]),Object.assign(e,t)}function ye(e,o){if(e===o)return e;const t={...o};return t.config&&(e.config||(e.config={}),t.config=we(e.config,t.config)),Object.assign(e,t)}function ve(e,o){if(e===o)return e;const t={...o};return void 0!==t.coreAssembly&&(t.coreAssembly=[...e.coreAssembly||[],...t.coreAssembly||[]]),void 0!==t.assembly&&(t.assembly=[...e.assembly||[],...t.assembly||[]]),void 0!==t.lazyAssembly&&(t.lazyAssembly=[...e.lazyAssembly||[],...t.lazyAssembly||[]]),void 0!==t.corePdb&&(t.corePdb=[...e.corePdb||[],...t.corePdb||[]]),void 0!==t.pdb&&(t.pdb=[...e.pdb||[],...t.pdb||[]]),void 0!==t.jsModuleWorker&&(t.jsModuleWorker=[...e.jsModuleWorker||[],...t.jsModuleWorker||[]]),void 0!==t.jsModuleNative&&(t.jsModuleNative=[...e.jsModuleNative||[],...t.jsModuleNative||[]]),void 0!==t.jsModuleDiagnostics&&(t.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...t.jsModuleDiagnostics||[]]),void 0!==t.jsModuleRuntime&&(t.jsModuleRuntime=[...e.jsModuleRuntime||[],...t.jsModuleRuntime||[]]),void 0!==t.wasmSymbols&&(t.wasmSymbols=[...e.wasmSymbols||[],...t.wasmSymbols||[]]),void 0!==t.wasmNative&&(t.wasmNative=[...e.wasmNative||[],...t.wasmNative||[]]),void 0!==t.icu&&(t.icu=[...e.icu||[],...t.icu||[]]),void 0!==t.satelliteResources&&(t.satelliteResources=function(e,o){if(e===o)return e;for(const t in o)e[t]=[...e[t]||[],...o[t]||[]];return e}(e.satelliteResources||{},t.satelliteResources||{})),void 0!==t.modulesAfterConfigLoaded&&(t.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...t.modulesAfterConfigLoaded||[]]),void 0!==t.modulesAfterRuntimeReady&&(t.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...t.modulesAfterRuntimeReady||[]]),void 0!==t.extensions&&(t.extensions={...e.extensions||{},...t.extensions||{}}),void 0!==t.vfs&&(t.vfs=[...e.vfs||[],...t.vfs||[]]),Object.assign(e,t)}function _e(){const e=Se.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleWorker:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){Se.diagnosticTracing&&b("config.assets is deprecated, use config.resources instead");for(const o of e.assets){const t={};switch(o.behavior){case"assembly":t.assembly=[o];break;case"pdb":t.pdb=[o];break;case"resource":t.satelliteResources={},t.satelliteResources[o.culture]=[o];break;case"icu":t.icu=[o];break;case"symbols":t.wasmSymbols=[o];break;case"vfs":t.vfs=[o];break;case"dotnetwasm":t.wasmNative=[o];break;case"js-module-threads":t.jsModuleWorker=[o];break;case"js-module-runtime":t.jsModuleRuntime=[o];break;case"js-module-native":t.jsModuleNative=[o];break;case"js-module-diagnostics":t.jsModuleDiagnostics=[o];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${o.behavior} of asset ${o.name}`)}ve(e.resources,t)}}e.debugLevel,void 0===e.virtualWorkingDirectory&&(e.virtualWorkingDirectory=Me),e.applicationEnvironment||(e.applicationEnvironment="Production"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),Pe.diagnosticTracing=Se.diagnosticTracing=!!e.diagnosticTracing,Pe.waitForDebugger=e.waitForDebugger,Se.maxParallelDownloads=e.maxParallelDownloads||Se.maxParallelDownloads,Se.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:Se.enableDownloadRetry}let je=!1;async function xe(e){var o;if(je)await Se.afterConfigLoaded.promise;else try{if(je=!0,_e(),await pe(null===(o=Se.config.resources)||void 0===o?void 0:o.modulesAfterConfigLoaded),await he("onRuntimeConfigLoaded",[Se.config]),e.onConfigLoaded)try{await e.onConfigLoaded(Se.config,Ie),_e()}catch(e){throw _("onConfigLoaded() failed",e),e}_e(),Se.afterConfigLoaded.promise_control.resolve(Se.config)}catch(o){const t=`Failed to initialize config ${o} ${null==o?void 0:o.stack}`;throw Se.config=e.config=Object.assign(Se.config,{message:t,error:o,isError:!0}),Ge(1,new Error(t)),o}}function Re(){return!!globalThis.navigator&&(Se.isChromium||Se.isFirefox)}"function"==typeof importScripts&&(globalThis.dotnetSidecar=!0);const Te="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,Ee="function"==typeof importScripts,Ae=Ee&&"undefined"!=typeof dotnetSidecar,De=Ee&&!Ae,ke="object"==typeof window||Ee&&!Te,Ce=!ke&&!Te,Me="/";let Pe={},Se={},Ue={},Ie={},Oe={},$e=!1;const Ne={},Le={config:Ne},ze={mono:{},binding:{},internal:Oe,module:Le,loaderHelpers:Se,runtimeHelpers:Pe,diagnosticHelpers:Ue,api:Ie};function We(e,o){if(e)return;const t="Assert failed: "+("function"==typeof o?o():o),n=new Error(t);_(t,n),Pe.nativeAbort(n)}function Fe(){return void 0!==Se.exitCode}function Ve(){return Pe.runtimeReady&&!Fe()}function Be(){Fe()&&We(!1,`.NET runtime already exited with ${Se.exitCode} ${Se.exitReason}. You can use dotnet.runMain() which doesn't exit the runtime.`),Pe.runtimeReady||We(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function He(){ke&&(globalThis.addEventListener("unhandledrejection",Xe),globalThis.addEventListener("error",Ye))}let Je,qe;function Qe(e){qe&&qe(e),Ge(e,Se.exitReason)}function Ze(e){Je&&Je(e||Se.exitReason),Ge(1,e||Se.exitReason)}function Ge(e,o){var t;const n=o&&"object"==typeof o;e=n&&"number"==typeof o.status?o.status:void 0===e?-1:e;const r=n&&"string"==typeof o.message?o.message:""+o;(o=n?o:Pe.ExitStatus?function(e,o){const t=new Pe.ExitStatus(e);return t.message=o,t.toString=()=>o,t}(e,r):new Error("Exit with code "+e+" "+r)).status=e,o.message||(o.message=r);const s=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>s})}catch(e){}const i=!!o.silent;if(o.silent=!0,Fe())Se.diagnosticTracing&&b("mono_exit called after exit");else{try{Le.onAbort==Ze&&(Le.onAbort=Je),Le.onExit==Qe&&(Le.onExit=qe),ke&&(globalThis.removeEventListener("unhandledrejection",Xe),globalThis.removeEventListener("error",Ye)),Pe.runtimeReady?(Pe.jiterpreter_dump_stats&&Pe.jiterpreter_dump_stats(!1),0===e&&(null===(t=Se.config)||void 0===t?void 0:t.interopCleanupOnExit)&&Pe.forceDisposeProxies(!0,!0)):(Se.diagnosticTracing&&b(`abort_startup, reason: ${o}`),function(e){Se.allDownloadsQueued.promise_control.reject(e),Se.allDownloadsFinished.promise_control.reject(e),Se.afterConfigLoaded.promise_control.reject(e),Se.wasmCompilePromise.promise_control.reject(e),Se.runtimeModuleLoaded.promise_control.reject(e),Pe.dotnetReady&&(Pe.dotnetReady.promise_control.reject(e),Pe.afterInstantiateWasm.promise_control.reject(e),Pe.afterPreRun.promise_control.reject(e),Pe.beforeOnRuntimeInitialized.promise_control.reject(e),Pe.afterOnRuntimeInitialized.promise_control.reject(e),Pe.afterPostRun.promise_control.reject(e))}(o))}catch(e){v("mono_exit A failed",e)}try{i||(function(e,o){if(0!==e&&o){const e=Pe.ExitStatus&&o instanceof Pe.ExitStatus?b:_;"string"==typeof o?e(o):(void 0===o.stack&&(o.stack=(new Error).stack+""),o.message?e(Pe.stringify_as_error_with_stack?Pe.stringify_as_error_with_stack(o.message+"\n"+o.stack):o.message+"\n"+o.stack):e(JSON.stringify(o)))}!De&&Se.config&&(Se.config.logExitCode?Se.config.forwardConsole?R("WASM EXIT "+e):y("WASM EXIT "+e):Se.config.forwardConsole&&R())}(e,o),function(e){if(ke&&!De&&Se.config&&Se.config.appendElementOnExit&&document){const o=document.createElement("label");o.id="tests_done",0!==e&&(o.style.background="red"),o.innerHTML=""+e,document.body.appendChild(o)}}(e))}catch(e){v("mono_exit B failed",e)}Se.exitCode=e,Se.exitReason||(Se.exitReason=o),!De&&Pe.runtimeReady&&Le.runtimeKeepalivePop()}if(Se.config&&Se.config.asyncFlushOnExit&&0===e)throw(async()=>{try{await async function(){try{const e=await import(/*! webpackIgnore: true */"process"),o=e=>new Promise((o,t)=>{e.on("error",t),e.end("","utf8",o)}),t=o(e.stderr),n=o(e.stdout);let r;const s=new Promise(e=>{r=setTimeout(()=>e("timeout"),1e3)});await Promise.race([Promise.all([n,t]),s]),clearTimeout(r)}catch(e){_(`flushing std* streams failed: ${e}`)}}()}finally{Ke(e,o)}})(),o;Ke(e,o)}function Ke(e,o){if(Pe.runtimeReady&&Pe.nativeExit)try{Pe.nativeExit(e)}catch(e){!Pe.ExitStatus||e instanceof Pe.ExitStatus||v("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!ke)throw Te?process.exit(e):Pe.quit&&Pe.quit(e,o),o}function Xe(e){eo(e,e.reason,"rejection")}function Ye(e){eo(e,e.error,"error")}function eo(e,o,t){e.preventDefault();try{o||(o=new Error("Unhandled "+t)),void 0===o.stack&&(o.stack=(new Error).stack),o.stack=o.stack+"",o.silent||(_("Unhandled error:",o),Ge(1,o))}catch(e){}}!function(n){if($e)throw new Error("Loader module already loaded");$e=!0,Pe=n.runtimeHelpers,Se=n.loaderHelpers,Ue=n.diagnosticHelpers,Ie=n.api,Oe=n.internal,Object.assign(Ie,{INTERNAL:Oe,invokeLibraryInitializers:he}),Object.assign(n.module,{config:we(Ne,{environmentVariables:{}})});const a={mono_wasm_bindings_is_ready:!1,config:n.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"4370ea16341331f045fa9b89cc46e03aed27195c",config:n.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:r(),allDownloadsQueued:r(),allDownloadsFinished:r(),wasmCompilePromise:r(),runtimeModuleLoaded:r(),loadingWorkers:r(),is_exited:Fe,is_runtime_running:Ve,assert_runtime_running:Be,mono_exit:Ge,createPromiseController:r,getPromiseController:s,assertIsControllablePromise:i,mono_download_assets:ee,resolve_single_asset_path:X,setup_proxy_console:x,set_thread_prefix:h,installUnhandledErrorHandler:He,retrieve_asset_download:ne,invokeLibraryInitializers:he,isDebuggingSupported:Re,exceptions:e,simd:t,relaxedSimd:o};Object.assign(Pe,a),Object.assign(Se,l)}(ze);let oo,to,no,ro=!1,so=!1;async function io(e){if(!so){if(so=!0,ke&&Se.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),Le||We(!1,"Null moduleConfig"),Se.config||We(!1,"Null moduleConfig.config"),"function"==typeof e){const o=e(ze.api);if(o.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(Le,o),ye(Le,o)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");ye(Le,e)}await async function(e){if(Te){const e=await import(/*! webpackIgnore: true */"process"),o=14;if(e.versions.node.split(".")[0]<o)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${o}.`)}const o=/*! webpackIgnore: true */import.meta.url,t=o.indexOf("?");var n;if(t>0&&(Se.modulesUniqueQuery=o.substring(t)),Se.scriptUrl=o.replace(/\\/g,"/").replace(/[?#].*/,""),Se.scriptDirectory=(n=Se.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",Se.locateFile=e=>"URL"in globalThis&&globalThis.URL!==C?new URL(e,Se.scriptDirectory).toString():U(e)?e:Se.scriptDirectory+e,Se.fetch_like=M,Se.out=console.log,Se.err=console.error,Se.onDownloadResourceProgress=e.onDownloadResourceProgress,ke&&globalThis.navigator){const e=globalThis.navigator,o=e.userAgentData&&e.userAgentData.brands;o&&o.length>0?Se.isChromium=o.some(e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand):e.userAgent&&(Se.isChromium=e.userAgent.includes("Chrome"),Se.isFirefox=e.userAgent.includes("Firefox"))}void 0===globalThis.URL&&(globalThis.URL=C)}(Le)}}async function ao(e){return await io(e),Se.config.exitOnUnhandledError&&He(),Je=Le.onAbort,qe=Le.onExit,Le.onAbort=Ze,Le.onExit=Qe,Le.ENVIRONMENT_IS_PTHREAD?async function(){(function(){const e=new MessageChannel,o=e.port1,t=e.port2;o.addEventListener("message",e=>{var n,r;n=JSON.parse(e.data.config),r=JSON.parse(e.data.monoThreadInfo),ro?Se.diagnosticTracing&&b("mono config already received"):(we(Se.config,n),Pe.monoThreadInfo=r,_e(),Se.diagnosticTracing&&b("mono config received"),ro=!0,Se.afterConfigLoaded.promise_control.resolve(Se.config),ke&&n.forwardConsole&&void 0!==globalThis.WebSocket&&Se.setup_proxy_console("worker-idle",console,globalThis.location.origin)),o.close(),t.close()},{once:!0}),o.start(),self.postMessage({[a]:{monoCmd:"preload",port:t}},[t])})(),await Se.afterConfigLoaded.promise,function(){const e=Se.config;e.assets||We(!1,"config.assets must be defined");for(const o of e.assets)G(o),q[o.behavior]&&N.push(o)}(),setTimeout(async()=>{try{await ee()}catch(e){Ge(1,e)}},0);const e=lo(),o=await Promise.all(e);return await co(o),Le}():async function(){var e;await xe(Le),te();const o=lo();(async function(){try{const e=X("dotnetwasm");await re(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||We(!1,"Can't load dotnet.native.wasm");const o=await e.pendingDownloadInternal.response,t=o.headers&&o.headers.get?o.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===t)n=await WebAssembly.compileStreaming(o);else{ke&&"application/wasm"!==t&&v('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await o.arrayBuffer();Se.diagnosticTracing&&b("instantiate_wasm_module buffered"),n=Ce?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,Se.wasmCompilePromise.promise_control.resolve(n)}catch(e){Se.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout(async()=>{try{D(),await ee()}catch(e){Ge(1,e)}},0);const t=await Promise.all(o);return await co(t),await Pe.dotnetReady.promise,await pe(null===(e=Se.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await he("onRuntimeReady",[ze.api]),Ie}()}function lo(){const e=X("js-module-runtime"),o=X("js-module-native");if(oo&&to)return[oo,to,no];"object"==typeof e.moduleExports?oo=e.moduleExports:(Se.diagnosticTracing&&b(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),oo=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof o.moduleExports?to=o.moduleExports:(Se.diagnosticTracing&&b(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),to=import(/*! webpackIgnore: true */o.resolvedUrl));const t=K("js-module-diagnostics");return t&&("object"==typeof t.moduleExports?no=t.moduleExports:(Se.diagnosticTracing&&b(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),no=import(/*! webpackIgnore: true */t.resolvedUrl))),[oo,to,no]}async function co(e){const{initializeExports:o,initializeReplacements:t,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:s,setRuntimeGlobals:i,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];i(ze),o(ze),c&&c.setRuntimeGlobals(ze),await n(Le),Se.runtimeModuleLoaded.promise_control.resolve(),l(()=>(Object.assign(Le,{__dotnet_runtime:{initializeReplacements:t,configureEmscriptenStartup:r,configureWorkerStartup:s,passEmscriptenInternals:a}}),Le)).catch(e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize.");throw e})}const uo=new class{withModuleConfig(e){try{return ye(Le,e),this}catch(e){throw Ge(1,e),e}}withInterpreterPgo(e,o){try{return we(Ne,{interpreterPgo:e,interpreterPgoSaveDelay:o}),Ne.runtimeOptions?Ne.runtimeOptions.push("--interp-pgo-recording"):Ne.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw Ge(1,e),e}}withConfig(e){try{return we(Ne,e),this}catch(e){throw Ge(1,e),e}}withConfigSrc(e){return this}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||We(!1,"must be directory path"),we(Ne,{virtualWorkingDirectory:e}),this}catch(e){throw Ge(1,e),e}}withEnvironmentVariable(e,o){try{const t={};return t[e]=o,we(Ne,{environmentVariables:t}),this}catch(e){throw Ge(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||We(!1,"must be dictionary object"),we(Ne,{environmentVariables:e}),this}catch(e){throw Ge(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&We(!1,"must be boolean"),we(Ne,{diagnosticTracing:e}),this}catch(e){throw Ge(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||We(!1,"must be number"),we(Ne,{debugLevel:e}),this}catch(e){throw Ge(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),we(Ne,{applicationArguments:e}),this}catch(e){throw Ge(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),Ne.runtimeOptions?Ne.runtimeOptions.push(...e):Ne.runtimeOptions=e,this}catch(e){throw Ge(1,e),e}}withMainAssembly(e){try{return we(Ne,{mainAssemblyName:e}),this}catch(e){throw Ge(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw Ge(1,e),e}}withApplicationEnvironment(e){try{return we(Ne,{applicationEnvironment:e}),this}catch(e){throw Ge(1,e),e}}withApplicationCulture(e){try{return we(Ne,{applicationCulture:e}),this}catch(e){throw Ge(1,e),e}}withResourceLoader(e){try{return Se.loadBootResource=e,this}catch(e){throw Ge(1,e),e}}async download(){try{await async function(){io(Le),await xe(Le),te(),D(),ee(),await Se.allDownloadsFinished.promise}()}catch(e){throw Ge(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await ao(Le),ze.api}()),this.instance}catch(e){throw Ge(1,e),e}}run(){return this.runMainAndExit()}async runMainAndExit(){try{return Le.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw Ge(1,e),e}}async runMain(){try{return Le.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMain()}catch(e){throw Ge(1,e),e}}},fo=Ge,mo=ao;Ce||"function"==typeof globalThis.URL||We(!1,"This browser/engine doesn't support URL API. Please use a modern version."),"function"!=typeof globalThis.BigInt64Array&&We(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),globalThis.performance&&"function"==typeof globalThis.performance.now||We(!1,"This browser/engine doesn't support performance.now. Please use a modern version."),Ce||globalThis.crypto&&"object"==typeof globalThis.crypto.subtle||We(!1,"This engine doesn't support crypto.subtle. Please use a modern version."),Ce||globalThis.crypto&&"function"==typeof globalThis.crypto.getRandomValues||We(!1,"This engine doesn't support crypto.getRandomValues. Please use a modern version."),Te&&"function"!=typeof process.exit&&We(!1,"This engine doesn't support process.exit. Please use a modern version."),uo.withConfig(/*json-start*/{
  "mainAssemblyName": "RitelApp",
  "applicationEnvironment": "Development",
  "resources": {
    "hash": "sha256-MpiBYs+8srbDjUiV87NV5xnrl+hW1OLjyn7BzRSdApM=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.4ufj5usl18.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.en6k2ths5i.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.x9pi67z76n.wasm",
        "hash": "sha256-i31pqmEG1erx+CheXzvTbbmMlEC+sGl0jMzmjVtXkbs=",
        "cache": "force-cache"
      }
    ],
    "coreAssembly": [
      {
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.n43bf81nx3.wasm",
        "hash": "sha256-l0OhT0DuV7wa3LiOJ17G/6ioCJA0Suk8YWFZ2fzU95o=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.f5brhe7b52.wasm",
        "hash": "sha256-zbVwrCjndBKNu+JK5VadNaF4y1TJRkudBvmNLRsW7eE=",
        "cache": "force-cache"
      }
    ],
    "assembly": [
      {
        "virtualPath": "Blazored.LocalStorage.wasm",
        "name": "Blazored.LocalStorage.e6jo5xh325.wasm",
        "hash": "sha256-FpAhVpaw9UJbej/kZuE9tEhHu6MMEafaUZ/Hv8zf8nk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Authorization.wasm",
        "name": "Microsoft.AspNetCore.Authorization.fsllr9xlcy.wasm",
        "hash": "sha256-cY+8x26slsqnRh6mBHtF0aYmSdksz3BuKNw1oipLcc8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Components.wasm",
        "name": "Microsoft.AspNetCore.Components.5lbti9blnm.wasm",
        "hash": "sha256-Fxp+TgFsdDKhJwLGJlvvYgbuhEhBx/nkX01JoMr75Uo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Components.Forms.wasm",
        "name": "Microsoft.AspNetCore.Components.Forms.w7bmatjyan.wasm",
        "hash": "sha256-THB97AN/KMQ1Br8vD1od6g6MG77Y+yZtAmEm1liz0fw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Components.Web.wasm",
        "name": "Microsoft.AspNetCore.Components.Web.6k9dd49iup.wasm",
        "hash": "sha256-pj6LGXQMdRQt7qkXRskJVM8wfRbFJaZqhAP17uF1q3w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Components.WebAssembly.wasm",
        "name": "Microsoft.AspNetCore.Components.WebAssembly.shi91sv7ch.wasm",
        "hash": "sha256-4Aah6W7xig5u/DGgxTPfpvYrzVinpn7h5+N7Cy+1llM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.AspNetCore.Metadata.wasm",
        "name": "Microsoft.AspNetCore.Metadata.i4htof6lb2.wasm",
        "hash": "sha256-DrC7/fmizGrSuRf+anS3AobiW3jzzj16BMQJ8IY75r4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.wasm",
        "name": "Microsoft.Extensions.Configuration.6dljisuqmu.wasm",
        "hash": "sha256-6pRZmPgOroNeAYYmjsomFdrpc0Mk5XqWY1R685bOhso=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.Binder.wasm",
        "name": "Microsoft.Extensions.Configuration.Binder.odu0yyr1yy.wasm",
        "hash": "sha256-zLMweRQhoQli1mlowk/NEL4k6QMYH/Ufgrthxn5VYxI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.EnvironmentVariables.wasm",
        "name": "Microsoft.Extensions.Configuration.EnvironmentVariables.2edys775o3.wasm",
        "hash": "sha256-SkA1a8llG2RnXpr0BsV8qNxFnzxSVbr0xJ7TWShWn5s=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.FileExtensions.wasm",
        "name": "Microsoft.Extensions.Configuration.FileExtensions.b8e3vmyl2i.wasm",
        "hash": "sha256-NZ5jx+6fZvDykCLp6gDF1+ftddJ9Tl78IZ5hq+qtsik=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.Json.wasm",
        "name": "Microsoft.Extensions.Configuration.Json.rzxb4chml4.wasm",
        "hash": "sha256-10SNLPBi80A26vMdMFebW1RjEIFxOVQgJTQES7Q7gok=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.DependencyInjection.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.pnzco971cg.wasm",
        "hash": "sha256-ezRsAQmNnb+XtYqLj1Ao4VBOMGZLrJ2LEqmInWlyx4U=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Diagnostics.wasm",
        "name": "Microsoft.Extensions.Diagnostics.cr8r2lqs6b.wasm",
        "hash": "sha256-6EThCONWUJPLoEUQxZ5tTEKRlGUNT4izU3I5UIX4zoc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.FileProviders.Physical.wasm",
        "name": "Microsoft.Extensions.FileProviders.Physical.fo8vgad9kl.wasm",
        "hash": "sha256-UToZBj3csEaNYHwKhrXAyA8BXTcFonzN9wmDvRRs5MQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.FileSystemGlobbing.wasm",
        "name": "Microsoft.Extensions.FileSystemGlobbing.hdzsgu73he.wasm",
        "hash": "sha256-6+U0Umwu3P+PToWyBBlriBdMCqy0HsgW6HI3/lZNo1M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Http.wasm",
        "name": "Microsoft.Extensions.Http.u7tj435roz.wasm",
        "hash": "sha256-VmUb+eRQYwnuucTOmtGbUfK7T6WRRJ0DWR48sflIqHQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Logging.wasm",
        "name": "Microsoft.Extensions.Logging.uyrxnig0a1.wasm",
        "hash": "sha256-KvU7l5gjxVD25/ehv7uAye++ch/42wHmyECTPxNbe0M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Options.ConfigurationExtensions.wasm",
        "name": "Microsoft.Extensions.Options.ConfigurationExtensions.mdnub7zibw.wasm",
        "hash": "sha256-2ujUAb1C5Ws3gpaXtT2BbyaLMwQTUaGqk5nmfjOlOMc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Validation.wasm",
        "name": "Microsoft.Extensions.Validation.7ohi492s6y.wasm",
        "hash": "sha256-CW6hZIREUNLS66/2ya8hMGJxjvIE5tn+yZdbTCsWpGg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.JSInterop.wasm",
        "name": "Microsoft.JSInterop.2a8atb5csg.wasm",
        "hash": "sha256-auFlUfIyhp4Vcgx4sl4pSdVDcWv+ZCNiP8chjdkUjHc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.JSInterop.WebAssembly.wasm",
        "name": "Microsoft.JSInterop.WebAssembly.9e2tzo6bxu.wasm",
        "hash": "sha256-n8v66AoxNlGOWejlEnuWhkptFZQtl4wyEErlSMAGK7I=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.CSharp.wasm",
        "name": "Microsoft.CSharp.eji7alf877.wasm",
        "hash": "sha256-ZvgjElgp4vS8VUPaUpXopYm3JXxbt+2EoeEGeK1CrS0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Caching.Abstractions.wasm",
        "name": "Microsoft.Extensions.Caching.Abstractions.tg9wx8z3xk.wasm",
        "hash": "sha256-Ezdr1+kiIBS1X+/O1+H1W5/0w9cIPfbgA6NXPug/wPU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.f7ny2l5a55.wasm",
        "hash": "sha256-+y/uPYL16PFJVWjdKq8vbB8BJG/Sv0fTKVG56k1UGjw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.3836bjfuvz.wasm",
        "hash": "sha256-LSP/GKFmxmCoblJFAqKm8+EV1T8HoNeq6I7KbgNJEjw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Diagnostics.Abstractions.wasm",
        "name": "Microsoft.Extensions.Diagnostics.Abstractions.azhfnn1t6x.wasm",
        "hash": "sha256-xouj1XCesHVyHLdC5KGKsgKMgefxz5OP6Y2HE6wJJ4o=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.FileProviders.Abstractions.wasm",
        "name": "Microsoft.Extensions.FileProviders.Abstractions.cfqzt49rqx.wasm",
        "hash": "sha256-eHL+raVZYsKcpB61ml4LZq4QOpEdEw5G6rvfuviwB2Y=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Hosting.Abstractions.wasm",
        "name": "Microsoft.Extensions.Hosting.Abstractions.x49mehybbi.wasm",
        "hash": "sha256-wWkrHjM8anE0SwxVV6oxZVIdBCz9GYKikryUd7zg83A=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.4m5x93p95d.wasm",
        "hash": "sha256-rP/fZKHxU6U7MfsOMTxLRCNAkrZjnjwLQSGdH60SPbA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.h3dv3xv1eg.wasm",
        "hash": "sha256-DYuB+ym2THMN8ovcpwwAsbHpelmSWKMF1bTbRpePgXg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.0re1ykpiug.wasm",
        "hash": "sha256-FL274q1C27+nqMjBL/UptSsvPg6ZzxQ4ZTEzp9BQCe4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.VisualBasic.Core.wasm",
        "name": "Microsoft.VisualBasic.Core.rbeziwnoc6.wasm",
        "hash": "sha256-R3XPfVholclvcH/nRCD+NKMmwDVVuojg5mBcQEEH9a4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.VisualBasic.wasm",
        "name": "Microsoft.VisualBasic.1azbvpdnvh.wasm",
        "hash": "sha256-p2VETGoK4Y35VfdH6JEGzVdkqkYSvikQtxMsJiHJhPQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Win32.Primitives.wasm",
        "name": "Microsoft.Win32.Primitives.cpyw5n4e7q.wasm",
        "hash": "sha256-sBgvQ/Q3cXshD1PAso/Pfu6pBheVHrHCbMu0wPf0GYA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Win32.Registry.wasm",
        "name": "Microsoft.Win32.Registry.ui331b7v3i.wasm",
        "hash": "sha256-lhG/9fMIHu00qMqxBypFnDLaW2mPHvykiKkQwHO1Qhs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.AppContext.wasm",
        "name": "System.AppContext.a0h7l594kr.wasm",
        "hash": "sha256-JrUKm183R4rcbV9pqwr7mX3sQWNYIF8dF+w5WGDI7zU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Buffers.wasm",
        "name": "System.Buffers.5cqs6ykb8u.wasm",
        "hash": "sha256-q/2dBSeTwzygUqPVh3gKyaq2Hqga27xfwUO6+K0X5I8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.llwwdh7l1m.wasm",
        "hash": "sha256-99EI0tOpnn+NbR9aKZvqVR779YH91R422crGDVbrI1s=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.a23y4gqrja.wasm",
        "hash": "sha256-AmhcANpLpH4q9cUs7Ro7IkQWRsmS2yEMwSAvHerk0B4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.f35dcxpvwm.wasm",
        "hash": "sha256-9aS5w0r7qN/LVUiLTmNM8Vjy+riugMUFzIB06yBGtRQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.jxwdxlbh0p.wasm",
        "hash": "sha256-CfO8HYkOfVKOgrWvrfP6Rj5ZtelfRV55sDMSK/gcyZs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.o0n4gzaj44.wasm",
        "hash": "sha256-iClLn/eaX/pMpHEHV6Qq40M6mPXJOCxt7RCMDJb6nXI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.1cws9wxb04.wasm",
        "hash": "sha256-sYvN+j1UkeFEVAD8oeVyQp76OMqyyV8k8ab3TzFYfIQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.DataAnnotations.wasm",
        "name": "System.ComponentModel.DataAnnotations.cg48lxhxnk.wasm",
        "hash": "sha256-dI4TTW+dZlagyxW0ed6fbVgdYbtXIxvuyHk0zLPoBGw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.EventBasedAsync.wasm",
        "name": "System.ComponentModel.EventBasedAsync.959zrnh284.wasm",
        "hash": "sha256-85+5TCuc4nyOZbRtgAGljJWyG9/bU17H0P94KFqYk8g=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.ntazgbl2py.wasm",
        "hash": "sha256-iw0yfn+lLGUX7ZBCrYWo467wGb+ql8mI8CaYRYGcYk8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.f8gb810xhq.wasm",
        "hash": "sha256-Ee2wgmD4NUaBuvRdpBTtvD5yXlQAWfyynp9p6S55e2s=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.wasm",
        "name": "System.ComponentModel.den5i736wp.wasm",
        "hash": "sha256-tYNiVXPCyD8RsfwZ/JRcAj4XHDk/mIY71/UnIBwHjA8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Configuration.wasm",
        "name": "System.Configuration.c98zutunhb.wasm",
        "hash": "sha256-cNkoS3P3pI3SFdOPP57PPbvvK5v953K4UzoLDripLHU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.jcscrrsqoh.wasm",
        "hash": "sha256-g6FAvIJWqQZ0rFluLmLYyHSvQ6Zhrdr4enI1q3T1la0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Core.wasm",
        "name": "System.Core.zdepg4foxm.wasm",
        "hash": "sha256-F6WHQC9xOsx1zjgS1DZT2bRS89G6mey/pgGrTB8wD8k=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Data.Common.wasm",
        "name": "System.Data.Common.jp3cbhwh4r.wasm",
        "hash": "sha256-OVMU/eTRZCCe1e/r5c25/aSKR3poRRGywCobSf7WQZ4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Data.DataSetExtensions.wasm",
        "name": "System.Data.DataSetExtensions.75n86ebh1k.wasm",
        "hash": "sha256-1SqC91Q3P9q7uOwy9NO6jhDpz0F83bZgZYRpef6pQL8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Data.wasm",
        "name": "System.Data.8j68qcxgsj.wasm",
        "hash": "sha256-FO0MZZcYNulY2cZRw2JbVo7cPjI6kZ7C081VknB/iuk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Contracts.wasm",
        "name": "System.Diagnostics.Contracts.45o53hv31d.wasm",
        "hash": "sha256-eIBoeLXgGIwiJ0D97CvxCJ/a5o5II2Q1B31L3TvfSZo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Debug.wasm",
        "name": "System.Diagnostics.Debug.xxhr0vzsde.wasm",
        "hash": "sha256-lZ9gBOCKo4okcofJxvJu6aqNEN8e0mMUaorgnSSG8b8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.z46k38kdxm.wasm",
        "hash": "sha256-7SCQXVPC0oWC9to1/yyJGvEiQiSd8VV9gPO8xEX18x4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.FileVersionInfo.wasm",
        "name": "System.Diagnostics.FileVersionInfo.3c7467m2dh.wasm",
        "hash": "sha256-IyCwicPEqFcPEJAPCCJgBqfVl61GA51lCb+9+5ClB4o=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Process.wasm",
        "name": "System.Diagnostics.Process.rglgfp1bv3.wasm",
        "hash": "sha256-VeyCr0qTKSHiw7FH3r8JD93n4i53XNjJCTf23g8NRdk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.StackTrace.wasm",
        "name": "System.Diagnostics.StackTrace.fv4srv0u98.wasm",
        "hash": "sha256-VaGpaysSc+TdDcAX4xM8TdtUbAUQ+qa1sO3X6n25Fnc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.TextWriterTraceListener.wasm",
        "name": "System.Diagnostics.TextWriterTraceListener.ap0hi50dxj.wasm",
        "hash": "sha256-MhxLpIsV08LMfYQzNmoVKgOBE/tjEv08ZWxYalNxCd0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Tools.wasm",
        "name": "System.Diagnostics.Tools.5c9grhs1qt.wasm",
        "hash": "sha256-RXL2Val9WjQSkMoO5/TYS1gtE5OZwgS2dFXgzD/gm6A=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.911b3xyx4k.wasm",
        "hash": "sha256-/UDO6AGj+7cbQWuGvui6UCSwD8EMOBT5kGbbkaZRwTo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Tracing.wasm",
        "name": "System.Diagnostics.Tracing.996vhdjvkj.wasm",
        "hash": "sha256-bSZc9Nn3aHkHcBe8qw+TzHaEJMwzjMAJfkjfQK3mIqg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.y4xvunhplx.wasm",
        "hash": "sha256-flyWxzHjP0XnuSmL8Pg6iW40ZnGnRctOHo4CwgmNUjE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.dhnwsx6k2e.wasm",
        "hash": "sha256-4V51Gm7HZ0pkFX8SBdhkBjZZmOsoX/rPrj7cvO2xbTw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Dynamic.Runtime.wasm",
        "name": "System.Dynamic.Runtime.26xk3bpvda.wasm",
        "hash": "sha256-6iP4OMMyLaZiDx1iDa612e5Lgu9zYnv6R6bDA3CdNoU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Formats.Asn1.wasm",
        "name": "System.Formats.Asn1.9k78v9i2kk.wasm",
        "hash": "sha256-Sbv/pR+xqd1pDoTk14IFxYsET9TwtpRt7kYHcy13qEc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Formats.Tar.wasm",
        "name": "System.Formats.Tar.1mua8eh3tr.wasm",
        "hash": "sha256-eYlNPYBiAPNRCs0wbG2slKcj84r+kS1OE1TIwyO1Kpw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Globalization.Calendars.wasm",
        "name": "System.Globalization.Calendars.rj70j1gji2.wasm",
        "hash": "sha256-N3077oMEmS5rHyN9XbQkDKgQmc1nUae6W2o0T7wyzPg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Globalization.Extensions.wasm",
        "name": "System.Globalization.Extensions.3r1ilupmc0.wasm",
        "hash": "sha256-X1aE8L4XOspg9cxmgCnqY/UEV9DpC/P3j4cpmTpi9Dk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Globalization.wasm",
        "name": "System.Globalization.ifvrenlghc.wasm",
        "hash": "sha256-Ik7vZnSHpMnJeXcCKIV2efEbGp/BEgicwDdcVgcLmx4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Compression.Brotli.wasm",
        "name": "System.IO.Compression.Brotli.ifz9mti3x6.wasm",
        "hash": "sha256-Ypqd00NfcGHqCQ8iDjUVAXaSAT0/MdaHfKUuVNTSG8c=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Compression.FileSystem.wasm",
        "name": "System.IO.Compression.FileSystem.qwydoa2pfb.wasm",
        "hash": "sha256-+tHYcupeKWd5/uw5yR1pUcL0XBt8puHlxCO4IQsAtBg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Compression.ZipFile.wasm",
        "name": "System.IO.Compression.ZipFile.ekhnrzcge5.wasm",
        "hash": "sha256-UiCMJVwpQA3jecvZmZ7gJeT0l/NU0XtkU9hbSkZFr4Y=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Compression.wasm",
        "name": "System.IO.Compression.m29wu617ox.wasm",
        "hash": "sha256-7ntGnKqtFjwMs/O9rpYL8SAdO2mc6f0UXzDrBY+nDIY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.AccessControl.wasm",
        "name": "System.IO.FileSystem.AccessControl.haayc4i4yu.wasm",
        "hash": "sha256-maR4MKzeeI5AMVz4eqE1KoFz+Nr72I5igAjyt2Dff9I=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.DriveInfo.wasm",
        "name": "System.IO.FileSystem.DriveInfo.n47ke9dnas.wasm",
        "hash": "sha256-6XxlLvfVWEL/9sxUfjh22cqQCP1g0o4/YPaqDBGiOBw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.Primitives.wasm",
        "name": "System.IO.FileSystem.Primitives.qamjb0h7qk.wasm",
        "hash": "sha256-Xk063v2vQW2S35DpekNiczEEmIyRxYuKsk3zk2AbJSs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.Watcher.wasm",
        "name": "System.IO.FileSystem.Watcher.i53cuh5k6e.wasm",
        "hash": "sha256-ClPbo8DeWS3Z/ctns/jOuuoTP4z1WdVA04UKvGUFnhI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.FileSystem.wasm",
        "name": "System.IO.FileSystem.qebeoxb78z.wasm",
        "hash": "sha256-Qt1d7g7TwGETZTvgHYgCYfCQJOeFu4sVzYWa8XOO6L8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.IsolatedStorage.wasm",
        "name": "System.IO.IsolatedStorage.s9g27va9tn.wasm",
        "hash": "sha256-IB6RQclkq1/9jbmcJcpC2mQUjyzUzRwXDIIW+lJ6qu4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.MemoryMappedFiles.wasm",
        "name": "System.IO.MemoryMappedFiles.wven879kqb.wasm",
        "hash": "sha256-5EC99y1VAGO8W0CACfaG9i9ST5V2lAY2obtiP+Ts0PE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.abojur7ws4.wasm",
        "hash": "sha256-1ps7o4Wng0ceAVpPb+RFragoXN/mxM+zgYGW04dmOG4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Pipes.AccessControl.wasm",
        "name": "System.IO.Pipes.AccessControl.2xbp64nrrs.wasm",
        "hash": "sha256-anHzvXvW8vf3SQ+1zP/uKux53Kn5NAAfdlMJ7wS+r08=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Pipes.wasm",
        "name": "System.IO.Pipes.oc7bddmbq8.wasm",
        "hash": "sha256-+JrRi7CosigseVkR04PL/iFjr3nlLrKLFI2cT24Q2Uo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.UnmanagedMemoryStream.wasm",
        "name": "System.IO.UnmanagedMemoryStream.cpqnskt97c.wasm",
        "hash": "sha256-EJ0wy61negO70F79rDWnbd2cgkVZ9aEllp0g76wz78E=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.wasm",
        "name": "System.IO.2a4mb3ufjo.wasm",
        "hash": "sha256-KjbGu4EusZEdggRUwGDtctpm69Gh9Fox6/Y0ziArN0Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.AsyncEnumerable.wasm",
        "name": "System.Linq.AsyncEnumerable.e6glt010yz.wasm",
        "hash": "sha256-2m18LdD5uJWNsDyQpki7eUUUy6Y+U8r980gWNATypMU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.93hyvxrtej.wasm",
        "hash": "sha256-++E/P9GCvXe3FKiakuS0HR4x/BjovxUvrN4hlgAZ3rg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.Parallel.wasm",
        "name": "System.Linq.Parallel.i9t2wkuisj.wasm",
        "hash": "sha256-Wq/4/16C/uDfxB7qHJXolZYw6CB3G8mLeQ1DTadRS74=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.Queryable.wasm",
        "name": "System.Linq.Queryable.31kagv6jdy.wasm",
        "hash": "sha256-549p+FYzwaZbx1CEv+BnSZ7MU0lagmPxphykhgwtVxo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.7ytz4xs4ct.wasm",
        "hash": "sha256-oRWSBX8FKWeukbFWMosNxbhS1fOouInrQuhQzK1EiwI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.h4ctbji8tq.wasm",
        "hash": "sha256-oRl/HsqVvUMMotWwFqrK7aHGfuBCYDdffaeQP9nIKnw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Http.Json.wasm",
        "name": "System.Net.Http.Json.oxuu9quu5k.wasm",
        "hash": "sha256-HKlFhl/+Dq4ITnR3QD+dvBks0JDEAKgRWVBgtH0HP2I=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.3s2897jffe.wasm",
        "hash": "sha256-7Sr+kqzysaiZpq+qd3AJiA90AIKBiZn1GO7J70Nc3u8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.HttpListener.wasm",
        "name": "System.Net.HttpListener.l6ggh24o3d.wasm",
        "hash": "sha256-ExGCUx1kemvGjb5ikuwmy/WMykni+foON59gEIDn2gs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Mail.wasm",
        "name": "System.Net.Mail.h1qxexy1a6.wasm",
        "hash": "sha256-FVSO55E8DC4jA4WrbXK96WKl0sKXB23KScDZkrfePFc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.NameResolution.wasm",
        "name": "System.Net.NameResolution.izbx20a49c.wasm",
        "hash": "sha256-EmN89fuSNN+yiStNtQHkF7TRjfEd5csT9novQth2AFc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.NetworkInformation.wasm",
        "name": "System.Net.NetworkInformation.no98vbaeiu.wasm",
        "hash": "sha256-B45tiDjTqIFJhw7rOxDqKXWg21eBfTa/ZXxuiETyww8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Ping.wasm",
        "name": "System.Net.Ping.kp7c9031xv.wasm",
        "hash": "sha256-CMv3HqcjqyR0wO/wHNaTD5RfTYX0tBwNbP/rUDrFnlI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.dyblz2hj1h.wasm",
        "hash": "sha256-O7W2NhqsoOqQgX+3druMy9unQ1wMm/TDwKhEcXzn2j8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Quic.wasm",
        "name": "System.Net.Quic.w8i8pppbdw.wasm",
        "hash": "sha256-oOQMQ/iIa/ysZIPWZgwtQ6wzBjza0qSbPE3+jDzJZtQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Requests.wasm",
        "name": "System.Net.Requests.j57mgs4mvu.wasm",
        "hash": "sha256-t43w0xAvjPUgZ4QwBwApZY7n9zNDv8nLRNZrAoDh7ag=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Security.wasm",
        "name": "System.Net.Security.cqbbys7snd.wasm",
        "hash": "sha256-JNKssnObuXIvnNdtsRBi8biVSYT7tXaGTOb1p5BIPAQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.ServerSentEvents.wasm",
        "name": "System.Net.ServerSentEvents.6j7fh8gjdz.wasm",
        "hash": "sha256-HpuDUkEN73Sd8MrwBqkg40/eQ5cf1Cg1ryHpU4lieKQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.ServicePoint.wasm",
        "name": "System.Net.ServicePoint.v6s2nllgn5.wasm",
        "hash": "sha256-ycmFjg2EPJSn32qlYnjFSqLNavinLN+SWGLOlA8DwjI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Sockets.wasm",
        "name": "System.Net.Sockets.6pwy0evoq4.wasm",
        "hash": "sha256-9j2vEFxc6db5SnmqXFSHfpz56hKGENp1AnWb/i13nw8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebClient.wasm",
        "name": "System.Net.WebClient.i6axx70wiq.wasm",
        "hash": "sha256-yu4R4WpQPccSmvvKeJJ8MTjjKNyAiiWIS+a5UjkhqRg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebHeaderCollection.wasm",
        "name": "System.Net.WebHeaderCollection.5cueuqdz7e.wasm",
        "hash": "sha256-Fae1MkgCzCxWv7jqHRtdMffLXpQPuRbjv9uRk3rQDXg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebProxy.wasm",
        "name": "System.Net.WebProxy.rf3z4g5jc0.wasm",
        "hash": "sha256-2S+QvWgTJc34sXq7dRs1C2d7nLwPOVOR7SpGZRZu42c=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebSockets.Client.wasm",
        "name": "System.Net.WebSockets.Client.gssk3tblut.wasm",
        "hash": "sha256-QMrMUHHQ+lP73CMFtCYXxG2hDLg5WQUJONFtDfoGhT0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.WebSockets.wasm",
        "name": "System.Net.WebSockets.ljbdt6yl24.wasm",
        "hash": "sha256-sfBt+MiCpD1LomHGIBZSDXjc6bdvo7aNlT00lo+lxfU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.wasm",
        "name": "System.Net.9vfbxvatun.wasm",
        "hash": "sha256-FaKtP1FvPVNVaUSa4GiK2OdVJTCNevuPup3nt9ngACk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Numerics.Vectors.wasm",
        "name": "System.Numerics.Vectors.mre4ri1b3n.wasm",
        "hash": "sha256-wnahRKzpuh8LaZtv4HZsw8VYvF9ByndCmvEb5J+yAMI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Numerics.wasm",
        "name": "System.Numerics.krjsfis6l7.wasm",
        "hash": "sha256-8HXPC3Ucu4L5VhCd8yuD+bGuoM6lLZS1/m9V4e9Sr/4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.g1zcpszlsq.wasm",
        "hash": "sha256-nKpt8U9e3DKZ4KcQiluFNKfTpiKw049trTPfRbUq0fY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.DataContractSerialization.wasm",
        "name": "System.Private.DataContractSerialization.d0yyax1qmv.wasm",
        "hash": "sha256-UyFkIv/RTenpVV5LqmQBR/SGQDOjxJuiUENYs7n7QSs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.vk1wjftap7.wasm",
        "hash": "sha256-/67VdvkW1tsEMPpnL/nJdpe6CKrT0iI65YQ0WtnEWq0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.nc5orbiwgj.wasm",
        "hash": "sha256-6aeiwv9YPqzHRFEqgon/eaZ0nqNy/ZeBAhEM0X/Jyn4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.vy193ozgzw.wasm",
        "hash": "sha256-yRonI5+rGtG4w802FRBGx3aQQDlklnq/HlbUljJMuc8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.DispatchProxy.wasm",
        "name": "System.Reflection.DispatchProxy.y9m55opse1.wasm",
        "hash": "sha256-+uqixSkgUv/KiGVVYZELL1U12Pr/JjBOzX8buhercbk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.ILGeneration.wasm",
        "name": "System.Reflection.Emit.ILGeneration.cqwtwpnkq5.wasm",
        "hash": "sha256-DCGH4MgRNZz+Ytnb8tOkb8JvNBs47ZX88iUSAiRCcuc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.Lightweight.wasm",
        "name": "System.Reflection.Emit.Lightweight.01ha8rb3ju.wasm",
        "hash": "sha256-tDh/95DuGVUR4vzp0cS+qavK/nIl/5Ur/bDAlLSzG+Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.wasm",
        "name": "System.Reflection.Emit.v7aaq1omq6.wasm",
        "hash": "sha256-O1Ah4XXfcGgmCu7xLY1oZlH0kD0FrONIIiteLcV/Gf4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Extensions.wasm",
        "name": "System.Reflection.Extensions.50erb8rxbp.wasm",
        "hash": "sha256-W4WxiS/oRFSY7utdaq6pw2oZvEseqz2NfL563n9Nx3w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Metadata.wasm",
        "name": "System.Reflection.Metadata.i9ml2l9g8v.wasm",
        "hash": "sha256-9qnR9d3Hrqsiaag9NAf6r43Qi2ECGmdUhZs8Ltu5hbI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Primitives.wasm",
        "name": "System.Reflection.Primitives.ji31kqaofb.wasm",
        "hash": "sha256-C6T92QSvCSkbM4HPfV5m3nKpwp3QWivmn6xVhxTAUPM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.TypeExtensions.wasm",
        "name": "System.Reflection.TypeExtensions.qpte6kg8k3.wasm",
        "hash": "sha256-7iNMNTP3lVwqXJj2/blkkiY7D2JeJ4DN1hhwRGopNOs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.wasm",
        "name": "System.Reflection.ok6tnt8vsz.wasm",
        "hash": "sha256-iBEhkT0EYw0+ZLbqu1YvnyNIrgUFXeGgtpOILGyi5ps=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Resources.Reader.wasm",
        "name": "System.Resources.Reader.5j0n6tj403.wasm",
        "hash": "sha256-ceyRgzC6uT8sfsSU6tEMpfk9/9RaklfEYcNCgAQB71Y=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Resources.ResourceManager.wasm",
        "name": "System.Resources.ResourceManager.fgweeqa8g3.wasm",
        "hash": "sha256-z7E666EqX10zg+ix3S79Qigxgmoc9KQxeMAGvZA6x6Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Resources.Writer.wasm",
        "name": "System.Resources.Writer.4fhvx80s13.wasm",
        "hash": "sha256-ELWKj+3dX5nN6LR0cXnrQc+w4MAfyH8lzvYRh+VsxhM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.CompilerServices.Unsafe.wasm",
        "name": "System.Runtime.CompilerServices.Unsafe.69zs79k3w4.wasm",
        "hash": "sha256-eswfYKi5+q9KXudXts/lESj/7D+Q3xFY3DzMrRpAv7k=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.CompilerServices.VisualC.wasm",
        "name": "System.Runtime.CompilerServices.VisualC.gr71rtlwov.wasm",
        "hash": "sha256-dENOB0qPFtHQOw2gOslN52sH1kAR9gwKX6VL51tctU4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Extensions.wasm",
        "name": "System.Runtime.Extensions.m6ad2hjzdf.wasm",
        "hash": "sha256-zopbdV7G+7FejtnozRe7HDpG5qpaDzewf5xpSzPwErc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Handles.wasm",
        "name": "System.Runtime.Handles.dz50p33aym.wasm",
        "hash": "sha256-t4yZe4XU6fXw1GJTwPUjX5CkPvvdudpNRZ7N6h5JGzc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.InteropServices.RuntimeInformation.wasm",
        "name": "System.Runtime.InteropServices.RuntimeInformation.lv5nzmkeml.wasm",
        "hash": "sha256-f6c1rtVMAw3zbBHlt6SsV+SPv7+4Zv9KggGEo7DwqLw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.piyl31qjn8.wasm",
        "hash": "sha256-/3bbwhFfbubQBTIiB5ZObx6JcuAE+sXZ/Er+t8NvFW8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Intrinsics.wasm",
        "name": "System.Runtime.Intrinsics.wdaameugvo.wasm",
        "hash": "sha256-7P5YTKjyfA3l0JKGr1P+1lChiWRA0hC9PHrCxA/ScYE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Loader.wasm",
        "name": "System.Runtime.Loader.4sezcborbd.wasm",
        "hash": "sha256-bPLkZ7WZ7Ri5jY4/Pc2yQjRw7378C9TThWIwW3i/Ehg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Numerics.wasm",
        "name": "System.Runtime.Numerics.3mg9kcoxlr.wasm",
        "hash": "sha256-W8DHQRGZuNlhXq5qdVc5jLwptM1oslL3+H1AfKKMUgk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Formatters.wasm",
        "name": "System.Runtime.Serialization.Formatters.0e5ihov1ma.wasm",
        "hash": "sha256-yCyPjf9yBZUd9jng9g256bxiGxve60ni1iUJsGYM8aQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Json.wasm",
        "name": "System.Runtime.Serialization.Json.sz1axwyzei.wasm",
        "hash": "sha256-mEmCwgv/amV9gO/CLK+JQrKzMAVRhUZ2ZhshqYMBf7w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.07u3lrycxg.wasm",
        "hash": "sha256-nFwI6FWaliJPE3MTOnS4GO3CCw42XcwuyHitOpPzICA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Xml.wasm",
        "name": "System.Runtime.Serialization.Xml.l5il8xug2q.wasm",
        "hash": "sha256-KVst+uiDxhw6ViV2UWLv12ORA4XvSut5CuvgPMgvMk8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.wasm",
        "name": "System.Runtime.Serialization.ptfn0t6f58.wasm",
        "hash": "sha256-3WM6gxgLHw5pAU9QPe+gFzWRe6N2y5PanULioAr43SA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.wasm",
        "name": "System.Runtime.y60wa55rmu.wasm",
        "hash": "sha256-BqkZldKFNF68WIcKm2I+kf9lynrYhi8Gl7+2Iu7apVg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.AccessControl.wasm",
        "name": "System.Security.AccessControl.6jmowol451.wasm",
        "hash": "sha256-Elgz3qFRKl9bi118J3OMNpONJycyKMHcUVIP0acuVAA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Claims.wasm",
        "name": "System.Security.Claims.f6h0ynhnqq.wasm",
        "hash": "sha256-Cbs5cxCcxKnvC3tuGuP8xGJPrk6Idpt+tI8fCQ1oKtE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.Algorithms.wasm",
        "name": "System.Security.Cryptography.Algorithms.ui1nzel19s.wasm",
        "hash": "sha256-dvK5Fnlt658ARWqMR7cd2bvI+p47YwWEXosEzxMgOc4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.Cng.wasm",
        "name": "System.Security.Cryptography.Cng.aza3x0m92g.wasm",
        "hash": "sha256-VruNgg2Tc+kOnFsELjYt8e8QJmjoLi+0Xx+mysxyc94=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.Csp.wasm",
        "name": "System.Security.Cryptography.Csp.areo37rrsw.wasm",
        "hash": "sha256-ti9M5U8/+cVnfO5JiTQNjPC81dySnKo47CKwe1aiqM8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.Encoding.wasm",
        "name": "System.Security.Cryptography.Encoding.ypsa0lnrqk.wasm",
        "hash": "sha256-5lO8boSIAqUgPhu19/sG1W1sW8vTfBSiZveuWTCKPXw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.OpenSsl.wasm",
        "name": "System.Security.Cryptography.OpenSsl.5xkxl3lhwc.wasm",
        "hash": "sha256-12YP73fa1TGGbkTTt5TYjsoapYWIlYgEB8MAVQwAhFc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.Primitives.wasm",
        "name": "System.Security.Cryptography.Primitives.qxhro0oe1a.wasm",
        "hash": "sha256-clSbBgJfTCLe9SFJhM/Ykt6jo8TIIr6R3csGLEZiC9k=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.X509Certificates.wasm",
        "name": "System.Security.Cryptography.X509Certificates.lt7cdctyyh.wasm",
        "hash": "sha256-md9Ek47Dp/E43B00my6jZdhGJQ3sgwZozXCyQ6hBR3E=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.h7yx0fd3xi.wasm",
        "hash": "sha256-bVefzBlf8JckQtvrLz2sALUKBX6Gofe+rU2tKTUGoY4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Principal.Windows.wasm",
        "name": "System.Security.Principal.Windows.0psgn5ia6k.wasm",
        "hash": "sha256-vL/tBO5jCHCviQ/JVhL9sgSOu4cWLh9S67U3iH05T2g=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Principal.wasm",
        "name": "System.Security.Principal.ydt4vqxhm0.wasm",
        "hash": "sha256-xuRrHbAwe9Mkc5UqeedUgDmd5fv6XLV3ACzsveCQltU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.SecureString.wasm",
        "name": "System.Security.SecureString.y2hz9ujhcu.wasm",
        "hash": "sha256-OpKjC/F/gmJlED9897NaIX5xIe41FWR+yTsEXJIIjCk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.wasm",
        "name": "System.Security.wc8sxx0sht.wasm",
        "hash": "sha256-sAFbN3AGQaGpW0JrnL00BR4gc23Ttkf1IuYZrYBlX5Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ServiceModel.Web.wasm",
        "name": "System.ServiceModel.Web.ux8fm6skek.wasm",
        "hash": "sha256-/rYArtKaOffubpolqfzebLVHX6xHsFe+PoGJuB4im9o=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ServiceProcess.wasm",
        "name": "System.ServiceProcess.7lnwimvgcm.wasm",
        "hash": "sha256-lWYW9KvcXOXcFI8lUtRyDm8udodWIY1fToeQzVPyt8k=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.CodePages.wasm",
        "name": "System.Text.Encoding.CodePages.4vc480rafd.wasm",
        "hash": "sha256-IFKoIL/sMn5QLfjsYrk9ydDLd5FwpCDQ3B38TFwpnMs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.Extensions.wasm",
        "name": "System.Text.Encoding.Extensions.ctaqu5d40l.wasm",
        "hash": "sha256-QJspb+BMlIkxyd/Bu6NOevsI6C1pqLHYoU8QAB9IJbQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.wasm",
        "name": "System.Text.Encoding.4z1oh3vuig.wasm",
        "hash": "sha256-ANMKIaj5/ta+AAl6Zco0DEdnb79/SC67q85XkgKzyQg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.6x34himjli.wasm",
        "hash": "sha256-2kWtqFCrGZkaN22gZcQ8rzKL6ebHcURdODAVXpd+iv8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.6zd6gvi8rh.wasm",
        "hash": "sha256-vmfnp5koVavHnZ3F0EFCtGh7GE+Q/CANcmSjhr/noH0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.mbvnf11utj.wasm",
        "hash": "sha256-rl4AXqXUO+iGJXYNWv02VkQECaNDcptziHhVx4d+kU8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.AccessControl.wasm",
        "name": "System.Threading.AccessControl.fjskpkmy59.wasm",
        "hash": "sha256-ezaNK9UyXmJRNZmDX1aKNF+fO8ZP05Lu6XASR05y+vU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Channels.wasm",
        "name": "System.Threading.Channels.27my8xd1fg.wasm",
        "hash": "sha256-3uDFHPCGGbs7vGBwSoZIyjHxYUCnFhDrBLe35a3wGAA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Overlapped.wasm",
        "name": "System.Threading.Overlapped.yr72b0n2ob.wasm",
        "hash": "sha256-3m42+RTScdZ7zLuFa48asuh9bHbpHJUx9/R2YwtmSAo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Tasks.Dataflow.wasm",
        "name": "System.Threading.Tasks.Dataflow.c7lxz1pq6l.wasm",
        "hash": "sha256-mKCYIxiXtEAGf6J302eoc0wueQclcosxdkgPyBqvPYM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Tasks.Extensions.wasm",
        "name": "System.Threading.Tasks.Extensions.k4r7fg94m3.wasm",
        "hash": "sha256-7DsdTVb+s1fGsTE5gBZXV86ppUSeLgQEurr19bNwx5c=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Tasks.Parallel.wasm",
        "name": "System.Threading.Tasks.Parallel.zmx0vk79oz.wasm",
        "hash": "sha256-S6ktPCt6+fVizbGy/qPf5dA7sIVjJpMIpu885ZYLrRU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Tasks.wasm",
        "name": "System.Threading.Tasks.t9y341q9tx.wasm",
        "hash": "sha256-vydTncUXMRnJ1czJhFTeg399uePVNmyX2ca2ZYiZJsw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Thread.wasm",
        "name": "System.Threading.Thread.0wblhz9vfn.wasm",
        "hash": "sha256-kGO86xjaWfTyq37eutgMqG9ojjv4tNDRvLK9uw2A9Co=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.ThreadPool.wasm",
        "name": "System.Threading.ThreadPool.kruoqo7wjw.wasm",
        "hash": "sha256-QCQABCYStx6R9RVziJWsfavMoYhK7p7xkzGQ+nT54Ik=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Timer.wasm",
        "name": "System.Threading.Timer.hwscdmm9zk.wasm",
        "hash": "sha256-UQI/y6zTfldQGo1w7C/RYQDbfDItngUAX87hLGinKsA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.l9q2iwglab.wasm",
        "hash": "sha256-h/zZyrrsU1aD3Df2WXoL2tGxQPLmyJtY6W4HpmyVm/k=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Transactions.Local.wasm",
        "name": "System.Transactions.Local.9dy8ng15fe.wasm",
        "hash": "sha256-A5lUr3N2EDSqLsxuo8Uqxbjmd2DNqUOS31nnCJURvok=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Transactions.wasm",
        "name": "System.Transactions.l1rdp5nq3n.wasm",
        "hash": "sha256-KaerzRY+XYh+Oh6VrpKmVt0RMW+tuimg1KR4FF86DBk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ValueTuple.wasm",
        "name": "System.ValueTuple.lre535359o.wasm",
        "hash": "sha256-/57MpDiGr0nk0XtMajEBzmlk6nSgTqYmONLhVs5CsBA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Web.HttpUtility.wasm",
        "name": "System.Web.HttpUtility.9g85329vp3.wasm",
        "hash": "sha256-CTUsIXgEo5AbWOhOJqzEM5oY/rRGvbI117CIZU93scA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Web.wasm",
        "name": "System.Web.nd2iqsg86z.wasm",
        "hash": "sha256-ddnZkRRCyqCXRYyuEIEQq+fdpFlThc0esyVH/trgnaw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Windows.wasm",
        "name": "System.Windows.llsot46zia.wasm",
        "hash": "sha256-yZM6MtehM2wUC3TAg3lq48dg7sCuK79ppq6xZKAdDYY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.Linq.wasm",
        "name": "System.Xml.Linq.s76jpp252v.wasm",
        "hash": "sha256-OMPLvTar3xBqV0UZMM/QUndYOlaZT2BEtNpjkURrsdo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.ReaderWriter.wasm",
        "name": "System.Xml.ReaderWriter.kty6mmit1x.wasm",
        "hash": "sha256-yEOEkIDkXBcgyndOMdFDHPuCEGFYD272w0G2+eE1t7Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.Serialization.wasm",
        "name": "System.Xml.Serialization.ehn0b1ijf1.wasm",
        "hash": "sha256-4uU1M1iEW7p0lHX20lSSoqouUNJuQpTgStPwIUCLoPo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XDocument.wasm",
        "name": "System.Xml.XDocument.h0e4l8zmfl.wasm",
        "hash": "sha256-8SSuxiBf+8QqKYsDK18Ej2sUgwWUwPbsd/l5OQJak2U=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XPath.XDocument.wasm",
        "name": "System.Xml.XPath.XDocument.p45jf1om0v.wasm",
        "hash": "sha256-R0xofLGZtBjDn1ziEDPDgw+OmeBK3sZBSgcvOMAX6ks=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XPath.wasm",
        "name": "System.Xml.XPath.axkb7f9x9j.wasm",
        "hash": "sha256-Uu6htNioVBqTKeewRzjVk7L+BFec23phj0mwTvxeke0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XmlDocument.wasm",
        "name": "System.Xml.XmlDocument.fe8fd06v7t.wasm",
        "hash": "sha256-RyU3pqhsVoY5uyqB/HGjSOQGCvyGxCDAe235Nj9NhH0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XmlSerializer.wasm",
        "name": "System.Xml.XmlSerializer.uqhmn47fl3.wasm",
        "hash": "sha256-qsU3kZbSrk34Y4rj8hTXuSft9sSeEEFQ8SfHg3v/7c0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.wasm",
        "name": "System.Xml.b2xidozh4u.wasm",
        "hash": "sha256-HYsIkp0tZKb9r83cNS0Ke33OUsj1hNZq3ILu6EOokBk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.wasm",
        "name": "System.jwqjyrx9jy.wasm",
        "hash": "sha256-DfPO0NQa8mrQzPZOIh66lpcUk8lK35uFC5oUQK4/ij8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "WindowsBase.wasm",
        "name": "WindowsBase.jtcih5371b.wasm",
        "hash": "sha256-mRmsZLDL58GprWiStOWjxTRzJl90MnHanYfFFs02rTM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "mscorlib.wasm",
        "name": "mscorlib.ijbj80osgl.wasm",
        "hash": "sha256-0rbIBeBloWDKRJBySpLgV7o3hu0F1sqVbFUzrUOngmU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "netstandard.wasm",
        "name": "netstandard.b5p9m010pl.wasm",
        "hash": "sha256-j81m9LImyMoNr4oPUbzKOOwQ5ZQhPa1PPz/D+PfHXOA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.DotNet.HotReload.WebAssembly.Browser.wasm",
        "name": "Microsoft.DotNet.HotReload.WebAssembly.Browser.t5e8feoi6r.wasm",
        "hash": "sha256-T58YCMAhs47CXjXDk87POCQRconSKfLWXoXp29jy1Lg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "RitelApp.wasm",
        "name": "RitelApp.6b4apdivub.wasm",
        "hash": "sha256-UiEFYKlXXLY0PQcMdiGmu48x3jvcOZMwYqUScub9Ggs=",
        "cache": "force-cache"
      }
    ],
    "libraryInitializers": [
      {
        "name": "_framework/Microsoft.DotNet.HotReload.WebAssembly.Browser.99zm1jdh75.lib.module.js"
      }
    ],
    "modulesAfterConfigLoaded": [
      {
        "name": "../_framework/Microsoft.DotNet.HotReload.WebAssembly.Browser.99zm1jdh75.lib.module.js"
      }
    ]
  },
  "debugLevel": -1,
  "globalizationMode": "invariant",
  "extensions": {
    "blazor": {}
  },
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "Microsoft.AspNetCore.Components.Routing.RegexConstraintSupport": false,
        "Microsoft.Extensions.DependencyInjection.VerifyOpenGenericServiceTrimmability": true,
        "System.ComponentModel.DefaultValueAttribute.IsSupported": false,
        "System.ComponentModel.Design.IDesignerHost.IsSupported": false,
        "System.ComponentModel.TypeConverter.EnableUnsafeBinaryFormatterInDesigntimeLicenseContextSerialization": false,
        "System.ComponentModel.TypeDescriptor.IsComObjectDescriptorSupported": false,
        "System.Data.DataSet.XmlSerializationIsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": false,
        "System.Diagnostics.Tracing.EventSource.IsSupported": false,
        "System.GC.Server": true,
        "System.Globalization.Invariant": true,
        "System.TimeZoneInfo.Invariant": true,
        "System.Globalization.PredefinedCulturesOnly": true,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": false,
        "System.Net.Http.WasmEnableStreamingResponse": true,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Resources.ResourceManager.AllowCustomResourceTypes": false,
        "System.Resources.UseSystemResourceKeys": true,
        "System.Runtime.CompilerServices.RuntimeFeature.IsDynamicCodeSupported": true,
        "System.Runtime.InteropServices.BuiltInComInterop.IsSupported": false,
        "System.Runtime.InteropServices.EnableConsumingManagedCodeFromNativeHosting": false,
        "System.Runtime.InteropServices.EnableCppCLIHostActivation": false,
        "System.Runtime.InteropServices.Marshalling.EnableGeneratedComInterfaceComImportInterop": false,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": false,
        "System.StartupHookProvider.IsSupported": false,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false,
        "System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault": true,
        "System.Threading.Thread.EnableAutoreleasePool": false,
        "Microsoft.AspNetCore.Components.Endpoints.NavigationManager.DisableThrowNavigationException": false,
        "System.Diagnostics.StackTrace.IsLineNumberSupported": false,
        "System.Runtime.CompilerServices.RuntimeFeature.IsMultithreadingSupported": false
      }
    }
  }
}/*json-end*/);export{mo as default,uo as dotnet,fo as exit};
