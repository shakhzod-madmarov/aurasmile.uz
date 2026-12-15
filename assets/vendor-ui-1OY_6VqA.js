import{e as I,r as R}from"./vendor-react-C9GUobvY.js";function Lt(t){var e,r,n="";if(typeof t=="string"||typeof t=="number")n+=t;else if(typeof t=="object")if(Array.isArray(t)){var s=t.length;for(e=0;e<s;e++)t[e]&&(r=Lt(t[e]))&&(n&&(n+=" "),n+=r)}else for(r in t)t[r]&&(n&&(n+=" "),n+=r);return n}function at(){for(var t,e,r=0,n="",s=arguments.length;r<s;r++)(t=arguments[r])&&(e=Lt(t))&&(n&&(n+=" "),n+=e);return n}const it=t=>typeof t=="number"&&!isNaN(t),et=t=>typeof t=="string",J=t=>typeof t=="function",Wt=t=>et(t)||it(t),ht=t=>et(t)||J(t)?t:null,Vt=(t,e)=>t===!1||it(t)&&t>0?t:e,vt=t=>R.isValidElement(t)||et(t)||J(t)||it(t);function Xt(t,e,r=300){let{scrollHeight:n,style:s}=t;requestAnimationFrame(()=>{s.minHeight="initial",s.height=n+"px",s.transition=`all ${r}ms`,requestAnimationFrame(()=>{s.height="0",s.padding="0",s.margin="0",setTimeout(e,r)})})}function qt({enter:t,exit:e,appendPosition:r=!1,collapse:n=!0,collapseDuration:s=300}){return function({children:c,position:i,preventExitTransition:x,done:v,nodeRef:w,isIn:M,playToast:A}){let D=r?`${t}--${i}`:t,F=r?`${e}--${i}`:e,j=R.useRef(0);return R.useLayoutEffect(()=>{let C=w.current,d=D.split(" "),E=l=>{l.target===w.current&&(A(),C.removeEventListener("animationend",E),C.removeEventListener("animationcancel",E),j.current===0&&l.type!=="animationcancel"&&C.classList.remove(...d))};C.classList.add(...d),C.addEventListener("animationend",E),C.addEventListener("animationcancel",E)},[]),R.useEffect(()=>{let C=w.current,d=()=>{C.removeEventListener("animationend",d),n?Xt(C,v,s):v()};M||(x?d():(j.current=1,C.className+=` ${F}`,C.addEventListener("animationend",d)))},[M]),I.createElement(I.Fragment,null,c)}}function Et(t,e){return{content:Pt(t.content,t.props),containerId:t.props.containerId,id:t.props.toastId,theme:t.props.theme,type:t.props.type,data:t.props.data||{},isLoading:t.props.isLoading,icon:t.props.icon,reason:t.removalReason,status:e}}function Pt(t,e,r=!1){return R.isValidElement(t)&&!et(t.type)?R.cloneElement(t,{closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:r}):J(t)?t({closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:r}):t}function Zt({closeToast:t,theme:e,ariaLabel:r="close"}){return I.createElement("button",{className:`Toastify__close-button Toastify__close-button--${e}`,type:"button",onClick:n=>{n.stopPropagation(),t(!0)},"aria-label":r},I.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},I.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}function Kt({delay:t,isRunning:e,closeToast:r,type:n="default",hide:s,className:c,controlledProgress:i,progress:x,rtl:v,isIn:w,theme:M}){let A=s||i&&x===0,D={animationDuration:`${t}ms`,animationPlayState:e?"running":"paused"};i&&(D.transform=`scaleX(${x})`);let F=at("Toastify__progress-bar",i?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${M}`,`Toastify__progress-bar--${n}`,{"Toastify__progress-bar--rtl":v}),j=J(c)?c({rtl:v,type:n,defaultClassName:F}):at(F,c),C={[i&&x>=1?"onTransitionEnd":"onAnimationEnd"]:i&&x<1?null:()=>{w&&r()}};return I.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":A},I.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${M} Toastify__progress-bar--${n}`}),I.createElement("div",{role:"progressbar","aria-hidden":A?"true":"false","aria-label":"notification timer","aria-valuenow":i?Math.round(x*100):void 0,"aria-valuemin":0,"aria-valuemax":100,className:j,style:D,...C}))}let Yt=1;const Ot=()=>`${Yt++}`;function Qt(t,e,r){let n=1,s=0,c=[],i=[],x=e,v=new Map,w=new Set,M=l=>(w.add(l),()=>w.delete(l)),A=()=>{i=Array.from(v.values()),w.forEach(l=>l())},D=({containerId:l,toastId:u,updateId:_})=>{let B=l?l!==t:t!==1,$=v.has(u)&&_==null;return B||$},F=(l,u)=>{v.forEach(_=>{var B;u!=null&&u!==_.props.toastId||(B=_.toggle)==null||B.call(_,l)})},j=l=>{var u,_;l.isActive&&((u=l.props)==null||(_=u.onClose)==null||_.call(u,l.removalReason),l.isActive=!1,r(Et(l,"removed")))},C=l=>{if(l==null)v.forEach(j);else{let u=v.get(l);u&&j(u)}A()},d=()=>{s-=c.length,c=[]},E=l=>{var u,_;let{toastId:B,updateId:$}=l.props,g=$==null;l.staleId&&v.delete(l.staleId),l.isActive=!0,v.set(B,l),A(),r(Et(l,g?"added":"updated")),g&&((u=(_=l.props).onOpen)==null||u.call(_))};return{id:t,props:x,observe:M,toggle:F,removeToast:C,toasts:v,clearQueue:d,buildToast:(l,u)=>{if(D(u))return;let{toastId:_,updateId:B,data:$,staleId:g,delay:S}=u,V=B==null;V&&s++;let K={...x,style:x.toastStyle,key:n++,...Object.fromEntries(Object.entries(u).filter(([ot,Q])=>Q!=null)),toastId:_,updateId:B,data:$,isIn:!1,className:ht(u.className||x.toastClassName),progressClassName:ht(u.progressClassName||x.progressClassName),autoClose:!u.isLoading&&Vt(u.autoClose,x.autoClose),closeToast(ot){let Q=v.get(_);Q&&(Q.removalReason=ot,C(_))},deleteToast(){v.get(_)!=null&&(v.delete(_),s--,s<0&&(s=0),c.length>0?E(c.shift()):A())}};K.closeButton=x.closeButton,u.closeButton===!1||vt(u.closeButton)?K.closeButton=u.closeButton:u.closeButton===!0&&(K.closeButton=!vt(x.closeButton)||x.closeButton);let X={content:l,props:K,staleId:g};x.limit&&x.limit>0&&s>x.limit&&V?c.push(X):it(S)?setTimeout(()=>{E(X)},S):E(X)},setProps(l){x=l},setToggle:(l,u)=>{let _=v.get(l);_&&(_.toggle=u)},isToastActive:l=>{var u;return(u=v.get(l))==null?void 0:u.isActive},getSnapshot:()=>i}}const H=new Map;let st=[];const _t=new Set,Gt=t=>_t.forEach(e=>e(t)),Rt=()=>H.size>0;function Jt(){st.forEach(t=>St(t.content,t.options)),st=[]}const ta=(t,{containerId:e})=>{var r;return(r=H.get(e||1))==null?void 0:r.toasts.get(t)};function At(t,e){var r;if(e)return!!((r=H.get(e))!=null&&r.isToastActive(t));let n=!1;return H.forEach(s=>{s.isToastActive(t)&&(n=!0)}),n}function aa(t){if(!Rt())st=st.filter(e=>t!=null&&e.options.toastId!==t);else if(t==null||Wt(t))H.forEach(e=>{e.removeToast(t)});else if(t&&("containerId"in t||"id"in t)){let e=H.get(t.containerId);e?e.removeToast(t.id):H.forEach(r=>{r.removeToast(t.id)})}}const ea=(t={})=>{H.forEach(e=>{e.props.limit&&(!t.containerId||e.id===t.containerId)&&e.clearQueue()})};function St(t,e){vt(t)&&(Rt()||st.push({content:t,options:e}),H.forEach(r=>{r.buildToast(t,e)}))}function oa(t){var e;(e=H.get(t.containerId||1))==null||e.setToggle(t.id,t.fn)}function It(t,e){H.forEach(r=>{e!=null&&e!=null&&e.containerId&&(e==null?void 0:e.containerId)!==r.id||r.toggle(t,e==null?void 0:e.id)})}function ra(t){let e=t.containerId||1;return{subscribe(r){let n=Qt(e,t,Gt);H.set(e,n);let s=n.observe(r);return Jt(),()=>{s(),H.delete(e)}},setProps(r){var n;(n=H.get(e))==null||n.setProps(r)},getSnapshot(){var r;return(r=H.get(e))==null?void 0:r.getSnapshot()}}}function na(t){return _t.add(t),()=>{_t.delete(t)}}function sa(t){return t&&(et(t.toastId)||it(t.toastId))?t.toastId:Ot()}function lt(t,e){return St(t,e),e.toastId}function yt(t,e){return{...e,type:e&&e.type||t,toastId:sa(e)}}function mt(t){return(e,r)=>lt(e,yt(t,r))}function L(t,e){return lt(t,yt("default",e))}L.loading=(t,e)=>lt(t,yt("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...e}));function ia(t,{pending:e,error:r,success:n},s){let c;e&&(c=et(e)?L.loading(e,s):L.loading(e.render,{...s,...e}));let i={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},x=(w,M,A)=>{if(M==null){L.dismiss(c);return}let D={type:w,...i,...s,data:A},F=et(M)?{render:M}:M;return c?L.update(c,{...D,...F}):L(F.render,{...D,...F}),A},v=J(t)?t():t;return v.then(w=>x("success",n,w)).catch(w=>x("error",r,w)),v}L.promise=ia,L.success=mt("success"),L.info=mt("info"),L.error=mt("error"),L.warning=mt("warning"),L.warn=L.warning,L.dark=(t,e)=>lt(t,yt("default",{theme:"dark",...e}));function la(t){aa(t)}L.dismiss=la,L.clearWaitingQueue=ea,L.isActive=At,L.update=(t,e={})=>{let r=ta(t,e);if(r){let{props:n,content:s}=r,c={delay:100,...n,...e,toastId:e.toastId||t,updateId:Ot()};c.toastId!==t&&(c.staleId=t);let i=c.render||s;delete c.render,lt(i,c)}},L.done=t=>{L.update(t,{progress:1})},L.onChange=na,L.play=t=>It(!0,t),L.pause=t=>It(!1,t);function ca(t){var e;let{subscribe:r,getSnapshot:n,setProps:s}=R.useRef(ra(t)).current;s(t);let c=(e=R.useSyncExternalStore(r,n,n))==null?void 0:e.slice();function i(x){if(!c)return[];let v=new Map;return t.newestOnTop&&c.reverse(),c.forEach(w=>{let{position:M}=w.props;v.has(M)||v.set(M,[]),v.get(M).push(w)}),Array.from(v,w=>x(w[0],w[1]))}return{getToastToRender:i,isToastActive:At,count:c==null?void 0:c.length}}function fa(t){let[e,r]=R.useState(!1),[n,s]=R.useState(!1),c=R.useRef(null),i=R.useRef({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:x,pauseOnHover:v,closeToast:w,onClick:M,closeOnClick:A}=t;oa({id:t.toastId,containerId:t.containerId,fn:r}),R.useEffect(()=>{if(t.pauseOnFocusLoss)return D(),()=>{F()}},[t.pauseOnFocusLoss]);function D(){document.hasFocus()||E(),window.addEventListener("focus",d),window.addEventListener("blur",E)}function F(){window.removeEventListener("focus",d),window.removeEventListener("blur",E)}function j(g){if(t.draggable===!0||t.draggable===g.pointerType){l();let S=c.current;i.canCloseOnClick=!0,i.canDrag=!0,S.style.transition="none",t.draggableDirection==="x"?(i.start=g.clientX,i.removalDistance=S.offsetWidth*(t.draggablePercent/100)):(i.start=g.clientY,i.removalDistance=S.offsetHeight*(t.draggablePercent===80?t.draggablePercent*1.5:t.draggablePercent)/100)}}function C(g){let{top:S,bottom:V,left:K,right:X}=c.current.getBoundingClientRect();g.pointerType==="mouse"&&t.pauseOnHover&&g.clientX>=K&&g.clientX<=X&&g.clientY>=S&&g.clientY<=V?E():d()}function d(){r(!0)}function E(){r(!1)}function l(){i.didMove=!1,document.addEventListener("pointermove",_),document.addEventListener("pointerup",B)}function u(){document.removeEventListener("pointermove",_),document.removeEventListener("pointerup",B)}function _(g){let S=c.current;if(i.canDrag&&S){i.didMove=!0,e&&E(),t.draggableDirection==="x"?i.delta=g.clientX-i.start:i.delta=g.clientY-i.start,i.start!==g.clientX&&(i.canCloseOnClick=!1);let V=t.draggableDirection==="x"?`${i.delta}px, var(--y)`:`0, calc(${i.delta}px + var(--y))`;S.style.transform=`translate3d(${V},0)`,S.style.opacity=`${1-Math.abs(i.delta/i.removalDistance)}`}}function B(){u();let g=c.current;if(i.canDrag&&i.didMove&&g){if(i.canDrag=!1,Math.abs(i.delta)>i.removalDistance){s(!0),t.closeToast(!0),t.collapseAll();return}g.style.transition="transform 0.2s, opacity 0.2s",g.style.removeProperty("transform"),g.style.removeProperty("opacity")}}let $={onPointerDown:j,onPointerUp:C};return x&&v&&($.onMouseEnter=E,t.stacked||($.onMouseLeave=d)),A&&($.onClick=g=>{M&&M(g),i.canCloseOnClick&&w(!0)}),{playToast:d,pauseToast:E,isRunning:e,preventExitTransition:n,toastRef:c,eventHandlers:$}}const zt=typeof window<"u"?R.useLayoutEffect:R.useEffect,pt=({theme:t,type:e,isLoading:r,...n})=>I.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:t==="colored"?"currentColor":`var(--toastify-icon-color-${e})`,...n});function da(t){return I.createElement(pt,t,I.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))}function ua(t){return I.createElement(pt,t,I.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))}function ma(t){return I.createElement(pt,t,I.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))}function ya(t){return I.createElement(pt,t,I.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))}function pa(){return I.createElement("div",{className:"Toastify__spinner"})}const bt={info:ua,warning:da,success:ma,error:ya,spinner:pa},ga=t=>t in bt;function ha({theme:t,type:e,isLoading:r,icon:n}){let s=null,c={theme:t,type:e};return n===!1||(J(n)?s=n({...c,isLoading:r}):R.isValidElement(n)?s=R.cloneElement(n,c):r?s=bt.spinner():ga(e)&&(s=bt[e](c))),s}const va=(t,e=!1)=>({enter:`Toastify--animate Toastify__${t}-enter`,exit:`Toastify--animate Toastify__${t}-exit`,appendPosition:e}),_a=({children:t,isIn:e,done:r,playToast:n})=>(R.useLayoutEffect(()=>{n()},[]),R.useEffect(()=>{e||r()},[e]),I.createElement(I.Fragment,null,t)),ba=qt(va("bounce",!0)),Ta=t=>{let{isRunning:e,preventExitTransition:r,toastRef:n,eventHandlers:s,playToast:c}=fa(t),{closeButton:i,children:x,autoClose:v,onClick:w,type:M,hideProgressBar:A,closeToast:D,transition:F,position:j,className:C,style:d,progressClassName:E,updateId:l,role:u,progress:_,rtl:B,toastId:$,deleteToast:g,isIn:S,isLoading:V,closeOnClick:K,theme:X,ariaLabel:ot}=t,Q=at("Toastify__toast",`Toastify__toast-theme--${X}`,`Toastify__toast--${M}`,{"Toastify__toast--rtl":B},{"Toastify__toast--close-on-click":K}),ct=J(C)?C({rtl:B,position:j,type:M,defaultClassName:Q}):at(Q,C),rt=ha(t),ft=F||_a,dt=!!_||!v,nt={closeToast:D,type:M,theme:X},ut=null;return i===!1||(ut=J(i)?i(nt):R.isValidElement(i)?R.cloneElement(i,nt):Zt(nt)),I.createElement(ft,{isIn:S,done:g,position:j,preventExitTransition:r,nodeRef:n,playToast:c},I.createElement("div",{id:$,tabIndex:0,onClick:w,"data-in":S,className:ct,...s,style:d,ref:n,...S&&{role:u,"aria-label":ot}},rt!=null&&I.createElement("div",{className:at("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!V})},rt),Pt(x,t,!e),ut,!t.customProgressBar&&I.createElement(Kt,{...l&&!dt?{key:`p-${l}`}:{},rtl:B,theme:X,delay:v,isRunning:e,isIn:S,closeToast:D,hide:A,type:M,className:E,controlledProgress:dt,progress:_||0})))},xa={position:"top-right",transition:ba,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:t=>t.altKey&&t.code==="KeyT"};function wa(t){let e={...xa,...t},r=t.stacked,[n,s]=R.useState(!0),c=R.useRef(null),{getToastToRender:i,isToastActive:x,count:v}=ca(e),{className:w,style:M,rtl:A,containerId:D,hotKeys:F}=e;function j(d){let E=at("Toastify__toast-container",`Toastify__toast-container--${d}`,{"Toastify__toast-container--rtl":A});return J(w)?w({position:d,rtl:A,defaultClassName:E}):at(E,ht(w))}function C(){r&&(s(!0),L.play())}return zt(()=>{if(r){var d;let E=c.current.querySelectorAll('[data-in="true"]'),l=(d=e.position)==null?void 0:d.includes("top"),u=0,_=0;Array.from(E).reverse().forEach((B,$)=>{let g=B;g.classList.add("Toastify__toast--stacked"),$>0&&(g.dataset.collapsed=`${n}`),g.dataset.pos||(g.dataset.pos=l?"top":"bot");let S=u*(n?.2:1)+(n?0:12*$),V=Math.max(.5,1-(n?_:0));g.style.setProperty("--y",`${l?S:S*-1}px`),g.style.setProperty("--g","12"),g.style.setProperty("--s",`${V}`),u+=g.offsetHeight,_+=.025})}},[n,v,r]),R.useEffect(()=>{function d(E){let l=c.current;if(F(E)){var u;l==null||(u=l.querySelector('[tabIndex="0"]'))==null||u.focus(),s(!1),L.pause()}E.key==="Escape"&&(document.activeElement===l||l!=null&&l.contains(document.activeElement))&&(s(!0),L.play())}return document.addEventListener("keydown",d),()=>{document.removeEventListener("keydown",d)}},[F]),I.createElement("section",{ref:c,className:"Toastify",id:D,onMouseEnter:()=>{r&&(s(!1),L.pause())},onMouseLeave:C,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":e["aria-label"]},i((d,E)=>{let l=E.length?{...M}:{...M,pointerEvents:"none"};return I.createElement("div",{tabIndex:-1,className:j(d),"data-stacked":r,style:l,key:`c-${d}`},E.map(({content:u,props:_})=>I.createElement(Ta,{..._,stacked:r,collapseAll:C,isIn:x(_.toastId,_.containerId),key:`t-${_.key}`},u)))}))}var ka=`:root {
  --toastify-color-light: #fff;
  --toastify-color-dark: #121212;
  --toastify-color-info: #3498db;
  --toastify-color-success: #07bc0c;
  --toastify-color-warning: #f1c40f;
  --toastify-color-error: hsl(6, 78%, 57%);
  --toastify-color-transparent: rgba(255, 255, 255, 0.7);

  --toastify-icon-color-info: var(--toastify-color-info);
  --toastify-icon-color-success: var(--toastify-color-success);
  --toastify-icon-color-warning: var(--toastify-color-warning);
  --toastify-icon-color-error: var(--toastify-color-error);

  --toastify-container-width: fit-content;
  --toastify-toast-width: 320px;
  --toastify-toast-offset: 16px;
  --toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));
  --toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));
  --toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));
  --toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));
  --toastify-toast-background: #fff;
  --toastify-toast-padding: 14px;
  --toastify-toast-min-height: 64px;
  --toastify-toast-max-height: 800px;
  --toastify-toast-bd-radius: 6px;
  --toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  --toastify-font-family: sans-serif;
  --toastify-z-index: 9999;
  --toastify-text-color-light: #757575;
  --toastify-text-color-dark: #fff;

  /* Used only for colored theme */
  --toastify-text-color-info: #fff;
  --toastify-text-color-success: #fff;
  --toastify-text-color-warning: #fff;
  --toastify-text-color-error: #fff;

  --toastify-spinner-color: #616161;
  --toastify-spinner-color-empty-area: #e0e0e0;
  --toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);
  --toastify-color-progress-dark: #bb86fc;
  --toastify-color-progress-info: var(--toastify-color-info);
  --toastify-color-progress-success: var(--toastify-color-success);
  --toastify-color-progress-warning: var(--toastify-color-warning);
  --toastify-color-progress-error: var(--toastify-color-error);
  /* used to control the opacity of the progress trail */
  --toastify-color-progress-bgo: 0.2;
}

