import{e as C,r as R}from"./vendor-react-CVcGDWJn.js";function Ot(t){var a,r,n="";if(typeof t=="string"||typeof t=="number")n+=t;else if(typeof t=="object")if(Array.isArray(t)){var s=t.length;for(a=0;a<s;a++)t[a]&&(r=Ot(t[a]))&&(n&&(n+=" "),n+=r)}else for(r in t)t[r]&&(n&&(n+=" "),n+=r);return n}function et(){for(var t,a,r=0,n="",s=arguments.length;r<s;r++)(t=arguments[r])&&(a=Ot(t))&&(n&&(n+=" "),n+=a);return n}const it=t=>typeof t=="number"&&!isNaN(t),at=t=>typeof t=="string",J=t=>typeof t=="function",Zt=t=>at(t)||it(t),bt=t=>at(t)||J(t)?t:null,Kt=(t,a)=>t===!1||it(t)&&t>0?t:a,Tt=t=>R.isValidElement(t)||at(t)||J(t)||it(t);function Rt(t,a,r=300){let{scrollHeight:n,style:s}=t;requestAnimationFrame(()=>{s.minHeight="initial",s.height=n+"px",s.transition=`all ${r}ms`,requestAnimationFrame(()=>{s.height="0",s.padding="0",s.margin="0",setTimeout(a,r)})})}function lt({enter:t,exit:a,appendPosition:r=!1,collapse:n=!0,collapseDuration:s=300}){return function({children:c,position:i,preventExitTransition:x,done:v,nodeRef:w,isIn:M,playToast:S}){let D=r?`${t}--${i}`:t,F=r?`${a}--${i}`:a,j=R.useRef(0);return R.useLayoutEffect(()=>{let L=w.current,d=D.split(" "),E=l=>{l.target===w.current&&(S(),L.removeEventListener("animationend",E),L.removeEventListener("animationcancel",E),j.current===0&&l.type!=="animationcancel"&&L.classList.remove(...d))};L.classList.add(...d),L.addEventListener("animationend",E),L.addEventListener("animationcancel",E)},[]),R.useEffect(()=>{let L=w.current,d=()=>{L.removeEventListener("animationend",d),n?Rt(L,v,s):v()};M||(x?d():(j.current=1,L.className+=` ${F}`,L.addEventListener("animationend",d)))},[M]),C.createElement(C.Fragment,null,c)}}function Ct(t,a){return{content:St(t.content,t.props),containerId:t.props.containerId,id:t.props.toastId,theme:t.props.theme,type:t.props.type,data:t.props.data||{},isLoading:t.props.isLoading,icon:t.props.icon,reason:t.removalReason,status:a}}function St(t,a,r=!1){return R.isValidElement(t)&&!at(t.type)?R.cloneElement(t,{closeToast:a.closeToast,toastProps:a,data:a.data,isPaused:r}):J(t)?t({closeToast:a.closeToast,toastProps:a,data:a.data,isPaused:r}):t}function Yt({closeToast:t,theme:a,ariaLabel:r="close"}){return C.createElement("button",{className:`Toastify__close-button Toastify__close-button--${a}`,type:"button",onClick:n=>{n.stopPropagation(),t(!0)},"aria-label":r},C.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},C.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}function Qt({delay:t,isRunning:a,closeToast:r,type:n="default",hide:s,className:c,controlledProgress:i,progress:x,rtl:v,isIn:w,theme:M}){let S=s||i&&x===0,D={animationDuration:`${t}ms`,animationPlayState:a?"running":"paused"};i&&(D.transform=`scaleX(${x})`);let F=et("Toastify__progress-bar",i?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${M}`,`Toastify__progress-bar--${n}`,{"Toastify__progress-bar--rtl":v}),j=J(c)?c({rtl:v,type:n,defaultClassName:F}):et(F,c),L={[i&&x>=1?"onTransitionEnd":"onAnimationEnd"]:i&&x<1?null:()=>{w&&r()}};return C.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":S},C.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${M} Toastify__progress-bar--${n}`}),C.createElement("div",{role:"progressbar","aria-hidden":S?"true":"false","aria-label":"notification timer","aria-valuenow":i?Math.round(x*100):void 0,"aria-valuemin":0,"aria-valuemax":100,className:j,style:D,...L}))}let Gt=1;const zt=()=>`${Gt++}`;function Jt(t,a,r){let n=1,s=0,c=[],i=[],x=a,v=new Map,w=new Set,M=l=>(w.add(l),()=>w.delete(l)),S=()=>{i=Array.from(v.values()),w.forEach(l=>l())},D=({containerId:l,toastId:u,updateId:_})=>{let B=l?l!==t:t!==1,$=v.has(u)&&_==null;return B||$},F=(l,u)=>{v.forEach(_=>{var B;u!=null&&u!==_.props.toastId||(B=_.toggle)==null||B.call(_,l)})},j=l=>{var u,_;l.isActive&&((u=l.props)==null||(_=u.onClose)==null||_.call(u,l.removalReason),l.isActive=!1,r(Ct(l,"removed")))},L=l=>{if(l==null)v.forEach(j);else{let u=v.get(l);u&&j(u)}S()},d=()=>{s-=c.length,c=[]},E=l=>{var u,_;let{toastId:B,updateId:$}=l.props,g=$==null;l.staleId&&v.delete(l.staleId),l.isActive=!0,v.set(B,l),S(),r(Ct(l,g?"added":"updated")),g&&((u=(_=l.props).onOpen)==null||u.call(_))};return{id:t,props:x,observe:M,toggle:F,removeToast:L,toasts:v,clearQueue:d,buildToast:(l,u)=>{if(D(u))return;let{toastId:_,updateId:B,data:$,staleId:g,delay:z}=u,V=B==null;V&&s++;let K={...x,style:x.toastStyle,key:n++,...Object.fromEntries(Object.entries(u).filter(([ot,Q])=>Q!=null)),toastId:_,updateId:B,data:$,isIn:!1,className:bt(u.className||x.toastClassName),progressClassName:bt(u.progressClassName||x.progressClassName),autoClose:!u.isLoading&&Kt(u.autoClose,x.autoClose),closeToast(ot){let Q=v.get(_);Q&&(Q.removalReason=ot,L(_))},deleteToast(){v.get(_)!=null&&(v.delete(_),s--,s<0&&(s=0),c.length>0?E(c.shift()):S())}};K.closeButton=x.closeButton,u.closeButton===!1||Tt(u.closeButton)?K.closeButton=u.closeButton:u.closeButton===!0&&(K.closeButton=!Tt(x.closeButton)||x.closeButton);let X={content:l,props:K,staleId:g};x.limit&&x.limit>0&&s>x.limit&&V?c.push(X):it(z)?setTimeout(()=>{E(X)},z):E(X)},setProps(l){x=l},setToggle:(l,u)=>{let _=v.get(l);_&&(_.toggle=u)},isToastActive:l=>{var u;return(u=v.get(l))==null?void 0:u.isActive},getSnapshot:()=>i}}const H=new Map;let st=[];const xt=new Set,te=t=>xt.forEach(a=>a(t)),At=()=>H.size>0;function ee(){st.forEach(t=>Bt(t.content,t.options)),st=[]}const ae=(t,{containerId:a})=>{var r;return(r=H.get(a||1))==null?void 0:r.toasts.get(t)};function Nt(t,a){var r;if(a)return!!((r=H.get(a))!=null&&r.isToastActive(t));let n=!1;return H.forEach(s=>{s.isToastActive(t)&&(n=!0)}),n}function oe(t){if(!At())st=st.filter(a=>t!=null&&a.options.toastId!==t);else if(t==null||Zt(t))H.forEach(a=>{a.removeToast(t)});else if(t&&("containerId"in t||"id"in t)){let a=H.get(t.containerId);a?a.removeToast(t.id):H.forEach(r=>{r.removeToast(t.id)})}}const re=(t={})=>{H.forEach(a=>{a.props.limit&&(!t.containerId||a.id===t.containerId)&&a.clearQueue()})};function Bt(t,a){Tt(t)&&(At()||st.push({content:t,options:a}),H.forEach(r=>{r.buildToast(t,a)}))}function ne(t){var a;(a=H.get(t.containerId||1))==null||a.setToggle(t.id,t.fn)}function Lt(t,a){H.forEach(r=>{a!=null&&a!=null&&a.containerId&&(a==null?void 0:a.containerId)!==r.id||r.toggle(t,a==null?void 0:a.id)})}function se(t){let a=t.containerId||1;return{subscribe(r){let n=Jt(a,t,te);H.set(a,n);let s=n.observe(r);return ee(),()=>{s(),H.delete(a)}},setProps(r){var n;(n=H.get(a))==null||n.setProps(r)},getSnapshot(){var r;return(r=H.get(a))==null?void 0:r.getSnapshot()}}}function ie(t){return xt.add(t),()=>{xt.delete(t)}}function le(t){return t&&(at(t.toastId)||it(t.toastId))?t.toastId:zt()}function ct(t,a){return Bt(t,a),a.toastId}function gt(t,a){return{...a,type:a&&a.type||t,toastId:le(a)}}function yt(t){return(a,r)=>ct(a,gt(t,r))}function I(t,a){return ct(t,gt("default",a))}I.loading=(t,a)=>ct(t,gt("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...a}));function ce(t,{pending:a,error:r,success:n},s){let c;a&&(c=at(a)?I.loading(a,s):I.loading(a.render,{...s,...a}));let i={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},x=(w,M,S)=>{if(M==null){I.dismiss(c);return}let D={type:w,...i,...s,data:S},F=at(M)?{render:M}:M;return c?I.update(c,{...D,...F}):I(F.render,{...D,...F}),S},v=J(t)?t():t;return v.then(w=>x("success",n,w)).catch(w=>x("error",r,w)),v}I.promise=ce,I.success=yt("success"),I.info=yt("info"),I.error=yt("error"),I.warning=yt("warning"),I.warn=I.warning,I.dark=(t,a)=>ct(t,gt("default",{theme:"dark",...a}));function fe(t){oe(t)}I.dismiss=fe,I.clearWaitingQueue=re,I.isActive=Nt,I.update=(t,a={})=>{let r=ae(t,a);if(r){let{props:n,content:s}=r,c={delay:100,...n,...a,toastId:a.toastId||t,updateId:zt()};c.toastId!==t&&(c.staleId=t);let i=c.render||s;delete c.render,ct(i,c)}},I.done=t=>{I.update(t,{progress:1})},I.onChange=ie,I.play=t=>Lt(!0,t),I.pause=t=>Lt(!1,t);function de(t){var a;let{subscribe:r,getSnapshot:n,setProps:s}=R.useRef(se(t)).current;s(t);let c=(a=R.useSyncExternalStore(r,n,n))==null?void 0:a.slice();function i(x){if(!c)return[];let v=new Map;return t.newestOnTop&&c.reverse(),c.forEach(w=>{let{position:M}=w.props;v.has(M)||v.set(M,[]),v.get(M).push(w)}),Array.from(v,w=>x(w[0],w[1]))}return{getToastToRender:i,isToastActive:Nt,count:c==null?void 0:c.length}}function ue(t){let[a,r]=R.useState(!1),[n,s]=R.useState(!1),c=R.useRef(null),i=R.useRef({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:x,pauseOnHover:v,closeToast:w,onClick:M,closeOnClick:S}=t;ne({id:t.toastId,containerId:t.containerId,fn:r}),R.useEffect(()=>{if(t.pauseOnFocusLoss)return D(),()=>{F()}},[t.pauseOnFocusLoss]);function D(){document.hasFocus()||E(),window.addEventListener("focus",d),window.addEventListener("blur",E)}function F(){window.removeEventListener("focus",d),window.removeEventListener("blur",E)}function j(g){if(t.draggable===!0||t.draggable===g.pointerType){l();let z=c.current;i.canCloseOnClick=!0,i.canDrag=!0,z.style.transition="none",t.draggableDirection==="x"?(i.start=g.clientX,i.removalDistance=z.offsetWidth*(t.draggablePercent/100)):(i.start=g.clientY,i.removalDistance=z.offsetHeight*(t.draggablePercent===80?t.draggablePercent*1.5:t.draggablePercent)/100)}}function L(g){let{top:z,bottom:V,left:K,right:X}=c.current.getBoundingClientRect();g.pointerType==="mouse"&&t.pauseOnHover&&g.clientX>=K&&g.clientX<=X&&g.clientY>=z&&g.clientY<=V?E():d()}function d(){r(!0)}function E(){r(!1)}function l(){i.didMove=!1,document.addEventListener("pointermove",_),document.addEventListener("pointerup",B)}function u(){document.removeEventListener("pointermove",_),document.removeEventListener("pointerup",B)}function _(g){let z=c.current;if(i.canDrag&&z){i.didMove=!0,a&&E(),t.draggableDirection==="x"?i.delta=g.clientX-i.start:i.delta=g.clientY-i.start,i.start!==g.clientX&&(i.canCloseOnClick=!1);let V=t.draggableDirection==="x"?`${i.delta}px, var(--y)`:`0, calc(${i.delta}px + var(--y))`;z.style.transform=`translate3d(${V},0)`,z.style.opacity=`${1-Math.abs(i.delta/i.removalDistance)}`}}function B(){u();let g=c.current;if(i.canDrag&&i.didMove&&g){if(i.canDrag=!1,Math.abs(i.delta)>i.removalDistance){s(!0),t.closeToast(!0),t.collapseAll();return}g.style.transition="transform 0.2s, opacity 0.2s",g.style.removeProperty("transform"),g.style.removeProperty("opacity")}}let $={onPointerDown:j,onPointerUp:L};return x&&v&&($.onMouseEnter=E,t.stacked||($.onMouseLeave=d)),S&&($.onClick=g=>{M&&M(g),i.canCloseOnClick&&w(!0)}),{playToast:d,pauseToast:E,isRunning:a,preventExitTransition:n,toastRef:c,eventHandlers:$}}const Ft=typeof window<"u"?R.useLayoutEffect:R.useEffect,ht=({theme:t,type:a,isLoading:r,...n})=>C.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:t==="colored"?"currentColor":`var(--toastify-icon-color-${a})`,...n});function me(t){return C.createElement(ht,t,C.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))}function ye(t){return C.createElement(ht,t,C.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))}function pe(t){return C.createElement(ht,t,C.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))}function ge(t){return C.createElement(ht,t,C.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))}function he(){return C.createElement("div",{className:"Toastify__spinner"})}const pt={info:ye,warning:me,success:pe,error:ge,spinner:he},ve=t=>t in pt;function _e({theme:t,type:a,isLoading:r,icon:n}){let s=null,c={theme:t,type:a};return n===!1||(J(n)?s=n({...c,isLoading:r}):R.isValidElement(n)?s=R.cloneElement(n,c):r?s=pt.spinner():ve(a)&&(s=pt[a](c))),s}const vt=(t,a=!1)=>({enter:`Toastify--animate Toastify__${t}-enter`,exit:`Toastify--animate Toastify__${t}-exit`,appendPosition:a}),be=({children:t,isIn:a,done:r,playToast:n})=>(R.useLayoutEffect(()=>{n()},[]),R.useEffect(()=>{a||r()},[a]),C.createElement(C.Fragment,null,t)),Dt=lt(vt("bounce",!0)),Te=lt(vt("slide",!0)),xe=lt(vt("zoom")),we=lt(vt("flip")),ke=t=>{let{isRunning:a,preventExitTransition:r,toastRef:n,eventHandlers:s,playToast:c}=ue(t),{closeButton:i,children:x,autoClose:v,onClick:w,type:M,hideProgressBar:S,closeToast:D,transition:F,position:j,className:L,style:d,progressClassName:E,updateId:l,role:u,progress:_,rtl:B,toastId:$,deleteToast:g,isIn:z,isLoading:V,closeOnClick:K,theme:X,ariaLabel:ot}=t,Q=et("Toastify__toast",`Toastify__toast-theme--${X}`,`Toastify__toast--${M}`,{"Toastify__toast--rtl":B},{"Toastify__toast--close-on-click":K}),ft=J(L)?L({rtl:B,position:j,type:M,defaultClassName:Q}):et(Q,L),rt=_e(t),dt=F||be,ut=!!_||!v,nt={closeToast:D,type:M,theme:X},mt=null;return i===!1||(mt=J(i)?i(nt):R.isValidElement(i)?R.cloneElement(i,nt):Yt(nt)),C.createElement(dt,{isIn:z,done:g,position:j,preventExitTransition:r,nodeRef:n,playToast:c},C.createElement("div",{id:$,tabIndex:0,onClick:w,"data-in":z,className:ft,...s,style:d,ref:n,...z&&{role:u,"aria-label":ot}},rt!=null&&C.createElement("div",{className:et("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!V})},rt),St(x,t,!a),mt,!t.customProgressBar&&C.createElement(Qt,{...l&&!ut?{key:`p-${l}`}:{},rtl:B,theme:X,delay:v,isRunning:a,isIn:z,closeToast:D,hide:S,type:M,className:E,controlledProgress:ut,progress:_||0})))},Me={position:"top-right",transition:Dt,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:t=>t.altKey&&t.code==="KeyT"};function Ee(t){let a={...Me,...t},r=t.stacked,[n,s]=R.useState(!0),c=R.useRef(null),{getToastToRender:i,isToastActive:x,count:v}=de(a),{className:w,style:M,rtl:S,containerId:D,hotKeys:F}=a;function j(d){let E=et("Toastify__toast-container",`Toastify__toast-container--${d}`,{"Toastify__toast-container--rtl":S});return J(w)?w({position:d,rtl:S,defaultClassName:E}):et(E,bt(w))}function L(){r&&(s(!0),I.play())}return Ft(()=>{if(r){var d;let E=c.current.querySelectorAll('[data-in="true"]'),l=(d=a.position)==null?void 0:d.includes("top"),u=0,_=0;Array.from(E).reverse().forEach((B,$)=>{let g=B;g.classList.add("Toastify__toast--stacked"),$>0&&(g.dataset.collapsed=`${n}`),g.dataset.pos||(g.dataset.pos=l?"top":"bot");let z=u*(n?.2:1)+(n?0:12*$),V=Math.max(.5,1-(n?_:0));g.style.setProperty("--y",`${l?z:z*-1}px`),g.style.setProperty("--g","12"),g.style.setProperty("--s",`${V}`),u+=g.offsetHeight,_+=.025})}},[n,v,r]),R.useEffect(()=>{function d(E){let l=c.current;if(F(E)){var u;l==null||(u=l.querySelector('[tabIndex="0"]'))==null||u.focus(),s(!1),I.pause()}E.key==="Escape"&&(document.activeElement===l||l!=null&&l.contains(document.activeElement))&&(s(!0),I.play())}return document.addEventListener("keydown",d),()=>{document.removeEventListener("keydown",d)}},[F]),C.createElement("section",{ref:c,className:"Toastify",id:D,onMouseEnter:()=>{r&&(s(!1),I.pause())},onMouseLeave:L,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":a["aria-label"]},i((d,E)=>{let l=E.length?{...M}:{...M,pointerEvents:"none"};return C.createElement("div",{tabIndex:-1,className:j(d),"data-stacked":r,style:l,key:`c-${d}`},E.map(({content:u,props:_})=>C.createElement(ke,{..._,stacked:r,collapseAll:L,isIn:x(_.toastId,_.containerId),key:`t-${_.key}`},u)))}))}var Ie=`:root {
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
`;const Pt=new Map,Ce=(t,a,r=!1)=>{Ft(()=>{if(typeof document>"u")return;let n=document,s=Pt.get(n);if(s){a&&s.setAttribute("nonce",a);return}let c=n.createElement("style");c.textContent=t,a&&c.setAttribute("nonce",a),r?n.head.appendChild(c):n.head.prepend(c),Pt.set(n,c)},[a])};function Le(t){return Ce(Ie,t.nonce,t.appendStyleSheet),C.createElement(Ee,t)}const Se=Object.freeze(Object.defineProperty({__proto__:null,Bounce:Dt,Flip:we,Icons:pt,Slide:Te,ToastContainer:Le,Zoom:xe,collapseToast:Rt,cssTransition:lt,toast:I},Symbol.toStringTag,{value:"Module"}));var wt={};(function t(a,r,n,s){var c=!!(a.Worker&&a.Blob&&a.Promise&&a.OffscreenCanvas&&a.OffscreenCanvasRenderingContext2D&&a.HTMLCanvasElement&&a.HTMLCanvasElement.prototype.transferControlToOffscreen&&a.URL&&a.URL.createObjectURL),i=typeof Path2D=="function"&&typeof DOMMatrix=="function",x=(function(){if(!a.OffscreenCanvas)return!1;try{var o=new OffscreenCanvas(1,1),e=o.getContext("2d");e.fillRect(0,0,1,1);var f=o.transferToImageBitmap();e.createPattern(f,"no-repeat")}catch{return!1}return!0})();function v(){}function w(o){var e=r.exports.Promise,f=e!==void 0?e:a.Promise;return typeof f=="function"?new f(o):(o(v,v),null)}var M=(function(o,e){return{transform:function(f){if(o)return f;if(e.has(f))return e.get(f);var y=new OffscreenCanvas(f.width,f.height),p=y.getContext("2d");return p.drawImage(f,0,0),e.set(f,y),y},clear:function(){e.clear()}}})(x,new Map),S=(function(){var o=Math.floor(16.666666666666668),e,f,y={},p=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(e=function(h){var b=Math.random();return y[b]=requestAnimationFrame(function m(T){p===T||p+o-1<T?(p=T,delete y[b],h()):y[b]=requestAnimationFrame(m)}),b},f=function(h){y[h]&&cancelAnimationFrame(y[h])}):(e=function(h){return setTimeout(h,o)},f=function(h){return clearTimeout(h)}),{frame:e,cancel:f}})(),D=(function(){var o,e,f={};function y(p){function h(b,m){p.postMessage({options:b||{},callback:m})}p.init=function(m){var T=m.transferControlToOffscreen();p.postMessage({canvas:T},[T])},p.fire=function(m,T,P){if(e)return h(m,null),e;var A=Math.random().toString(36).slice(2);return e=w(function(O){function N(U){U.data.callback===A&&(delete f[A],p.removeEventListener("message",N),e=null,M.clear(),P(),O())}p.addEventListener("message",N),h(m,A),f[A]=N.bind(null,{data:{callback:A}})}),e},p.reset=function(){p.postMessage({reset:!0});for(var m in f)f[m](),delete f[m]}}return function(){if(o)return o;if(!n&&c){var p=["var CONFETTI, SIZE = {}, module = {};","("+t.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{o=new Worker(URL.createObjectURL(new Blob([p])))}catch(h){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",h),null}y(o)}return o}})(),F={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function j(o,e){return e?e(o):o}function L(o){return o!=null}function d(o,e,f){return j(o&&L(o[e])?o[e]:F[e],f)}function E(o){return o<0?0:Math.floor(o)}function l(o,e){return Math.floor(Math.random()*(e-o))+o}function u(o){return parseInt(o,16)}function _(o){return o.map(B)}function B(o){var e=String(o).replace(/[^0-9a-f]/gi,"");return e.length<6&&(e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]),{r:u(e.substring(0,2)),g:u(e.substring(2,4)),b:u(e.substring(4,6))}}function $(o){var e=d(o,"origin",Object);return e.x=d(e,"x",Number),e.y=d(e,"y",Number),e}function g(o){o.width=document.documentElement.clientWidth,o.height=document.documentElement.clientHeight}function z(o){var e=o.getBoundingClientRect();o.width=e.width,o.height=e.height}function V(o){var e=document.createElement("canvas");return e.style.position="fixed",e.style.top="0px",e.style.left="0px",e.style.pointerEvents="none",e.style.zIndex=o,e}function K(o,e,f,y,p,h,b,m,T){o.save(),o.translate(e,f),o.rotate(h),o.scale(y,p),o.arc(0,0,1,b,m,T),o.restore()}function X(o){var e=o.angle*(Math.PI/180),f=o.spread*(Math.PI/180);return{x:o.x,y:o.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:o.startVelocity*.5+Math.random()*o.startVelocity,angle2D:-e+(.5*f-Math.random()*f),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:o.color,shape:o.shape,tick:0,totalTicks:o.ticks,decay:o.decay,drift:o.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:o.gravity*3,ovalScalar:.6,scalar:o.scalar,flat:o.flat}}function ot(o,e){e.x+=Math.cos(e.angle2D)*e.velocity+e.drift,e.y+=Math.sin(e.angle2D)*e.velocity+e.gravity,e.velocity*=e.decay,e.flat?(e.wobble=0,e.wobbleX=e.x+10*e.scalar,e.wobbleY=e.y+10*e.scalar,e.tiltSin=0,e.tiltCos=0,e.random=1):(e.wobble+=e.wobbleSpeed,e.wobbleX=e.x+10*e.scalar*Math.cos(e.wobble),e.wobbleY=e.y+10*e.scalar*Math.sin(e.wobble),e.tiltAngle+=.1,e.tiltSin=Math.sin(e.tiltAngle),e.tiltCos=Math.cos(e.tiltAngle),e.random=Math.random()+2);var f=e.tick++/e.totalTicks,y=e.x+e.random*e.tiltCos,p=e.y+e.random*e.tiltSin,h=e.wobbleX+e.random*e.tiltCos,b=e.wobbleY+e.random*e.tiltSin;if(o.fillStyle="rgba("+e.color.r+", "+e.color.g+", "+e.color.b+", "+(1-f)+")",o.beginPath(),i&&e.shape.type==="path"&&typeof e.shape.path=="string"&&Array.isArray(e.shape.matrix))o.fill(ut(e.shape.path,e.shape.matrix,e.x,e.y,Math.abs(h-y)*.1,Math.abs(b-p)*.1,Math.PI/10*e.wobble));else if(e.shape.type==="bitmap"){var m=Math.PI/10*e.wobble,T=Math.abs(h-y)*.1,P=Math.abs(b-p)*.1,A=e.shape.bitmap.width*e.scalar,O=e.shape.bitmap.height*e.scalar,N=new DOMMatrix([Math.cos(m)*T,Math.sin(m)*T,-Math.sin(m)*P,Math.cos(m)*P,e.x,e.y]);N.multiplySelf(new DOMMatrix(e.shape.matrix));var U=o.createPattern(M.transform(e.shape.bitmap),"no-repeat");U.setTransform(N),o.globalAlpha=1-f,o.fillStyle=U,o.fillRect(e.x-A/2,e.y-O/2,A,O),o.globalAlpha=1}else if(e.shape==="circle")o.ellipse?o.ellipse(e.x,e.y,Math.abs(h-y)*e.ovalScalar,Math.abs(b-p)*e.ovalScalar,Math.PI/10*e.wobble,0,2*Math.PI):K(o,e.x,e.y,Math.abs(h-y)*e.ovalScalar,Math.abs(b-p)*e.ovalScalar,Math.PI/10*e.wobble,0,2*Math.PI);else if(e.shape==="star")for(var k=Math.PI/2*3,W=4*e.scalar,q=8*e.scalar,Z=e.x,G=e.y,tt=5,Y=Math.PI/tt;tt--;)Z=e.x+Math.cos(k)*q,G=e.y+Math.sin(k)*q,o.lineTo(Z,G),k+=Y,Z=e.x+Math.cos(k)*W,G=e.y+Math.sin(k)*W,o.lineTo(Z,G),k+=Y;else o.moveTo(Math.floor(e.x),Math.floor(e.y)),o.lineTo(Math.floor(e.wobbleX),Math.floor(p)),o.lineTo(Math.floor(h),Math.floor(b)),o.lineTo(Math.floor(y),Math.floor(e.wobbleY));return o.closePath(),o.fill(),e.tick<e.totalTicks}function Q(o,e,f,y,p){var h=e.slice(),b=o.getContext("2d"),m,T,P=w(function(A){function O(){m=T=null,b.clearRect(0,0,y.width,y.height),M.clear(),p(),A()}function N(){n&&!(y.width===s.width&&y.height===s.height)&&(y.width=o.width=s.width,y.height=o.height=s.height),!y.width&&!y.height&&(f(o),y.width=o.width,y.height=o.height),b.clearRect(0,0,y.width,y.height),h=h.filter(function(U){return ot(b,U)}),h.length?m=S.frame(N):O()}m=S.frame(N),T=O});return{addFettis:function(A){return h=h.concat(A),P},canvas:o,promise:P,reset:function(){m&&S.cancel(m),T&&T()}}}function ft(o,e){var f=!o,y=!!d(e||{},"resize"),p=!1,h=d(e,"disableForReducedMotion",Boolean),b=c&&!!d(e||{},"useWorker"),m=b?D():null,T=f?g:z,P=o&&m?!!o.__confetti_initialized:!1,A=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,O;function N(k,W,q){for(var Z=d(k,"particleCount",E),G=d(k,"angle",Number),tt=d(k,"spread",Number),Y=d(k,"startVelocity",Number),$t=d(k,"decay",Number),Ut=d(k,"gravity",Number),jt=d(k,"drift",Number),kt=d(k,"colors",_),Ht=d(k,"ticks",Number),Mt=d(k,"shapes"),Wt=d(k,"scalar"),Vt=!!d(k,"flat"),Et=$(k),It=Z,_t=[],Xt=o.width*Et.x,qt=o.height*Et.y;It--;)_t.push(X({x:Xt,y:qt,angle:G,spread:tt,startVelocity:Y,color:kt[It%kt.length],shape:Mt[l(0,Mt.length)],ticks:Ht,decay:$t,gravity:Ut,drift:jt,scalar:Wt,flat:Vt}));return O?O.addFettis(_t):(O=Q(o,_t,T,W,q),O.promise)}function U(k){var W=h||d(k,"disableForReducedMotion",Boolean),q=d(k,"zIndex",Number);if(W&&A)return w(function(Y){Y()});f&&O?o=O.canvas:f&&!o&&(o=V(q),document.body.appendChild(o)),y&&!P&&T(o);var Z={width:o.width,height:o.height};m&&!P&&m.init(o),P=!0,m&&(o.__confetti_initialized=!0);function G(){if(m){var Y={getBoundingClientRect:function(){if(!f)return o.getBoundingClientRect()}};T(Y),m.postMessage({resize:{width:Y.width,height:Y.height}});return}Z.width=Z.height=null}function tt(){O=null,y&&(p=!1,a.removeEventListener("resize",G)),f&&o&&(document.body.contains(o)&&document.body.removeChild(o),o=null,P=!1)}return y&&!p&&(p=!0,a.addEventListener("resize",G,!1)),m?m.fire(k,Z,tt):N(k,Z,tt)}return U.reset=function(){m&&m.reset(),O&&O.reset()},U}var rt;function dt(){return rt||(rt=ft(null,{useWorker:!0,resize:!0})),rt}function ut(o,e,f,y,p,h,b){var m=new Path2D(o),T=new Path2D;T.addPath(m,new DOMMatrix(e));var P=new Path2D;return P.addPath(T,new DOMMatrix([Math.cos(b)*p,Math.sin(b)*p,-Math.sin(b)*h,Math.cos(b)*h,f,y])),P}function nt(o){if(!i)throw new Error("path confetti are not supported in this browser");var e,f;typeof o=="string"?e=o:(e=o.path,f=o.matrix);var y=new Path2D(e),p=document.createElement("canvas"),h=p.getContext("2d");if(!f){for(var b=1e3,m=b,T=b,P=0,A=0,O,N,U=0;U<b;U+=2)for(var k=0;k<b;k+=2)h.isPointInPath(y,U,k,"nonzero")&&(m=Math.min(m,U),T=Math.min(T,k),P=Math.max(P,U),A=Math.max(A,k));O=P-m,N=A-T;var W=10,q=Math.min(W/O,W/N);f=[q,0,0,q,-Math.round(O/2+m)*q,-Math.round(N/2+T)*q]}return{type:"path",path:e,matrix:f}}function mt(o){var e,f=1,y="#000000",p='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof o=="string"?e=o:(e=o.text,f="scalar"in o?o.scalar:f,p="fontFamily"in o?o.fontFamily:p,y="color"in o?o.color:y);var h=10*f,b=""+h+"px "+p,m=new OffscreenCanvas(h,h),T=m.getContext("2d");T.font=b;var P=T.measureText(e),A=Math.ceil(P.actualBoundingBoxRight+P.actualBoundingBoxLeft),O=Math.ceil(P.actualBoundingBoxAscent+P.actualBoundingBoxDescent),N=2,U=P.actualBoundingBoxLeft+N,k=P.actualBoundingBoxAscent+N;A+=N+N,O+=N+N,m=new OffscreenCanvas(A,O),T=m.getContext("2d"),T.font=b,T.fillStyle=y,T.fillText(e,U,k);var W=1/f;return{type:"bitmap",bitmap:m.transferToImageBitmap(),matrix:[W,0,0,W,-A*W/2,-O*W/2]}}r.exports=function(){return dt().apply(this,arguments)},r.exports.reset=function(){dt().reset()},r.exports.create=ft,r.exports.shapeFromPath=nt,r.exports.shapeFromText=mt})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),wt,!1);const Pe=wt.exports;var Oe=wt.exports.create;const ze=Object.freeze(Object.defineProperty({__proto__:null,create:Oe,default:Pe},Symbol.toStringTag,{value:"Module"}));export{Le as _,ze as c,Se as i};