.Toastify__toast-container {
  z-index: var(--toastify-z-index);
  -webkit-transform: translate3d(0, 0, var(--toastify-z-index));
  position: fixed;
  width: var(--toastify-container-width);
  box-sizing: border-box;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.Toastify__toast-container--top-left {
  top: var(--toastify-toast-top);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--top-center {
  top: var(--toastify-toast-top);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--top-right {
  top: var(--toastify-toast-top);
  right: var(--toastify-toast-right);
  align-items: end;
}
.Toastify__toast-container--bottom-left {
  bottom: var(--toastify-toast-bottom);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--bottom-center {
  bottom: var(--toastify-toast-bottom);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--bottom-right {
  bottom: var(--toastify-toast-bottom);
  right: var(--toastify-toast-right);
  align-items: end;
}

.Toastify__toast {
  --y: 0px;
  position: relative;
  touch-action: none;
  width: var(--toastify-toast-width);
  min-height: var(--toastify-toast-min-height);
  box-sizing: border-box;
  margin-bottom: 1rem;
  padding: var(--toastify-toast-padding);
  border-radius: var(--toastify-toast-bd-radius);
  box-shadow: var(--toastify-toast-shadow);
  max-height: var(--toastify-toast-max-height);
  font-family: var(--toastify-font-family);
  /* webkit only issue #791 */
  z-index: 0;
  /* inner swag */
  display: flex;
  flex: 1 auto;
  align-items: center;
  word-break: break-word;
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container {
    width: 100vw;
    left: env(safe-area-inset-left);
    margin: 0;
  }
  .Toastify__toast-container--top-left,
  .Toastify__toast-container--top-center,
  .Toastify__toast-container--top-right {
    top: env(safe-area-inset-top);
    transform: translateX(0);
  }
  .Toastify__toast-container--bottom-left,
  .Toastify__toast-container--bottom-center,
  .Toastify__toast-container--bottom-right {
    bottom: env(safe-area-inset-bottom);
    transform: translateX(0);
  }
  .Toastify__toast-container--rtl {
    right: env(safe-area-inset-right);
    left: initial;
  }
  .Toastify__toast {
    --toastify-toast-width: 100%;
    margin-bottom: 0;
    border-radius: 0;
  }
}

.Toastify__toast-container[data-stacked='true'] {
  width: var(--toastify-toast-width);
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container[data-stacked='true'] {
    width: 100vw;
  }
}

.Toastify__toast--stacked {
  position: absolute;
  width: 100%;
  transform: translate3d(0, var(--y), 0) scale(var(--s));
  transition: transform 0.3s;
}

.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,
.Toastify__toast--stacked[data-collapsed] .Toastify__close-button {
  transition: opacity 0.1s;
}

.Toastify__toast--stacked[data-collapsed='false'] {
  overflow: visible;
}

.Toastify__toast--stacked[data-collapsed='true']:not(:last-child) > * {
  opacity: 0;
}

.Toastify__toast--stacked:after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: calc(var(--g) * 1px);
  bottom: 100%;
}

.Toastify__toast--stacked[data-pos='top'] {
  top: 0;
}

.Toastify__toast--stacked[data-pos='bot'] {
  bottom: 0;
}

.Toastify__toast--stacked[data-pos='bot'].Toastify__toast--stacked:before {
  transform-origin: top;
}

.Toastify__toast--stacked[data-pos='top'].Toastify__toast--stacked:before {
  transform-origin: bottom;
}

.Toastify__toast--stacked:before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 100%;
  transform: scaleY(3);
  z-index: -1;
}

.Toastify__toast--rtl {
  direction: rtl;
}

.Toastify__toast--close-on-click {
  cursor: pointer;
}

.Toastify__toast-icon {
  margin-inline-end: 10px;
  width: 22px;
  flex-shrink: 0;
  display: flex;
}

.Toastify--animate {
  animation-fill-mode: both;
  animation-duration: 0.5s;
}

.Toastify--animate-icon {
  animation-fill-mode: both;
  animation-duration: 0.3s;
}

.Toastify__toast-theme--dark {
  background: var(--toastify-color-dark);
  color: var(--toastify-text-color-dark);
}

.Toastify__toast-theme--light {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--auto {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--default {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--info {
  color: var(--toastify-text-color-info);
  background: var(--toastify-color-info);
}

.Toastify__toast-theme--colored.Toastify__toast--success {
  color: var(--toastify-text-color-success);
  background: var(--toastify-color-success);
}

.Toastify__toast-theme--colored.Toastify__toast--warning {
  color: var(--toastify-text-color-warning);
  background: var(--toastify-color-warning);
}

.Toastify__toast-theme--colored.Toastify__toast--error {
  color: var(--toastify-text-color-error);
  background: var(--toastify-color-error);
}

.Toastify__progress-bar-theme--light {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar-theme--dark {
  background: var(--toastify-color-progress-dark);
}

.Toastify__progress-bar-theme--auto {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar--info {
  background: var(--toastify-color-progress-info);
}

.Toastify__progress-bar--success {
  background: var(--toastify-color-progress-success);
}

.Toastify__progress-bar--warning {
  background: var(--toastify-color-progress-warning);
}

.Toastify__progress-bar--error {
  background: var(--toastify-color-progress-error);
}

.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error {
  background: var(--toastify-color-transparent);
}

.Toastify__close-button {
  color: #fff;
  position: absolute;
  top: 6px;
  right: 6px;
  background: transparent;
  outline: none;
  border: none;
  padding: 0;
  cursor: pointer;
  opacity: 0.7;
  transition: 0.3s ease;
  z-index: 1;
}

.Toastify__toast--rtl .Toastify__close-button {
  left: 6px;
  right: unset;
}

.Toastify__close-button--light {
  color: #000;
  opacity: 0.3;
}

.Toastify__close-button--auto {
  color: #000;
  opacity: 0.3;
}

@media (prefers-color-scheme: dark) {
  .Toastify__toast-theme--auto {
    background: var(--toastify-color-dark);
    color: var(--toastify-text-color-dark);
  }

  .Toastify__progress-bar-theme--auto {
    background: var(--toastify-color-progress-dark);
  }

  .Toastify__close-button--auto {
    color: #fff;
    opacity: 0.7;
  }
}

.Toastify__close-button > svg {
  fill: currentColor;
  height: 16px;
  width: 14px;
}

.Toastify__close-button:hover,
.Toastify__close-button:focus {
  opacity: 1;
}

@keyframes Toastify__trackProgress {
  0% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(0);
  }
}

.Toastify__progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  opacity: 0.7;
  transform-origin: left;
}

.Toastify__progress-bar--animated {
  animation: Toastify__trackProgress linear 1 forwards;
}

.Toastify__progress-bar--controlled {
  transition: transform 0.2s;
}

.Toastify__progress-bar--rtl {
  right: 0;
  left: initial;
  transform-origin: right;
  border-bottom-left-radius: initial;
}

.Toastify__progress-bar--wrp {
  position: absolute;
  overflow: hidden;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 5px;
  border-bottom-left-radius: var(--toastify-toast-bd-radius);
  border-bottom-right-radius: var(--toastify-toast-bd-radius);
}

.Toastify__progress-bar--wrp[data-hidden='true'] {
  opacity: 0;
}

.Toastify__progress-bar--bg {
  opacity: var(--toastify-color-progress-bgo);
  width: 100%;
  height: 100%;
}

.Toastify__spinner {
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: var(--toastify-spinner-color-empty-area);
  border-right-color: var(--toastify-spinner-color);
  animation: Toastify__spin 0.65s linear infinite;
}

@keyframes Toastify__bounceInRight {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0);
  }
  75% {
    transform: translate3d(10px, 0, 0);
  }
  90% {
    transform: translate3d(-5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutRight {
  20% {
    opacity: 1;
    transform: translate3d(-20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInLeft {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0);
  }
  75% {
    transform: translate3d(-10px, 0, 0);
  }
  90% {
    transform: translate3d(5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutLeft {
  20% {
    opacity: 1;
    transform: translate3d(20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(-2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInUp {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0);
  }
  75% {
    transform: translate3d(0, 10px, 0);
  }
  90% {
    transform: translate3d(0, -5px, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

@keyframes Toastify__bounceOutUp {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
}

@keyframes Toastify__bounceInDown {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0);
  }
  75% {
    transform: translate3d(0, -10px, 0);
  }
  90% {
    transform: translate3d(0, 5px, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutDown {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
}

.Toastify__bounce-enter--top-left,
.Toastify__bounce-enter--bottom-left {
  animation-name: Toastify__bounceInLeft;
}

.Toastify__bounce-enter--top-right,
.Toastify__bounce-enter--bottom-right {
  animation-name: Toastify__bounceInRight;
}

.Toastify__bounce-enter--top-center {
  animation-name: Toastify__bounceInDown;
}

.Toastify__bounce-enter--bottom-center {
  animation-name: Toastify__bounceInUp;
}

.Toastify__bounce-exit--top-left,
.Toastify__bounce-exit--bottom-left {
  animation-name: Toastify__bounceOutLeft;
}

.Toastify__bounce-exit--top-right,
.Toastify__bounce-exit--bottom-right {
  animation-name: Toastify__bounceOutRight;
}

.Toastify__bounce-exit--top-center {
  animation-name: Toastify__bounceOutUp;
}

.Toastify__bounce-exit--bottom-center {
  animation-name: Toastify__bounceOutDown;
}

@keyframes Toastify__zoomIn {
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
  50% {
    opacity: 1;
  }
}

@keyframes Toastify__zoomOut {
  from {
    opacity: 1;
  }
  50% {
    opacity: 0;
    transform: translate3d(0, var(--y), 0) scale3d(0.3, 0.3, 0.3);
  }
  to {
    opacity: 0;
  }
}

.Toastify__zoom-enter {
  animation-name: Toastify__zoomIn;
}

.Toastify__zoom-exit {
  animation-name: Toastify__zoomOut;
}

@keyframes Toastify__flipIn {
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }
  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }
  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }
  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }
  to {
    transform: perspective(400px);
  }
}

@keyframes Toastify__flipOut {
  from {
    transform: translate3d(0, var(--y), 0) perspective(400px);
  }
  30% {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }
  to {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
}

.Toastify__flip-enter {
  animation-name: Toastify__flipIn;
}

.Toastify__flip-exit {
  animation-name: Toastify__flipOut;
}

@keyframes Toastify__slideInRight {
  from {
    transform: translate3d(110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInLeft {
  from {
    transform: translate3d(-110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInUp {
  from {
    transform: translate3d(0, 110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInDown {
  from {
    transform: translate3d(0, -110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideOutRight {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutLeft {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(-110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutDown {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, 500px, 0);
  }
}

@keyframes Toastify__slideOutUp {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, -500px, 0);
  }
}

.Toastify__slide-enter--top-left,
.Toastify__slide-enter--bottom-left {
  animation-name: Toastify__slideInLeft;
}

.Toastify__slide-enter--top-right,
.Toastify__slide-enter--bottom-right {
  animation-name: Toastify__slideInRight;
}

.Toastify__slide-enter--top-center {
  animation-name: Toastify__slideInDown;
}

.Toastify__slide-enter--bottom-center {
  animation-name: Toastify__slideInUp;
}

.Toastify__slide-exit--top-left,
.Toastify__slide-exit--bottom-left {
  animation-name: Toastify__slideOutLeft;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-right,
.Toastify__slide-exit--bottom-right {
  animation-name: Toastify__slideOutRight;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-center {
  animation-name: Toastify__slideOutUp;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--bottom-center {
  animation-name: Toastify__slideOutDown;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

@keyframes Toastify__spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
`;const Ct=new Map,Ma=(t,e,r=!1)=>{zt(()=>{if(typeof document>"u")return;let n=document,s=Ct.get(n);if(s){e&&s.setAttribute("nonce",e);return}let c=n.createElement("style");c.textContent=t,e&&c.setAttribute("nonce",e),r?n.head.appendChild(c):n.head.prepend(c),Ct.set(n,c)},[e])};function Ia(t){return Ma(ka,t.nonce,t.appendStyleSheet),I.createElement(wa,t)}var Tt={};(function t(e,r,n,s){var c=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),i=typeof Path2D=="function"&&typeof DOMMatrix=="function",x=(function(){if(!e.OffscreenCanvas)return!1;try{var o=new OffscreenCanvas(1,1),a=o.getContext("2d");a.fillRect(0,0,1,1);var f=o.transferToImageBitmap();a.createPattern(f,"no-repeat")}catch{return!1}return!0})();function v(){}function w(o){var a=r.exports.Promise,f=a!==void 0?a:e.Promise;return typeof f=="function"?new f(o):(o(v,v),null)}var M=(function(o,a){return{transform:function(f){if(o)return f;if(a.has(f))return a.get(f);var y=new OffscreenCanvas(f.width,f.height),p=y.getContext("2d");return p.drawImage(f,0,0),a.set(f,y),y},clear:function(){a.clear()}}})(x,new Map),A=(function(){var o=Math.floor(16.666666666666668),a,f,y={},p=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(a=function(h){var b=Math.random();return y[b]=requestAnimationFrame(function m(T){p===T||p+o-1<T?(p=T,delete y[b],h()):y[b]=requestAnimationFrame(m)}),b},f=function(h){y[h]&&cancelAnimationFrame(y[h])}):(a=function(h){return setTimeout(h,o)},f=function(h){return clearTimeout(h)}),{frame:a,cancel:f}})(),D=(function(){var o,a,f={};function y(p){function h(b,m){p.postMessage({options:b||{},callback:m})}p.init=function(m){var T=m.transferControlToOffscreen();p.postMessage({canvas:T},[T])},p.fire=function(m,T,P){if(a)return h(m,null),a;var z=Math.random().toString(36).slice(2);return a=w(function(O){function N(U){U.data.callback===z&&(delete f[z],p.removeEventListener("message",N),a=null,M.clear(),P(),O())}p.addEventListener("message",N),h(m,z),f[z]=N.bind(null,{data:{callback:z}})}),a},p.reset=function(){p.postMessage({reset:!0});for(var m in f)f[m](),delete f[m]}}return function(){if(o)return o;if(!n&&c){var p=["var CONFETTI, SIZE = {}, module = {};","("+t.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{o=new Worker(URL.createObjectURL(new Blob([p])))}catch(h){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",h),null}y(o)}return o}})(),F={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function j(o,a){return a?a(o):o}function C(o){return o!=null}function d(o,a,f){return j(o&&C(o[a])?o[a]:F[a],f)}function E(o){return o<0?0:Math.floor(o)}function l(o,a){return Math.floor(Math.random()*(a-o))+o}function u(o){return parseInt(o,16)}function _(o){return o.map(B)}function B(o){var a=String(o).replace(/[^0-9a-f]/gi,"");return a.length<6&&(a=a[0]+a[0]+a[1]+a[1]+a[2]+a[2]),{r:u(a.substring(0,2)),g:u(a.substring(2,4)),b:u(a.substring(4,6))}}function $(o){var a=d(o,"origin",Object);return a.x=d(a,"x",Number),a.y=d(a,"y",Number),a}function g(o){o.width=document.documentElement.clientWidth,o.height=document.documentElement.clientHeight}function S(o){var a=o.getBoundingClientRect();o.width=a.width,o.height=a.height}function V(o){var a=document.createElement("canvas");return a.style.position="fixed",a.style.top="0px",a.style.left="0px",a.style.pointerEvents="none",a.style.zIndex=o,a}function K(o,a,f,y,p,h,b,m,T){o.save(),o.translate(a,f),o.rotate(h),o.scale(y,p),o.arc(0,0,1,b,m,T),o.restore()}function X(o){var a=o.angle*(Math.PI/180),f=o.spread*(Math.PI/180);return{x:o.x,y:o.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:o.startVelocity*.5+Math.random()*o.startVelocity,angle2D:-a+(.5*f-Math.random()*f),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:o.color,shape:o.shape,tick:0,totalTicks:o.ticks,decay:o.decay,drift:o.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:o.gravity*3,ovalScalar:.6,scalar:o.scalar,flat:o.flat}}function ot(o,a){a.x+=Math.cos(a.angle2D)*a.velocity+a.drift,a.y+=Math.sin(a.angle2D)*a.velocity+a.gravity,a.velocity*=a.decay,a.flat?(a.wobble=0,a.wobbleX=a.x+10*a.scalar,a.wobbleY=a.y+10*a.scalar,a.tiltSin=0,a.tiltCos=0,a.random=1):(a.wobble+=a.wobbleSpeed,a.wobbleX=a.x+10*a.scalar*Math.cos(a.wobble),a.wobbleY=a.y+10*a.scalar*Math.sin(a.wobble),a.tiltAngle+=.1,a.tiltSin=Math.sin(a.tiltAngle),a.tiltCos=Math.cos(a.tiltAngle),a.random=Math.random()+2);var f=a.tick++/a.totalTicks,y=a.x+a.random*a.tiltCos,p=a.y+a.random*a.tiltSin,h=a.wobbleX+a.random*a.tiltCos,b=a.wobbleY+a.random*a.tiltSin;if(o.fillStyle="rgba("+a.color.r+", "+a.color.g+", "+a.color.b+", "+(1-f)+")",o.beginPath(),i&&a.shape.type==="path"&&typeof a.shape.path=="string"&&Array.isArray(a.shape.matrix))o.fill(dt(a.shape.path,a.shape.matrix,a.x,a.y,Math.abs(h-y)*.1,Math.abs(b-p)*.1,Math.PI/10*a.wobble));else if(a.shape.type==="bitmap"){var m=Math.PI/10*a.wobble,T=Math.abs(h-y)*.1,P=Math.abs(b-p)*.1,z=a.shape.bitmap.width*a.scalar,O=a.shape.bitmap.height*a.scalar,N=new DOMMatrix([Math.cos(m)*T,Math.sin(m)*T,-Math.sin(m)*P,Math.cos(m)*P,a.x,a.y]);N.multiplySelf(new DOMMatrix(a.shape.matrix));var U=o.createPattern(M.transform(a.shape.bitmap),"no-repeat");U.setTransform(N),o.globalAlpha=1-f,o.fillStyle=U,o.fillRect(a.x-z/2,a.y-O/2,z,O),o.globalAlpha=1}else if(a.shape==="circle")o.ellipse?o.ellipse(a.x,a.y,Math.abs(h-y)*a.ovalScalar,Math.abs(b-p)*a.ovalScalar,Math.PI/10*a.wobble,0,2*Math.PI):K(o,a.x,a.y,Math.abs(h-y)*a.ovalScalar,Math.abs(b-p)*a.ovalScalar,Math.PI/10*a.wobble,0,2*Math.PI);else if(a.shape==="star")for(var k=Math.PI/2*3,W=4*a.scalar,q=8*a.scalar,Z=a.x,G=a.y,tt=5,Y=Math.PI/tt;tt--;)Z=a.x+Math.cos(k)*q,G=a.y+Math.sin(k)*q,o.lineTo(Z,G),k+=Y,Z=a.x+Math.cos(k)*W,G=a.y+Math.sin(k)*W,o.lineTo(Z,G),k+=Y;else o.moveTo(Math.floor(a.x),Math.floor(a.y)),o.lineTo(Math.floor(a.wobbleX),Math.floor(p)),o.lineTo(Math.floor(h),Math.floor(b)),o.lineTo(Math.floor(y),Math.floor(a.wobbleY));return o.closePath(),o.fill(),a.tick<a.totalTicks}function Q(o,a,f,y,p){var h=a.slice(),b=o.getContext("2d"),m,T,P=w(function(z){function O(){m=T=null,b.clearRect(0,0,y.width,y.height),M.clear(),p(),z()}function N(){n&&!(y.width===s.width&&y.height===s.height)&&(y.width=o.width=s.width,y.height=o.height=s.height),!y.width&&!y.height&&(f(o),y.width=o.width,y.height=o.height),b.clearRect(0,0,y.width,y.height),h=h.filter(function(U){return ot(b,U)}),h.length?m=A.frame(N):O()}m=A.frame(N),T=O});return{addFettis:function(z){return h=h.concat(z),P},canvas:o,promise:P,reset:function(){m&&A.cancel(m),T&&T()}}}function ct(o,a){var f=!o,y=!!d(a||{},"resize"),p=!1,h=d(a,"disableForReducedMotion",Boolean),b=c&&!!d(a||{},"useWorker"),m=b?D():null,T=f?g:S,P=o&&m?!!o.__confetti_initialized:!1,z=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,O;function N(k,W,q){for(var Z=d(k,"particleCount",E),G=d(k,"angle",Number),tt=d(k,"spread",Number),Y=d(k,"startVelocity",Number),Nt=d(k,"decay",Number),Bt=d(k,"gravity",Number),Ft=d(k,"drift",Number),xt=d(k,"colors",_),Dt=d(k,"ticks",Number),wt=d(k,"shapes"),$t=d(k,"scalar"),Ut=!!d(k,"flat"),kt=$(k),Mt=Z,gt=[],jt=o.width*kt.x,Ht=o.height*kt.y;Mt--;)gt.push(X({x:jt,y:Ht,angle:G,spread:tt,startVelocity:Y,color:xt[Mt%xt.length],shape:wt[l(0,wt.length)],ticks:Dt,decay:Nt,gravity:Bt,drift:Ft,scalar:$t,flat:Ut}));return O?O.addFettis(gt):(O=Q(o,gt,T,W,q),O.promise)}function U(k){var W=h||d(k,"disableForReducedMotion",Boolean),q=d(k,"zIndex",Number);if(W&&z)return w(function(Y){Y()});f&&O?o=O.canvas:f&&!o&&(o=V(q),document.body.appendChild(o)),y&&!P&&T(o);var Z={width:o.width,height:o.height};m&&!P&&m.init(o),P=!0,m&&(o.__confetti_initialized=!0);function G(){if(m){var Y={getBoundingClientRect:function(){if(!f)return o.getBoundingClientRect()}};T(Y),m.postMessage({resize:{width:Y.width,height:Y.height}});return}Z.width=Z.height=null}function tt(){O=null,y&&(p=!1,e.removeEventListener("resize",G)),f&&o&&(document.body.contains(o)&&document.body.removeChild(o),o=null,P=!1)}return y&&!p&&(p=!0,e.addEventListener("resize",G,!1)),m?m.fire(k,Z,tt):N(k,Z,tt)}return U.reset=function(){m&&m.reset(),O&&O.reset()},U}var rt;function ft(){return rt||(rt=ct(null,{useWorker:!0,resize:!0})),rt}function dt(o,a,f,y,p,h,b){var m=new Path2D(o),T=new Path2D;T.addPath(m,new DOMMatrix(a));var P=new Path2D;return P.addPath(T,new DOMMatrix([Math.cos(b)*p,Math.sin(b)*p,-Math.sin(b)*h,Math.cos(b)*h,f,y])),P}function nt(o){if(!i)throw new Error("path confetti are not supported in this browser");var a,f;typeof o=="string"?a=o:(a=o.path,f=o.matrix);var y=new Path2D(a),p=document.createElement("canvas"),h=p.getContext("2d");if(!f){for(var b=1e3,m=b,T=b,P=0,z=0,O,N,U=0;U<b;U+=2)for(var k=0;k<b;k+=2)h.isPointInPath(y,U,k,"nonzero")&&(m=Math.min(m,U),T=Math.min(T,k),P=Math.max(P,U),z=Math.max(z,k));O=P-m,N=z-T;var W=10,q=Math.min(W/O,W/N);f=[q,0,0,q,-Math.round(O/2+m)*q,-Math.round(N/2+T)*q]}return{type:"path",path:a,matrix:f}}function ut(o){var a,f=1,y="#000000",p='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof o=="string"?a=o:(a=o.text,f="scalar"in o?o.scalar:f,p="fontFamily"in o?o.fontFamily:p,y="color"in o?o.color:y);var h=10*f,b=""+h+"px "+p,m=new OffscreenCanvas(h,h),T=m.getContext("2d");T.font=b;var P=T.measureText(a),z=Math.ceil(P.actualBoundingBoxRight+P.actualBoundingBoxLeft),O=Math.ceil(P.actualBoundingBoxAscent+P.actualBoundingBoxDescent),N=2,U=P.actualBoundingBoxLeft+N,k=P.actualBoundingBoxAscent+N;z+=N+N,O+=N+N,m=new OffscreenCanvas(z,O),T=m.getContext("2d"),T.font=b,T.fillStyle=y,T.fillText(a,U,k);var W=1/f;return{type:"bitmap",bitmap:m.transferToImageBitmap(),matrix:[W,0,0,W,-z*W/2,-O*W/2]}}r.exports=function(){return ft().apply(this,arguments)},r.exports.reset=function(){ft().reset()},r.exports.create=ct,r.exports.shapeFromPath=nt,r.exports.shapeFromText=ut})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),Tt,!1);const Ca=Tt.exports;Tt.exports.create;export{L as W,Ia as _,Ca as c};
