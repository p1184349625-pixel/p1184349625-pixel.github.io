
(function(){const A=document.createElement("link").relList;if(A&&A.supports&&A.supports("modulepreload"))return;for(const C of document.querySelectorAll('link[rel="modulepreload"]'))I(C);new MutationObserver(C=>{for(const s of C)if(s.type==="childList")for(const g of s.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&I(g)}).observe(document,{childList:!0,subtree:!0});function t(C){const s={};return C.integrity&&(s.integrity=C.integrity),C.referrerPolicy&&(s.referrerPolicy=C.referrerPolicy),C.crossOrigin==="use-credentials"?s.credentials="include":C.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function I(C){if(C.ep)return;C.ep=!0;const s=t(C);fetch(C.href,s)}})();function xh(E,A){let t=!1;return A.traverseVisible(I=>{t||!I.isMesh||!I.material.visible||I.material.transparent||(t=E.intersectObject(I,!1).length>0)}),t}const Ig=E=>E==="walk"||E==="gag",Vi=(E,A,t)=>Math.max(A,Math.min(t,E)),GQ=E=>E*Math.PI/180;function Th(E,A,t,I){let C=null;const s=(B,e)=>A.queueIntent({type:B,...e}),g=()=>A.state===C.mode||Ig(C.mode)&&Ig(A.state);E.addEventListener("pointerdown",B=>{const e=A.state;if(I()||C||!B.isPrimary||B.button!==0||!["walk","gag","inspect","finale","letter"].includes(e))return;const a=e==="inspect"?null:t(B.clientX,B.clientY);C={id:B.pointerId,mode:e,x:B.clientX,y:B.clientY,t:B.timeStamp,hit:a,yaw:A.look.yaw,pitch:A.look.pitch,starYaw:A.inspect.yaw,starPitch:A.inspect.pitch,wish:a==="star"&&A.canWish(),gesture:null,holding:!1},C.wish&&s("wish",{active:!0}),A.lookActive=!0,E.setPointerCapture(B.pointerId)});function Q(B){C.holding!==B&&(C.holding=B,s("holdWalk",{active:B}))}function S(B){if(!C||C.id!==B.pointerId||!g())return;const e=B.clientX-C.x,a=B.clientY-C.y;if(!C.gesture){if(Math.hypot(e,a)<10)return;C.gesture=Ig(C.mode)&&!A.canWish()&&-a>Math.abs(e)*1.14?"forward":"look",C.wish&&(C.wish=!1,s("wish",{active:!1}))}if(C.gesture==="forward"){Q(a<-6),C.holding||(C.retracted=!0);return}Q(!1),C.mode==="inspect"?(A.inspect.yaw=C.starYaw+e*.013,A.inspect.pitch=Vi(C.starPitch+a*.008,-.9,.9)):(A.look.yaw=Vi(C.yaw+e*.0045,-GQ(60),GQ(60)),A.look.pitch=Vi(C.pitch+a*.004,-GQ(25),GQ(20)))}E.addEventListener("pointermove",S),E.addEventListener("pointerup",B=>{if(!C||C.id!==B.pointerId)return;S(B);const e=C.holding;Q(!1),A.lookActive=!1,C.wish?s("finish-wish"):g()&&C.mode!=="inspect"&&(C.gesture==="forward"?!C.retracted&&(B.timeStamp-C.t<280||!C.walked)&&s("advance"):!C.gesture&&!e?C.hit==="star"&&A.starState==="ground"?s("pickup"):C.hit==="bell"?s("ringBell"):C.hit==="fox"?s("foxTap"):C.hit==="sky"?s("skyTap"):Ig(C.mode)&&s("advance"):!C.gesture&&e&&!C.walked&&s("advance")),C=null});function i(B){!C||B&&C.id!==B.pointerId||(C.wish&&!A.auto&&s("wish",{active:!1}),Q(!1),A.lookActive=!1,C=null)}return E.addEventListener("pointercancel",i),E.addEventListener("lostpointercapture",i),{cancel:i,update(B){!C||!Ig(C.mode)||!g()||(!C.gesture&&!C.hit&&B-C.t>=320&&Q(!0),!(!C.holding||A.state!=="walk")&&(A.holdWalk?A.p.target&&(C.walked=!0):s("holdWalk",{active:!0})))}}}const hC={toName:"春春",fromName:"sii",note:"我托这只小狐狸来接你。它第一次送这么重要的礼物，可能比我还紧张。",starText:"今晚的星星，只为你一个人亮。",walkLine:"抱歉，它平时不这样。",activity:"一起去看跨年的灯",letter:`嘿，终于等到你走到这里。
这只小狐狸一路跑得有点快，后来总算记得回头等你了。
其实我也一样。攒了一整年的勇气，绕了很长的路，想把这些话好好送到你面前。
世界那么大，灯火那么多，可我每次抬头，最想看到的那颗星星，还是你。
以后开心的时候，我想陪你多走一段；累的时候，也想在你身边停一会儿。
这个圣诞，愿意和我{activity}吗？
这次，换我来接你，好吗？
——{from}`,endingMode:"ask",yesLabel:"我愿意",waitLabel:"让我想想",theme:"snow-night"},Vh={...hC},qh={...hC,toName:"阿宁",fromName:"林屿",note:"路有点滑，跟着它慢慢走。屋里的灯为你留着。",starText:"第三年，还是想和你一起过冬天。",walkLine:"它小时候就这样，一高兴就跑丢，还好记得回来。",activity:"去河边放一次灯",endingMode:"warm",theme:"aurora-pine",letter:`{to}：
见字如面。
这条雪路我让它先走了一遍，确认雪不太深、屋里的灯也亮着，才敢把这封信托给它。
这一年我们都挺忙的，忙到很多话只在心里过了一遍。
但有些事没变：看到好看的雪，第一个想拍给你；走到暖光亮起的地方，还是会想起你。
这个圣诞，一起去河边放一次灯吧。
——{from}`};function fh(E){const A="=".repeat((4-E.length%4)%4),t=(E+A).replace(/-/g,"+").replace(/_/g,"/"),I=atob(t),C=Uint8Array.from(I,s=>s.charCodeAt(0));return new TextDecoder().decode(C)}function Oh(E){const A=new TextEncoder().encode(E);let t="";for(const I of A)t+=String.fromCharCode(I);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function vh(E){const A={...E};for(const t of["letter","note","starText","walkLine"])typeof A[t]=="string"&&(A[t]=A[t].replace(/\{(to|from|activity)\}/g,(I,C)=>({to:A.toName,from:A.fromName,activity:A.activity})[C]));return A}function ra(E,A=""){const t=E.trim().split(`
`).pop().trim();return!t||/^[—－-]{1,2}.+/.test(t)||t.endsWith("{from}")||A&&(t===A||t.endsWith("的"+A)||t.endsWith("的 "+A))?E:E+`
——{from}`}function zh(){const E=location.hash||"";let A={...Vh},t="demo-a";const I=document.getElementById("gift-copy");if(I){for(const Q of I.content.querySelectorAll("textarea[data-field]"))Object.prototype.hasOwnProperty.call(hC,Q.dataset.field)&&(A[Q.dataset.field]=Q.value.trim());I.hasAttribute("data-sign-letter")&&(A.letter=ra(A.letter,A.fromName)),t="custom"}const C=E.match(/[#&]c=([A-Za-z0-9\-_]+)/),s=E.match(/[#&]demo=([ab])/i);try{if(C){const Q=JSON.parse(fh(C[1]));A={...hC,...Q},Q.askReply===!1&&!Q.endingMode&&(A.endingMode="warm"),t="custom"}else s&&s[1].toLowerCase()==="b"&&(A={...qh},t="demo-b")}catch(Q){console.warn("配置解析失败，使用默认配置",Q)}for(const Q of Object.keys(hC))(typeof A[Q]!="string"||!A[Q].trim())&&(A[Q]=hC[Q]);["ask","warm"].includes(A.endingMode)||(A.endingMode="ask"),["snow-night","aurora-pine","rose-dusk"].includes(A.theme)||(A.theme="snow-night");const g=vh(A);return document.title=`给 ${g.toName} 的一场雪夜迎接`,{config:g,raw:A,source:t}}function qi(E,A=!1){const t={};for(const[I,C]of Object.entries(E))C!==void 0&&String(C).trim()!==""&&C!==hC[I]&&(t[I]=C);return t.toName=E.toName||hC.toName,t.fromName=E.fromName||hC.fromName,`${location.origin}${location.pathname}${A?"?album=1":""}#c=${Oh(JSON.stringify(t))}`}const rQ='"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",serif',{PI:lg,cos:yk,sin:fi}=Math,mC=1080,Mg=1350,Cg=(E,A,t)=>Math.max(A,Math.min(t,E));function Xh(E,A,t){E.save(),E.translate(A,t);function I(g,Q,S,i=1,B=0){E.beginPath();for(let e=0;e<=160;e++){const a=2*lg*e/160,k=g+B*(2.45*fi(6*a+2)+1.5*fi(3*a)+1.3*yk(13*a-.5));E.lineTo(k*yk(a),k*fi(a))}E.closePath(),Q&&(E.fillStyle=Q,E.fill()),S&&(E.strokeStyle=S,E.lineWidth=i,E.stroke())}const C=E.createLinearGradient(-31,-47,39,57);C.addColorStop(0,"#ce5947"),C.addColorStop(.37,"#9d2439"),C.addColorStop(.85,"#6b1527"),C.addColorStop(1,"#8d2534");const s=E.createLinearGradient(-33,11,32,-24);s.addColorStop(0,"#dda15d"),s.addColorStop(.56,"#fff2bf"),s.addColorStop(1,"#d79652"),E.shadowColor="#49162461",E.shadowBlur=10,E.shadowOffsetY=5,I(47,C,"#882427",2,1),E.shadowColor="transparent",I(45,null,"#ee9a7769",1.85,.96),I(40,"#882430","#6f1524",1.5),I(36.7,null,s,1.3),E.rotate(-.083);for(let g=0;g<5;g++){const Q=g*lg*2/5-lg/2;E.save(),E.rotate(Q),E.fillStyle=s,E.strokeStyle=s,E.lineWidth=1.15,E.beginPath(),E.moveTo(3,0),E.lineTo(13,-5),E.lineTo(29,0),E.lineTo(13,5),E.closePath(),E.stroke(),E.beginPath(),E.moveTo(3,0),E.lineTo(13,-5),E.lineTo(29,0),E.fill(),E.beginPath(),E.arc(16,11,1.8,0,2*lg),E.fill(),E.restore()}I(4.1,s),E.restore()}function Hh(E){const A=E.createLinearGradient(90,620,875,1336);A.addColorStop(0,"#f3e1c4"),A.addColorStop(.6,"#fff8e9"),A.addColorStop(1,"#f4e6ce"),E.fillStyle=A,E.fillRect(0,0,mC,Mg);let t=2624;for(let I=0;I<17500;I++){t=Math.imul(1664525,t)+1013904223>>>0;const C=t%32768/32768*mC,s=(t>>>15)/131072*Mg;E.fillStyle=I%2?"#a35f3023":"#fffdf4aa",E.fillRect(C,s,1+I%4*.47,.7)}E.strokeStyle="#ad733d",E.lineWidth=2.1,E.strokeRect(20,20,mC-40,Mg-40),E.lineWidth=.85,E.strokeStyle="#c3925c",E.strokeRect(26,26,mC-52,Mg-52)}function uk(E,A,t=new Date){const I=document.createElement("canvas");I.width=mC,I.height=Mg;const C=I.getContext("2d",{alpha:!1});Hh(C);const s=E.width,g=E.height,Q=s/g,S=Cg((.92-Q)/.43,0,1),i=Cg((Q-1.16)/.55,0,1),B=Array.from(A.starText.trim()),e=B.length>41?65:B.length>24?32:0,a=980,k=892+106*S-e,J=Math.max(a/s,k/g),r=Cg(s*(.5-.036*i)-a/J*.5,0,s-a/J),G=Cg(g*(.5-.095*S)-k/J*.5,0,g-k/J),h=50+k;C.imageSmoothingEnabled=!0,C.imageSmoothingQuality="high",C.drawImage(E,r,G,a/J,k/J,50,50,a,k),C.strokeStyle="#875527",C.lineWidth=1.8,C.strokeRect(48,48,a+4,k+4),C.strokeStyle="#efca83b5",C.lineWidth=1.2,C.strokeRect(60,60,a-20,k-20),Xh(C,mC/2,h+2),C.textAlign="center",C.textBaseline="middle";const Y=1284-h,n=h+.327*Y,l=h+.624*Y,m=Cg(Y*.185,43,66);C.font="500 "+m+"px "+rQ,C.fillStyle="#732832";const p="给  "+A.toName,M=Math.min(754,C.measureText(p).width);C.fillText(p,mC/2,n,754);for(const b of[-1,1]){const Z=mC/2+b*(M/2+35);C.beginPath(),C.moveTo(Z,n),C.lineTo(Z+b*68,n),C.strokeStyle="#b3763f",C.lineWidth=1.35,C.stroke(),C.save(),C.translate(Z+b*68,n),C.rotate(lg/4),C.fillStyle="#b3763f",C.fillRect(-3.7,-3.7,7.4,7.4),C.restore()}const R=Math.min(4,Math.max(1,Math.ceil(B.length/24))),o=Math.min(37,Y*.385/(1.39*R));C.font=o+"px "+rQ,C.fillStyle="#4c2f25";const w=Math.ceil(B.length/R);for(let b=0;b<R;b++){const Z=B.slice(b*w,(b+1)*w).join("").replace(/\n/g," ");C.fillText(Z,mC/2,l+(b+.5-R/2)*o*1.39,914)}const U=[t.getFullYear(),t.getMonth()+1,t.getDate()].map(b=>String(b).padStart(2,"0")).join(" . ");return C.font="26px "+rQ,C.fillStyle="#946235",C.textAlign="left",C.fillText(U,76,1276,308),C.textAlign="right",C.font="29px "+rQ,C.fillText("—— "+A.fromName,mC-76,1276,558),I}function VB(E){const A={};for(const[t,I]of Object.entries(hC)){const C=E[t];A[t]=typeof C=="string"&&C.trim()||I}return A.letter=ra(A.letter,A.fromName),A}function Ph(E,A){const t=VB(A),I=new Set,C=E.replace(/(<textarea data-field="([^"]+)">)[\s\S]*?(<\/textarea>)/g,(s,g,Q,S)=>Object.prototype.hasOwnProperty.call(t,Q)?(I.add(Q),g+t[Q].replace(/&/g,"&amp;").replace(/</g,"&lt;")+S):s);if(I.size!==Object.keys(hC).length)throw Error("礼物模板缺少定制项");return C}function _h(E,A){const[t,I]=JSON.parse(E.textContent),C=document.getElementById("gift-runtime").textContent,s=new Blob([Ph(t,A),C,I],{type:"text/html;charset=utf-8"}),g=document.createElement("a"),Q=Array.from(VB(A).toName).slice(0,28).join("");g.download="给"+Q.replace(/[\x00-\x1f<>:"/\\|?*]/g,"")+"的圣诞来信.html";const S=URL.createObjectURL(s);g.href=S,g.click(),setTimeout(()=>URL.revokeObjectURL(S),6e4)}const Kk='<svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9.5 9.5 0 0 1 0 13"/></svg>',$h='<svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M22 9l-6 6"/><path d="M16 9l6 6"/></svg>';function ti(E){if(typeof E.showModal=="function"){E.showModal();return}E.classList.add("inline-dialog"),E.setAttribute("open",""),E.setAttribute("role","dialog"),E.setAttribute("aria-modal","true"),E.close=()=>{E.removeAttribute("open"),E.dispatchEvent(new Event("close"))}}class qB{constructor({config:A,rawConfig:t,source:I,auto:C,onIntent:s,audio:g}){this.config=A,this.rawConfig=t||A,this.source=I,this.edition=document.getElementById("gift-edition"),this.webPreview=!document.getElementById("gift-copy")&&new URLSearchParams(location.search).get("studio")==="preview",this.auto=C,this.audio=g,this.onIntent=s,this._cache={},this.root=document.getElementById("ui"),this.root.innerHTML="",this._buildCover(C),this._buildPrompt(),this._buildInspect(),this._buildToast(),this._buildLetter(),this._buildSoundBtn(),this._buildStudioEntry(C),this.journey=this._el("button","journey-hint hide",null,""),this.journey.dataset.label="轻点雪路前行",this.journey.setAttribute("aria-label","轻点雪路前行"),this.walkPointer=null;let Q=null;for(const _ev of["contextmenu","selectstart","dragstart"])this.journey.addEventListener(_ev,e=>e.preventDefault());this.journey.addEventListener("touchstart",e=>e.preventDefault(),{passive:!1});this.journey.addEventListener("pointerdown",e=>{!e.isPrimary||e.button!==0||this.walkPointer!==null||(e.preventDefault(),this.walkPointer=e.pointerId,this.journey.setPointerCapture(e.pointerId),Q=setTimeout(()=>{Q=null,this.onIntent({type:"holdWalk",active:!0})},320))});const S=e=>{this.walkPointer===null||e.type!=="blur"&&e.pointerId!==this.walkPointer||(this.walkPointer=null,Q===null?this.onIntent({type:"holdWalk",active:!1}):(clearTimeout(Q),Q=null,e.type==="pointerup"&&this.onIntent({type:"advance"})))};for(const e of["pointerup","pointercancel","lostpointercapture"])this.journey.addEventListener(e,S);window.addEventListener("blur",S),this.journey.addEventListener("click",e=>{e.detail===0&&this.onIntent({type:"advance"})});const i=this.edition&&!location.hash.includes("c="),B=!document.getElementById("gift-copy")&&new URLSearchParams(location.search).get("studio")==="1";!C&&(i||B)&&this._openStudio()}_el(A,t,I,C){const s=document.createElement(A);return t&&(s.className=t),C!==void 0&&(s.innerHTML=C),(I||this.root).appendChild(s),s}_buildCover(A){this.cover=this._el("div","cover");const t=this._el("div","cover-box",this.cover);this._el("h1","cover-title",t,`给 ${Cs(this.config.toName)}`),this._el("p","cover-sub",t,"雪落下来了"),this._el("button","btn-primary",t,"走进雪夜").addEventListener("click",()=>{this.audio.start(),this.onIntent({type:"start"}),this.cover.inert=!0,this.cover.classList.add("hide")}),A&&(this.cover.style.display="none")}_buildPrompt(){this.prompt=this._el("button","prompt hide");let A=!1,t=null;for(const _ev of["contextmenu","selectstart","dragstart"])this.prompt.addEventListener(_ev,C=>C.preventDefault());this.prompt.addEventListener("touchstart",C=>{this._cache.prompt==="按住许愿"&&C.preventDefault()},{passive:!1});this.prompt.addEventListener("pointerdown",C=>{!C.isPrimary||C.button!==0||A||this._cache.prompt==="按住许愿"&&(C.preventDefault(),A=!0,t=C.pointerId,this.prompt.setPointerCapture(C.pointerId),this.onIntent({type:"wish",active:!0}))});const I=(C,s=!1)=>{A&&(C.type.startsWith("key")&&t!==null||"pointerId"in C&&C.pointerId!==t||(A=!1,t=null,this.onIntent(s?{type:"wish",active:!1}:{type:"finish-wish"})))};this.prompt.addEventListener("pointerup",C=>I(C));for(const C of["pointercancel","lostpointercapture","blur"])this.prompt.addEventListener(C,s=>I(s,!0));window.addEventListener("blur",C=>I(C,!0)),this.prompt.addEventListener("keydown",C=>{this._cache.prompt!=="按住许愿"||!["Space","Enter"].includes(C.code)||(C.preventDefault(),!(C.repeat||A)&&(A=!0,this.onIntent({type:"wish",active:!0})))}),this.prompt.addEventListener("keyup",C=>{["Space","Enter"].includes(C.code)&&I(C)}),this.prompt.addEventListener("click",C=>{this._cache.prompt==="拾起星星"?this.onIntent({type:"pickup"}):C.detail===0&&this._cache.prompt==="按住许愿"&&!A&&this.onIntent({type:"wish",active:!0})})}_buildInspect(){this.inspectPanel=this._el("div","inspect hide"),this.noteCard=this._el("div","note-card",this.inspectPanel),this.noteText=this._el("p","note-text",this.noteCard,Cs(this.config.note)),this.noteText.setAttribute("aria-live","polite"),this.noteSign=this._el("div","note-sign",this.noteCard,`—— ${Cs(this.config.fromName)}`);const A=this._el("div","inspect-actions",this.inspectPanel);this.flipBtn=this._el("button","btn-primary small",A,"翻面"),this.flipBtn.addEventListener("click",()=>this.onIntent({type:"flip"})),this.goBtn=this._el("button","btn-ghost hide",A,"提着星星出发"),this.goBtn.addEventListener("click",()=>this.onIntent({type:"continue"}))}_buildToast(){this.toastEl=this._el("div","toast hide"),this.toastEl.setAttribute("role","status")}_buildLetter(){this.letter=this._el("div","letter hide"),this.envelope=this._el("div","letter-envelope",this.letter),this._el("p","envelope-to",this.envelope,`给 ${Cs(this.config.toName)}`);const A=this._el("button","letter-seal",this.envelope,"✦");A.setAttribute("aria-label","拆开这封信");const t=this._el("div","letter-paper hide",this.letter),I=this._el("div","letter-page",t);I.tabIndex=-1,I.setAttribute("role","article"),I.setAttribute("aria-label","给 "+this.config.toName+" 的圣诞来信");const _openEnv=()=>{if(this.envelope.classList.contains("hide"))return;this.audio.chime(),this.envelope.classList.add("hide"),t.classList.remove("hide"),I.scrollTop=0,I.focus({preventScroll:!0})};for(const _ev of["contextmenu","selectstart","dragstart"])this.envelope.addEventListener(_ev,C=>C.preventDefault());let _envPid=null;A.addEventListener("touchstart",C=>C.preventDefault(),{passive:!1});A.addEventListener("pointerdown",C=>{!C.isPrimary||C.button!==0||(C.preventDefault(),_envPid=C.pointerId,A.setPointerCapture?.(C.pointerId))});A.addEventListener("pointerup",C=>{C.pointerId===_envPid&&(_envPid=null,_openEnv())});A.addEventListener("pointercancel",()=>{_envPid=null});A.addEventListener("click",_openEnv);const{toName:C,letter:s,fromName:g}=this.config,Q=s.replace(/^\s+/,"").slice(0,Math.max(12,C.length)).includes(C),S=s.split(/\r?\n/,1)[0].trim(),i=Q&&S.includes(C)&&S.length<=C.length+6;Q?i||I.classList.add("letter-continuous"):this._el("div","letter-to",I).textContent=C+"：";const B=this._el("div","letter-body",I),e=s.split(/(\r?\n)/);let a=e.length-1;for(;a>0&&!e[a].trim();)a-=2;e.forEach((r,G)=>{if(G%2){B.append(r);return}const h=this._el("span","letter-line",B);for(const n of r.match(/[^，。！？；：]+[，。！？；：]*|[，。！？；：]+/gu)||[])n&&(n.length>14||!/[\u3400-\u9fff]/u.test(n)?h.append(n):this._el("span","letter-phrase",h).textContent=n);!G&&i&&h.classList.add("letter-to");const Y=r.trim();G===a&&(/^[—－-]{1,2}.+/.test(Y)||Y===g||Y.endsWith("的"+g)||Y.endsWith("的 "+g))&&h.classList.add("letter-signature")});const k=()=>t.classList.toggle("continues",I.scrollHeight-I.clientHeight-I.scrollTop>4);if(I.addEventListener("scroll",k,{passive:!0}),typeof ResizeObserver=="function"){const r=new ResizeObserver(k);r.observe(I),r.observe(B)}const J=this._el("div","letter-actions",I);this.config.endingMode==="ask"?(this._el("button","btn-primary small",J,Cs(this.config.yesLabel)).addEventListener("click",()=>{this.letter.classList.add("hide"),this.onIntent({type:"reply",kind:"yes"})}),this._el("button","btn-ghost",J,Cs(this.config.waitLabel)).addEventListener("click",()=>{this.letter.classList.add("hide"),this.onIntent({type:"reply",kind:"think"})})):this._el("button","btn-primary small",J,"收下这份雪夜").addEventListener("click",()=>{this.letter.classList.add("hide"),this.onIntent({type:"reply",kind:"warm"})}),this.backToReply=this._el("button","letter-return hide",I,"返回收藏"),I.addEventListener("keydown",r=>{r.key!=="Escape"||this.backToReply.classList.contains("hide")||(r.preventDefault(),r.stopPropagation(),this.backToReply.click())})}showReply(A,t){this.reply||(this.reply=this._el("div","reply"),this._el("div","reply-box",this.reply)),this.reply.classList.remove("hide");const I=this.reply.querySelector(".reply-box");I.innerHTML="",this._el("div","reply-q",I,"留住这一刻");const C=this._el("div","reply-row",I);this._el("button","btn-primary small",C,"保存卡片").addEventListener("click",()=>this._savePoster(t));{const i=this._el("button","btn-ghost",C,"复制回信");i.addEventListener("click",async()=>{const B=A==="yes"?`我走完这场雪夜啦，小狐狸把信送到我手里了——${t.yesLabel} ✨`:A==="think"?t.waitLabel==="让我想想"?"我走完这场雪夜啦，让我想想再告诉你 ❄️":`我走完这场雪夜啦，${t.waitLabel} ❄️`:"你的信我收到了，谢谢你陪我走过这场雪夜。";try{await navigator.clipboard.writeText(B),i.textContent="已复制"}catch{window.prompt("复制回信",B)}})}const g=this._el("div","reply-revisit",I);this.openView&&(this.viewButton=this._el("button","reply-again",g,"看雪景"),this.viewButton.onclick=this.openView);const Q=this._el("button","reply-again",g,"再读一遍");this.backToReply.onclick=()=>{this.letter.classList.add("hide"),this.reply.classList.remove("hide"),Q.focus({preventScroll:!0})},Q.onclick=()=>{this.backToReply.classList.remove("hide"),this.reply.classList.add("hide"),this.letter.classList.remove("hide");const i=this.letter.querySelector(".letter-page");i.scrollTop=0,i.focus({preventScroll:!0})};const S=this._el("a","reply-again",g,"再走一遍");S.href=location.href,S.addEventListener("click",i=>{i.preventDefault(),location.reload()})}holdMoment(A){!this.card&&!this.auto&&(this.card=uk(A,this.config))}_savePoster(A){!this.card&&window.__forceRender?.();const t=this.card||uk(document.querySelector("canvas"),A);this.showPrint(t,"给 "+A.toName+" 的圣诞纪念卡","snow-night-"+A.toName+".png",!0)}showPrint(A,t,I,C=!1){const s=document.createElement("dialog");s.className=C?"souvenir":"souvenir landscape",s.setAttribute("aria-label",C?"圣诞纪念卡":t);const g=document.createElement("img");g.alt=t,g.src=A.toDataURL("image/png"),s.appendChild(g);const Q=document.createElement("p");Q.textContent="也可长按或右键图片保存",s.appendChild(Q);const S=this._el("div","souvenir-actions",s),i=this._el("button","btn-ghost",S,"返回雪夜"),B=this._el("a","btn-primary small",S,"下载 PNG");B.download=I,B.href=g.src,document.body.appendChild(s),s.addEventListener("close",()=>s.remove(),{once:!0}),i.addEventListener("click",()=>s.close()),s.addEventListener("click",e=>{e.target===s&&s.close()}),ti(s),B.click()}_buildSoundBtn(){this.soundBtn=this._el("button","sound-btn",this.root,Kk),this.soundBtn.setAttribute("aria-label","声音开关"),this.soundBtn.setAttribute("aria-pressed",String(!this.audio.muted)),this.soundBtn.addEventListener("click",()=>{this.audio.start();const A=!this.audio.muted;this.audio.setMuted(A),this.soundBtn.setAttribute("aria-pressed",String(!A)),this.soundBtn.innerHTML=A?$h:Kk})}_buildStudioEntry(A){A||this.source==="custom"&&!this.edition&&!this.webPreview||(this.studioBtn=this._el("button","studio-entry",this.root,this.edition||this.webPreview?"继续定制":"定制一份"),this.studioBtn.addEventListener("click",()=>this._openStudio()))}_openStudio(){if(this.studioMask){ti(this.studioMask);return}const A=this._el("dialog","studio-mask");this.studioMask=A,A.addEventListener("click",R=>{R.target===A&&A.close()});const t=this._el("div","studio",A),I=this._el("div","studio-head",t),C=this._el("h2","studio-title",I,"定制这场雪夜");C.id="gift-options",A.setAttribute("aria-labelledby",C.id);const s=this._el("button","studio-close",I,"×");if(s.setAttribute("aria-label","关闭定制"),s.addEventListener("click",()=>A.close()),this.edition){const R=this._el("small","field-help",t);R.textContent="在本机填写。预览后可点「继续定制」修改。完成后把导出的 HTML 发给收信人即可。"}const g=this.rawConfig,Q={},S=(R,o,w,U=t)=>{const b=this._el("div","field",U);this._el("label","",b,o).htmlFor="gift-"+R;const Z=this._el("input","",b);Z.id="gift-"+R,Z.value=w||"",Q[R]=Z},i=(R,o,w,U,b=t)=>{const Z=this._el("div","field",b);this._el("label","",Z,o).htmlFor="gift-"+R;const K=this._el("select","",Z);K.id="gift-"+R;for(const[F,L]of w){const V=document.createElement("option");V.value=F,V.textContent=L,F===U&&(V.selected=!0),K.appendChild(V)}Q[R]=K},B=this._el("div","field-row",t);S("toName","收信人称呼",g.toName,B),S("fromName","你的署名",g.fromName,B);const e=this._el("div","field-row",t);i("theme","雪夜氛围",[["snow-night","雪夜暖金"],["aurora-pine","极光松林"],["rose-dusk","初雪粉紫"]],g.theme,e),i("endingMode","结尾互动",[["ask","告白邀请（回应选项）"],["warm","温柔陪伴（直接收藏）"]],g.endingMode,e),S("activity","一起做的事",g.activity),S("note","小狐狸带来的纸条",g.note),S("starText","星星背面的一句话",g.starText),S("walkLine","小狐狸扑雪后的吐槽",g.walkLine);const a=this._el("div","field",t);this._el("label","",a,"终点火漆信（支持换行）").htmlFor="gift-letter";const k=this._el("textarea","",a);k.id="gift-letter",k.value=g.letter,Q.letter=k;const J=this._el("small","field-help",a);J.textContent="可用 {to}、{from} 和 {activity} 自动填入称呼、署名和活动。";const r=this._el("div","field-row",t);S("yesLabel","接受邀请的按钮",g.yesLabel,r),S("waitLabel","暂缓回应的按钮",g.waitLabel,r);const G=()=>r.classList.toggle("hide",Q.endingMode.value!=="ask");Q.endingMode.addEventListener("change",G),G();const h=()=>{const R={...g};for(const[o,w]of Object.entries(Q))R[o]=w.value.trim();return R},Y=this._el("div","studio-actions",t),n=this._el("button","btn-ghost",Y,"立即预览"),l=this._el("button","btn-primary small",Y,this.edition?"导出礼物":"复制专属链接"),m=!this.edition&&this._el("button","studio-lite",t,"复制图文版链接"),p=this._el("div","studio-status",t,"");p.setAttribute("aria-live","polite"),n.addEventListener("click",()=>{if(this.edition){const o=qi(VB(h())).split("#")[1];location.replace("#"+o),location.reload();return}const R=new URL(qi(h()));R.searchParams.set("studio","preview"),location.search===R.search?(location.replace(R.hash),location.reload()):location.assign(R.href)});const M=async R=>{if(this.edition){try{_h(this.edition,h()),p.textContent="已请求下载。请在下载列表中查看礼物文件。"}catch{p.textContent="导出失败。请用桌面浏览器打开完整的定制文件。"}return}const o=qi(h(),R),w=R?"图文版链接":"专属链接";try{await navigator.clipboard.writeText(o),p.textContent=w+"已复制，可直接发给 TA"}catch{window.prompt("复制"+w,o)}};l.addEventListener("click",()=>M(!1)),m&&m.addEventListener("click",()=>M(!0)),ti(A)}setPrompt(A,t=0,I=!1){if(this._toggle(this.prompt,!!A),this._cache.prompt!==A&&(this._cache.prompt=A,A&&(this.prompt.dataset.label=A,this.prompt.setAttribute("aria-label",A),this.prompt.textContent=""),this.prompt.classList.toggle("wish-mode",A==="按住许愿")),A==="按住许愿"){const C=t.toFixed(3);this._cache.wishP!==C&&(this._cache.wishP=C,this.prompt.style.setProperty("--p",C)),this.prompt.classList.toggle("charging",!!I)}}setInspect(A,t=this.config,I=!1,C=!1){const s=I?t.starText:t.note,g=this._cache.inspection;g&&g.text===s&&g.active===A&&g.flipped===I&&g.flippedOnce===C||(this._cache.inspection={text:s,active:A,flipped:I,flippedOnce:C},this.noteText.textContent!==s&&(this.auto||this.noteCard.classList.add("flipping"),this.noteText.textContent=s,this.noteCard.scrollTop=0,this.auto||setTimeout(()=>this.noteCard.classList.remove("flipping"),180)),this.noteSign.classList.toggle("hide",I),this.flipBtn&&this.goBtn&&(this.flipBtn.className=C?"btn-ghost":"btn-primary small",this.flipBtn.textContent=I?"看纸条":"翻面",this.goBtn.className=C?"btn-primary small":"btn-ghost hide"),this._toggle(this.inspectPanel,A))}setJourney(A,t){this.journey&&(t&&this.journey.dataset.label!==t&&(this.journey.dataset.label=t,this.journey.setAttribute("aria-label",t),this.journey.textContent=""),this.journey.classList.toggle("hide",!A))}setToast(A){const t=!!A,I=!this.toastEl.classList.contains("hide");t&&this.toastEl.textContent!==A&&(this.toastEl.textContent=A),I!==t&&this.toastEl.classList.toggle("hide",!t)}resetTransient(){this.scenery?.reset(),this.card=null,this.letter.classList.add("hide"),this.toastEl.classList.add("hide"),this.setPrompt(null),this.setInspect(!1),this.reply&&this.reply.classList.add("hide")}showLetter(){this.backToReply.classList.add("hide"),this.letter.classList.remove("hide"),this.envelope.classList.remove("hide"),this.letter.querySelector(".letter-paper").classList.add("hide")}_toggle(A,t){!A.classList.contains("hide")!==t&&A.classList.toggle("hide",!t)}}function Cs(E){return String(E).replace(/[&<>"']/g,A=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[A])}class fB{constructor(){this.ctx=null,this.enabled=!1,this.muted=!1,this.musicLevel=.45,this.sfxLevel=.52,this.layer=0,this._timer=null,this._nextNoteTime=0,this._beat=0}start(){if(!this.disabled)try{this._start()}catch{this.disabled=!0,this.enabled=!1,clearInterval(this._timer),this.ctx=null}}_start(){if(this.ctx){this.muted||this.ctx.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ctx=new A;const t=this.ctx;this.master=t.createGain(),this.master.gain.value=1,this.master.connect(t.destination),this.musicBus=t.createGain(),this.musicBus.gain.value=this.musicLevel*.5,this.sfxBus=t.createGain(),this.sfxBus.gain.value=this.sfxLevel,this.verb=t.createConvolver(),this.verb.buffer=this._impulse(2.2,2.5),this.verbGain=t.createGain(),this.verbGain.gain.value=.35,this.musicBus.connect(this.verb),this.verb.connect(this.verbGain),this.verbGain.connect(this.master),this.musicBus.connect(this.master),this.sfxVerb=t.createGain(),this.sfxVerb.gain.value=.24,this.sfxBus.connect(this.sfxVerb),this.sfxVerb.connect(this.verb),this.sfxBus.connect(this.master),this.noiseBuf=this._noise(.3),this.enabled=!0,this._nextNoteTime=t.currentTime+.1,this._beat=0,this._timer=setInterval(()=>this._schedule(),180),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.muted||this.ctx.resume())})}setMuted(A){this.muted=A,this.ctx&&(A?this.ctx.suspend():this.ctx.resume())}setMusicLevel(A){this.musicLevel=A,this.musicBus&&this.musicBus.gain.setTargetAtTime(A*.5,this.ctx.currentTime,.1)}setSfxLevel(A){this.sfxLevel=A,this.sfxBus&&this.sfxBus.gain.setTargetAtTime(A,this.ctx.currentTime,.1)}setLayer(A){this.targetLayer=A,this.ctx||(this.layer=A)}_impulse(A,t){const I=this.ctx,C=Math.floor(I.sampleRate*A),s=I.createBuffer(2,C,I.sampleRate);for(let g=0;g<2;g++){const Q=s.getChannelData(g);let S=1234;for(let i=0;i<C;i++)S=S*16807%2147483647,Q[i]=(S/2147483647*2-1)*Math.pow(1-i/C,t)}return s}_noise(A){const t=this.ctx,I=Math.floor(t.sampleRate*A),C=t.createBuffer(1,I,t.sampleRate),s=C.getChannelData(0);let g=777;for(let Q=0;Q<I;Q++)g=g*16807%2147483647,s[Q]=g/2147483647*2-1;return C}_schedule(){if(!this.enabled||this.muted)return;const A=this.ctx,t=1.08;for(;this._nextNoteTime<A.currentTime+.6;)this._beat%8===0&&this.targetLayer!==void 0&&(this.layer=this.targetLayer),this.layerMix=(this.layerMix??0)+((this.layer===2?1:0)-(this.layerMix??0))*.18,this._playBeat(this._nextNoteTime,this._beat),this._nextNoteTime+=t,this._beat++}_playBeat(A,t){const I=[220,261.63,293.66,329.63,392],C=[0,-1,2,-1,3,-1,1,-1,4,-1,2,-1,3,-1,1,-1],s=C[t%C.length];if(s>=0&&this._pluck(I[s],A,.075,2.8),this.layer>=1&&this.layer!==3&&t%8===0&&this._pad(I[t/8%5|0]/2,A,3.2),this.layer===2){const g=[0,2,4,3];t%2===0&&this._bell(I[g[t/2%4|0]]*2,A,.048*this.layerMix,this.musicBus)}this.layer===3&&t%16===8&&this._pluck(I[0]/2,A,.12,2.5)}_pluck(A,t,I,C){const s=this.ctx,g=s.createOscillator();g.type="sine",g.frequency.value=A;const Q=s.createOscillator();Q.type="triangle",Q.frequency.value=A*2.001;const S=s.createGain(),i=s.createGain();i.gain.value=.08,S.gain.setValueAtTime(0,t),S.gain.linearRampToValueAtTime(I,t+.045),S.gain.exponentialRampToValueAtTime(4e-4,t+C);const B=s.createBiquadFilter();B.type="lowpass",B.frequency.value=1300,g.connect(S),Q.connect(i),i.connect(S),S.connect(B),B.connect(this.musicBus),g.start(t),Q.start(t),g.stop(t+C+.1),Q.stop(t+C+.1)}_pad(A,t,I){const C=this.ctx,s=C.createGain();s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.05,t+I*.4),s.gain.linearRampToValueAtTime(0,t+I);const g=C.createBiquadFilter();g.type="lowpass",g.frequency.value=900;for(const Q of[1,1.5,2.003]){const S=C.createOscillator();S.type="sine",S.frequency.value=A*Q,S.connect(s),S.start(t),S.stop(t+I+.1)}s.connect(g),g.connect(this.musicBus)}_bell(A,t,I,C=this.sfxBus){const s=this.ctx,g=s.createOscillator();g.frequency.value=A;const Q=s.createOscillator();Q.frequency.value=A*3.01;const S=s.createGain();S.gain.setValueAtTime(A*.18,t),S.gain.exponentialRampToValueAtTime(1,t+.4),Q.connect(S),S.connect(g.frequency);const i=s.createGain();i.gain.setValueAtTime(I,t),i.gain.exponentialRampToValueAtTime(4e-4,t+1.25),g.connect(i),i.connect(C),g.start(t),Q.start(t),g.stop(t+1.35),Q.stop(t+1.35)}footstep(A,t=0){if(!this.enabled||this.muted)return;const I=this.ctx,C=I.currentTime,s=I.createBufferSource();s.buffer=this.noiseBuf,s.playbackRate.value=A==="fox"?1.5:1;const g=I.createBiquadFilter();g.type="lowpass",g.frequency.value=A==="fox"?1400:950,g.Q.value=.4;const Q=I.createGain(),S=A==="fox"?.016:.044,i=1/(1+t*.35);Q.gain.setValueAtTime(1e-4,C),Q.gain.linearRampToValueAtTime(S*i,C+.025),Q.gain.exponentialRampToValueAtTime(.001,C+(A==="fox"?.12:.2)),s.connect(g),g.connect(Q),Q.connect(this.sfxBus),s.start(C),s.stop(C+.25)}chime(){if(!this.enabled||this.muted)return;const A=this.ctx.currentTime;this._bell(880,A,.052,this.sfxBus),this._bell(1318.5,A+.14,.028,this.sfxBus)}foxBell(){if(!this.enabled||this.muted)return;const A=this.ctx.currentTime;this._bell(1567.98,A,.038,this.sfxBus),this._bell(2093,A+.085,.03,this.sfxBus)}shootingStar(){if(!this.enabled||this.muted)return;const A=this.ctx.currentTime;[1760,1318.5,1046.5].forEach((t,I)=>{this._bell(t,A+I*.075,.024-I*.005,this.sfxBus)})}wishTick(A){if(!this.enabled||this.muted)return;const t=[523.25,587.33,659.25,783.99,880,1046.5];this._bell(t[Math.min(A,t.length-1)],this.ctx.currentTime,.036,this.sfxBus)}placeStar(){if(!this.enabled||this.muted)return;const A=this.ctx.currentTime;this._bell(440,A,.12,this.sfxBus),this._bell(659.3,A+.15,.095,this.sfxBus),this._bell(880,A+.32,.085,this.sfxBus)}trailShimmer(){if(!this.enabled||this.muted)return;const A=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((t,I)=>{this._bell(t,A+I*.19,.032,this.sfxBus)})}}const AJ="data:image/webp;base64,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";function tJ({config:E,raw:A,source:t}){const I=new fB,C=document.documentElement,s=document.querySelector(".prelude");let g;const Q=new qB({config:E,rawConfig:A,source:t,auto:!1,audio:I,onIntent:k=>{k.type==="start"&&a("walk")}}),S=document.createElement("img");S.alt="",S.className="arrival-trail",S.src=AJ,s.prepend(S);const i=Q.cover.querySelector(".btn-primary"),B=document.createElement("button");B.className="tour-enter",B.textContent="自动漫游",i.after(B),Q.cover.querySelector(".cover-title").classList.toggle("long",Array.from(E.toName).length>5);function a(k){g||(g=k,Q.cover.inert=!0,Q.cover.classList.add("hide"),C.classList.add("entering"))}return B.onclick=()=>{I.start(),a("tour")},C.classList.add("welcoming"),{ui:Q,audio:I,connect(k){Q.onIntent=J=>k.queueIntent(J),B.onclick=null,g==="tour"?B.click():g==="walk"&&k.queueIntent({type:"start"})},dismiss(){C.classList.remove("welcoming","entering"),S.remove()}}}const Oi="./assets/alb_oi.webp",Nk="./assets/alb_nk.webp",IJ="./assets/alb_ij.webp",CJ="./assets/alb_cj.webp",EJ="./assets/alb_ej.webp",sJ="./assets/alb_sj.webp",gJ="./assets/alb_gj.webp",QJ="./assets/alb_qj.webp";function na({config:E,raw:A,source:t},I=!1,C=new fB){const s=new qB({config:E,rawConfig:A,source:t,audio:C,auto:!1,onIntent:G=>{G.type==="reply"&&s.showReply(G.kind,E)}});s.cover.remove(),document.body.dataset.stage="album";const g=document.createElement("main");g.className="album "+E.theme,g.innerHTML=`
    <figure><img alt=""></figure>
    <section>
      <div class="album-text" aria-live="polite" aria-atomic="true" tabindex="0">
        <h1></h1><p></p><small></small>
      </div>
      <button class="btn-primary" type="button"></button>
      <aside></aside>
    </section>`,document.body.insertBefore(g,s.root);const Q=G=>g.querySelector(G),S=Q("img"),i=Q("button"),B=Q(".album-text"),e=Q("aside"),a=[[Oi,"小狐狸在雪路上等你","给 "+E.toName,"雪落下来了","拾起星星"],[Nk,"戴着红手套的双手托起星灯","",E.note,"翻面"],[Nk,"星灯背面的寄语","",E.starText,"提着星星出发"],[IJ,"小狐狸扑进雪里，鼻尖沾了一小团雪","",E.walkLine,"跟上小狐狸"],[CJ,"手里的星灯正对石门上的星形空位","","许个愿吧","点亮星灯"],[EJ,"圣诞树、木屋和山上的钟亭亮了起来","","圣诞树亮了","走到树下"],[sJ,"小狐狸送来一封盖着星星火漆的信","","给 "+E.toName,"接过来信"]];let k=0;function J(){const[G,h,Y,n,l]=a[k];S.alt=h,S.getAttribute("src")!==G&&(S.src=G),Q("h1").textContent=Y,Q("p").textContent=n,Q("small").textContent=k===1?"—— "+E.fromName:"",i.textContent=l,e.textContent=k?"":I?"图文版":"已切换至图文版，来信内容不变",B.scrollTop=0,B.tabIndex=B.scrollHeight>B.clientHeight?0:-1,g.dataset.leaf=k}function r(){const G=innerWidth<innerHeight,h=new Image;i.disabled=!0;let Y=!1;const n=setTimeout(l,3500);function l(){if(!Y){Y=!0,clearTimeout(n);try{const m=document.createElement("canvas");m.width=h.naturalWidth||1280,m.height=h.naturalHeight||720;const p=m.getContext("2d");h.complete&&h.naturalWidth?p.drawImage(h,0,0):(p.fillStyle="#653129",p.fillRect(0,0,m.width,m.height),p.fillStyle="#f9dd98",p.textAlign="center",p.font="100px serif",p.fillText("✧",m.width/2,m.height/2)),m.className="album-final",m.setAttribute("role","img"),m.setAttribute("aria-label","你和小狐狸在圣诞树下看星灯"),g.replaceWith(m),s.holdMoment(m)}catch{g.remove()}s.showLetter(),C.setLayer(3),s.envelope.querySelector("button").focus({preventScroll:!0})}}h.onload=h.onerror=l,h.src=G?QJ:gJ}i.onclick=()=>{if(C.start(),k++,k===1&&C.foxBell(),(k===2||k===6)&&C.chime(),k===3&&C.setLayer(1),k===5&&(C.placeStar(),C.setLayer(2)),k===a.length){r();return}J()},S.onload=()=>{S.hidden=!1},S.onerror=()=>{S.getAttribute("src")!==Oi?S.src=Oi:S.hidden=!0},J(),document.documentElement.classList.add("ready")}const OB="180",iJ=0,dk=1,SJ=2,oa=1,Ya=2,fC=3,uC=0,pI=1,Bt=2,$C=0,ds=1,AC=2,Lk=3,Dk=4,BJ=5,xE=100,kJ=101,eJ=102,aJ=103,hJ=104,JJ=200,GJ=201,rJ=202,nJ=203,VS=204,qS=205,oJ=206,YJ=207,lJ=208,MJ=209,wJ=210,pJ=211,RJ=212,mJ=213,cJ=214,fS=0,OS=1,vS=2,Fs=3,zS=4,XS=5,HS=6,PS=7,vB=0,bJ=1,UJ=2,lE=0,la=1,Ma=2,wa=3,zB=4,pa=5,Ra=6,ma=7,ca=300,js=301,xs=302,Vg=303,_S=304,yi=306,RI=1e3,qE=1001,$S=1002,DI=1003,ZJ=1004,nQ=1005,Vt=1006,vi=1007,CI=1008,WJ=1008,KC=1009,ba=1010,Ua=1011,qg=1012,XB=1013,PE=1014,LI=1015,AE=1016,HB=1017,PB=1018,fg=1020,Za=35902,Wa=35899,ya=1021,ua=1022,ZI=1023,Og=1026,vg=1027,MC=1028,_B=1029,Ka=1030,$B=1031,Ak=1033,Ii=33776,Ci=33777,Ei=33778,si=33779,AB=35840,tB=35841,IB=35842,CB=35843,EB=36196,sB=37492,gB=37496,QB=37808,iB=37809,SB=37810,BB=37811,kB=37812,eB=37813,aB=37814,hB=37815,JB=37816,GB=37817,rB=37818,nB=37819,oB=37820,YB=37821,lB=36492,MB=36494,wB=36495,pB=36283,RB=36284,mB=36285,cB=36286,yJ=3200,tk=3201,Ik=0,uJ=1,nE="",_t="srgb",Ts="srgb-linear",Ji="linear",pt="srgb",Es=7680,Fk=519,KJ=512,NJ=513,dJ=514,Na=515,LJ=516,DJ=517,FJ=518,jJ=519,bB=35044,Ck=35048,jk="300 es",UC=2e3,Gi=2001;class zs{addEventListener(A,t){this._listeners===void 0&&(this._listeners={});const I=this._listeners;I[A]===void 0&&(I[A]=[]),I[A].indexOf(t)===-1&&I[A].push(t)}hasEventListener(A,t){const I=this._listeners;return I===void 0?!1:I[A]!==void 0&&I[A].indexOf(t)!==-1}removeEventListener(A,t){const I=this._listeners;if(I===void 0)return;const C=I[A];if(C!==void 0){const s=C.indexOf(t);s!==-1&&C.splice(s,1)}}dispatchEvent(A){const t=this._listeners;if(t===void 0)return;const I=t[A.type];if(I!==void 0){A.target=this;const C=I.slice(0);for(let s=0,g=C.length;s<g;s++)C[s].call(this,A);A.target=null}}}const hI=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xk=1234567;const ug=Math.PI/180,zg=180/Math.PI;function ZC(){const E=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0,I=Math.random()*4294967295|0;return(hI[E&255]+hI[E>>8&255]+hI[E>>16&255]+hI[E>>24&255]+"-"+hI[A&255]+hI[A>>8&255]+"-"+hI[A>>16&15|64]+hI[A>>24&255]+"-"+hI[t&63|128]+hI[t>>8&255]+"-"+hI[t>>16&255]+hI[t>>24&255]+hI[I&255]+hI[I>>8&255]+hI[I>>16&255]+hI[I>>24&255]).toLowerCase()}function Qt(E,A,t){return Math.max(A,Math.min(t,E))}function Ek(E,A){return(E%A+A)%A}function xJ(E,A,t,I,C){return I+(E-A)*(C-I)/(t-A)}function TJ(E,A,t){return E!==A?(t-E)/(A-E):0}function Kg(E,A,t){return(1-t)*E+t*A}function VJ(E,A,t,I){return Kg(E,A,1-Math.exp(-t*I))}function qJ(E,A=1){return A-Math.abs(Ek(E,A*2)-A)}function fJ(E,A,t){return E<=A?0:E>=t?1:(E=(E-A)/(t-A),E*E*(3-2*E))}function OJ(E,A,t){return E<=A?0:E>=t?1:(E=(E-A)/(t-A),E*E*E*(E*(E*6-15)+10))}function vJ(E,A){return E+Math.floor(Math.random()*(A-E+1))}function zJ(E,A){return E+Math.random()*(A-E)}function XJ(E){return E*(.5-Math.random())}function HJ(E){E!==void 0&&(xk=E);let A=xk+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function PJ(E){return E*ug}function _J(E){return E*zg}function $J(E){return(E&E-1)===0&&E!==0}function AG(E){return Math.pow(2,Math.ceil(Math.log(E)/Math.LN2))}function tG(E){return Math.pow(2,Math.floor(Math.log(E)/Math.LN2))}function IG(E,A,t,I,C){const s=Math.cos,g=Math.sin,Q=s(t/2),S=g(t/2),i=s((A+I)/2),B=g((A+I)/2),e=s((A-I)/2),a=g((A-I)/2),k=s((I-A)/2),J=g((I-A)/2);switch(C){case"XYX":E.set(Q*B,S*e,S*a,Q*i);break;case"YZY":E.set(S*a,Q*B,S*e,Q*i);break;case"ZXZ":E.set(S*e,S*a,Q*B,Q*i);break;case"XZX":E.set(Q*B,S*J,S*k,Q*i);break;case"YXY":E.set(S*k,Q*B,S*J,Q*i);break;case"ZYZ":E.set(S*J,S*k,Q*B,Q*i);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+C)}}function eC(E,A){switch(A.constructor){case Float32Array:return E;case Uint32Array:return E/4294967295;case Uint16Array:return E/65535;case Uint8Array:return E/255;case Int32Array:return Math.max(E/2147483647,-1);case Int16Array:return Math.max(E/32767,-1);case Int8Array:return Math.max(E/127,-1);default:throw new Error("Invalid component type.")}}function Rt(E,A){switch(A.constructor){case Float32Array:return E;case Uint32Array:return Math.round(E*4294967295);case Uint16Array:return Math.round(E*65535);case Uint8Array:return Math.round(E*255);case Int32Array:return Math.round(E*2147483647);case Int16Array:return Math.round(E*32767);case Int8Array:return Math.round(E*127);default:throw new Error("Invalid component type.")}}const lA={DEG2RAD:ug,RAD2DEG:zg,generateUUID:ZC,clamp:Qt,euclideanModulo:Ek,mapLinear:xJ,inverseLerp:TJ,lerp:Kg,damp:VJ,pingpong:qJ,smoothstep:fJ,smootherstep:OJ,randInt:vJ,randFloat:zJ,randFloatSpread:XJ,seededRandom:HJ,degToRad:PJ,radToDeg:_J,isPowerOfTwo:$J,ceilPowerOfTwo:AG,floorPowerOfTwo:tG,setQuaternionFromProperEuler:IG,normalize:Rt,denormalize:eC};class pA{constructor(A=0,t=0){pA.prototype.isVector2=!0,this.x=A,this.y=t}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,t){return this.x=A,this.y=t,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){const t=this.x,I=this.y,C=A.elements;return this.x=C[0]*t+C[3]*I+C[6],this.y=C[1]*t+C[4]*I+C[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,t){return this.x=Qt(this.x,A.x,t.x),this.y=Qt(this.y,A.y,t.y),this}clampScalar(A,t){return this.x=Qt(this.x,A,t),this.y=Qt(this.y,A,t),this}clampLength(A,t){const I=this.length();return this.divideScalar(I||1).multiplyScalar(Qt(I,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){const t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;const I=this.dot(A)/t;return Math.acos(Qt(I,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){const t=this.x-A.x,I=this.y-A.y;return t*t+I*I}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this}lerpVectors(A,t,I){return this.x=A.x+(t.x-A.x)*I,this.y=A.y+(t.y-A.y)*I,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this}rotateAround(A,t){const I=Math.cos(t),C=Math.sin(t),s=this.x-A.x,g=this.y-A.y;return this.x=s*I-g*C+A.x,this.y=s*C+g*I+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class CC{constructor(A=0,t=0,I=0,C=1){this.isQuaternion=!0,this._x=A,this._y=t,this._z=I,this._w=C}static slerpFlat(A,t,I,C,s,g,Q){let S=I[C+0],i=I[C+1],B=I[C+2],e=I[C+3];const a=s[g+0],k=s[g+1],J=s[g+2],r=s[g+3];if(Q===0){A[t+0]=S,A[t+1]=i,A[t+2]=B,A[t+3]=e;return}if(Q===1){A[t+0]=a,A[t+1]=k,A[t+2]=J,A[t+3]=r;return}if(e!==r||S!==a||i!==k||B!==J){let G=1-Q;const h=S*a+i*k+B*J+e*r,Y=h>=0?1:-1,n=1-h*h;if(n>Number.EPSILON){const m=Math.sqrt(n),p=Math.atan2(m,h*Y);G=Math.sin(G*p)/m,Q=Math.sin(Q*p)/m}const l=Q*Y;if(S=S*G+a*l,i=i*G+k*l,B=B*G+J*l,e=e*G+r*l,G===1-Q){const m=1/Math.sqrt(S*S+i*i+B*B+e*e);S*=m,i*=m,B*=m,e*=m}}A[t]=S,A[t+1]=i,A[t+2]=B,A[t+3]=e}static multiplyQuaternionsFlat(A,t,I,C,s,g){const Q=I[C],S=I[C+1],i=I[C+2],B=I[C+3],e=s[g],a=s[g+1],k=s[g+2],J=s[g+3];return A[t]=Q*J+B*e+S*k-i*a,A[t+1]=S*J+B*a+i*e-Q*k,A[t+2]=i*J+B*k+Q*a-S*e,A[t+3]=B*J-Q*e-S*a-i*k,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,t,I,C){return this._x=A,this._y=t,this._z=I,this._w=C,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,t=!0){const I=A._x,C=A._y,s=A._z,g=A._order,Q=Math.cos,S=Math.sin,i=Q(I/2),B=Q(C/2),e=Q(s/2),a=S(I/2),k=S(C/2),J=S(s/2);switch(g){case"XYZ":this._x=a*B*e+i*k*J,this._y=i*k*e-a*B*J,this._z=i*B*J+a*k*e,this._w=i*B*e-a*k*J;break;case"YXZ":this._x=a*B*e+i*k*J,this._y=i*k*e-a*B*J,this._z=i*B*J-a*k*e,this._w=i*B*e+a*k*J;break;case"ZXY":this._x=a*B*e-i*k*J,this._y=i*k*e+a*B*J,this._z=i*B*J+a*k*e,this._w=i*B*e-a*k*J;break;case"ZYX":this._x=a*B*e-i*k*J,this._y=i*k*e+a*B*J,this._z=i*B*J-a*k*e,this._w=i*B*e+a*k*J;break;case"YZX":this._x=a*B*e+i*k*J,this._y=i*k*e+a*B*J,this._z=i*B*J-a*k*e,this._w=i*B*e-a*k*J;break;case"XZY":this._x=a*B*e-i*k*J,this._y=i*k*e-a*B*J,this._z=i*B*J+a*k*e,this._w=i*B*e+a*k*J;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+g)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,t){const I=t/2,C=Math.sin(I);return this._x=A.x*C,this._y=A.y*C,this._z=A.z*C,this._w=Math.cos(I),this._onChangeCallback(),this}setFromRotationMatrix(A){const t=A.elements,I=t[0],C=t[4],s=t[8],g=t[1],Q=t[5],S=t[9],i=t[2],B=t[6],e=t[10],a=I+Q+e;if(a>0){const k=.5/Math.sqrt(a+1);this._w=.25/k,this._x=(B-S)*k,this._y=(s-i)*k,this._z=(g-C)*k}else if(I>Q&&I>e){const k=2*Math.sqrt(1+I-Q-e);this._w=(B-S)/k,this._x=.25*k,this._y=(C+g)/k,this._z=(s+i)/k}else if(Q>e){const k=2*Math.sqrt(1+Q-I-e);this._w=(s-i)/k,this._x=(C+g)/k,this._y=.25*k,this._z=(S+B)/k}else{const k=2*Math.sqrt(1+e-I-Q);this._w=(g-C)/k,this._x=(s+i)/k,this._y=(S+B)/k,this._z=.25*k}return this._onChangeCallback(),this}setFromUnitVectors(A,t){let I=A.dot(t)+1;return I<1e-8?(I=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=I):(this._x=0,this._y=-A.z,this._z=A.y,this._w=I)):(this._x=A.y*t.z-A.z*t.y,this._y=A.z*t.x-A.x*t.z,this._z=A.x*t.y-A.y*t.x,this._w=I),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(Qt(this.dot(A),-1,1)))}rotateTowards(A,t){const I=this.angleTo(A);if(I===0)return this;const C=Math.min(1,t/I);return this.slerp(A,C),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,t){const I=A._x,C=A._y,s=A._z,g=A._w,Q=t._x,S=t._y,i=t._z,B=t._w;return this._x=I*B+g*Q+C*i-s*S,this._y=C*B+g*S+s*Q-I*i,this._z=s*B+g*i+I*S-C*Q,this._w=g*B-I*Q-C*S-s*i,this._onChangeCallback(),this}slerp(A,t){if(t===0)return this;if(t===1)return this.copy(A);const I=this._x,C=this._y,s=this._z,g=this._w;let Q=g*A._w+I*A._x+C*A._y+s*A._z;if(Q<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,Q=-Q):this.copy(A),Q>=1)return this._w=g,this._x=I,this._y=C,this._z=s,this;const S=1-Q*Q;if(S<=Number.EPSILON){const k=1-t;return this._w=k*g+t*this._w,this._x=k*I+t*this._x,this._y=k*C+t*this._y,this._z=k*s+t*this._z,this.normalize(),this}const i=Math.sqrt(S),B=Math.atan2(i,Q),e=Math.sin((1-t)*B)/i,a=Math.sin(t*B)/i;return this._w=g*e+this._w*a,this._x=I*e+this._x*a,this._y=C*e+this._y*a,this._z=s*e+this._z*a,this._onChangeCallback(),this}slerpQuaternions(A,t,I){return this.copy(A).slerp(t,I)}random(){const A=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),I=Math.random(),C=Math.sqrt(1-I),s=Math.sqrt(I);return this.set(C*Math.sin(A),C*Math.cos(A),s*Math.sin(t),s*Math.cos(t))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,t=0){return this._x=A[t],this._y=A[t+1],this._z=A[t+2],this._w=A[t+3],this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._w,A}fromBufferAttribute(A,t){return this._x=A.getX(t),this._y=A.getY(t),this._z=A.getZ(t),this._w=A.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class v{constructor(A=0,t=0,I=0){v.prototype.isVector3=!0,this.x=A,this.y=t,this.z=I}set(A,t,I){return I===void 0&&(I=this.z),this.x=A,this.y=t,this.z=I,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,t){return this.x=A.x*t.x,this.y=A.y*t.y,this.z=A.z*t.z,this}applyEuler(A){return this.applyQuaternion(Tk.setFromEuler(A))}applyAxisAngle(A,t){return this.applyQuaternion(Tk.setFromAxisAngle(A,t))}applyMatrix3(A){const t=this.x,I=this.y,C=this.z,s=A.elements;return this.x=s[0]*t+s[3]*I+s[6]*C,this.y=s[1]*t+s[4]*I+s[7]*C,this.z=s[2]*t+s[5]*I+s[8]*C,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){const t=this.x,I=this.y,C=this.z,s=A.elements,g=1/(s[3]*t+s[7]*I+s[11]*C+s[15]);return this.x=(s[0]*t+s[4]*I+s[8]*C+s[12])*g,this.y=(s[1]*t+s[5]*I+s[9]*C+s[13])*g,this.z=(s[2]*t+s[6]*I+s[10]*C+s[14])*g,this}applyQuaternion(A){const t=this.x,I=this.y,C=this.z,s=A.x,g=A.y,Q=A.z,S=A.w,i=2*(g*C-Q*I),B=2*(Q*t-s*C),e=2*(s*I-g*t);return this.x=t+S*i+g*e-Q*B,this.y=I+S*B+Q*i-s*e,this.z=C+S*e+s*B-g*i,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){const t=this.x,I=this.y,C=this.z,s=A.elements;return this.x=s[0]*t+s[4]*I+s[8]*C,this.y=s[1]*t+s[5]*I+s[9]*C,this.z=s[2]*t+s[6]*I+s[10]*C,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,t){return this.x=Qt(this.x,A.x,t.x),this.y=Qt(this.y,A.y,t.y),this.z=Qt(this.z,A.z,t.z),this}clampScalar(A,t){return this.x=Qt(this.x,A,t),this.y=Qt(this.y,A,t),this.z=Qt(this.z,A,t),this}clampLength(A,t){const I=this.length();return this.divideScalar(I||1).multiplyScalar(Qt(I,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this}lerpVectors(A,t,I){return this.x=A.x+(t.x-A.x)*I,this.y=A.y+(t.y-A.y)*I,this.z=A.z+(t.z-A.z)*I,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,t){const I=A.x,C=A.y,s=A.z,g=t.x,Q=t.y,S=t.z;return this.x=C*S-s*Q,this.y=s*g-I*S,this.z=I*Q-C*g,this}projectOnVector(A){const t=A.lengthSq();if(t===0)return this.set(0,0,0);const I=A.dot(this)/t;return this.copy(A).multiplyScalar(I)}projectOnPlane(A){return zi.copy(this).projectOnVector(A),this.sub(zi)}reflect(A){return this.sub(zi.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){const t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;const I=this.dot(A)/t;return Math.acos(Qt(I,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){const t=this.x-A.x,I=this.y-A.y,C=this.z-A.z;return t*t+I*I+C*C}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,t,I){const C=Math.sin(t)*A;return this.x=C*Math.sin(I),this.y=Math.cos(t)*A,this.z=C*Math.cos(I),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,t,I){return this.x=A*Math.sin(t),this.y=I,this.z=A*Math.cos(t),this}setFromMatrixPosition(A){const t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(A){const t=this.setFromMatrixColumn(A,0).length(),I=this.setFromMatrixColumn(A,1).length(),C=this.setFromMatrixColumn(A,2).length();return this.x=t,this.y=I,this.z=C,this}setFromMatrixColumn(A,t){return this.fromArray(A.elements,t*4)}setFromMatrix3Column(A,t){return this.fromArray(A.elements,t*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const A=Math.random()*Math.PI*2,t=Math.random()*2-1,I=Math.sqrt(1-t*t);return this.x=I*Math.cos(A),this.y=t,this.z=I*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zi=new v,Tk=new CC;class st{constructor(A,t,I,C,s,g,Q,S,i){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,t,I,C,s,g,Q,S,i)}set(A,t,I,C,s,g,Q,S,i){const B=this.elements;return B[0]=A,B[1]=C,B[2]=Q,B[3]=t,B[4]=s,B[5]=S,B[6]=I,B[7]=g,B[8]=i,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){const t=this.elements,I=A.elements;return t[0]=I[0],t[1]=I[1],t[2]=I[2],t[3]=I[3],t[4]=I[4],t[5]=I[5],t[6]=I[6],t[7]=I[7],t[8]=I[8],this}extractBasis(A,t,I){return A.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),I.setFromMatrix3Column(this,2),this}setFromMatrix4(A){const t=A.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){const I=A.elements,C=t.elements,s=this.elements,g=I[0],Q=I[3],S=I[6],i=I[1],B=I[4],e=I[7],a=I[2],k=I[5],J=I[8],r=C[0],G=C[3],h=C[6],Y=C[1],n=C[4],l=C[7],m=C[2],p=C[5],M=C[8];return s[0]=g*r+Q*Y+S*m,s[3]=g*G+Q*n+S*p,s[6]=g*h+Q*l+S*M,s[1]=i*r+B*Y+e*m,s[4]=i*G+B*n+e*p,s[7]=i*h+B*l+e*M,s[2]=a*r+k*Y+J*m,s[5]=a*G+k*n+J*p,s[8]=a*h+k*l+J*M,this}multiplyScalar(A){const t=this.elements;return t[0]*=A,t[3]*=A,t[6]*=A,t[1]*=A,t[4]*=A,t[7]*=A,t[2]*=A,t[5]*=A,t[8]*=A,this}determinant(){const A=this.elements,t=A[0],I=A[1],C=A[2],s=A[3],g=A[4],Q=A[5],S=A[6],i=A[7],B=A[8];return t*g*B-t*Q*i-I*s*B+I*Q*S+C*s*i-C*g*S}invert(){const A=this.elements,t=A[0],I=A[1],C=A[2],s=A[3],g=A[4],Q=A[5],S=A[6],i=A[7],B=A[8],e=B*g-Q*i,a=Q*S-B*s,k=i*s-g*S,J=t*e+I*a+C*k;if(J===0)return this.set(0,0,0,0,0,0,0,0,0);const r=1/J;return A[0]=e*r,A[1]=(C*i-B*I)*r,A[2]=(Q*I-C*g)*r,A[3]=a*r,A[4]=(B*t-C*S)*r,A[5]=(C*s-Q*t)*r,A[6]=k*r,A[7]=(I*S-i*t)*r,A[8]=(g*t-I*s)*r,this}transpose(){let A;const t=this.elements;return A=t[1],t[1]=t[3],t[3]=A,A=t[2],t[2]=t[6],t[6]=A,A=t[5],t[5]=t[7],t[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){const t=this.elements;return A[0]=t[0],A[1]=t[3],A[2]=t[6],A[3]=t[1],A[4]=t[4],A[5]=t[7],A[6]=t[2],A[7]=t[5],A[8]=t[8],this}setUvTransform(A,t,I,C,s,g,Q){const S=Math.cos(s),i=Math.sin(s);return this.set(I*S,I*i,-I*(S*g+i*Q)+g+A,-C*i,C*S,-C*(-i*g+S*Q)+Q+t,0,0,1),this}scale(A,t){return this.premultiply(Xi.makeScale(A,t)),this}rotate(A){return this.premultiply(Xi.makeRotation(-A)),this}translate(A,t){return this.premultiply(Xi.makeTranslation(A,t)),this}makeTranslation(A,t){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,t,0,0,1),this}makeRotation(A){const t=Math.cos(A),I=Math.sin(A);return this.set(t,-I,0,I,t,0,0,0,1),this}makeScale(A,t){return this.set(A,0,0,0,t,0,0,0,1),this}equals(A){const t=this.elements,I=A.elements;for(let C=0;C<9;C++)if(t[C]!==I[C])return!1;return!0}fromArray(A,t=0){for(let I=0;I<9;I++)this.elements[I]=A[I+t];return this}toArray(A=[],t=0){const I=this.elements;return A[t]=I[0],A[t+1]=I[1],A[t+2]=I[2],A[t+3]=I[3],A[t+4]=I[4],A[t+5]=I[5],A[t+6]=I[6],A[t+7]=I[7],A[t+8]=I[8],A}clone(){return new this.constructor().fromArray(this.elements)}}const Xi=new st;function da(E){for(let A=E.length-1;A>=0;--A)if(E[A]>=65535)return!0;return!1}function Xg(E){return document.createElementNS("http://www.w3.org/1999/xhtml",E)}function CG(){const E=Xg("canvas");return E.style.display="block",E}const Vk={};function Hg(E){E in Vk||(Vk[E]=!0,console.warn(E))}function EG(E,A,t){return new Promise(function(I,C){function s(){switch(E.clientWaitSync(A,E.SYNC_FLUSH_COMMANDS_BIT,0)){case E.WAIT_FAILED:C();break;case E.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:I()}}setTimeout(s,t)})}const qk=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fk=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sG(){const E={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(C,s,g){return this.enabled===!1||s===g||!s||!g||(this.spaces[s].transfer===pt&&(C.r=tE(C.r),C.g=tE(C.g),C.b=tE(C.b)),this.spaces[s].primaries!==this.spaces[g].primaries&&(C.applyMatrix3(this.spaces[s].toXYZ),C.applyMatrix3(this.spaces[g].fromXYZ)),this.spaces[g].transfer===pt&&(C.r=Ls(C.r),C.g=Ls(C.g),C.b=Ls(C.b))),C},workingToColorSpace:function(C,s){return this.convert(C,this.workingColorSpace,s)},colorSpaceToWorking:function(C,s){return this.convert(C,s,this.workingColorSpace)},getPrimaries:function(C){return this.spaces[C].primaries},getTransfer:function(C){return C===nE?Ji:this.spaces[C].transfer},getToneMappingMode:function(C){return this.spaces[C].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(C,s=this.workingColorSpace){return C.fromArray(this.spaces[s].luminanceCoefficients)},define:function(C){Object.assign(this.spaces,C)},_getMatrix:function(C,s,g){return C.copy(this.spaces[s].toXYZ).multiply(this.spaces[g].fromXYZ)},_getDrawingBufferColorSpace:function(C){return this.spaces[C].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(C=this.workingColorSpace){return this.spaces[C].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(C,s){return Hg("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),E.workingToColorSpace(C,s)},toWorkingColorSpace:function(C,s){return Hg("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),E.colorSpaceToWorking(C,s)}},A=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],I=[.3127,.329];return E.define({[Ts]:{primaries:A,whitePoint:I,transfer:Ji,toXYZ:qk,fromXYZ:fk,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:A,whitePoint:I,transfer:pt,toXYZ:qk,fromXYZ:fk,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),E}const nt=sG();function tE(E){return E<.04045?E*.0773993808:Math.pow(E*.9478672986+.0521327014,2.4)}function Ls(E){return E<.0031308?E*12.92:1.055*Math.pow(E,.41666)-.055}let ss;class gG{static getDataURL(A,t="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let I;if(A instanceof HTMLCanvasElement)I=A;else{ss===void 0&&(ss=Xg("canvas")),ss.width=A.width,ss.height=A.height;const C=ss.getContext("2d");A instanceof ImageData?C.putImageData(A,0,0):C.drawImage(A,0,0,A.width,A.height),I=ss}return I.toDataURL(t)}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const t=Xg("canvas");t.width=A.width,t.height=A.height;const I=t.getContext("2d");I.drawImage(A,0,0,A.width,A.height);const C=I.getImageData(0,0,A.width,A.height),s=C.data;for(let g=0;g<s.length;g++)s[g]=tE(s[g]/255)*255;return I.putImageData(C,0,0),t}else if(A.data){const t=A.data.slice(0);for(let I=0;I<t.length;I++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[I]=Math.floor(tE(t[I]/255)*255):t[I]=tE(t[I]);return{data:t,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}}let QG=0;class sk{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:QG++}),this.uuid=ZC(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?A.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?A.set(t.displayHeight,t.displayWidth,0):t!==null?A.set(t.width,t.height,t.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){const t=A===void 0||typeof A=="string";if(!t&&A.images[this.uuid]!==void 0)return A.images[this.uuid];const I={uuid:this.uuid,url:""},C=this.data;if(C!==null){let s;if(Array.isArray(C)){s=[];for(let g=0,Q=C.length;g<Q;g++)C[g].isDataTexture?s.push(Hi(C[g].image)):s.push(Hi(C[g]))}else s=Hi(C);I.url=s}return t||(A.images[this.uuid]=I),I}}function Hi(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap?gG.getDataURL(E):E.data?{data:Array.from(E.data),width:E.width,height:E.height,type:E.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let iG=0;const Pi=new v;class aI extends zs{constructor(A=aI.DEFAULT_IMAGE,t=aI.DEFAULT_MAPPING,I=qE,C=qE,s=Vt,g=CI,Q=ZI,S=KC,i=aI.DEFAULT_ANISOTROPY,B=nE){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iG++}),this.uuid=ZC(),this.name="",this.source=new sk(A),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=I,this.wrapT=C,this.magFilter=s,this.minFilter=g,this.anisotropy=i,this.format=Q,this.internalFormat=null,this.type=S,this.offset=new pA(0,0),this.repeat=new pA(1,1),this.center=new pA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=B,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pi).x}get height(){return this.source.getSize(Pi).y}get depth(){return this.source.getSize(Pi).z}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(const t in A){const I=A[t];if(I===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const C=this[t];if(C===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}C&&I&&C.isVector2&&I.isVector2||C&&I&&C.isVector3&&I.isVector3||C&&I&&C.isMatrix3&&I.isMatrix3?C.copy(I):this[t]=I}}toJSON(A){const t=A===void 0||typeof A=="string";if(!t&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];const I={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(I.userData=this.userData),t||(A.textures[this.uuid]=I),I}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==ca)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case RI:A.x=A.x-Math.floor(A.x);break;case qE:A.x=A.x<0?0:1;break;case $S:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case RI:A.y=A.y-Math.floor(A.y);break;case qE:A.y=A.y<0?0:1;break;case $S:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}}aI.DEFAULT_IMAGE=null;aI.DEFAULT_MAPPING=ca;aI.DEFAULT_ANISOTROPY=1;class Zt{constructor(A=0,t=0,I=0,C=1){Zt.prototype.isVector4=!0,this.x=A,this.y=t,this.z=I,this.w=C}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,t,I,C){return this.x=A,this.y=t,this.z=I,this.w=C,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this.w=A.w+t.w,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this.w+=A.w*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this.w=A.w-t.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){const t=this.x,I=this.y,C=this.z,s=this.w,g=A.elements;return this.x=g[0]*t+g[4]*I+g[8]*C+g[12]*s,this.y=g[1]*t+g[5]*I+g[9]*C+g[13]*s,this.z=g[2]*t+g[6]*I+g[10]*C+g[14]*s,this.w=g[3]*t+g[7]*I+g[11]*C+g[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);const t=Math.sqrt(1-A.w*A.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/t,this.y=A.y/t,this.z=A.z/t),this}setAxisAngleFromRotationMatrix(A){let t,I,C,s;const S=A.elements,i=S[0],B=S[4],e=S[8],a=S[1],k=S[5],J=S[9],r=S[2],G=S[6],h=S[10];if(Math.abs(B-a)<.01&&Math.abs(e-r)<.01&&Math.abs(J-G)<.01){if(Math.abs(B+a)<.1&&Math.abs(e+r)<.1&&Math.abs(J+G)<.1&&Math.abs(i+k+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const n=(i+1)/2,l=(k+1)/2,m=(h+1)/2,p=(B+a)/4,M=(e+r)/4,R=(J+G)/4;return n>l&&n>m?n<.01?(I=0,C=.707106781,s=.707106781):(I=Math.sqrt(n),C=p/I,s=M/I):l>m?l<.01?(I=.707106781,C=0,s=.707106781):(C=Math.sqrt(l),I=p/C,s=R/C):m<.01?(I=.707106781,C=.707106781,s=0):(s=Math.sqrt(m),I=M/s,C=R/s),this.set(I,C,s,t),this}let Y=Math.sqrt((G-J)*(G-J)+(e-r)*(e-r)+(a-B)*(a-B));return Math.abs(Y)<.001&&(Y=1),this.x=(G-J)/Y,this.y=(e-r)/Y,this.z=(a-B)/Y,this.w=Math.acos((i+k+h-1)/2),this}setFromMatrixPosition(A){const t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,t){return this.x=Qt(this.x,A.x,t.x),this.y=Qt(this.y,A.y,t.y),this.z=Qt(this.z,A.z,t.z),this.w=Qt(this.w,A.w,t.w),this}clampScalar(A,t){return this.x=Qt(this.x,A,t),this.y=Qt(this.y,A,t),this.z=Qt(this.z,A,t),this.w=Qt(this.w,A,t),this}clampLength(A,t){const I=this.length();return this.divideScalar(I||1).multiplyScalar(Qt(I,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this.w+=(A.w-this.w)*t,this}lerpVectors(A,t,I){return this.x=A.x+(t.x-A.x)*I,this.y=A.y+(t.y-A.y)*I,this.z=A.z+(t.z-A.z)*I,this.w=A.w+(t.w-A.w)*I,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this.w=A[t+3],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A[t+3]=this.w,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this.w=A.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class SG extends zs{constructor(A=1,t=1,I={}){super(),I=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},I),this.isRenderTarget=!0,this.width=A,this.height=t,this.depth=I.depth,this.scissor=new Zt(0,0,A,t),this.scissorTest=!1,this.viewport=new Zt(0,0,A,t);const C={width:A,height:t,depth:I.depth},s=new aI(C);this.textures=[];const g=I.count;for(let Q=0;Q<g;Q++)this.textures[Q]=s.clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;this._setTextureOptions(I),this.depthBuffer=I.depthBuffer,this.stencilBuffer=I.stencilBuffer,this.resolveDepthBuffer=I.resolveDepthBuffer,this.resolveStencilBuffer=I.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=I.depthTexture,this.samples=I.samples,this.multiview=I.multiview}_setTextureOptions(A={}){const t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(t.mapping=A.mapping),A.wrapS!==void 0&&(t.wrapS=A.wrapS),A.wrapT!==void 0&&(t.wrapT=A.wrapT),A.wrapR!==void 0&&(t.wrapR=A.wrapR),A.magFilter!==void 0&&(t.magFilter=A.magFilter),A.minFilter!==void 0&&(t.minFilter=A.minFilter),A.format!==void 0&&(t.format=A.format),A.type!==void 0&&(t.type=A.type),A.anisotropy!==void 0&&(t.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(t.colorSpace=A.colorSpace),A.flipY!==void 0&&(t.flipY=A.flipY),A.generateMipmaps!==void 0&&(t.generateMipmaps=A.generateMipmaps),A.internalFormat!==void 0&&(t.internalFormat=A.internalFormat);for(let I=0;I<this.textures.length;I++)this.textures[I].setValues(t)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),A!==null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,t,I=1){if(this.width!==A||this.height!==t||this.depth!==I){this.width=A,this.height=t,this.depth=I;for(let C=0,s=this.textures.length;C<s;C++)this.textures[C].image.width=A,this.textures[C].image.height=t,this.textures[C].image.depth=I,this.textures[C].isArrayTexture=this.textures[C].image.depth>1;this.dispose()}this.viewport.set(0,0,A,t),this.scissor.set(0,0,A,t)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,I=A.textures.length;t<I;t++){this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const C=Object.assign({},A.textures[t].image);this.textures[t].source=new sk(C)}return this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rC extends SG{constructor(A=1,t=1,I={}){super(A,t,I),this.isWebGLRenderTarget=!0}}class La extends aI{constructor(A=null,t=1,I=1,C=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:t,height:I,depth:C},this.magFilter=DI,this.minFilter=DI,this.wrapR=qE,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}}class BG extends aI{constructor(A=null,t=1,I=1,C=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:t,height:I,depth:C},this.magFilter=DI,this.minFilter=DI,this.wrapR=qE,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mE{constructor(A=new v(1/0,1/0,1/0),t=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=t}set(A,t){return this.min.copy(A),this.max.copy(t),this}setFromArray(A){this.makeEmpty();for(let t=0,I=A.length;t<I;t+=3)this.expandByPoint(EC.fromArray(A,t));return this}setFromBufferAttribute(A){this.makeEmpty();for(let t=0,I=A.count;t<I;t++)this.expandByPoint(EC.fromBufferAttribute(A,t));return this}setFromPoints(A){this.makeEmpty();for(let t=0,I=A.length;t<I;t++)this.expandByPoint(A[t]);return this}setFromCenterAndSize(A,t){const I=EC.copy(t).multiplyScalar(.5);return this.min.copy(A).sub(I),this.max.copy(A).add(I),this}setFromObject(A,t=!1){return this.makeEmpty(),this.expandByObject(A,t)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,t=!1){A.updateWorldMatrix(!1,!1);const I=A.geometry;if(I!==void 0){const s=I.getAttribute("position");if(t===!0&&s!==void 0&&A.isInstancedMesh!==!0)for(let g=0,Q=s.count;g<Q;g++)A.isMesh===!0?A.getVertexPosition(g,EC):EC.fromBufferAttribute(s,g),EC.applyMatrix4(A.matrixWorld),this.expandByPoint(EC);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),oQ.copy(A.boundingBox)):(I.boundingBox===null&&I.computeBoundingBox(),oQ.copy(I.boundingBox)),oQ.applyMatrix4(A.matrixWorld),this.union(oQ)}const C=A.children;for(let s=0,g=C.length;s<g;s++)this.expandByObject(C[s],t);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,t){return t.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,EC),EC.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let t,I;return A.normal.x>0?(t=A.normal.x*this.min.x,I=A.normal.x*this.max.x):(t=A.normal.x*this.max.x,I=A.normal.x*this.min.x),A.normal.y>0?(t+=A.normal.y*this.min.y,I+=A.normal.y*this.max.y):(t+=A.normal.y*this.max.y,I+=A.normal.y*this.min.y),A.normal.z>0?(t+=A.normal.z*this.min.z,I+=A.normal.z*this.max.z):(t+=A.normal.z*this.max.z,I+=A.normal.z*this.min.z),t<=-A.constant&&I>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(Eg),YQ.subVectors(this.max,Eg),gs.subVectors(A.a,Eg),Qs.subVectors(A.b,Eg),is.subVectors(A.c,Eg),SE.subVectors(Qs,gs),BE.subVectors(is,Qs),ZE.subVectors(gs,is);let t=[0,-SE.z,SE.y,0,-BE.z,BE.y,0,-ZE.z,ZE.y,SE.z,0,-SE.x,BE.z,0,-BE.x,ZE.z,0,-ZE.x,-SE.y,SE.x,0,-BE.y,BE.x,0,-ZE.y,ZE.x,0];return!_i(t,gs,Qs,is,YQ)||(t=[1,0,0,0,1,0,0,0,1],!_i(t,gs,Qs,is,YQ))?!1:(lQ.crossVectors(SE,BE),t=[lQ.x,lQ.y,lQ.z],_i(t,gs,Qs,is,YQ))}clampPoint(A,t){return t.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,EC).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(EC).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(DC[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),DC[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),DC[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),DC[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),DC[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),DC[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),DC[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),DC[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(DC),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}}const DC=[new v,new v,new v,new v,new v,new v,new v,new v],EC=new v,oQ=new mE,gs=new v,Qs=new v,is=new v,SE=new v,BE=new v,ZE=new v,Eg=new v,YQ=new v,lQ=new v,WE=new v;function _i(E,A,t,I,C){for(let s=0,g=E.length-3;s<=g;s+=3){WE.fromArray(E,s);const Q=C.x*Math.abs(WE.x)+C.y*Math.abs(WE.y)+C.z*Math.abs(WE.z),S=A.dot(WE),i=t.dot(WE),B=I.dot(WE);if(Math.max(-Math.max(S,i,B),Math.min(S,i,B))>Q)return!1}return!0}const kG=new mE,sg=new v,$i=new v;class As{constructor(A=new v,t=-1){this.isSphere=!0,this.center=A,this.radius=t}set(A,t){return this.center.copy(A),this.radius=t,this}setFromPoints(A,t){const I=this.center;t!==void 0?I.copy(t):kG.setFromPoints(A).getCenter(I);let C=0;for(let s=0,g=A.length;s<g;s++)C=Math.max(C,I.distanceToSquared(A[s]));return this.radius=Math.sqrt(C),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){const t=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=t*t}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,t){const I=this.center.distanceToSquared(A);return t.copy(A),I>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;sg.subVectors(A,this.center);const t=sg.lengthSq();if(t>this.radius*this.radius){const I=Math.sqrt(t),C=(I-this.radius)*.5;this.center.addScaledVector(sg,C/I),this.radius+=C}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):($i.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(sg.copy(A.center).add($i)),this.expandByPoint(sg.copy(A.center).sub($i))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}}const FC=new v,AS=new v,MQ=new v,kE=new v,tS=new v,wQ=new v,IS=new v;class ui{constructor(A=new v,t=new v(0,0,-1)){this.origin=A,this.direction=t}set(A,t){return this.origin.copy(A),this.direction.copy(t),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,t){return t.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,FC)),this}closestPointToPoint(A,t){t.subVectors(A,this.origin);const I=t.dot(this.direction);return I<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,I)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){const t=FC.subVectors(A,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(A):(FC.copy(this.origin).addScaledVector(this.direction,t),FC.distanceToSquared(A))}distanceSqToSegment(A,t,I,C){AS.copy(A).add(t).multiplyScalar(.5),MQ.copy(t).sub(A).normalize(),kE.copy(this.origin).sub(AS);const s=A.distanceTo(t)*.5,g=-this.direction.dot(MQ),Q=kE.dot(this.direction),S=-kE.dot(MQ),i=kE.lengthSq(),B=Math.abs(1-g*g);let e,a,k,J;if(B>0)if(e=g*S-Q,a=g*Q-S,J=s*B,e>=0)if(a>=-J)if(a<=J){const r=1/B;e*=r,a*=r,k=e*(e+g*a+2*Q)+a*(g*e+a+2*S)+i}else a=s,e=Math.max(0,-(g*a+Q)),k=-e*e+a*(a+2*S)+i;else a=-s,e=Math.max(0,-(g*a+Q)),k=-e*e+a*(a+2*S)+i;else a<=-J?(e=Math.max(0,-(-g*s+Q)),a=e>0?-s:Math.min(Math.max(-s,-S),s),k=-e*e+a*(a+2*S)+i):a<=J?(e=0,a=Math.min(Math.max(-s,-S),s),k=a*(a+2*S)+i):(e=Math.max(0,-(g*s+Q)),a=e>0?s:Math.min(Math.max(-s,-S),s),k=-e*e+a*(a+2*S)+i);else a=g>0?-s:s,e=Math.max(0,-(g*a+Q)),k=-e*e+a*(a+2*S)+i;return I&&I.copy(this.origin).addScaledVector(this.direction,e),C&&C.copy(AS).addScaledVector(MQ,a),k}intersectSphere(A,t){FC.subVectors(A.center,this.origin);const I=FC.dot(this.direction),C=FC.dot(FC)-I*I,s=A.radius*A.radius;if(C>s)return null;const g=Math.sqrt(s-C),Q=I-g,S=I+g;return S<0?null:Q<0?this.at(S,t):this.at(Q,t)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){const t=A.normal.dot(this.direction);if(t===0)return A.distanceToPoint(this.origin)===0?0:null;const I=-(this.origin.dot(A.normal)+A.constant)/t;return I>=0?I:null}intersectPlane(A,t){const I=this.distanceToPlane(A);return I===null?null:this.at(I,t)}intersectsPlane(A){const t=A.distanceToPoint(this.origin);return t===0||A.normal.dot(this.direction)*t<0}intersectBox(A,t){let I,C,s,g,Q,S;const i=1/this.direction.x,B=1/this.direction.y,e=1/this.direction.z,a=this.origin;return i>=0?(I=(A.min.x-a.x)*i,C=(A.max.x-a.x)*i):(I=(A.max.x-a.x)*i,C=(A.min.x-a.x)*i),B>=0?(s=(A.min.y-a.y)*B,g=(A.max.y-a.y)*B):(s=(A.max.y-a.y)*B,g=(A.min.y-a.y)*B),I>g||s>C||((s>I||isNaN(I))&&(I=s),(g<C||isNaN(C))&&(C=g),e>=0?(Q=(A.min.z-a.z)*e,S=(A.max.z-a.z)*e):(Q=(A.max.z-a.z)*e,S=(A.min.z-a.z)*e),I>S||Q>C)||((Q>I||I!==I)&&(I=Q),(S<C||C!==C)&&(C=S),C<0)?null:this.at(I>=0?I:C,t)}intersectsBox(A){return this.intersectBox(A,FC)!==null}intersectTriangle(A,t,I,C,s){tS.subVectors(t,A),wQ.subVectors(I,A),IS.crossVectors(tS,wQ);let g=this.direction.dot(IS),Q;if(g>0){if(C)return null;Q=1}else if(g<0)Q=-1,g=-g;else return null;kE.subVectors(this.origin,A);const S=Q*this.direction.dot(wQ.crossVectors(kE,wQ));if(S<0)return null;const i=Q*this.direction.dot(tS.cross(kE));if(i<0||S+i>g)return null;const B=-Q*kE.dot(IS);return B<0?null:this.at(B/g,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class at{constructor(A,t,I,C,s,g,Q,S,i,B,e,a,k,J,r,G){at.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,t,I,C,s,g,Q,S,i,B,e,a,k,J,r,G)}set(A,t,I,C,s,g,Q,S,i,B,e,a,k,J,r,G){const h=this.elements;return h[0]=A,h[4]=t,h[8]=I,h[12]=C,h[1]=s,h[5]=g,h[9]=Q,h[13]=S,h[2]=i,h[6]=B,h[10]=e,h[14]=a,h[3]=k,h[7]=J,h[11]=r,h[15]=G,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(A){const t=this.elements,I=A.elements;return t[0]=I[0],t[1]=I[1],t[2]=I[2],t[3]=I[3],t[4]=I[4],t[5]=I[5],t[6]=I[6],t[7]=I[7],t[8]=I[8],t[9]=I[9],t[10]=I[10],t[11]=I[11],t[12]=I[12],t[13]=I[13],t[14]=I[14],t[15]=I[15],this}copyPosition(A){const t=this.elements,I=A.elements;return t[12]=I[12],t[13]=I[13],t[14]=I[14],this}setFromMatrix3(A){const t=A.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(A,t,I){return A.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),I.setFromMatrixColumn(this,2),this}makeBasis(A,t,I){return this.set(A.x,t.x,I.x,0,A.y,t.y,I.y,0,A.z,t.z,I.z,0,0,0,0,1),this}extractRotation(A){const t=this.elements,I=A.elements,C=1/Ss.setFromMatrixColumn(A,0).length(),s=1/Ss.setFromMatrixColumn(A,1).length(),g=1/Ss.setFromMatrixColumn(A,2).length();return t[0]=I[0]*C,t[1]=I[1]*C,t[2]=I[2]*C,t[3]=0,t[4]=I[4]*s,t[5]=I[5]*s,t[6]=I[6]*s,t[7]=0,t[8]=I[8]*g,t[9]=I[9]*g,t[10]=I[10]*g,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(A){const t=this.elements,I=A.x,C=A.y,s=A.z,g=Math.cos(I),Q=Math.sin(I),S=Math.cos(C),i=Math.sin(C),B=Math.cos(s),e=Math.sin(s);if(A.order==="XYZ"){const a=g*B,k=g*e,J=Q*B,r=Q*e;t[0]=S*B,t[4]=-S*e,t[8]=i,t[1]=k+J*i,t[5]=a-r*i,t[9]=-Q*S,t[2]=r-a*i,t[6]=J+k*i,t[10]=g*S}else if(A.order==="YXZ"){const a=S*B,k=S*e,J=i*B,r=i*e;t[0]=a+r*Q,t[4]=J*Q-k,t[8]=g*i,t[1]=g*e,t[5]=g*B,t[9]=-Q,t[2]=k*Q-J,t[6]=r+a*Q,t[10]=g*S}else if(A.order==="ZXY"){const a=S*B,k=S*e,J=i*B,r=i*e;t[0]=a-r*Q,t[4]=-g*e,t[8]=J+k*Q,t[1]=k+J*Q,t[5]=g*B,t[9]=r-a*Q,t[2]=-g*i,t[6]=Q,t[10]=g*S}else if(A.order==="ZYX"){const a=g*B,k=g*e,J=Q*B,r=Q*e;t[0]=S*B,t[4]=J*i-k,t[8]=a*i+r,t[1]=S*e,t[5]=r*i+a,t[9]=k*i-J,t[2]=-i,t[6]=Q*S,t[10]=g*S}else if(A.order==="YZX"){const a=g*S,k=g*i,J=Q*S,r=Q*i;t[0]=S*B,t[4]=r-a*e,t[8]=J*e+k,t[1]=e,t[5]=g*B,t[9]=-Q*B,t[2]=-i*B,t[6]=k*e+J,t[10]=a-r*e}else if(A.order==="XZY"){const a=g*S,k=g*i,J=Q*S,r=Q*i;t[0]=S*B,t[4]=-e,t[8]=i*B,t[1]=a*e+r,t[5]=g*B,t[9]=k*e-J,t[2]=J*e-k,t[6]=Q*B,t[10]=r*e+a}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(A){return this.compose(eG,A,aG)}lookAt(A,t,I){const C=this.elements;return uI.subVectors(A,t),uI.lengthSq()===0&&(uI.z=1),uI.normalize(),eE.crossVectors(I,uI),eE.lengthSq()===0&&(Math.abs(I.z)===1?uI.x+=1e-4:uI.z+=1e-4,uI.normalize(),eE.crossVectors(I,uI)),eE.normalize(),pQ.crossVectors(uI,eE),C[0]=eE.x,C[4]=pQ.x,C[8]=uI.x,C[1]=eE.y,C[5]=pQ.y,C[9]=uI.y,C[2]=eE.z,C[6]=pQ.z,C[10]=uI.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){const I=A.elements,C=t.elements,s=this.elements,g=I[0],Q=I[4],S=I[8],i=I[12],B=I[1],e=I[5],a=I[9],k=I[13],J=I[2],r=I[6],G=I[10],h=I[14],Y=I[3],n=I[7],l=I[11],m=I[15],p=C[0],M=C[4],R=C[8],o=C[12],w=C[1],U=C[5],b=C[9],Z=C[13],K=C[2],F=C[6],L=C[10],V=C[14],O=C[3],x=C[7],j=C[11],W=C[15];return s[0]=g*p+Q*w+S*K+i*O,s[4]=g*M+Q*U+S*F+i*x,s[8]=g*R+Q*b+S*L+i*j,s[12]=g*o+Q*Z+S*V+i*W,s[1]=B*p+e*w+a*K+k*O,s[5]=B*M+e*U+a*F+k*x,s[9]=B*R+e*b+a*L+k*j,s[13]=B*o+e*Z+a*V+k*W,s[2]=J*p+r*w+G*K+h*O,s[6]=J*M+r*U+G*F+h*x,s[10]=J*R+r*b+G*L+h*j,s[14]=J*o+r*Z+G*V+h*W,s[3]=Y*p+n*w+l*K+m*O,s[7]=Y*M+n*U+l*F+m*x,s[11]=Y*R+n*b+l*L+m*j,s[15]=Y*o+n*Z+l*V+m*W,this}multiplyScalar(A){const t=this.elements;return t[0]*=A,t[4]*=A,t[8]*=A,t[12]*=A,t[1]*=A,t[5]*=A,t[9]*=A,t[13]*=A,t[2]*=A,t[6]*=A,t[10]*=A,t[14]*=A,t[3]*=A,t[7]*=A,t[11]*=A,t[15]*=A,this}determinant(){const A=this.elements,t=A[0],I=A[4],C=A[8],s=A[12],g=A[1],Q=A[5],S=A[9],i=A[13],B=A[2],e=A[6],a=A[10],k=A[14],J=A[3],r=A[7],G=A[11],h=A[15];return J*(+s*S*e-C*i*e-s*Q*a+I*i*a+C*Q*k-I*S*k)+r*(+t*S*k-t*i*a+s*g*a-C*g*k+C*i*B-s*S*B)+G*(+t*i*e-t*Q*k-s*g*e+I*g*k+s*Q*B-I*i*B)+h*(-C*Q*B-t*S*e+t*Q*a+C*g*e-I*g*a+I*S*B)}transpose(){const A=this.elements;let t;return t=A[1],A[1]=A[4],A[4]=t,t=A[2],A[2]=A[8],A[8]=t,t=A[6],A[6]=A[9],A[9]=t,t=A[3],A[3]=A[12],A[12]=t,t=A[7],A[7]=A[13],A[13]=t,t=A[11],A[11]=A[14],A[14]=t,this}setPosition(A,t,I){const C=this.elements;return A.isVector3?(C[12]=A.x,C[13]=A.y,C[14]=A.z):(C[12]=A,C[13]=t,C[14]=I),this}invert(){const A=this.elements,t=A[0],I=A[1],C=A[2],s=A[3],g=A[4],Q=A[5],S=A[6],i=A[7],B=A[8],e=A[9],a=A[10],k=A[11],J=A[12],r=A[13],G=A[14],h=A[15],Y=e*G*i-r*a*i+r*S*k-Q*G*k-e*S*h+Q*a*h,n=J*a*i-B*G*i-J*S*k+g*G*k+B*S*h-g*a*h,l=B*r*i-J*e*i+J*Q*k-g*r*k-B*Q*h+g*e*h,m=J*e*S-B*r*S-J*Q*a+g*r*a+B*Q*G-g*e*G,p=t*Y+I*n+C*l+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/p;return A[0]=Y*M,A[1]=(r*a*s-e*G*s-r*C*k+I*G*k+e*C*h-I*a*h)*M,A[2]=(Q*G*s-r*S*s+r*C*i-I*G*i-Q*C*h+I*S*h)*M,A[3]=(e*S*s-Q*a*s-e*C*i+I*a*i+Q*C*k-I*S*k)*M,A[4]=n*M,A[5]=(B*G*s-J*a*s+J*C*k-t*G*k-B*C*h+t*a*h)*M,A[6]=(J*S*s-g*G*s-J*C*i+t*G*i+g*C*h-t*S*h)*M,A[7]=(g*a*s-B*S*s+B*C*i-t*a*i-g*C*k+t*S*k)*M,A[8]=l*M,A[9]=(J*e*s-B*r*s-J*I*k+t*r*k+B*I*h-t*e*h)*M,A[10]=(g*r*s-J*Q*s+J*I*i-t*r*i-g*I*h+t*Q*h)*M,A[11]=(B*Q*s-g*e*s-B*I*i+t*e*i+g*I*k-t*Q*k)*M,A[12]=m*M,A[13]=(B*r*C-J*e*C+J*I*a-t*r*a-B*I*G+t*e*G)*M,A[14]=(J*Q*C-g*r*C-J*I*S+t*r*S+g*I*G-t*Q*G)*M,A[15]=(g*e*C-B*Q*C+B*I*S-t*e*S-g*I*a+t*Q*a)*M,this}scale(A){const t=this.elements,I=A.x,C=A.y,s=A.z;return t[0]*=I,t[4]*=C,t[8]*=s,t[1]*=I,t[5]*=C,t[9]*=s,t[2]*=I,t[6]*=C,t[10]*=s,t[3]*=I,t[7]*=C,t[11]*=s,this}getMaxScaleOnAxis(){const A=this.elements,t=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],I=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],C=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(t,I,C))}makeTranslation(A,t,I){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,t,0,0,1,I,0,0,0,1),this}makeRotationX(A){const t=Math.cos(A),I=Math.sin(A);return this.set(1,0,0,0,0,t,-I,0,0,I,t,0,0,0,0,1),this}makeRotationY(A){const t=Math.cos(A),I=Math.sin(A);return this.set(t,0,I,0,0,1,0,0,-I,0,t,0,0,0,0,1),this}makeRotationZ(A){const t=Math.cos(A),I=Math.sin(A);return this.set(t,-I,0,0,I,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,t){const I=Math.cos(t),C=Math.sin(t),s=1-I,g=A.x,Q=A.y,S=A.z,i=s*g,B=s*Q;return this.set(i*g+I,i*Q-C*S,i*S+C*Q,0,i*Q+C*S,B*Q+I,B*S-C*g,0,i*S-C*Q,B*S+C*g,s*S*S+I,0,0,0,0,1),this}makeScale(A,t,I){return this.set(A,0,0,0,0,t,0,0,0,0,I,0,0,0,0,1),this}makeShear(A,t,I,C,s,g){return this.set(1,I,s,0,A,1,g,0,t,C,1,0,0,0,0,1),this}compose(A,t,I){const C=this.elements,s=t._x,g=t._y,Q=t._z,S=t._w,i=s+s,B=g+g,e=Q+Q,a=s*i,k=s*B,J=s*e,r=g*B,G=g*e,h=Q*e,Y=S*i,n=S*B,l=S*e,m=I.x,p=I.y,M=I.z;return C[0]=(1-(r+h))*m,C[1]=(k+l)*m,C[2]=(J-n)*m,C[3]=0,C[4]=(k-l)*p,C[5]=(1-(a+h))*p,C[6]=(G+Y)*p,C[7]=0,C[8]=(J+n)*M,C[9]=(G-Y)*M,C[10]=(1-(a+r))*M,C[11]=0,C[12]=A.x,C[13]=A.y,C[14]=A.z,C[15]=1,this}decompose(A,t,I){const C=this.elements;let s=Ss.set(C[0],C[1],C[2]).length();const g=Ss.set(C[4],C[5],C[6]).length(),Q=Ss.set(C[8],C[9],C[10]).length();this.determinant()<0&&(s=-s),A.x=C[12],A.y=C[13],A.z=C[14],sC.copy(this);const i=1/s,B=1/g,e=1/Q;return sC.elements[0]*=i,sC.elements[1]*=i,sC.elements[2]*=i,sC.elements[4]*=B,sC.elements[5]*=B,sC.elements[6]*=B,sC.elements[8]*=e,sC.elements[9]*=e,sC.elements[10]*=e,t.setFromRotationMatrix(sC),I.x=s,I.y=g,I.z=Q,this}makePerspective(A,t,I,C,s,g,Q=UC,S=!1){const i=this.elements,B=2*s/(t-A),e=2*s/(I-C),a=(t+A)/(t-A),k=(I+C)/(I-C);let J,r;if(S)J=s/(g-s),r=g*s/(g-s);else if(Q===UC)J=-(g+s)/(g-s),r=-2*g*s/(g-s);else if(Q===Gi)J=-g/(g-s),r=-g*s/(g-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Q);return i[0]=B,i[4]=0,i[8]=a,i[12]=0,i[1]=0,i[5]=e,i[9]=k,i[13]=0,i[2]=0,i[6]=0,i[10]=J,i[14]=r,i[3]=0,i[7]=0,i[11]=-1,i[15]=0,this}makeOrthographic(A,t,I,C,s,g,Q=UC,S=!1){const i=this.elements,B=2/(t-A),e=2/(I-C),a=-(t+A)/(t-A),k=-(I+C)/(I-C);let J,r;if(S)J=1/(g-s),r=g/(g-s);else if(Q===UC)J=-2/(g-s),r=-(g+s)/(g-s);else if(Q===Gi)J=-1/(g-s),r=-s/(g-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Q);return i[0]=B,i[4]=0,i[8]=0,i[12]=a,i[1]=0,i[5]=e,i[9]=0,i[13]=k,i[2]=0,i[6]=0,i[10]=J,i[14]=r,i[3]=0,i[7]=0,i[11]=0,i[15]=1,this}equals(A){const t=this.elements,I=A.elements;for(let C=0;C<16;C++)if(t[C]!==I[C])return!1;return!0}fromArray(A,t=0){for(let I=0;I<16;I++)this.elements[I]=A[I+t];return this}toArray(A=[],t=0){const I=this.elements;return A[t]=I[0],A[t+1]=I[1],A[t+2]=I[2],A[t+3]=I[3],A[t+4]=I[4],A[t+5]=I[5],A[t+6]=I[6],A[t+7]=I[7],A[t+8]=I[8],A[t+9]=I[9],A[t+10]=I[10],A[t+11]=I[11],A[t+12]=I[12],A[t+13]=I[13],A[t+14]=I[14],A[t+15]=I[15],A}}const Ss=new v,sC=new at,eG=new v(0,0,0),aG=new v(1,1,1),eE=new v,pQ=new v,uI=new v,Ok=new at,vk=new CC;class FI{constructor(A=0,t=0,I=0,C=FI.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=t,this._z=I,this._order=C}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,t,I,C=this._order){return this._x=A,this._y=t,this._z=I,this._order=C,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,t=this._order,I=!0){const C=A.elements,s=C[0],g=C[4],Q=C[8],S=C[1],i=C[5],B=C[9],e=C[2],a=C[6],k=C[10];switch(t){case"XYZ":this._y=Math.asin(Qt(Q,-1,1)),Math.abs(Q)<.9999999?(this._x=Math.atan2(-B,k),this._z=Math.atan2(-g,s)):(this._x=Math.atan2(a,i),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(B,-1,1)),Math.abs(B)<.9999999?(this._y=Math.atan2(Q,k),this._z=Math.atan2(S,i)):(this._y=Math.atan2(-e,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(-e,k),this._z=Math.atan2(-g,i)):(this._y=0,this._z=Math.atan2(S,s));break;case"ZYX":this._y=Math.asin(-Qt(e,-1,1)),Math.abs(e)<.9999999?(this._x=Math.atan2(a,k),this._z=Math.atan2(S,s)):(this._x=0,this._z=Math.atan2(-g,i));break;case"YZX":this._z=Math.asin(Qt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(-B,i),this._y=Math.atan2(-e,s)):(this._x=0,this._y=Math.atan2(Q,k));break;case"XZY":this._z=Math.asin(-Qt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(a,i),this._y=Math.atan2(Q,s)):(this._x=Math.atan2(-B,k),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,I===!0&&this._onChangeCallback(),this}setFromQuaternion(A,t,I){return Ok.makeRotationFromQuaternion(A),this.setFromRotationMatrix(Ok,t,I)}setFromVector3(A,t=this._order){return this.set(A.x,A.y,A.z,t)}reorder(A){return vk.setFromEuler(this),this.setFromQuaternion(vk,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}FI.DEFAULT_ORDER="XYZ";class gk{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}}let hG=0;const zk=new v,Bs=new CC,jC=new at,RQ=new v,gg=new v,JG=new v,GG=new CC,Xk=new v(1,0,0),Hk=new v(0,1,0),Pk=new v(0,0,1),_k={type:"added"},rG={type:"removed"},ks={type:"childadded",child:null},CS={type:"childremoved",child:null};class mt extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hG++}),this.uuid=ZC(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mt.DEFAULT_UP.clone();const A=new v,t=new FI,I=new CC,C=new v(1,1,1);function s(){I.setFromEuler(t,!1)}function g(){t.setFromQuaternion(I,void 0,!1)}t._onChange(s),I._onChange(g),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:I},scale:{configurable:!0,enumerable:!0,value:C},modelViewMatrix:{value:new at},normalMatrix:{value:new st}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gk,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,t){this.quaternion.setFromAxisAngle(A,t)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,t){return Bs.setFromAxisAngle(A,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(A,t){return Bs.setFromAxisAngle(A,t),this.quaternion.premultiply(Bs),this}rotateX(A){return this.rotateOnAxis(Xk,A)}rotateY(A){return this.rotateOnAxis(Hk,A)}rotateZ(A){return this.rotateOnAxis(Pk,A)}translateOnAxis(A,t){return zk.copy(A).applyQuaternion(this.quaternion),this.position.add(zk.multiplyScalar(t)),this}translateX(A){return this.translateOnAxis(Xk,A)}translateY(A){return this.translateOnAxis(Hk,A)}translateZ(A){return this.translateOnAxis(Pk,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(jC.copy(this.matrixWorld).invert())}lookAt(A,t,I){A.isVector3?RQ.copy(A):RQ.set(A,t,I);const C=this.parent;this.updateWorldMatrix(!0,!1),gg.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jC.lookAt(gg,RQ,this.up):jC.lookAt(RQ,gg,this.up),this.quaternion.setFromRotationMatrix(jC),C&&(jC.extractRotation(C.matrixWorld),Bs.setFromRotationMatrix(jC),this.quaternion.premultiply(Bs.invert()))}add(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(_k),ks.child=A,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let I=0;I<arguments.length;I++)this.remove(arguments[I]);return this}const t=this.children.indexOf(A);return t!==-1&&(A.parent=null,this.children.splice(t,1),A.dispatchEvent(rG),CS.child=A,this.dispatchEvent(CS),CS.child=null),this}removeFromParent(){const A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),jC.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),jC.multiply(A.parent.matrixWorld)),A.applyMatrix4(jC),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(_k),ks.child=A,this.dispatchEvent(ks),ks.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,t){if(this[A]===t)return this;for(let I=0,C=this.children.length;I<C;I++){const g=this.children[I].getObjectByProperty(A,t);if(g!==void 0)return g}}getObjectsByProperty(A,t,I=[]){this[A]===t&&I.push(this);const C=this.children;for(let s=0,g=C.length;s<g;s++)C[s].getObjectsByProperty(A,t,I);return I}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gg,A,JG),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gg,GG,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return A.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(A){A(this);const t=this.children;for(let I=0,C=t.length;I<C;I++)t[I].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);const t=this.children;for(let I=0,C=t.length;I<C;I++)t[I].traverseVisible(A)}traverseAncestors(A){const t=this.parent;t!==null&&(A(t),t.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);const t=this.children;for(let I=0,C=t.length;I<C;I++)t[I].updateMatrixWorld(A)}updateWorldMatrix(A,t){const I=this.parent;if(A===!0&&I!==null&&I.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const C=this.children;for(let s=0,g=C.length;s<g;s++)C[s].updateWorldMatrix(!1,!0)}}toJSON(A){const t=A===void 0||typeof A=="string",I={};t&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},I.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const C={};C.uuid=this.uuid,C.type=this.type,this.name!==""&&(C.name=this.name),this.castShadow===!0&&(C.castShadow=!0),this.receiveShadow===!0&&(C.receiveShadow=!0),this.visible===!1&&(C.visible=!1),this.frustumCulled===!1&&(C.frustumCulled=!1),this.renderOrder!==0&&(C.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(C.userData=this.userData),C.layers=this.layers.mask,C.matrix=this.matrix.toArray(),C.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(C.matrixAutoUpdate=!1),this.isInstancedMesh&&(C.type="InstancedMesh",C.count=this.count,C.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(C.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(C.type="BatchedMesh",C.perObjectFrustumCulled=this.perObjectFrustumCulled,C.sortObjects=this.sortObjects,C.drawRanges=this._drawRanges,C.reservedRanges=this._reservedRanges,C.geometryInfo=this._geometryInfo.map(Q=>({...Q,boundingBox:Q.boundingBox?Q.boundingBox.toJSON():void 0,boundingSphere:Q.boundingSphere?Q.boundingSphere.toJSON():void 0})),C.instanceInfo=this._instanceInfo.map(Q=>({...Q})),C.availableInstanceIds=this._availableInstanceIds.slice(),C.availableGeometryIds=this._availableGeometryIds.slice(),C.nextIndexStart=this._nextIndexStart,C.nextVertexStart=this._nextVertexStart,C.geometryCount=this._geometryCount,C.maxInstanceCount=this._maxInstanceCount,C.maxVertexCount=this._maxVertexCount,C.maxIndexCount=this._maxIndexCount,C.geometryInitialized=this._geometryInitialized,C.matricesTexture=this._matricesTexture.toJSON(A),C.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(C.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(C.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(C.boundingBox=this.boundingBox.toJSON()));function s(Q,S){return Q[S.uuid]===void 0&&(Q[S.uuid]=S.toJSON(A)),S.uuid}if(this.isScene)this.background&&(this.background.isColor?C.background=this.background.toJSON():this.background.isTexture&&(C.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(C.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){C.geometry=s(A.geometries,this.geometry);const Q=this.geometry.parameters;if(Q!==void 0&&Q.shapes!==void 0){const S=Q.shapes;if(Array.isArray(S))for(let i=0,B=S.length;i<B;i++){const e=S[i];s(A.shapes,e)}else s(A.shapes,S)}}if(this.isSkinnedMesh&&(C.bindMode=this.bindMode,C.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),C.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const Q=[];for(let S=0,i=this.material.length;S<i;S++)Q.push(s(A.materials,this.material[S]));C.material=Q}else C.material=s(A.materials,this.material);if(this.children.length>0){C.children=[];for(let Q=0;Q<this.children.length;Q++)C.children.push(this.children[Q].toJSON(A).object)}if(this.animations.length>0){C.animations=[];for(let Q=0;Q<this.animations.length;Q++){const S=this.animations[Q];C.animations.push(s(A.animations,S))}}if(t){const Q=g(A.geometries),S=g(A.materials),i=g(A.textures),B=g(A.images),e=g(A.shapes),a=g(A.skeletons),k=g(A.animations),J=g(A.nodes);Q.length>0&&(I.geometries=Q),S.length>0&&(I.materials=S),i.length>0&&(I.textures=i),B.length>0&&(I.images=B),e.length>0&&(I.shapes=e),a.length>0&&(I.skeletons=a),k.length>0&&(I.animations=k),J.length>0&&(I.nodes=J)}return I.object=C,I;function g(Q){const S=[];for(const i in Q){const B=Q[i];delete B.metadata,S.push(B)}return S}}clone(A){return new this.constructor().copy(this,A)}copy(A,t=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),t===!0)for(let I=0;I<A.children.length;I++){const C=A.children[I];this.add(C.clone())}return this}}mt.DEFAULT_UP=new v(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gC=new v,xC=new v,ES=new v,TC=new v,es=new v,as=new v,$k=new v,sS=new v,gS=new v,QS=new v,iS=new Zt,SS=new Zt,BS=new Zt;class PI{constructor(A=new v,t=new v,I=new v){this.a=A,this.b=t,this.c=I}static getNormal(A,t,I,C){C.subVectors(I,t),gC.subVectors(A,t),C.cross(gC);const s=C.lengthSq();return s>0?C.multiplyScalar(1/Math.sqrt(s)):C.set(0,0,0)}static getBarycoord(A,t,I,C,s){gC.subVectors(C,t),xC.subVectors(I,t),ES.subVectors(A,t);const g=gC.dot(gC),Q=gC.dot(xC),S=gC.dot(ES),i=xC.dot(xC),B=xC.dot(ES),e=g*i-Q*Q;if(e===0)return s.set(0,0,0),null;const a=1/e,k=(i*S-Q*B)*a,J=(g*B-Q*S)*a;return s.set(1-k-J,J,k)}static containsPoint(A,t,I,C){return this.getBarycoord(A,t,I,C,TC)===null?!1:TC.x>=0&&TC.y>=0&&TC.x+TC.y<=1}static getInterpolation(A,t,I,C,s,g,Q,S){return this.getBarycoord(A,t,I,C,TC)===null?(S.x=0,S.y=0,"z"in S&&(S.z=0),"w"in S&&(S.w=0),null):(S.setScalar(0),S.addScaledVector(s,TC.x),S.addScaledVector(g,TC.y),S.addScaledVector(Q,TC.z),S)}static getInterpolatedAttribute(A,t,I,C,s,g){return iS.setScalar(0),SS.setScalar(0),BS.setScalar(0),iS.fromBufferAttribute(A,t),SS.fromBufferAttribute(A,I),BS.fromBufferAttribute(A,C),g.setScalar(0),g.addScaledVector(iS,s.x),g.addScaledVector(SS,s.y),g.addScaledVector(BS,s.z),g}static isFrontFacing(A,t,I,C){return gC.subVectors(I,t),xC.subVectors(A,t),gC.cross(xC).dot(C)<0}set(A,t,I){return this.a.copy(A),this.b.copy(t),this.c.copy(I),this}setFromPointsAndIndices(A,t,I,C){return this.a.copy(A[t]),this.b.copy(A[I]),this.c.copy(A[C]),this}setFromAttributeAndIndices(A,t,I,C){return this.a.fromBufferAttribute(A,t),this.b.fromBufferAttribute(A,I),this.c.fromBufferAttribute(A,C),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return gC.subVectors(this.c,this.b),xC.subVectors(this.a,this.b),gC.cross(xC).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return PI.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,t){return PI.getBarycoord(A,this.a,this.b,this.c,t)}getInterpolation(A,t,I,C,s){return PI.getInterpolation(A,this.a,this.b,this.c,t,I,C,s)}containsPoint(A){return PI.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return PI.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,t){const I=this.a,C=this.b,s=this.c;let g,Q;es.subVectors(C,I),as.subVectors(s,I),sS.subVectors(A,I);const S=es.dot(sS),i=as.dot(sS);if(S<=0&&i<=0)return t.copy(I);gS.subVectors(A,C);const B=es.dot(gS),e=as.dot(gS);if(B>=0&&e<=B)return t.copy(C);const a=S*e-B*i;if(a<=0&&S>=0&&B<=0)return g=S/(S-B),t.copy(I).addScaledVector(es,g);QS.subVectors(A,s);const k=es.dot(QS),J=as.dot(QS);if(J>=0&&k<=J)return t.copy(s);const r=k*i-S*J;if(r<=0&&i>=0&&J<=0)return Q=i/(i-J),t.copy(I).addScaledVector(as,Q);const G=B*J-k*e;if(G<=0&&e-B>=0&&k-J>=0)return $k.subVectors(s,C),Q=(e-B)/(e-B+(k-J)),t.copy(C).addScaledVector($k,Q);const h=1/(G+r+a);return g=r*h,Q=a*h,t.copy(I).addScaledVector(es,g).addScaledVector(as,Q)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}}const Da={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},aE={h:0,s:0,l:0},mQ={h:0,s:0,l:0};function kS(E,A,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?E+(A-E)*6*t:t<1/2?A:t<2/3?E+(A-E)*6*(2/3-t):E}class uA{constructor(A,t,I){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,t,I)}set(A,t,I){if(t===void 0&&I===void 0){const C=A;C&&C.isColor?this.copy(C):typeof C=="number"?this.setHex(C):typeof C=="string"&&this.setStyle(C)}else this.setRGB(A,t,I);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,t=_t){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(A,t,I,C=nt.workingColorSpace){return this.r=A,this.g=t,this.b=I,nt.colorSpaceToWorking(this,C),this}setHSL(A,t,I,C=nt.workingColorSpace){if(A=Ek(A,1),t=Qt(t,0,1),I=Qt(I,0,1),t===0)this.r=this.g=this.b=I;else{const s=I<=.5?I*(1+t):I+t-I*t,g=2*I-s;this.r=kS(g,s,A+1/3),this.g=kS(g,s,A),this.b=kS(g,s,A-1/3)}return nt.colorSpaceToWorking(this,C),this}setStyle(A,t=_t){function I(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let C;if(C=/^(\w+)\(([^\)]*)\)/.exec(A)){let s;const g=C[1],Q=C[2];switch(g){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Q))return I(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Q))return I(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Q))return I(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(C=/^\#([A-Fa-f\d]+)$/.exec(A)){const s=C[1],g=s.length;if(g===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(g===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,t);return this}setColorName(A,t=_t){const I=Da[A.toLowerCase()];return I!==void 0?this.setHex(I,t):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=tE(A.r),this.g=tE(A.g),this.b=tE(A.b),this}copyLinearToSRGB(A){return this.r=Ls(A.r),this.g=Ls(A.g),this.b=Ls(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=_t){return nt.workingToColorSpace(JI.copy(this),A),Math.round(Qt(JI.r*255,0,255))*65536+Math.round(Qt(JI.g*255,0,255))*256+Math.round(Qt(JI.b*255,0,255))}getHexString(A=_t){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,t=nt.workingColorSpace){nt.workingToColorSpace(JI.copy(this),t);const I=JI.r,C=JI.g,s=JI.b,g=Math.max(I,C,s),Q=Math.min(I,C,s);let S,i;const B=(Q+g)/2;if(Q===g)S=0,i=0;else{const e=g-Q;switch(i=B<=.5?e/(g+Q):e/(2-g-Q),g){case I:S=(C-s)/e+(C<s?6:0);break;case C:S=(s-I)/e+2;break;case s:S=(I-C)/e+4;break}S/=6}return A.h=S,A.s=i,A.l=B,A}getRGB(A,t=nt.workingColorSpace){return nt.workingToColorSpace(JI.copy(this),t),A.r=JI.r,A.g=JI.g,A.b=JI.b,A}getStyle(A=_t){nt.workingToColorSpace(JI.copy(this),A);const t=JI.r,I=JI.g,C=JI.b;return A!==_t?`color(${A} ${t.toFixed(3)} ${I.toFixed(3)} ${C.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(I*255)},${Math.round(C*255)})`}offsetHSL(A,t,I){return this.getHSL(aE),this.setHSL(aE.h+A,aE.s+t,aE.l+I)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,t){return this.r=A.r+t.r,this.g=A.g+t.g,this.b=A.b+t.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,t){return this.r+=(A.r-this.r)*t,this.g+=(A.g-this.g)*t,this.b+=(A.b-this.b)*t,this}lerpColors(A,t,I){return this.r=A.r+(t.r-A.r)*I,this.g=A.g+(t.g-A.g)*I,this.b=A.b+(t.b-A.b)*I,this}lerpHSL(A,t){this.getHSL(aE),A.getHSL(mQ);const I=Kg(aE.h,mQ.h,t),C=Kg(aE.s,mQ.s,t),s=Kg(aE.l,mQ.l,t);return this.setHSL(I,C,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){const t=this.r,I=this.g,C=this.b,s=A.elements;return this.r=s[0]*t+s[3]*I+s[6]*C,this.g=s[1]*t+s[4]*I+s[7]*C,this.b=s[2]*t+s[5]*I+s[8]*C,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,t=0){return this.r=A[t],this.g=A[t+1],this.b=A[t+2],this}toArray(A=[],t=0){return A[t]=this.r,A[t+1]=this.g,A[t+2]=this.b,A}fromBufferAttribute(A,t){return this.r=A.getX(t),this.g=A.getY(t),this.b=A.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const JI=new uA;uA.NAMES=Da;let nG=0;class gE extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nG++}),this.uuid=ZC(),this.name="",this.type="Material",this.blending=ds,this.side=uC,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=VS,this.blendDst=qS,this.blendEquation=xE,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new uA(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fk,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(const t in A){const I=A[t];if(I===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const C=this[t];if(C===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}C&&C.isColor?C.set(I):C&&C.isVector3&&I&&I.isVector3?C.copy(I):this[t]=I}}toJSON(A){const t=A===void 0||typeof A=="string";t&&(A={textures:{},images:{}});const I={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};I.uuid=this.uuid,I.type=this.type,this.name!==""&&(I.name=this.name),this.color&&this.color.isColor&&(I.color=this.color.getHex()),this.roughness!==void 0&&(I.roughness=this.roughness),this.metalness!==void 0&&(I.metalness=this.metalness),this.sheen!==void 0&&(I.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(I.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(I.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(I.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(I.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(I.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(I.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(I.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(I.shininess=this.shininess),this.clearcoat!==void 0&&(I.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(I.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(I.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(I.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(I.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,I.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(I.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(I.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(I.dispersion=this.dispersion),this.iridescence!==void 0&&(I.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(I.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(I.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(I.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(I.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(I.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(I.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(I.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(I.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(I.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(I.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(I.lightMap=this.lightMap.toJSON(A).uuid,I.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(I.aoMap=this.aoMap.toJSON(A).uuid,I.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(I.bumpMap=this.bumpMap.toJSON(A).uuid,I.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(I.normalMap=this.normalMap.toJSON(A).uuid,I.normalMapType=this.normalMapType,I.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(I.displacementMap=this.displacementMap.toJSON(A).uuid,I.displacementScale=this.displacementScale,I.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(I.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(I.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(I.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(I.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(I.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(I.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(I.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(I.combine=this.combine)),this.envMapRotation!==void 0&&(I.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(I.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(I.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(I.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(I.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(I.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(I.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(I.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(I.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(I.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(I.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(I.size=this.size),this.shadowSide!==null&&(I.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(I.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(I.blending=this.blending),this.side!==uC&&(I.side=this.side),this.vertexColors===!0&&(I.vertexColors=!0),this.opacity<1&&(I.opacity=this.opacity),this.transparent===!0&&(I.transparent=!0),this.blendSrc!==VS&&(I.blendSrc=this.blendSrc),this.blendDst!==qS&&(I.blendDst=this.blendDst),this.blendEquation!==xE&&(I.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(I.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(I.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(I.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(I.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(I.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(I.depthFunc=this.depthFunc),this.depthTest===!1&&(I.depthTest=this.depthTest),this.depthWrite===!1&&(I.depthWrite=this.depthWrite),this.colorWrite===!1&&(I.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(I.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fk&&(I.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(I.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(I.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(I.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(I.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(I.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(I.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(I.rotation=this.rotation),this.polygonOffset===!0&&(I.polygonOffset=!0),this.polygonOffsetFactor!==0&&(I.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(I.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(I.linewidth=this.linewidth),this.dashSize!==void 0&&(I.dashSize=this.dashSize),this.gapSize!==void 0&&(I.gapSize=this.gapSize),this.scale!==void 0&&(I.scale=this.scale),this.dithering===!0&&(I.dithering=!0),this.alphaTest>0&&(I.alphaTest=this.alphaTest),this.alphaHash===!0&&(I.alphaHash=!0),this.alphaToCoverage===!0&&(I.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(I.premultipliedAlpha=!0),this.forceSinglePass===!0&&(I.forceSinglePass=!0),this.wireframe===!0&&(I.wireframe=!0),this.wireframeLinewidth>1&&(I.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(I.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(I.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(I.flatShading=!0),this.visible===!1&&(I.visible=!1),this.toneMapped===!1&&(I.toneMapped=!1),this.fog===!1&&(I.fog=!1),Object.keys(this.userData).length>0&&(I.userData=this.userData);function C(s){const g=[];for(const Q in s){const S=s[Q];delete S.metadata,g.push(S)}return g}if(t){const s=C(A.textures),g=C(A.images);s.length>0&&(I.textures=s),g.length>0&&(I.images=g)}return I}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;const t=A.clippingPlanes;let I=null;if(t!==null){const C=t.length;I=new Array(C);for(let s=0;s!==C;++s)I[s]=t[s].clone()}return this.clippingPlanes=I,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}}class dC extends gE{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new uA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new FI,this.combine=vB,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}}const tI=new v,cQ=new pA;let oG=0;class $A{constructor(A,t,I=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oG++}),this.name="",this.array=A,this.itemSize=t,this.count=A!==void 0?A.length/t:0,this.normalized=I,this.usage=bB,this.updateRanges=[],this.gpuType=LI,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,t,I){A*=this.itemSize,I*=t.itemSize;for(let C=0,s=this.itemSize;C<s;C++)this.array[A+C]=t.array[I+C];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let t=0,I=this.count;t<I;t++)cQ.fromBufferAttribute(this,t),cQ.applyMatrix3(A),this.setXY(t,cQ.x,cQ.y);else if(this.itemSize===3)for(let t=0,I=this.count;t<I;t++)tI.fromBufferAttribute(this,t),tI.applyMatrix3(A),this.setXYZ(t,tI.x,tI.y,tI.z);return this}applyMatrix4(A){for(let t=0,I=this.count;t<I;t++)tI.fromBufferAttribute(this,t),tI.applyMatrix4(A),this.setXYZ(t,tI.x,tI.y,tI.z);return this}applyNormalMatrix(A){for(let t=0,I=this.count;t<I;t++)tI.fromBufferAttribute(this,t),tI.applyNormalMatrix(A),this.setXYZ(t,tI.x,tI.y,tI.z);return this}transformDirection(A){for(let t=0,I=this.count;t<I;t++)tI.fromBufferAttribute(this,t),tI.transformDirection(A),this.setXYZ(t,tI.x,tI.y,tI.z);return this}set(A,t=0){return this.array.set(A,t),this}getComponent(A,t){let I=this.array[A*this.itemSize+t];return this.normalized&&(I=eC(I,this.array)),I}setComponent(A,t,I){return this.normalized&&(I=Rt(I,this.array)),this.array[A*this.itemSize+t]=I,this}getX(A){let t=this.array[A*this.itemSize];return this.normalized&&(t=eC(t,this.array)),t}setX(A,t){return this.normalized&&(t=Rt(t,this.array)),this.array[A*this.itemSize]=t,this}getY(A){let t=this.array[A*this.itemSize+1];return this.normalized&&(t=eC(t,this.array)),t}setY(A,t){return this.normalized&&(t=Rt(t,this.array)),this.array[A*this.itemSize+1]=t,this}getZ(A){let t=this.array[A*this.itemSize+2];return this.normalized&&(t=eC(t,this.array)),t}setZ(A,t){return this.normalized&&(t=Rt(t,this.array)),this.array[A*this.itemSize+2]=t,this}getW(A){let t=this.array[A*this.itemSize+3];return this.normalized&&(t=eC(t,this.array)),t}setW(A,t){return this.normalized&&(t=Rt(t,this.array)),this.array[A*this.itemSize+3]=t,this}setXY(A,t,I){return A*=this.itemSize,this.normalized&&(t=Rt(t,this.array),I=Rt(I,this.array)),this.array[A+0]=t,this.array[A+1]=I,this}setXYZ(A,t,I,C){return A*=this.itemSize,this.normalized&&(t=Rt(t,this.array),I=Rt(I,this.array),C=Rt(C,this.array)),this.array[A+0]=t,this.array[A+1]=I,this.array[A+2]=C,this}setXYZW(A,t,I,C,s){return A*=this.itemSize,this.normalized&&(t=Rt(t,this.array),I=Rt(I,this.array),C=Rt(C,this.array),s=Rt(s,this.array)),this.array[A+0]=t,this.array[A+1]=I,this.array[A+2]=C,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==bB&&(A.usage=this.usage),A}}class Fa extends $A{constructor(A,t,I){super(new Uint16Array(A),t,I)}}class ja extends $A{constructor(A,t,I){super(new Uint32Array(A),t,I)}}class LA extends $A{constructor(A,t,I){super(new Float32Array(A),t,I)}}let YG=0;const qI=new at,eS=new mt,hs=new v,KI=new mE,Qg=new mE,QI=new v;class vA extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YG++}),this.uuid=ZC(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(da(A)?ja:Fa)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,t){return this.attributes[A]=t,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,t,I=0){this.groups.push({start:A,count:t,materialIndex:I})}clearGroups(){this.groups=[]}setDrawRange(A,t){this.drawRange.start=A,this.drawRange.count=t}applyMatrix4(A){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(A),t.needsUpdate=!0);const I=this.attributes.normal;if(I!==void 0){const s=new st().getNormalMatrix(A);I.applyNormalMatrix(s),I.needsUpdate=!0}const C=this.attributes.tangent;return C!==void 0&&(C.transformDirection(A),C.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return qI.makeRotationFromQuaternion(A),this.applyMatrix4(qI),this}rotateX(A){return qI.makeRotationX(A),this.applyMatrix4(qI),this}rotateY(A){return qI.makeRotationY(A),this.applyMatrix4(qI),this}rotateZ(A){return qI.makeRotationZ(A),this.applyMatrix4(qI),this}translate(A,t,I){return qI.makeTranslation(A,t,I),this.applyMatrix4(qI),this}scale(A,t,I){return qI.makeScale(A,t,I),this.applyMatrix4(qI),this}lookAt(A){return eS.lookAt(A),eS.updateMatrix(),this.applyMatrix4(eS.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(A){const t=this.getAttribute("position");if(t===void 0){const I=[];for(let C=0,s=A.length;C<s;C++){const g=A[C];I.push(g.x,g.y,g.z||0)}this.setAttribute("position",new LA(I,3))}else{const I=Math.min(A.length,t.count);for(let C=0;C<I;C++){const s=A[C];t.setXYZ(C,s.x,s.y,s.z||0)}A.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mE);const A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),t)for(let I=0,C=t.length;I<C;I++){const s=t[I];KI.setFromBufferAttribute(s),this.morphTargetsRelative?(QI.addVectors(this.boundingBox.min,KI.min),this.boundingBox.expandByPoint(QI),QI.addVectors(this.boundingBox.max,KI.max),this.boundingBox.expandByPoint(QI)):(this.boundingBox.expandByPoint(KI.min),this.boundingBox.expandByPoint(KI.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(A){const I=this.boundingSphere.center;if(KI.setFromBufferAttribute(A),t)for(let s=0,g=t.length;s<g;s++){const Q=t[s];Qg.setFromBufferAttribute(Q),this.morphTargetsRelative?(QI.addVectors(KI.min,Qg.min),KI.expandByPoint(QI),QI.addVectors(KI.max,Qg.max),KI.expandByPoint(QI)):(KI.expandByPoint(Qg.min),KI.expandByPoint(Qg.max))}KI.getCenter(I);let C=0;for(let s=0,g=A.count;s<g;s++)QI.fromBufferAttribute(A,s),C=Math.max(C,I.distanceToSquared(QI));if(t)for(let s=0,g=t.length;s<g;s++){const Q=t[s],S=this.morphTargetsRelative;for(let i=0,B=Q.count;i<B;i++)QI.fromBufferAttribute(Q,i),S&&(hs.fromBufferAttribute(A,i),QI.add(hs)),C=Math.max(C,I.distanceToSquared(QI))}this.boundingSphere.radius=Math.sqrt(C),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const A=this.index,t=this.attributes;if(A===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const I=t.position,C=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $A(new Float32Array(4*I.count),4));const g=this.getAttribute("tangent"),Q=[],S=[];for(let R=0;R<I.count;R++)Q[R]=new v,S[R]=new v;const i=new v,B=new v,e=new v,a=new pA,k=new pA,J=new pA,r=new v,G=new v;function h(R,o,w){i.fromBufferAttribute(I,R),B.fromBufferAttribute(I,o),e.fromBufferAttribute(I,w),a.fromBufferAttribute(s,R),k.fromBufferAttribute(s,o),J.fromBufferAttribute(s,w),B.sub(i),e.sub(i),k.sub(a),J.sub(a);const U=1/(k.x*J.y-J.x*k.y);isFinite(U)&&(r.copy(B).multiplyScalar(J.y).addScaledVector(e,-k.y).multiplyScalar(U),G.copy(e).multiplyScalar(k.x).addScaledVector(B,-J.x).multiplyScalar(U),Q[R].add(r),Q[o].add(r),Q[w].add(r),S[R].add(G),S[o].add(G),S[w].add(G))}let Y=this.groups;Y.length===0&&(Y=[{start:0,count:A.count}]);for(let R=0,o=Y.length;R<o;++R){const w=Y[R],U=w.start,b=w.count;for(let Z=U,K=U+b;Z<K;Z+=3)h(A.getX(Z+0),A.getX(Z+1),A.getX(Z+2))}const n=new v,l=new v,m=new v,p=new v;function M(R){m.fromBufferAttribute(C,R),p.copy(m);const o=Q[R];n.copy(o),n.sub(m.multiplyScalar(m.dot(o))).normalize(),l.crossVectors(p,o);const U=l.dot(S[R])<0?-1:1;g.setXYZW(R,n.x,n.y,n.z,U)}for(let R=0,o=Y.length;R<o;++R){const w=Y[R],U=w.start,b=w.count;for(let Z=U,K=U+b;Z<K;Z+=3)M(A.getX(Z+0)),M(A.getX(Z+1)),M(A.getX(Z+2))}}computeVertexNormals(){const A=this.index,t=this.getAttribute("position");if(t!==void 0){let I=this.getAttribute("normal");if(I===void 0)I=new $A(new Float32Array(t.count*3),3),this.setAttribute("normal",I);else for(let a=0,k=I.count;a<k;a++)I.setXYZ(a,0,0,0);const C=new v,s=new v,g=new v,Q=new v,S=new v,i=new v,B=new v,e=new v;if(A)for(let a=0,k=A.count;a<k;a+=3){const J=A.getX(a+0),r=A.getX(a+1),G=A.getX(a+2);C.fromBufferAttribute(t,J),s.fromBufferAttribute(t,r),g.fromBufferAttribute(t,G),B.subVectors(g,s),e.subVectors(C,s),B.cross(e),Q.fromBufferAttribute(I,J),S.fromBufferAttribute(I,r),i.fromBufferAttribute(I,G),Q.add(B),S.add(B),i.add(B),I.setXYZ(J,Q.x,Q.y,Q.z),I.setXYZ(r,S.x,S.y,S.z),I.setXYZ(G,i.x,i.y,i.z)}else for(let a=0,k=t.count;a<k;a+=3)C.fromBufferAttribute(t,a+0),s.fromBufferAttribute(t,a+1),g.fromBufferAttribute(t,a+2),B.subVectors(g,s),e.subVectors(C,s),B.cross(e),I.setXYZ(a+0,B.x,B.y,B.z),I.setXYZ(a+1,B.x,B.y,B.z),I.setXYZ(a+2,B.x,B.y,B.z);this.normalizeNormals(),I.needsUpdate=!0}}normalizeNormals(){const A=this.attributes.normal;for(let t=0,I=A.count;t<I;t++)QI.fromBufferAttribute(A,t),QI.normalize(),A.setXYZ(t,QI.x,QI.y,QI.z)}toNonIndexed(){function A(Q,S){const i=Q.array,B=Q.itemSize,e=Q.normalized,a=new i.constructor(S.length*B);let k=0,J=0;for(let r=0,G=S.length;r<G;r++){Q.isInterleavedBufferAttribute?k=S[r]*Q.data.stride+Q.offset:k=S[r]*B;for(let h=0;h<B;h++)a[J++]=i[k++]}return new $A(a,B,e)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vA,I=this.index.array,C=this.attributes;for(const Q in C){const S=C[Q],i=A(S,I);t.setAttribute(Q,i)}const s=this.morphAttributes;for(const Q in s){const S=[],i=s[Q];for(let B=0,e=i.length;B<e;B++){const a=i[B],k=A(a,I);S.push(k)}t.morphAttributes[Q]=S}t.morphTargetsRelative=this.morphTargetsRelative;const g=this.groups;for(let Q=0,S=g.length;Q<S;Q++){const i=g[Q];t.addGroup(i.start,i.count,i.materialIndex)}return t}toJSON(){const A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){const S=this.parameters;for(const i in S)S[i]!==void 0&&(A[i]=S[i]);return A}A.data={attributes:{}};const t=this.index;t!==null&&(A.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const I=this.attributes;for(const S in I){const i=I[S];A.data.attributes[S]=i.toJSON(A.data)}const C={};let s=!1;for(const S in this.morphAttributes){const i=this.morphAttributes[S],B=[];for(let e=0,a=i.length;e<a;e++){const k=i[e];B.push(k.toJSON(A.data))}B.length>0&&(C[S]=B,s=!0)}s&&(A.data.morphAttributes=C,A.data.morphTargetsRelative=this.morphTargetsRelative);const g=this.groups;g.length>0&&(A.data.groups=JSON.parse(JSON.stringify(g)));const Q=this.boundingSphere;return Q!==null&&(A.data.boundingSphere=Q.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=A.name;const I=A.index;I!==null&&this.setIndex(I.clone());const C=A.attributes;for(const i in C){const B=C[i];this.setAttribute(i,B.clone(t))}const s=A.morphAttributes;for(const i in s){const B=[],e=s[i];for(let a=0,k=e.length;a<k;a++)B.push(e[a].clone(t));this.morphAttributes[i]=B}this.morphTargetsRelative=A.morphTargetsRelative;const g=A.groups;for(let i=0,B=g.length;i<B;i++){const e=g[i];this.addGroup(e.start,e.count,e.materialIndex)}const Q=A.boundingBox;Q!==null&&(this.boundingBox=Q.clone());const S=A.boundingSphere;return S!==null&&(this.boundingSphere=S.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ae=new at,yE=new ui,bQ=new As,te=new v,UQ=new v,ZQ=new v,WQ=new v,aS=new v,yQ=new v,Ie=new v,uQ=new v;class PA extends mt{constructor(A=new vA,t=new dC){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,I=Object.keys(t);if(I.length>0){const C=t[I[0]];if(C!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,g=C.length;s<g;s++){const Q=C[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Q]=s}}}}getVertexPosition(A,t){const I=this.geometry,C=I.attributes.position,s=I.morphAttributes.position,g=I.morphTargetsRelative;t.fromBufferAttribute(C,A);const Q=this.morphTargetInfluences;if(s&&Q){yQ.set(0,0,0);for(let S=0,i=s.length;S<i;S++){const B=Q[S],e=s[S];B!==0&&(aS.fromBufferAttribute(e,A),g?yQ.addScaledVector(aS,B):yQ.addScaledVector(aS.sub(t),B))}t.add(yQ)}return t}raycast(A,t){const I=this.geometry,C=this.material,s=this.matrixWorld;C!==void 0&&(I.boundingSphere===null&&I.computeBoundingSphere(),bQ.copy(I.boundingSphere),bQ.applyMatrix4(s),yE.copy(A.ray).recast(A.near),!(bQ.containsPoint(yE.origin)===!1&&(yE.intersectSphere(bQ,te)===null||yE.origin.distanceToSquared(te)>(A.far-A.near)**2))&&(Ae.copy(s).invert(),yE.copy(A.ray).applyMatrix4(Ae),!(I.boundingBox!==null&&yE.intersectsBox(I.boundingBox)===!1)&&this._computeIntersections(A,t,yE)))}_computeIntersections(A,t,I){let C;const s=this.geometry,g=this.material,Q=s.index,S=s.attributes.position,i=s.attributes.uv,B=s.attributes.uv1,e=s.attributes.normal,a=s.groups,k=s.drawRange;if(Q!==null)if(Array.isArray(g))for(let J=0,r=a.length;J<r;J++){const G=a[J],h=g[G.materialIndex],Y=Math.max(G.start,k.start),n=Math.min(Q.count,Math.min(G.start+G.count,k.start+k.count));for(let l=Y,m=n;l<m;l+=3){const p=Q.getX(l),M=Q.getX(l+1),R=Q.getX(l+2);C=KQ(this,h,A,I,i,B,e,p,M,R),C&&(C.faceIndex=Math.floor(l/3),C.face.materialIndex=G.materialIndex,t.push(C))}}else{const J=Math.max(0,k.start),r=Math.min(Q.count,k.start+k.count);for(let G=J,h=r;G<h;G+=3){const Y=Q.getX(G),n=Q.getX(G+1),l=Q.getX(G+2);C=KQ(this,g,A,I,i,B,e,Y,n,l),C&&(C.faceIndex=Math.floor(G/3),t.push(C))}}else if(S!==void 0)if(Array.isArray(g))for(let J=0,r=a.length;J<r;J++){const G=a[J],h=g[G.materialIndex],Y=Math.max(G.start,k.start),n=Math.min(S.count,Math.min(G.start+G.count,k.start+k.count));for(let l=Y,m=n;l<m;l+=3){const p=l,M=l+1,R=l+2;C=KQ(this,h,A,I,i,B,e,p,M,R),C&&(C.faceIndex=Math.floor(l/3),C.face.materialIndex=G.materialIndex,t.push(C))}}else{const J=Math.max(0,k.start),r=Math.min(S.count,k.start+k.count);for(let G=J,h=r;G<h;G+=3){const Y=G,n=G+1,l=G+2;C=KQ(this,g,A,I,i,B,e,Y,n,l),C&&(C.faceIndex=Math.floor(G/3),t.push(C))}}}}function lG(E,A,t,I,C,s,g,Q){let S;if(A.side===pI?S=I.intersectTriangle(g,s,C,!0,Q):S=I.intersectTriangle(C,s,g,A.side===uC,Q),S===null)return null;uQ.copy(Q),uQ.applyMatrix4(E.matrixWorld);const i=t.ray.origin.distanceTo(uQ);return i<t.near||i>t.far?null:{distance:i,point:uQ.clone(),object:E}}function KQ(E,A,t,I,C,s,g,Q,S,i){E.getVertexPosition(Q,UQ),E.getVertexPosition(S,ZQ),E.getVertexPosition(i,WQ);const B=lG(E,A,t,I,UQ,ZQ,WQ,Ie);if(B){const e=new v;PI.getBarycoord(Ie,UQ,ZQ,WQ,e),C&&(B.uv=PI.getInterpolatedAttribute(C,Q,S,i,e,new pA)),s&&(B.uv1=PI.getInterpolatedAttribute(s,Q,S,i,e,new pA)),g&&(B.normal=PI.getInterpolatedAttribute(g,Q,S,i,e,new v),B.normal.dot(I.direction)>0&&B.normal.multiplyScalar(-1));const a={a:Q,b:S,c:i,normal:new v,materialIndex:0};PI.getNormal(UQ,ZQ,WQ,a.normal),B.face=a,B.barycoord=e}return B}class oC extends vA{constructor(A=1,t=1,I=1,C=1,s=1,g=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:t,depth:I,widthSegments:C,heightSegments:s,depthSegments:g};const Q=this;C=Math.floor(C),s=Math.floor(s),g=Math.floor(g);const S=[],i=[],B=[],e=[];let a=0,k=0;J("z","y","x",-1,-1,I,t,A,g,s,0),J("z","y","x",1,-1,I,t,-A,g,s,1),J("x","z","y",1,1,A,I,t,C,g,2),J("x","z","y",1,-1,A,I,-t,C,g,3),J("x","y","z",1,-1,A,t,I,C,s,4),J("x","y","z",-1,-1,A,t,-I,C,s,5),this.setIndex(S),this.setAttribute("position",new LA(i,3)),this.setAttribute("normal",new LA(B,3)),this.setAttribute("uv",new LA(e,2));function J(r,G,h,Y,n,l,m,p,M,R,o){const w=l/M,U=m/R,b=l/2,Z=m/2,K=p/2,F=M+1,L=R+1;let V=0,O=0;const x=new v;for(let j=0;j<L;j++){const W=j*U-Z;for(let c=0;c<F;c++){const u=c*w-b;x[r]=u*Y,x[G]=W*n,x[h]=K,i.push(x.x,x.y,x.z),x[r]=0,x[G]=0,x[h]=p>0?1:-1,B.push(x.x,x.y,x.z),e.push(c/M),e.push(1-j/R),V+=1}}for(let j=0;j<R;j++)for(let W=0;W<M;W++){const c=a+W+F*j,u=a+W+F*(j+1),q=a+(W+1)+F*(j+1),N=a+(W+1)+F*j;S.push(c,u,N),S.push(u,q,N),O+=6}Q.addGroup(k,O,o),k+=O,a+=V}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new oC(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}}function Vs(E){const A={};for(const t in E){A[t]={};for(const I in E[t]){const C=E[t][I];C&&(C.isColor||C.isMatrix3||C.isMatrix4||C.isVector2||C.isVector3||C.isVector4||C.isTexture||C.isQuaternion)?C.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[t][I]=null):A[t][I]=C.clone():Array.isArray(C)?A[t][I]=C.slice():A[t][I]=C}}return A}function MI(E){const A={};for(let t=0;t<E.length;t++){const I=Vs(E[t]);for(const C in I)A[C]=I[C]}return A}function MG(E){const A=[];for(let t=0;t<E.length;t++)A.push(E[t].clone());return A}function xa(E){const A=E.getRenderTarget();return A===null?E.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:nt.workingColorSpace}const Pg={clone:Vs,merge:MI};var wG=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pG=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends gE{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wG,this.fragmentShader=pG,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=Vs(A.uniforms),this.uniformsGroups=MG(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){const t=super.toJSON(A);t.glslVersion=this.glslVersion,t.uniforms={};for(const C in this.uniforms){const g=this.uniforms[C].value;g&&g.isTexture?t.uniforms[C]={type:"t",value:g.toJSON(A).uuid}:g&&g.isColor?t.uniforms[C]={type:"c",value:g.getHex()}:g&&g.isVector2?t.uniforms[C]={type:"v2",value:g.toArray()}:g&&g.isVector3?t.uniforms[C]={type:"v3",value:g.toArray()}:g&&g.isVector4?t.uniforms[C]={type:"v4",value:g.toArray()}:g&&g.isMatrix3?t.uniforms[C]={type:"m3",value:g.toArray()}:g&&g.isMatrix4?t.uniforms[C]={type:"m4",value:g.toArray()}:t.uniforms[C]={value:g}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const I={};for(const C in this.extensions)this.extensions[C]===!0&&(I[C]=!0);return Object.keys(I).length>0&&(t.extensions=I),t}}class Ta extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=UC,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,t){return super.copy(A,t),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,t){super.updateWorldMatrix(A,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hE=new v,Ce=new pA,Ee=new pA;class bI extends Ta{constructor(A=50,t=1,I=.1,C=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=I,this.far=C,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){const t=.5*this.getFilmHeight()/A;this.fov=zg*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const A=Math.tan(ug*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return zg*2*Math.atan(Math.tan(ug*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,t,I){hE.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hE.x,hE.y).multiplyScalar(-A/hE.z),hE.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),I.set(hE.x,hE.y).multiplyScalar(-A/hE.z)}getViewSize(A,t){return this.getViewBounds(A,Ce,Ee),t.subVectors(Ee,Ce)}setViewOffset(A,t,I,C,s,g){this.aspect=A/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=I,this.view.offsetY=C,this.view.width=s,this.view.height=g,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const A=this.near;let t=A*Math.tan(ug*.5*this.fov)/this.zoom,I=2*t,C=this.aspect*I,s=-.5*C;const g=this.view;if(this.view!==null&&this.view.enabled){const S=g.fullWidth,i=g.fullHeight;s+=g.offsetX*C/S,t-=g.offsetY*I/i,C*=g.width/S,I*=g.height/i}const Q=this.filmOffset;Q!==0&&(s+=A*Q/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+C,t,t-I,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){const t=super.toJSON(A);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Js=-90,Gs=1;class RG extends mt{constructor(A,t,I){super(),this.type="CubeCamera",this.renderTarget=I,this.coordinateSystem=null,this.activeMipmapLevel=0;const C=new bI(Js,Gs,A,t);C.layers=this.layers,this.add(C);const s=new bI(Js,Gs,A,t);s.layers=this.layers,this.add(s);const g=new bI(Js,Gs,A,t);g.layers=this.layers,this.add(g);const Q=new bI(Js,Gs,A,t);Q.layers=this.layers,this.add(Q);const S=new bI(Js,Gs,A,t);S.layers=this.layers,this.add(S);const i=new bI(Js,Gs,A,t);i.layers=this.layers,this.add(i)}updateCoordinateSystem(){const A=this.coordinateSystem,t=this.children.concat(),[I,C,s,g,Q,S]=t;for(const i of t)this.remove(i);if(A===UC)I.up.set(0,1,0),I.lookAt(1,0,0),C.up.set(0,1,0),C.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),g.up.set(0,0,1),g.lookAt(0,-1,0),Q.up.set(0,1,0),Q.lookAt(0,0,1),S.up.set(0,1,0),S.lookAt(0,0,-1);else if(A===Gi)I.up.set(0,-1,0),I.lookAt(-1,0,0),C.up.set(0,-1,0),C.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),g.up.set(0,0,-1),g.lookAt(0,-1,0),Q.up.set(0,-1,0),Q.lookAt(0,0,1),S.up.set(0,-1,0),S.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(const i of t)this.add(i),i.updateMatrixWorld()}update(A,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:I,activeMipmapLevel:C}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());const[s,g,Q,S,i,B]=this.children,e=A.getRenderTarget(),a=A.getActiveCubeFace(),k=A.getActiveMipmapLevel(),J=A.xr.enabled;A.xr.enabled=!1;const r=I.texture.generateMipmaps;I.texture.generateMipmaps=!1,A.setRenderTarget(I,0,C),A.render(t,s),A.setRenderTarget(I,1,C),A.render(t,g),A.setRenderTarget(I,2,C),A.render(t,Q),A.setRenderTarget(I,3,C),A.render(t,S),A.setRenderTarget(I,4,C),A.render(t,i),I.texture.generateMipmaps=r,A.setRenderTarget(I,5,C),A.render(t,B),A.setRenderTarget(e,a,k),A.xr.enabled=J,I.texture.needsPMREMUpdate=!0}}class Va extends aI{constructor(A=[],t=js,I,C,s,g,Q,S,i,B){super(A,t,I,C,s,g,Q,S,i,B),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}}class mG extends rC{constructor(A=1,t={}){super(A,A,t),this.isWebGLCubeRenderTarget=!0;const I={width:A,height:A,depth:1},C=[I,I,I,I,I,I];this.texture=new Va(C),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const I={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},C=new oC(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:Vs(I.uniforms),vertexShader:I.vertexShader,fragmentShader:I.fragmentShader,side:pI,blending:$C});s.uniforms.tEquirect.value=t;const g=new PA(C,s),Q=t.minFilter;return t.minFilter===CI&&(t.minFilter=Vt),new RG(1,10,this).update(A,g),t.minFilter=Q,g.geometry.dispose(),g.material.dispose(),this}clear(A,t=!0,I=!0,C=!0){const s=A.getRenderTarget();for(let g=0;g<6;g++)A.setRenderTarget(this,g),A.clear(t,I,C);A.setRenderTarget(s)}}class it extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cG={type:"move"};class hS{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){const t=this._hand;if(t)for(const I of A.hand.values())this._getHandJoint(t,I)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,t,I){let C=null,s=null,g=null;const Q=this._targetRay,S=this._grip,i=this._hand;if(A&&t.session.visibilityState!=="visible-blurred"){if(i&&A.hand){g=!0;for(const r of A.hand.values()){const G=t.getJointPose(r,I),h=this._getHandJoint(i,r);G!==null&&(h.matrix.fromArray(G.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=G.radius),h.visible=G!==null}const B=i.joints["index-finger-tip"],e=i.joints["thumb-tip"],a=B.position.distanceTo(e.position),k=.02,J=.005;i.inputState.pinching&&a>k+J?(i.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!i.inputState.pinching&&a<=k-J&&(i.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else S!==null&&A.gripSpace&&(s=t.getPose(A.gripSpace,I),s!==null&&(S.matrix.fromArray(s.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,s.linearVelocity?(S.hasLinearVelocity=!0,S.linearVelocity.copy(s.linearVelocity)):S.hasLinearVelocity=!1,s.angularVelocity?(S.hasAngularVelocity=!0,S.angularVelocity.copy(s.angularVelocity)):S.hasAngularVelocity=!1));Q!==null&&(C=t.getPose(A.targetRaySpace,I),C===null&&s!==null&&(C=s),C!==null&&(Q.matrix.fromArray(C.transform.matrix),Q.matrix.decompose(Q.position,Q.rotation,Q.scale),Q.matrixWorldNeedsUpdate=!0,C.linearVelocity?(Q.hasLinearVelocity=!0,Q.linearVelocity.copy(C.linearVelocity)):Q.hasLinearVelocity=!1,C.angularVelocity?(Q.hasAngularVelocity=!0,Q.angularVelocity.copy(C.angularVelocity)):Q.hasAngularVelocity=!1,this.dispatchEvent(cG)))}return Q!==null&&(Q.visible=C!==null),S!==null&&(S.visible=s!==null),i!==null&&(i.visible=g!==null),this}_getHandJoint(A,t){if(A.joints[t.jointName]===void 0){const I=new it;I.matrixAutoUpdate=!1,I.visible=!1,A.joints[t.jointName]=I,A.add(I)}return A.joints[t.jointName]}}class Qk{constructor(A,t=1,I=1e3){this.isFog=!0,this.name="",this.color=new uA(A),this.near=t,this.far=I}clone(){return new Qk(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bG extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new FI,this.environmentIntensity=1,this.environmentRotation=new FI,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,t){return super.copy(A,t),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){const t=super.toJSON(A);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class UG{constructor(A,t){this.isInterleavedBuffer=!0,this.array=A,this.stride=t,this.count=A!==void 0?A.length/t:0,this.usage=bB,this.updateRanges=[],this.version=0,this.uuid=ZC()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,t,I){A*=this.stride,I*=t.stride;for(let C=0,s=this.stride;C<s;C++)this.array[A+C]=t.array[I+C];return this}set(A,t=0){return this.array.set(A,t),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ZC()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),I=new this.constructor(t,this.stride);return I.setUsage(this.usage),I}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ZC()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const oI=new v;class ri{constructor(A,t,I,C=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=t,this.offset=I,this.normalized=C}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let t=0,I=this.data.count;t<I;t++)oI.fromBufferAttribute(this,t),oI.applyMatrix4(A),this.setXYZ(t,oI.x,oI.y,oI.z);return this}applyNormalMatrix(A){for(let t=0,I=this.count;t<I;t++)oI.fromBufferAttribute(this,t),oI.applyNormalMatrix(A),this.setXYZ(t,oI.x,oI.y,oI.z);return this}transformDirection(A){for(let t=0,I=this.count;t<I;t++)oI.fromBufferAttribute(this,t),oI.transformDirection(A),this.setXYZ(t,oI.x,oI.y,oI.z);return this}getComponent(A,t){let I=this.array[A*this.data.stride+this.offset+t];return this.normalized&&(I=eC(I,this.array)),I}setComponent(A,t,I){return this.normalized&&(I=Rt(I,this.array)),this.data.array[A*this.data.stride+this.offset+t]=I,this}setX(A,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[A*this.data.stride+this.offset]=t,this}setY(A,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[A*this.data.stride+this.offset+1]=t,this}setZ(A,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[A*this.data.stride+this.offset+2]=t,this}setW(A,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[A*this.data.stride+this.offset+3]=t,this}getX(A){let t=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(t=eC(t,this.array)),t}getY(A){let t=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(t=eC(t,this.array)),t}getZ(A){let t=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(t=eC(t,this.array)),t}getW(A){let t=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(t=eC(t,this.array)),t}setXY(A,t,I){return A=A*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),I=Rt(I,this.array)),this.data.array[A+0]=t,this.data.array[A+1]=I,this}setXYZ(A,t,I,C){return A=A*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),I=Rt(I,this.array),C=Rt(C,this.array)),this.data.array[A+0]=t,this.data.array[A+1]=I,this.data.array[A+2]=C,this}setXYZW(A,t,I,C,s){return A=A*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),I=Rt(I,this.array),C=Rt(C,this.array),s=Rt(s,this.array)),this.data.array[A+0]=t,this.data.array[A+1]=I,this.data.array[A+2]=C,this.data.array[A+3]=s,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let I=0;I<this.count;I++){const C=I*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[C+s])}return new $A(new this.array.constructor(t),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new ri(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let I=0;I<this.count;I++){const C=I*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[C+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _g extends gE{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new uA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}}let rs;const ig=new v,ns=new v,os=new v,Ys=new pA,Sg=new pA,qa=new at,NQ=new v,Bg=new v,dQ=new v,se=new pA,JS=new pA,ge=new pA;class ni extends mt{constructor(A=new _g){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new vA;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),I=new UG(t,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new ri(I,3,0,!1)),rs.setAttribute("uv",new ri(I,2,3,!1))}this.geometry=rs,this.material=A,this.center=new pA(.5,.5),this.count=1}raycast(A,t){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),qa.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-os.z);const I=this.material.rotation;let C,s;I!==0&&(s=Math.cos(I),C=Math.sin(I));const g=this.center;LQ(NQ.set(-.5,-.5,0),os,g,ns,C,s),LQ(Bg.set(.5,-.5,0),os,g,ns,C,s),LQ(dQ.set(.5,.5,0),os,g,ns,C,s),se.set(0,0),JS.set(1,0),ge.set(1,1);let Q=A.ray.intersectTriangle(NQ,Bg,dQ,!1,ig);if(Q===null&&(LQ(Bg.set(-.5,.5,0),os,g,ns,C,s),JS.set(0,1),Q=A.ray.intersectTriangle(NQ,dQ,Bg,!1,ig),Q===null))return;const S=A.ray.origin.distanceTo(ig);S<A.near||S>A.far||t.push({distance:S,point:ig.clone(),uv:PI.getInterpolation(ig,NQ,Bg,dQ,se,JS,ge,new pA),face:null,object:this})}copy(A,t){return super.copy(A,t),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}}function LQ(E,A,t,I,C,s){Ys.subVectors(E,t).addScalar(.5).multiply(I),C!==void 0?(Sg.x=s*Ys.x-C*Ys.y,Sg.y=C*Ys.x+s*Ys.y):Sg.copy(Ys),E.copy(A),E.x+=Sg.x,E.y+=Sg.y,E.applyMatrix4(qa)}class iI extends aI{constructor(A=null,t=1,I=1,C,s,g,Q,S,i=DI,B=DI,e,a){super(null,g,Q,S,i,B,C,s,e,a),this.isDataTexture=!0,this.image={data:A,width:t,height:I},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qe extends $A{constructor(A,t,I,C=1){super(A,t,I),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=C}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){const A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}}const ls=new at,ie=new at,DQ=[],Se=new mE,ZG=new at,kg=new PA,eg=new As;class YC extends PA{constructor(A,t,I){super(A,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qe(new Float32Array(I*16),16),this.instanceColor=null,this.morphTexture=null,this.count=I,this.boundingBox=null,this.boundingSphere=null;for(let C=0;C<I;C++)this.setMatrixAt(C,ZG)}computeBoundingBox(){const A=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mE),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let I=0;I<t;I++)this.getMatrixAt(I,ls),Se.copy(A.boundingBox).applyMatrix4(ls),this.boundingBox.union(Se)}computeBoundingSphere(){const A=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let I=0;I<t;I++)this.getMatrixAt(I,ls),eg.copy(A.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(eg)}copy(A,t){return super.copy(A,t),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,t){t.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,t){t.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,t){const I=t.morphTargetInfluences,C=this.morphTexture.source.data.data,s=I.length+1,g=A*s+1;for(let Q=0;Q<I.length;Q++)I[Q]=C[g+Q]}raycast(A,t){const I=this.matrixWorld,C=this.count;if(kg.geometry=this.geometry,kg.material=this.material,kg.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eg.copy(this.boundingSphere),eg.applyMatrix4(I),A.ray.intersectsSphere(eg)!==!1))for(let s=0;s<C;s++){this.getMatrixAt(s,ls),ie.multiplyMatrices(I,ls),kg.matrixWorld=ie,kg.raycast(A,DQ);for(let g=0,Q=DQ.length;g<Q;g++){const S=DQ[g];S.instanceId=s,S.object=this,t.push(S)}DQ.length=0}}setColorAt(A,t){this.instanceColor===null&&(this.instanceColor=new Qe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,t){t.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,t){const I=t.morphTargetInfluences,C=I.length+1;this.morphTexture===null&&(this.morphTexture=new iI(new Float32Array(C*this.count),C,this.count,MC,LI));const s=this.morphTexture.source.data.data;let g=0;for(let i=0;i<I.length;i++)g+=I[i];const Q=this.geometry.morphTargetsRelative?1:1-g,S=C*A;s[S]=Q,s.set(I,S+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const GS=new v,WG=new v,yG=new st;class DE{constructor(A=new v(1,0,0),t=0){this.isPlane=!0,this.normal=A,this.constant=t}set(A,t){return this.normal.copy(A),this.constant=t,this}setComponents(A,t,I,C){return this.normal.set(A,t,I),this.constant=C,this}setFromNormalAndCoplanarPoint(A,t){return this.normal.copy(A),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(A,t,I){const C=GS.subVectors(I,t).cross(WG.subVectors(A,t)).normalize();return this.setFromNormalAndCoplanarPoint(C,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){const A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,t){return t.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,t){const I=A.delta(GS),C=this.normal.dot(I);if(C===0)return this.distanceToPoint(A.start)===0?t.copy(A.start):null;const s=-(A.start.dot(this.normal)+this.constant)/C;return s<0||s>1?null:t.copy(A.start).addScaledVector(I,s)}intersectsLine(A){const t=this.distanceToPoint(A.start),I=this.distanceToPoint(A.end);return t<0&&I>0||I<0&&t>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,t){const I=t||yG.getNormalMatrix(A),C=this.coplanarPoint(GS).applyMatrix4(A),s=this.normal.applyMatrix3(I).normalize();return this.constant=-C.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}}const uE=new As,uG=new pA(.5,.5),FQ=new v;class BQ{constructor(A=new DE,t=new DE,I=new DE,C=new DE,s=new DE,g=new DE){this.planes=[A,t,I,C,s,g]}set(A,t,I,C,s,g){const Q=this.planes;return Q[0].copy(A),Q[1].copy(t),Q[2].copy(I),Q[3].copy(C),Q[4].copy(s),Q[5].copy(g),this}copy(A){const t=this.planes;for(let I=0;I<6;I++)t[I].copy(A.planes[I]);return this}setFromProjectionMatrix(A,t=UC,I=!1){const C=this.planes,s=A.elements,g=s[0],Q=s[1],S=s[2],i=s[3],B=s[4],e=s[5],a=s[6],k=s[7],J=s[8],r=s[9],G=s[10],h=s[11],Y=s[12],n=s[13],l=s[14],m=s[15];if(C[0].setComponents(i-g,k-B,h-J,m-Y).normalize(),C[1].setComponents(i+g,k+B,h+J,m+Y).normalize(),C[2].setComponents(i+Q,k+e,h+r,m+n).normalize(),C[3].setComponents(i-Q,k-e,h-r,m-n).normalize(),I)C[4].setComponents(S,a,G,l).normalize(),C[5].setComponents(i-S,k-a,h-G,m-l).normalize();else if(C[4].setComponents(i-S,k-a,h-G,m-l).normalize(),t===UC)C[5].setComponents(i+S,k+a,h+G,m+l).normalize();else if(t===Gi)C[5].setComponents(S,a,G,l).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),uE.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{const t=A.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uE.copy(t.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(uE)}intersectsSprite(A){uE.center.set(0,0,0);const t=uG.distanceTo(A.center);return uE.radius=.7071067811865476+t,uE.applyMatrix4(A.matrixWorld),this.intersectsSphere(uE)}intersectsSphere(A){const t=this.planes,I=A.center,C=-A.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(I)<C)return!1;return!0}intersectsBox(A){const t=this.planes;for(let I=0;I<6;I++){const C=t[I];if(FQ.x=C.normal.x>0?A.max.x:A.min.x,FQ.y=C.normal.y>0?A.max.y:A.min.y,FQ.z=C.normal.z>0?A.max.z:A.min.z,C.distanceToPoint(FQ)<0)return!1}return!0}containsPoint(A){const t=this.planes;for(let I=0;I<6;I++)if(t[I].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qs extends gE{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new uA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}}const oi=new v,Yi=new v,Be=new at,ag=new ui,jQ=new As,rS=new v,ke=new v;class fa extends mt{constructor(A=new vA,t=new qs){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){const A=this.geometry;if(A.index===null){const t=A.attributes.position,I=[0];for(let C=1,s=t.count;C<s;C++)oi.fromBufferAttribute(t,C-1),Yi.fromBufferAttribute(t,C),I[C]=I[C-1],I[C]+=oi.distanceTo(Yi);A.setAttribute("lineDistance",new LA(I,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,t){const I=this.geometry,C=this.matrixWorld,s=A.params.Line.threshold,g=I.drawRange;if(I.boundingSphere===null&&I.computeBoundingSphere(),jQ.copy(I.boundingSphere),jQ.applyMatrix4(C),jQ.radius+=s,A.ray.intersectsSphere(jQ)===!1)return;Be.copy(C).invert(),ag.copy(A.ray).applyMatrix4(Be);const Q=s/((this.scale.x+this.scale.y+this.scale.z)/3),S=Q*Q,i=this.isLineSegments?2:1,B=I.index,a=I.attributes.position;if(B!==null){const k=Math.max(0,g.start),J=Math.min(B.count,g.start+g.count);for(let r=k,G=J-1;r<G;r+=i){const h=B.getX(r),Y=B.getX(r+1),n=xQ(this,A,ag,S,h,Y,r);n&&t.push(n)}if(this.isLineLoop){const r=B.getX(J-1),G=B.getX(k),h=xQ(this,A,ag,S,r,G,J-1);h&&t.push(h)}}else{const k=Math.max(0,g.start),J=Math.min(a.count,g.start+g.count);for(let r=k,G=J-1;r<G;r+=i){const h=xQ(this,A,ag,S,r,r+1,r);h&&t.push(h)}if(this.isLineLoop){const r=xQ(this,A,ag,S,J-1,k,J-1);r&&t.push(r)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,I=Object.keys(t);if(I.length>0){const C=t[I[0]];if(C!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,g=C.length;s<g;s++){const Q=C[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Q]=s}}}}}function xQ(E,A,t,I,C,s,g){const Q=E.geometry.attributes.position;if(oi.fromBufferAttribute(Q,C),Yi.fromBufferAttribute(Q,s),t.distanceSqToSegment(oi,Yi,rS,ke)>I)return;rS.applyMatrix4(E.matrixWorld);const i=A.ray.origin.distanceTo(rS);if(!(i<A.near||i>A.far))return{distance:i,point:ke.clone().applyMatrix4(E.matrixWorld),index:g,face:null,faceIndex:null,barycoord:null,object:E}}const ee=new v,ae=new v;class li extends fa{constructor(A,t){super(A,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const A=this.geometry;if(A.index===null){const t=A.attributes.position,I=[];for(let C=0,s=t.count;C<s;C+=2)ee.fromBufferAttribute(t,C),ae.fromBufferAttribute(t,C+1),I[C]=C===0?0:I[C-1],I[C+1]=I[C]+ee.distanceTo(ae);A.setAttribute("lineDistance",new LA(I,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ik extends gE{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new uA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}}const he=new at,UB=new ui,TQ=new As,VQ=new v;class wC extends mt{constructor(A=new vA,t=new ik){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,t){const I=this.geometry,C=this.matrixWorld,s=A.params.Points.threshold,g=I.drawRange;if(I.boundingSphere===null&&I.computeBoundingSphere(),TQ.copy(I.boundingSphere),TQ.applyMatrix4(C),TQ.radius+=s,A.ray.intersectsSphere(TQ)===!1)return;he.copy(C).invert(),UB.copy(A.ray).applyMatrix4(he);const Q=s/((this.scale.x+this.scale.y+this.scale.z)/3),S=Q*Q,i=I.index,e=I.attributes.position;if(i!==null){const a=Math.max(0,g.start),k=Math.min(i.count,g.start+g.count);for(let J=a,r=k;J<r;J++){const G=i.getX(J);VQ.fromBufferAttribute(e,G),Je(VQ,G,S,C,A,t,this)}}else{const a=Math.max(0,g.start),k=Math.min(e.count,g.start+g.count);for(let J=a,r=k;J<r;J++)VQ.fromBufferAttribute(e,J),Je(VQ,J,S,C,A,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,I=Object.keys(t);if(I.length>0){const C=t[I[0]];if(C!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,g=C.length;s<g;s++){const Q=C[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Q]=s}}}}}function Je(E,A,t,I,C,s,g){const Q=UB.distanceSqToPoint(E);if(Q<t){const S=new v;UB.closestPointToPoint(E,S),S.applyMatrix4(I);const i=C.ray.origin.distanceTo(S);if(i<C.near||i>C.far)return;s.push({distance:i,distanceToRay:Math.sqrt(Q),point:S,index:A,face:null,faceIndex:null,barycoord:null,object:g})}}class jI extends aI{constructor(A,t,I,C,s,g,Q,S,i){super(A,t,I,C,s,g,Q,S,i),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sk extends aI{constructor(A,t,I=PE,C,s,g,Q=DI,S=DI,i,B=Og,e=1){if(B!==Og&&B!==vg)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const a={width:A,height:t,depth:e};super(a,C,s,g,Q,S,B,I,i),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new sk(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){const t=super.toJSON(A);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Oa extends aI{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}}class $t extends vA{constructor(A=1,t=1,I=1,C=32,s=1,g=!1,Q=0,S=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:t,height:I,radialSegments:C,heightSegments:s,openEnded:g,thetaStart:Q,thetaLength:S};const i=this;C=Math.floor(C),s=Math.floor(s);const B=[],e=[],a=[],k=[];let J=0;const r=[],G=I/2;let h=0;Y(),g===!1&&(A>0&&n(!0),t>0&&n(!1)),this.setIndex(B),this.setAttribute("position",new LA(e,3)),this.setAttribute("normal",new LA(a,3)),this.setAttribute("uv",new LA(k,2));function Y(){const l=new v,m=new v;let p=0;const M=(t-A)/I;for(let R=0;R<=s;R++){const o=[],w=R/s,U=w*(t-A)+A;for(let b=0;b<=C;b++){const Z=b/C,K=Z*S+Q,F=Math.sin(K),L=Math.cos(K);m.x=U*F,m.y=-w*I+G,m.z=U*L,e.push(m.x,m.y,m.z),l.set(F,M,L).normalize(),a.push(l.x,l.y,l.z),k.push(Z,1-w),o.push(J++)}r.push(o)}for(let R=0;R<C;R++)for(let o=0;o<s;o++){const w=r[o][R],U=r[o+1][R],b=r[o+1][R+1],Z=r[o][R+1];(A>0||o!==0)&&(B.push(w,U,Z),p+=3),(t>0||o!==s-1)&&(B.push(U,b,Z),p+=3)}i.addGroup(h,p,0),h+=p}function n(l){const m=J,p=new pA,M=new v;let R=0;const o=l===!0?A:t,w=l===!0?1:-1;for(let b=1;b<=C;b++)e.push(0,G*w,0),a.push(0,w,0),k.push(.5,.5),J++;const U=J;for(let b=0;b<=C;b++){const K=b/C*S+Q,F=Math.cos(K),L=Math.sin(K);M.x=o*L,M.y=G*w,M.z=o*F,e.push(M.x,M.y,M.z),a.push(0,w,0),p.x=F*.5+.5,p.y=L*.5*w+.5,k.push(p.x,p.y),J++}for(let b=0;b<C;b++){const Z=m+b,K=U+b;l===!0?B.push(K,K+1,Z):B.push(K+1,K,Z),R+=3}i.addGroup(h,R,l===!0?1:2),h+=R}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new $t(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}}class _E extends $t{constructor(A=1,t=1,I=32,C=1,s=!1,g=0,Q=Math.PI*2){super(0,A,t,I,C,s,g,Q),this.type="ConeGeometry",this.parameters={radius:A,height:t,radialSegments:I,heightSegments:C,openEnded:s,thetaStart:g,thetaLength:Q}}static fromJSON(A){return new _E(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}}class Ki extends vA{constructor(A=[],t=[],I=1,C=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:t,radius:I,detail:C};const s=[],g=[];Q(C),i(I),B(),this.setAttribute("position",new LA(s,3)),this.setAttribute("normal",new LA(s.slice(),3)),this.setAttribute("uv",new LA(g,2)),C===0?this.computeVertexNormals():this.normalizeNormals();function Q(Y){const n=new v,l=new v,m=new v;for(let p=0;p<t.length;p+=3)k(t[p+0],n),k(t[p+1],l),k(t[p+2],m),S(n,l,m,Y)}function S(Y,n,l,m){const p=m+1,M=[];for(let R=0;R<=p;R++){M[R]=[];const o=Y.clone().lerp(l,R/p),w=n.clone().lerp(l,R/p),U=p-R;for(let b=0;b<=U;b++)b===0&&R===p?M[R][b]=o:M[R][b]=o.clone().lerp(w,b/U)}for(let R=0;R<p;R++)for(let o=0;o<2*(p-R)-1;o++){const w=Math.floor(o/2);o%2===0?(a(M[R][w+1]),a(M[R+1][w]),a(M[R][w])):(a(M[R][w+1]),a(M[R+1][w+1]),a(M[R+1][w]))}}function i(Y){const n=new v;for(let l=0;l<s.length;l+=3)n.x=s[l+0],n.y=s[l+1],n.z=s[l+2],n.normalize().multiplyScalar(Y),s[l+0]=n.x,s[l+1]=n.y,s[l+2]=n.z}function B(){const Y=new v;for(let n=0;n<s.length;n+=3){Y.x=s[n+0],Y.y=s[n+1],Y.z=s[n+2];const l=G(Y)/2/Math.PI+.5,m=h(Y)/Math.PI+.5;g.push(l,1-m)}J(),e()}function e(){for(let Y=0;Y<g.length;Y+=6){const n=g[Y+0],l=g[Y+2],m=g[Y+4],p=Math.max(n,l,m),M=Math.min(n,l,m);p>.9&&M<.1&&(n<.2&&(g[Y+0]+=1),l<.2&&(g[Y+2]+=1),m<.2&&(g[Y+4]+=1))}}function a(Y){s.push(Y.x,Y.y,Y.z)}function k(Y,n){const l=Y*3;n.x=A[l+0],n.y=A[l+1],n.z=A[l+2]}function J(){const Y=new v,n=new v,l=new v,m=new v,p=new pA,M=new pA,R=new pA;for(let o=0,w=0;o<s.length;o+=9,w+=6){Y.set(s[o+0],s[o+1],s[o+2]),n.set(s[o+3],s[o+4],s[o+5]),l.set(s[o+6],s[o+7],s[o+8]),p.set(g[w+0],g[w+1]),M.set(g[w+2],g[w+3]),R.set(g[w+4],g[w+5]),m.copy(Y).add(n).add(l).divideScalar(3);const U=G(m);r(p,w+0,Y,U),r(M,w+2,n,U),r(R,w+4,l,U)}}function r(Y,n,l,m){m<0&&Y.x===1&&(g[n]=Y.x-1),l.x===0&&l.z===0&&(g[n]=m/2/Math.PI+.5)}function G(Y){return Math.atan2(Y.z,-Y.x)}function h(Y){return Math.atan2(-Y.y,Math.sqrt(Y.x*Y.x+Y.z*Y.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new Ki(A.vertices,A.indices,A.radius,A.details)}}class LC{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(A,t){const I=this.getUtoTmapping(A);return this.getPoint(I,t)}getPoints(A=5){const t=[];for(let I=0;I<=A;I++)t.push(this.getPoint(I/A));return t}getSpacedPoints(A=5){const t=[];for(let I=0;I<=A;I++)t.push(this.getPointAt(I/A));return t}getLength(){const A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let I,C=this.getPoint(0),s=0;t.push(0);for(let g=1;g<=A;g++)I=this.getPoint(g/A),s+=I.distanceTo(C),t.push(s),C=I;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,t=null){const I=this.getLengths();let C=0;const s=I.length;let g;t?g=t:g=A*I[s-1];let Q=0,S=s-1,i;for(;Q<=S;)if(C=Math.floor(Q+(S-Q)/2),i=I[C]-g,i<0)Q=C+1;else if(i>0)S=C-1;else{S=C;break}if(C=S,I[C]===g)return C/(s-1);const B=I[C],a=I[C+1]-B,k=(g-B)/a;return(C+k)/(s-1)}getTangent(A,t){let C=A-1e-4,s=A+1e-4;C<0&&(C=0),s>1&&(s=1);const g=this.getPoint(C),Q=this.getPoint(s),S=t||(g.isVector2?new pA:new v);return S.copy(Q).sub(g).normalize(),S}getTangentAt(A,t){const I=this.getUtoTmapping(A);return this.getTangent(I,t)}computeFrenetFrames(A,t=!1){const I=new v,C=[],s=[],g=[],Q=new v,S=new at;for(let k=0;k<=A;k++){const J=k/A;C[k]=this.getTangentAt(J,new v)}s[0]=new v,g[0]=new v;let i=Number.MAX_VALUE;const B=Math.abs(C[0].x),e=Math.abs(C[0].y),a=Math.abs(C[0].z);B<=i&&(i=B,I.set(1,0,0)),e<=i&&(i=e,I.set(0,1,0)),a<=i&&I.set(0,0,1),Q.crossVectors(C[0],I).normalize(),s[0].crossVectors(C[0],Q),g[0].crossVectors(C[0],s[0]);for(let k=1;k<=A;k++){if(s[k]=s[k-1].clone(),g[k]=g[k-1].clone(),Q.crossVectors(C[k-1],C[k]),Q.length()>Number.EPSILON){Q.normalize();const J=Math.acos(Qt(C[k-1].dot(C[k]),-1,1));s[k].applyMatrix4(S.makeRotationAxis(Q,J))}g[k].crossVectors(C[k],s[k])}if(t===!0){let k=Math.acos(Qt(s[0].dot(s[A]),-1,1));k/=A,C[0].dot(Q.crossVectors(s[0],s[A]))>0&&(k=-k);for(let J=1;J<=A;J++)s[J].applyMatrix4(S.makeRotationAxis(C[J],k*J)),g[J].crossVectors(C[J],s[J])}return{tangents:C,normals:s,binormals:g}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){const A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}}class Bk extends LC{constructor(A=0,t=0,I=1,C=1,s=0,g=Math.PI*2,Q=!1,S=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=t,this.xRadius=I,this.yRadius=C,this.aStartAngle=s,this.aEndAngle=g,this.aClockwise=Q,this.aRotation=S}getPoint(A,t=new pA){const I=t,C=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const g=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=C;for(;s>C;)s-=C;s<Number.EPSILON&&(g?s=0:s=C),this.aClockwise===!0&&!g&&(s===C?s=-C:s=s-C);const Q=this.aStartAngle+A*s;let S=this.aX+this.xRadius*Math.cos(Q),i=this.aY+this.yRadius*Math.sin(Q);if(this.aRotation!==0){const B=Math.cos(this.aRotation),e=Math.sin(this.aRotation),a=S-this.aX,k=i-this.aY;S=a*B-k*e+this.aX,i=a*e+k*B+this.aY}return I.set(S,i)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){const A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}}class KG extends Bk{constructor(A,t,I,C,s,g){super(A,t,I,I,C,s,g),this.isArcCurve=!0,this.type="ArcCurve"}}function kk(){let E=0,A=0,t=0,I=0;function C(s,g,Q,S){E=s,A=Q,t=-3*s+3*g-2*Q-S,I=2*s-2*g+Q+S}return{initCatmullRom:function(s,g,Q,S,i){C(g,Q,i*(Q-s),i*(S-g))},initNonuniformCatmullRom:function(s,g,Q,S,i,B,e){let a=(g-s)/i-(Q-s)/(i+B)+(Q-g)/B,k=(Q-g)/B-(S-g)/(B+e)+(S-Q)/e;a*=B,k*=B,C(g,Q,a,k)},calc:function(s){const g=s*s,Q=g*s;return E+A*s+t*g+I*Q}}}const qQ=new v,nS=new kk,oS=new kk,YS=new kk;class tC extends LC{constructor(A=[],t=!1,I="centripetal",C=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=t,this.curveType=I,this.tension=C}getPoint(A,t=new v){const I=t,C=this.points,s=C.length,g=(s-(this.closed?0:1))*A;let Q=Math.floor(g),S=g-Q;this.closed?Q+=Q>0?0:(Math.floor(Math.abs(Q)/s)+1)*s:S===0&&Q===s-1&&(Q=s-2,S=1);let i,B;this.closed||Q>0?i=C[(Q-1)%s]:(qQ.subVectors(C[0],C[1]).add(C[0]),i=qQ);const e=C[Q%s],a=C[(Q+1)%s];if(this.closed||Q+2<s?B=C[(Q+2)%s]:(qQ.subVectors(C[s-1],C[s-2]).add(C[s-1]),B=qQ),this.curveType==="centripetal"||this.curveType==="chordal"){const k=this.curveType==="chordal"?.5:.25;let J=Math.pow(i.distanceToSquared(e),k),r=Math.pow(e.distanceToSquared(a),k),G=Math.pow(a.distanceToSquared(B),k);r<1e-4&&(r=1),J<1e-4&&(J=r),G<1e-4&&(G=r),nS.initNonuniformCatmullRom(i.x,e.x,a.x,B.x,J,r,G),oS.initNonuniformCatmullRom(i.y,e.y,a.y,B.y,J,r,G),YS.initNonuniformCatmullRom(i.z,e.z,a.z,B.z,J,r,G)}else this.curveType==="catmullrom"&&(nS.initCatmullRom(i.x,e.x,a.x,B.x,this.tension),oS.initCatmullRom(i.y,e.y,a.y,B.y,this.tension),YS.initCatmullRom(i.z,e.z,a.z,B.z,this.tension));return I.set(nS.calc(S),oS.calc(S),YS.calc(S)),I}copy(A){super.copy(A),this.points=[];for(let t=0,I=A.points.length;t<I;t++){const C=A.points[t];this.points.push(C.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){const A=super.toJSON();A.points=[];for(let t=0,I=this.points.length;t<I;t++){const C=this.points[t];A.points.push(C.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,I=A.points.length;t<I;t++){const C=A.points[t];this.points.push(new v().fromArray(C))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}}function Ge(E,A,t,I,C){const s=(I-A)*.5,g=(C-t)*.5,Q=E*E,S=E*Q;return(2*t-2*I+s+g)*S+(-3*t+3*I-2*s-g)*Q+s*E+t}function NG(E,A){const t=1-E;return t*t*A}function dG(E,A){return 2*(1-E)*E*A}function LG(E,A){return E*E*A}function Ng(E,A,t,I){return NG(E,A)+dG(E,t)+LG(E,I)}function DG(E,A){const t=1-E;return t*t*t*A}function FG(E,A){const t=1-E;return 3*t*t*E*A}function jG(E,A){return 3*(1-E)*E*E*A}function xG(E,A){return E*E*E*A}function dg(E,A,t,I,C){return DG(E,A)+FG(E,t)+jG(E,I)+xG(E,C)}class va extends LC{constructor(A=new pA,t=new pA,I=new pA,C=new pA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=t,this.v2=I,this.v3=C}getPoint(A,t=new pA){const I=t,C=this.v0,s=this.v1,g=this.v2,Q=this.v3;return I.set(dg(A,C.x,s.x,g.x,Q.x),dg(A,C.y,s.y,g.y,Q.y)),I}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){const A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}}class za extends LC{constructor(A=new v,t=new v,I=new v,C=new v){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=t,this.v2=I,this.v3=C}getPoint(A,t=new v){const I=t,C=this.v0,s=this.v1,g=this.v2,Q=this.v3;return I.set(dg(A,C.x,s.x,g.x,Q.x),dg(A,C.y,s.y,g.y,Q.y),dg(A,C.z,s.z,g.z,Q.z)),I}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){const A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}}class Xa extends LC{constructor(A=new pA,t=new pA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=t}getPoint(A,t=new pA){const I=t;return A===1?I.copy(this.v2):(I.copy(this.v2).sub(this.v1),I.multiplyScalar(A).add(this.v1)),I}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new pA){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){const A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}}class Ws extends LC{constructor(A=new v,t=new v){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=t}getPoint(A,t=new v){const I=t;return A===1?I.copy(this.v2):(I.copy(this.v2).sub(this.v1),I.multiplyScalar(A).add(this.v1)),I}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new v){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){const A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}}class Ha extends LC{constructor(A=new pA,t=new pA,I=new pA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=t,this.v2=I}getPoint(A,t=new pA){const I=t,C=this.v0,s=this.v1,g=this.v2;return I.set(Ng(A,C.x,s.x,g.x),Ng(A,C.y,s.y,g.y)),I}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){const A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}}class $g extends LC{constructor(A=new v,t=new v,I=new v){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=t,this.v2=I}getPoint(A,t=new v){const I=t,C=this.v0,s=this.v1,g=this.v2;return I.set(Ng(A,C.x,s.x,g.x),Ng(A,C.y,s.y,g.y),Ng(A,C.z,s.z,g.z)),I}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){const A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}}class Pa extends LC{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,t=new pA){const I=t,C=this.points,s=(C.length-1)*A,g=Math.floor(s),Q=s-g,S=C[g===0?g:g-1],i=C[g],B=C[g>C.length-2?C.length-1:g+1],e=C[g>C.length-3?C.length-1:g+2];return I.set(Ge(Q,S.x,i.x,B.x,e.x),Ge(Q,S.y,i.y,B.y,e.y)),I}copy(A){super.copy(A),this.points=[];for(let t=0,I=A.points.length;t<I;t++){const C=A.points[t];this.points.push(C.clone())}return this}toJSON(){const A=super.toJSON();A.points=[];for(let t=0,I=this.points.length;t<I;t++){const C=this.points[t];A.points.push(C.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,I=A.points.length;t<I;t++){const C=A.points[t];this.points.push(new pA().fromArray(C))}return this}}var Mi=Object.freeze({__proto__:null,ArcCurve:KG,CatmullRomCurve3:tC,CubicBezierCurve:va,CubicBezierCurve3:za,EllipseCurve:Bk,LineCurve:Xa,LineCurve3:Ws,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:$g,SplineCurve:Pa});class TG extends LC{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){const A=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(t)){const I=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mi[I](t,A))}return this}getPoint(A,t){const I=A*this.getLength(),C=this.getCurveLengths();let s=0;for(;s<C.length;){if(C[s]>=I){const g=C[s]-I,Q=this.curves[s],S=Q.getLength(),i=S===0?0:1-g/S;return Q.getPointAt(i,t)}s++}return null}getLength(){const A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const A=[];let t=0;for(let I=0,C=this.curves.length;I<C;I++)t+=this.curves[I].getLength(),A.push(t);return this.cacheLengths=A,A}getSpacedPoints(A=40){const t=[];for(let I=0;I<=A;I++)t.push(this.getPoint(I/A));return this.autoClose&&t.push(t[0]),t}getPoints(A=12){const t=[];let I;for(let C=0,s=this.curves;C<s.length;C++){const g=s[C],Q=g.isEllipseCurve?A*2:g.isLineCurve||g.isLineCurve3?1:g.isSplineCurve?A*g.points.length:A,S=g.getPoints(Q);for(let i=0;i<S.length;i++){const B=S[i];I&&I.equals(B)||(t.push(B),I=B)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(A){super.copy(A),this.curves=[];for(let t=0,I=A.curves.length;t<I;t++){const C=A.curves[t];this.curves.push(C.clone())}return this.autoClose=A.autoClose,this}toJSON(){const A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let t=0,I=this.curves.length;t<I;t++){const C=this.curves[t];A.curves.push(C.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let t=0,I=A.curves.length;t<I;t++){const C=A.curves[t];this.curves.push(new Mi[C.type]().fromJSON(C))}return this}}class ZB extends TG{constructor(A){super(),this.type="Path",this.currentPoint=new pA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let t=1,I=A.length;t<I;t++)this.lineTo(A[t].x,A[t].y);return this}moveTo(A,t){return this.currentPoint.set(A,t),this}lineTo(A,t){const I=new Xa(this.currentPoint.clone(),new pA(A,t));return this.curves.push(I),this.currentPoint.set(A,t),this}quadraticCurveTo(A,t,I,C){const s=new Ha(this.currentPoint.clone(),new pA(A,t),new pA(I,C));return this.curves.push(s),this.currentPoint.set(I,C),this}bezierCurveTo(A,t,I,C,s,g){const Q=new va(this.currentPoint.clone(),new pA(A,t),new pA(I,C),new pA(s,g));return this.curves.push(Q),this.currentPoint.set(s,g),this}splineThru(A){const t=[this.currentPoint.clone()].concat(A),I=new Pa(t);return this.curves.push(I),this.currentPoint.copy(A[A.length-1]),this}arc(A,t,I,C,s,g){const Q=this.currentPoint.x,S=this.currentPoint.y;return this.absarc(A+Q,t+S,I,C,s,g),this}absarc(A,t,I,C,s,g){return this.absellipse(A,t,I,I,C,s,g),this}ellipse(A,t,I,C,s,g,Q,S){const i=this.currentPoint.x,B=this.currentPoint.y;return this.absellipse(A+i,t+B,I,C,s,g,Q,S),this}absellipse(A,t,I,C,s,g,Q,S){const i=new Bk(A,t,I,C,s,g,Q,S);if(this.curves.length>0){const e=i.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(i);const B=i.getPoint(1);return this.currentPoint.copy(B),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){const A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}}class cE extends ZB{constructor(A){super(A),this.uuid=ZC(),this.type="Shape",this.holes=[]}getPointsHoles(A){const t=[];for(let I=0,C=this.holes.length;I<C;I++)t[I]=this.holes[I].getPoints(A);return t}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let t=0,I=A.holes.length;t<I;t++){const C=A.holes[t];this.holes.push(C.clone())}return this}toJSON(){const A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let t=0,I=this.holes.length;t<I;t++){const C=this.holes[t];A.holes.push(C.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let t=0,I=A.holes.length;t<I;t++){const C=A.holes[t];this.holes.push(new ZB().fromJSON(C))}return this}}function VG(E,A,t=2){const I=A&&A.length,C=I?A[0]*t:E.length;let s=_a(E,0,C,t,!0);const g=[];if(!s||s.next===s.prev)return g;let Q,S,i;if(I&&(s=zG(E,A,s,t)),E.length>80*t){Q=1/0,S=1/0;let B=-1/0,e=-1/0;for(let a=t;a<C;a+=t){const k=E[a],J=E[a+1];k<Q&&(Q=k),J<S&&(S=J),k>B&&(B=k),J>e&&(e=J)}i=Math.max(B-Q,e-S),i=i!==0?32767/i:0}return AQ(s,g,t,Q,S,i,0),g}function _a(E,A,t,I,C){let s;if(C===sr(E,A,t,I)>0)for(let g=A;g<t;g+=I)s=re(g/I|0,E[g],E[g+1],s);else for(let g=t-I;g>=A;g-=I)s=re(g/I|0,E[g],E[g+1],s);return s&&fs(s,s.next)&&(IQ(s),s=s.next),s}function $E(E,A){if(!E)return E;A||(A=E);let t=E,I;do if(I=!1,!t.steiner&&(fs(t,t.next)||zt(t.prev,t,t.next)===0)){if(IQ(t),t=A=t.prev,t===t.next)break;I=!0}else t=t.next;while(I||t!==A);return A}function AQ(E,A,t,I,C,s,g){if(!E)return;!g&&s&&$G(E,I,C,s);let Q=E;for(;E.prev!==E.next;){const S=E.prev,i=E.next;if(s?fG(E,I,C,s):qG(E)){A.push(S.i,E.i,i.i),IQ(E),E=i.next,Q=i.next;continue}if(E=i,E===Q){g?g===1?(E=OG($E(E),A),AQ(E,A,t,I,C,s,2)):g===2&&vG(E,A,t,I,C,s):AQ($E(E),A,t,I,C,s,1);break}}}function qG(E){const A=E.prev,t=E,I=E.next;if(zt(A,t,I)>=0)return!1;const C=A.x,s=t.x,g=I.x,Q=A.y,S=t.y,i=I.y,B=Math.min(C,s,g),e=Math.min(Q,S,i),a=Math.max(C,s,g),k=Math.max(Q,S,i);let J=I.next;for(;J!==A;){if(J.x>=B&&J.x<=a&&J.y>=e&&J.y<=k&&wg(C,Q,s,S,g,i,J.x,J.y)&&zt(J.prev,J,J.next)>=0)return!1;J=J.next}return!0}function fG(E,A,t,I){const C=E.prev,s=E,g=E.next;if(zt(C,s,g)>=0)return!1;const Q=C.x,S=s.x,i=g.x,B=C.y,e=s.y,a=g.y,k=Math.min(Q,S,i),J=Math.min(B,e,a),r=Math.max(Q,S,i),G=Math.max(B,e,a),h=WB(k,J,A,t,I),Y=WB(r,G,A,t,I);let n=E.prevZ,l=E.nextZ;for(;n&&n.z>=h&&l&&l.z<=Y;){if(n.x>=k&&n.x<=r&&n.y>=J&&n.y<=G&&n!==C&&n!==g&&wg(Q,B,S,e,i,a,n.x,n.y)&&zt(n.prev,n,n.next)>=0||(n=n.prevZ,l.x>=k&&l.x<=r&&l.y>=J&&l.y<=G&&l!==C&&l!==g&&wg(Q,B,S,e,i,a,l.x,l.y)&&zt(l.prev,l,l.next)>=0))return!1;l=l.nextZ}for(;n&&n.z>=h;){if(n.x>=k&&n.x<=r&&n.y>=J&&n.y<=G&&n!==C&&n!==g&&wg(Q,B,S,e,i,a,n.x,n.y)&&zt(n.prev,n,n.next)>=0)return!1;n=n.prevZ}for(;l&&l.z<=Y;){if(l.x>=k&&l.x<=r&&l.y>=J&&l.y<=G&&l!==C&&l!==g&&wg(Q,B,S,e,i,a,l.x,l.y)&&zt(l.prev,l,l.next)>=0)return!1;l=l.nextZ}return!0}function OG(E,A){let t=E;do{const I=t.prev,C=t.next.next;!fs(I,C)&&Ah(I,t,t.next,C)&&tQ(I,C)&&tQ(C,I)&&(A.push(I.i,t.i,C.i),IQ(t),IQ(t.next),t=E=C),t=t.next}while(t!==E);return $E(t)}function vG(E,A,t,I,C,s){let g=E;do{let Q=g.next.next;for(;Q!==g.prev;){if(g.i!==Q.i&&Ir(g,Q)){let S=th(g,Q);g=$E(g,g.next),S=$E(S,S.next),AQ(g,A,t,I,C,s,0),AQ(S,A,t,I,C,s,0);return}Q=Q.next}g=g.next}while(g!==E)}function zG(E,A,t,I){const C=[];for(let s=0,g=A.length;s<g;s++){const Q=A[s]*I,S=s<g-1?A[s+1]*I:E.length,i=_a(E,Q,S,I,!1);i===i.next&&(i.steiner=!0),C.push(tr(i))}C.sort(XG);for(let s=0;s<C.length;s++)t=HG(C[s],t);return t}function XG(E,A){let t=E.x-A.x;if(t===0&&(t=E.y-A.y,t===0)){const I=(E.next.y-E.y)/(E.next.x-E.x),C=(A.next.y-A.y)/(A.next.x-A.x);t=I-C}return t}function HG(E,A){const t=PG(E,A);if(!t)return A;const I=th(t,E);return $E(I,I.next),$E(t,t.next)}function PG(E,A){let t=A;const I=E.x,C=E.y;let s=-1/0,g;if(fs(E,t))return t;do{if(fs(E,t.next))return t.next;if(C<=t.y&&C>=t.next.y&&t.next.y!==t.y){const e=t.x+(C-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(e<=I&&e>s&&(s=e,g=t.x<t.next.x?t:t.next,e===I))return g}t=t.next}while(t!==A);if(!g)return null;const Q=g,S=g.x,i=g.y;let B=1/0;t=g;do{if(I>=t.x&&t.x>=S&&I!==t.x&&$a(C<i?I:s,C,S,i,C<i?s:I,C,t.x,t.y)){const e=Math.abs(C-t.y)/(I-t.x);tQ(t,E)&&(e<B||e===B&&(t.x>g.x||t.x===g.x&&_G(g,t)))&&(g=t,B=e)}t=t.next}while(t!==Q);return g}function _G(E,A){return zt(E.prev,E,A.prev)<0&&zt(A.next,E,E.next)<0}function $G(E,A,t,I){let C=E;do C.z===0&&(C.z=WB(C.x,C.y,A,t,I)),C.prevZ=C.prev,C.nextZ=C.next,C=C.next;while(C!==E);C.prevZ.nextZ=null,C.prevZ=null,Ar(C)}function Ar(E){let A,t=1;do{let I=E,C;E=null;let s=null;for(A=0;I;){A++;let g=I,Q=0;for(let i=0;i<t&&(Q++,g=g.nextZ,!!g);i++);let S=t;for(;Q>0||S>0&&g;)Q!==0&&(S===0||!g||I.z<=g.z)?(C=I,I=I.nextZ,Q--):(C=g,g=g.nextZ,S--),s?s.nextZ=C:E=C,C.prevZ=s,s=C;I=g}s.nextZ=null,t*=2}while(A>1);return E}function WB(E,A,t,I,C){return E=(E-t)*C|0,A=(A-I)*C|0,E=(E|E<<8)&16711935,E=(E|E<<4)&252645135,E=(E|E<<2)&858993459,E=(E|E<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,E|A<<1}function tr(E){let A=E,t=E;do(A.x<t.x||A.x===t.x&&A.y<t.y)&&(t=A),A=A.next;while(A!==E);return t}function $a(E,A,t,I,C,s,g,Q){return(C-g)*(A-Q)>=(E-g)*(s-Q)&&(E-g)*(I-Q)>=(t-g)*(A-Q)&&(t-g)*(s-Q)>=(C-g)*(I-Q)}function wg(E,A,t,I,C,s,g,Q){return!(E===g&&A===Q)&&$a(E,A,t,I,C,s,g,Q)}function Ir(E,A){return E.next.i!==A.i&&E.prev.i!==A.i&&!Cr(E,A)&&(tQ(E,A)&&tQ(A,E)&&Er(E,A)&&(zt(E.prev,E,A.prev)||zt(E,A.prev,A))||fs(E,A)&&zt(E.prev,E,E.next)>0&&zt(A.prev,A,A.next)>0)}function zt(E,A,t){return(A.y-E.y)*(t.x-A.x)-(A.x-E.x)*(t.y-A.y)}function fs(E,A){return E.x===A.x&&E.y===A.y}function Ah(E,A,t,I){const C=OQ(zt(E,A,t)),s=OQ(zt(E,A,I)),g=OQ(zt(t,I,E)),Q=OQ(zt(t,I,A));return!!(C!==s&&g!==Q||C===0&&fQ(E,t,A)||s===0&&fQ(E,I,A)||g===0&&fQ(t,E,I)||Q===0&&fQ(t,A,I))}function fQ(E,A,t){return A.x<=Math.max(E.x,t.x)&&A.x>=Math.min(E.x,t.x)&&A.y<=Math.max(E.y,t.y)&&A.y>=Math.min(E.y,t.y)}function OQ(E){return E>0?1:E<0?-1:0}function Cr(E,A){let t=E;do{if(t.i!==E.i&&t.next.i!==E.i&&t.i!==A.i&&t.next.i!==A.i&&Ah(t,t.next,E,A))return!0;t=t.next}while(t!==E);return!1}function tQ(E,A){return zt(E.prev,E,E.next)<0?zt(E,A,E.next)>=0&&zt(E,E.prev,A)>=0:zt(E,A,E.prev)<0||zt(E,E.next,A)<0}function Er(E,A){let t=E,I=!1;const C=(E.x+A.x)/2,s=(E.y+A.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&C<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(I=!I),t=t.next;while(t!==E);return I}function th(E,A){const t=yB(E.i,E.x,E.y),I=yB(A.i,A.x,A.y),C=E.next,s=A.prev;return E.next=A,A.prev=E,t.next=C,C.prev=t,I.next=t,t.prev=I,s.next=I,I.prev=s,I}function re(E,A,t,I){const C=yB(E,A,t);return I?(C.next=I.next,C.prev=I,I.next.prev=C,I.next=C):(C.prev=C,C.next=C),C}function IQ(E){E.next.prev=E.prev,E.prev.next=E.next,E.prevZ&&(E.prevZ.nextZ=E.nextZ),E.nextZ&&(E.nextZ.prevZ=E.prevZ)}function yB(E,A,t){return{i:E,x:A,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sr(E,A,t,I){let C=0;for(let s=A,g=t-I;s<t;s+=I)C+=(E[g]-E[s])*(E[s+1]+E[g+1]),g=s;return C}class gr{static triangulate(A,t,I=2){return VG(A,t,I)}}class ys{static area(A){const t=A.length;let I=0;for(let C=t-1,s=0;s<t;C=s++)I+=A[C].x*A[s].y-A[s].x*A[C].y;return I*.5}static isClockWise(A){return ys.area(A)<0}static triangulateShape(A,t){const I=[],C=[],s=[];ne(A),oe(I,A);let g=A.length;t.forEach(ne);for(let S=0;S<t.length;S++)C.push(g),g+=t[S].length,oe(I,t[S]);const Q=gr.triangulate(I,C);for(let S=0;S<Q.length;S+=3)s.push(Q.slice(S,S+3));return s}}function ne(E){const A=E.length;A>2&&E[A-1].equals(E[0])&&E.pop()}function oe(E,A){for(let t=0;t<A.length;t++)E.push(A[t].x),E.push(A[t].y)}class QE extends vA{constructor(A=new cE([new pA(.5,.5),new pA(-.5,.5),new pA(-.5,-.5),new pA(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:A,options:t},A=Array.isArray(A)?A:[A];const I=this,C=[],s=[];for(let Q=0,S=A.length;Q<S;Q++){const i=A[Q];g(i)}this.setAttribute("position",new LA(C,3)),this.setAttribute("uv",new LA(s,2)),this.computeVertexNormals();function g(Q){const S=[],i=t.curveSegments!==void 0?t.curveSegments:12,B=t.steps!==void 0?t.steps:1,e=t.depth!==void 0?t.depth:1;let a=t.bevelEnabled!==void 0?t.bevelEnabled:!0,k=t.bevelThickness!==void 0?t.bevelThickness:.2,J=t.bevelSize!==void 0?t.bevelSize:k-.1,r=t.bevelOffset!==void 0?t.bevelOffset:0,G=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,Y=t.UVGenerator!==void 0?t.UVGenerator:Qr;let n,l=!1,m,p,M,R;h&&(n=h.getSpacedPoints(B),l=!0,a=!1,m=h.computeFrenetFrames(B,!1),p=new v,M=new v,R=new v),a||(G=0,k=0,J=0,r=0);const o=Q.extractPoints(i);let w=o.shape;const U=o.holes;if(!ys.isClockWise(w)){w=w.reverse();for(let EA=0,SA=U.length;EA<SA;EA++){const iA=U[EA];ys.isClockWise(iA)&&(U[EA]=iA.reverse())}}function Z(EA){const iA=10000000000000001e-36;let gA=EA[0];for(let aA=1;aA<=EA.length;aA++){const hA=aA%EA.length,GA=EA[hA],bA=GA.x-gA.x,WA=GA.y-gA.y,z=bA*bA+WA*WA,D=Math.max(Math.abs(GA.x),Math.abs(GA.y),Math.abs(gA.x),Math.abs(gA.y)),CA=iA*D*D;if(z<=CA){EA.splice(hA,1),aA--;continue}gA=GA}}Z(w),U.forEach(Z);const K=U.length,F=w;for(let EA=0;EA<K;EA++){const SA=U[EA];w=w.concat(SA)}function L(EA,SA,iA){return SA||console.error("THREE.ExtrudeGeometry: vec does not exist"),EA.clone().addScaledVector(SA,iA)}const V=w.length;function O(EA,SA,iA){let gA,aA,hA;const GA=EA.x-SA.x,bA=EA.y-SA.y,WA=iA.x-EA.x,z=iA.y-EA.y,D=GA*GA+bA*bA,CA=GA*z-bA*WA;if(Math.abs(CA)>Number.EPSILON){const eA=Math.sqrt(D),$=Math.sqrt(WA*WA+z*z),H=SA.x-bA/eA,QA=SA.y+GA/eA,sA=iA.x-z/$,nA=iA.y+WA/$,wA=((sA-H)*z-(nA-QA)*WA)/(GA*z-bA*WA);gA=H+GA*wA-EA.x,aA=QA+bA*wA-EA.y;const AA=gA*gA+aA*aA;if(AA<=2)return new pA(gA,aA);hA=Math.sqrt(AA/2)}else{let eA=!1;GA>Number.EPSILON?WA>Number.EPSILON&&(eA=!0):GA<-Number.EPSILON?WA<-Number.EPSILON&&(eA=!0):Math.sign(bA)===Math.sign(z)&&(eA=!0),eA?(gA=-bA,aA=GA,hA=Math.sqrt(D)):(gA=GA,aA=bA,hA=Math.sqrt(D/2))}return new pA(gA/hA,aA/hA)}const x=[];for(let EA=0,SA=F.length,iA=SA-1,gA=EA+1;EA<SA;EA++,iA++,gA++)iA===SA&&(iA=0),gA===SA&&(gA=0),x[EA]=O(F[EA],F[iA],F[gA]);const j=[];let W,c=x.concat();for(let EA=0,SA=K;EA<SA;EA++){const iA=U[EA];W=[];for(let gA=0,aA=iA.length,hA=aA-1,GA=gA+1;gA<aA;gA++,hA++,GA++)hA===aA&&(hA=0),GA===aA&&(GA=0),W[gA]=O(iA[gA],iA[hA],iA[GA]);j.push(W),c=c.concat(W)}let u;if(G===0)u=ys.triangulateShape(F,U);else{const EA=[],SA=[];for(let iA=0;iA<G;iA++){const gA=iA/G,aA=k*Math.cos(gA*Math.PI/2),hA=J*Math.sin(gA*Math.PI/2)+r;for(let GA=0,bA=F.length;GA<bA;GA++){const WA=L(F[GA],x[GA],hA);P(WA.x,WA.y,-aA),gA===0&&EA.push(WA)}for(let GA=0,bA=K;GA<bA;GA++){const WA=U[GA];W=j[GA];const z=[];for(let D=0,CA=WA.length;D<CA;D++){const eA=L(WA[D],W[D],hA);P(eA.x,eA.y,-aA),gA===0&&z.push(eA)}gA===0&&SA.push(z)}}u=ys.triangulateShape(EA,SA)}const q=u.length,N=J+r;for(let EA=0;EA<V;EA++){const SA=a?L(w[EA],c[EA],N):w[EA];l?(M.copy(m.normals[0]).multiplyScalar(SA.x),p.copy(m.binormals[0]).multiplyScalar(SA.y),R.copy(n[0]).add(M).add(p),P(R.x,R.y,R.z)):P(SA.x,SA.y,0)}for(let EA=1;EA<=B;EA++)for(let SA=0;SA<V;SA++){const iA=a?L(w[SA],c[SA],N):w[SA];l?(M.copy(m.normals[EA]).multiplyScalar(iA.x),p.copy(m.binormals[EA]).multiplyScalar(iA.y),R.copy(n[EA]).add(M).add(p),P(R.x,R.y,R.z)):P(iA.x,iA.y,e/B*EA)}for(let EA=G-1;EA>=0;EA--){const SA=EA/G,iA=k*Math.cos(SA*Math.PI/2),gA=J*Math.sin(SA*Math.PI/2)+r;for(let aA=0,hA=F.length;aA<hA;aA++){const GA=L(F[aA],x[aA],gA);P(GA.x,GA.y,e+iA)}for(let aA=0,hA=U.length;aA<hA;aA++){const GA=U[aA];W=j[aA];for(let bA=0,WA=GA.length;bA<WA;bA++){const z=L(GA[bA],W[bA],gA);l?P(z.x,z.y+n[B-1].y,n[B-1].x+iA):P(z.x,z.y,e+iA)}}}y(),d();function y(){const EA=C.length/3;if(a){let SA=0,iA=V*SA;for(let gA=0;gA<q;gA++){const aA=u[gA];_(aA[2]+iA,aA[1]+iA,aA[0]+iA)}SA=B+G*2,iA=V*SA;for(let gA=0;gA<q;gA++){const aA=u[gA];_(aA[0]+iA,aA[1]+iA,aA[2]+iA)}}else{for(let SA=0;SA<q;SA++){const iA=u[SA];_(iA[2],iA[1],iA[0])}for(let SA=0;SA<q;SA++){const iA=u[SA];_(iA[0]+V*B,iA[1]+V*B,iA[2]+V*B)}}I.addGroup(EA,C.length/3-EA,0)}function d(){const EA=C.length/3;let SA=0;f(F,SA),SA+=F.length;for(let iA=0,gA=U.length;iA<gA;iA++){const aA=U[iA];f(aA,SA),SA+=aA.length}I.addGroup(EA,C.length/3-EA,1)}function f(EA,SA){let iA=EA.length;for(;--iA>=0;){const gA=iA;let aA=iA-1;aA<0&&(aA=EA.length-1);for(let hA=0,GA=B+G*2;hA<GA;hA++){const bA=V*hA,WA=V*(hA+1),z=SA+gA+bA,D=SA+aA+bA,CA=SA+aA+WA,eA=SA+gA+WA;IA(z,D,CA,eA)}}}function P(EA,SA,iA){S.push(EA),S.push(SA),S.push(iA)}function _(EA,SA,iA){rA(EA),rA(SA),rA(iA);const gA=C.length/3,aA=Y.generateTopUV(I,C,gA-3,gA-2,gA-1);T(aA[0]),T(aA[1]),T(aA[2])}function IA(EA,SA,iA,gA){rA(EA),rA(SA),rA(gA),rA(SA),rA(iA),rA(gA);const aA=C.length/3,hA=Y.generateSideWallUV(I,C,aA-6,aA-3,aA-2,aA-1);T(hA[0]),T(hA[1]),T(hA[3]),T(hA[1]),T(hA[2]),T(hA[3])}function rA(EA){C.push(S[EA*3+0]),C.push(S[EA*3+1]),C.push(S[EA*3+2])}function T(EA){s.push(EA.x),s.push(EA.y)}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){const A=super.toJSON(),t=this.parameters.shapes,I=this.parameters.options;return ir(t,I,A)}static fromJSON(A,t){const I=[];for(let s=0,g=A.shapes.length;s<g;s++){const Q=t[A.shapes[s]];I.push(Q)}const C=A.options.extrudePath;return C!==void 0&&(A.options.extrudePath=new Mi[C.type]().fromJSON(C)),new QE(I,A.options)}}const Qr={generateTopUV:function(E,A,t,I,C){const s=A[t*3],g=A[t*3+1],Q=A[I*3],S=A[I*3+1],i=A[C*3],B=A[C*3+1];return[new pA(s,g),new pA(Q,S),new pA(i,B)]},generateSideWallUV:function(E,A,t,I,C,s){const g=A[t*3],Q=A[t*3+1],S=A[t*3+2],i=A[I*3],B=A[I*3+1],e=A[I*3+2],a=A[C*3],k=A[C*3+1],J=A[C*3+2],r=A[s*3],G=A[s*3+1],h=A[s*3+2];return Math.abs(Q-B)<Math.abs(g-i)?[new pA(g,1-S),new pA(i,1-e),new pA(a,1-J),new pA(r,1-h)]:[new pA(Q,1-S),new pA(B,1-e),new pA(k,1-J),new pA(G,1-h)]}};function ir(E,A,t){if(t.shapes=[],Array.isArray(E))for(let I=0,C=E.length;I<C;I++){const s=E[I];t.shapes.push(s.uuid)}else t.shapes.push(E.uuid);return t.options=Object.assign({},A),A.extrudePath!==void 0&&(t.options.extrudePath=A.extrudePath.toJSON()),t}class xI extends Ki{constructor(A=1,t=0){const I=(1+Math.sqrt(5))/2,C=[-1,I,0,1,I,0,-1,-I,0,1,-I,0,0,-1,I,0,1,I,0,-1,-I,0,1,-I,I,0,-1,I,0,1,-I,0,-1,-I,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(C,s,A,t),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:t}}static fromJSON(A){return new xI(A.radius,A.detail)}}class IC extends vA{constructor(A=[new pA(0,-.5),new pA(.5,0),new pA(0,.5)],t=12,I=0,C=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:t,phiStart:I,phiLength:C},t=Math.floor(t),C=Qt(C,0,Math.PI*2);const s=[],g=[],Q=[],S=[],i=[],B=1/t,e=new v,a=new pA,k=new v,J=new v,r=new v;let G=0,h=0;for(let Y=0;Y<=A.length-1;Y++)switch(Y){case 0:G=A[Y+1].x-A[Y].x,h=A[Y+1].y-A[Y].y,k.x=h*1,k.y=-G,k.z=h*0,r.copy(k),k.normalize(),S.push(k.x,k.y,k.z);break;case A.length-1:S.push(r.x,r.y,r.z);break;default:G=A[Y+1].x-A[Y].x,h=A[Y+1].y-A[Y].y,k.x=h*1,k.y=-G,k.z=h*0,J.copy(k),k.x+=r.x,k.y+=r.y,k.z+=r.z,k.normalize(),S.push(k.x,k.y,k.z),r.copy(J)}for(let Y=0;Y<=t;Y++){const n=I+Y*B*C,l=Math.sin(n),m=Math.cos(n);for(let p=0;p<=A.length-1;p++){e.x=A[p].x*l,e.y=A[p].y,e.z=A[p].x*m,g.push(e.x,e.y,e.z),a.x=Y/t,a.y=p/(A.length-1),Q.push(a.x,a.y);const M=S[3*p+0]*l,R=S[3*p+1],o=S[3*p+0]*m;i.push(M,R,o)}}for(let Y=0;Y<t;Y++)for(let n=0;n<A.length-1;n++){const l=n+Y*A.length,m=l,p=l+A.length,M=l+A.length+1,R=l+1;s.push(m,p,R),s.push(M,R,p)}this.setIndex(s),this.setAttribute("position",new LA(g,3)),this.setAttribute("uv",new LA(Q,2)),this.setAttribute("normal",new LA(i,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new IC(A.points,A.segments,A.phiStart,A.phiLength)}}class Ni extends Ki{constructor(A=1,t=0){const I=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],C=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(I,C,A,t),this.type="OctahedronGeometry",this.parameters={radius:A,detail:t}}static fromJSON(A){return new Ni(A.radius,A.detail)}}class qt extends vA{constructor(A=1,t=1,I=1,C=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:t,widthSegments:I,heightSegments:C};const s=A/2,g=t/2,Q=Math.floor(I),S=Math.floor(C),i=Q+1,B=S+1,e=A/Q,a=t/S,k=[],J=[],r=[],G=[];for(let h=0;h<B;h++){const Y=h*a-g;for(let n=0;n<i;n++){const l=n*e-s;J.push(l,-Y,0),r.push(0,0,1),G.push(n/Q),G.push(1-h/S)}}for(let h=0;h<S;h++)for(let Y=0;Y<Q;Y++){const n=Y+i*h,l=Y+i*(h+1),m=Y+1+i*(h+1),p=Y+1+i*h;k.push(n,l,p),k.push(l,m,p)}this.setIndex(k),this.setAttribute("position",new LA(J,3)),this.setAttribute("normal",new LA(r,3)),this.setAttribute("uv",new LA(G,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new qt(A.width,A.height,A.widthSegments,A.heightSegments)}}class xt extends vA{constructor(A=1,t=32,I=16,C=0,s=Math.PI*2,g=0,Q=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:t,heightSegments:I,phiStart:C,phiLength:s,thetaStart:g,thetaLength:Q},t=Math.max(3,Math.floor(t)),I=Math.max(2,Math.floor(I));const S=Math.min(g+Q,Math.PI);let i=0;const B=[],e=new v,a=new v,k=[],J=[],r=[],G=[];for(let h=0;h<=I;h++){const Y=[],n=h/I;let l=0;h===0&&g===0?l=.5/t:h===I&&S===Math.PI&&(l=-.5/t);for(let m=0;m<=t;m++){const p=m/t;e.x=-A*Math.cos(C+p*s)*Math.sin(g+n*Q),e.y=A*Math.cos(g+n*Q),e.z=A*Math.sin(C+p*s)*Math.sin(g+n*Q),J.push(e.x,e.y,e.z),a.copy(e).normalize(),r.push(a.x,a.y,a.z),G.push(p+l,1-n),Y.push(i++)}B.push(Y)}for(let h=0;h<I;h++)for(let Y=0;Y<t;Y++){const n=B[h][Y+1],l=B[h][Y],m=B[h+1][Y],p=B[h+1][Y+1];(h!==0||g>0)&&k.push(n,l,p),(h!==I-1||S<Math.PI)&&k.push(l,m,p)}this.setIndex(k),this.setAttribute("position",new LA(J,3)),this.setAttribute("normal",new LA(r,3)),this.setAttribute("uv",new LA(G,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new xt(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}}class Mt extends vA{constructor(A=1,t=.4,I=12,C=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:t,radialSegments:I,tubularSegments:C,arc:s},I=Math.floor(I),C=Math.floor(C);const g=[],Q=[],S=[],i=[],B=new v,e=new v,a=new v;for(let k=0;k<=I;k++)for(let J=0;J<=C;J++){const r=J/C*s,G=k/I*Math.PI*2;e.x=(A+t*Math.cos(G))*Math.cos(r),e.y=(A+t*Math.cos(G))*Math.sin(r),e.z=t*Math.sin(G),Q.push(e.x,e.y,e.z),B.x=A*Math.cos(r),B.y=A*Math.sin(r),a.subVectors(e,B).normalize(),S.push(a.x,a.y,a.z),i.push(J/C),i.push(k/I)}for(let k=1;k<=I;k++)for(let J=1;J<=C;J++){const r=(C+1)*k+J-1,G=(C+1)*(k-1)+J-1,h=(C+1)*(k-1)+J,Y=(C+1)*k+J;g.push(r,G,Y),g.push(G,h,Y)}this.setIndex(g),this.setAttribute("position",new LA(Q,3)),this.setAttribute("normal",new LA(S,3)),this.setAttribute("uv",new LA(i,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new Mt(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc)}}class UI extends vA{constructor(A=new $g(new v(-1,-1,0),new v(-1,1,0),new v(1,1,0)),t=64,I=1,C=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:A,tubularSegments:t,radius:I,radialSegments:C,closed:s};const g=A.computeFrenetFrames(t,s);this.tangents=g.tangents,this.normals=g.normals,this.binormals=g.binormals;const Q=new v,S=new v,i=new pA;let B=new v;const e=[],a=[],k=[],J=[];r(),this.setIndex(J),this.setAttribute("position",new LA(e,3)),this.setAttribute("normal",new LA(a,3)),this.setAttribute("uv",new LA(k,2));function r(){for(let n=0;n<t;n++)G(n);G(s===!1?t:0),Y(),h()}function G(n){B=A.getPointAt(n/t,B);const l=g.normals[n],m=g.binormals[n];for(let p=0;p<=C;p++){const M=p/C*Math.PI*2,R=Math.sin(M),o=-Math.cos(M);S.x=o*l.x+R*m.x,S.y=o*l.y+R*m.y,S.z=o*l.z+R*m.z,S.normalize(),a.push(S.x,S.y,S.z),Q.x=B.x+I*S.x,Q.y=B.y+I*S.y,Q.z=B.z+I*S.z,e.push(Q.x,Q.y,Q.z)}}function h(){for(let n=1;n<=t;n++)for(let l=1;l<=C;l++){const m=(C+1)*(n-1)+(l-1),p=(C+1)*n+(l-1),M=(C+1)*n+l,R=(C+1)*(n-1)+l;J.push(m,p,R),J.push(p,M,R)}}function Y(){for(let n=0;n<=t;n++)for(let l=0;l<=C;l++)i.x=n/t,i.y=l/C,k.push(i.x,i.y)}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){const A=super.toJSON();return A.path=this.parameters.path.toJSON(),A}static fromJSON(A){return new UI(new Mi[A.path.type]().fromJSON(A.path),A.tubularSegments,A.radius,A.radialSegments,A.closed)}}class Sr extends Wt{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xt extends gE{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new uA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new uA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ik,this.normalScale=new pA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new FI,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}}class lC extends Xt{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new uA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new uA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new uA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}}class IE extends gE{constructor(A){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new uA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new uA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ik,this.normalScale=new pA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new FI,this.combine=vB,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}}class ek extends gE{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yJ,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}}class Br extends gE{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}}const lS={enabled:!1,files:{},add:function(E,A){this.enabled!==!1&&(this.files[E]=A)},get:function(E){if(this.enabled!==!1)return this.files[E]},remove:function(E){delete this.files[E]},clear:function(){this.files={}}};class kr{constructor(A,t,I){const C=this;let s=!1,g=0,Q=0,S;const i=[];this.onStart=void 0,this.onLoad=A,this.onProgress=t,this.onError=I,this.abortController=new AbortController,this.itemStart=function(B){Q++,s===!1&&C.onStart!==void 0&&C.onStart(B,g,Q),s=!0},this.itemEnd=function(B){g++,C.onProgress!==void 0&&C.onProgress(B,g,Q),g===Q&&(s=!1,C.onLoad!==void 0&&C.onLoad())},this.itemError=function(B){C.onError!==void 0&&C.onError(B)},this.resolveURL=function(B){return S?S(B):B},this.setURLModifier=function(B){return S=B,this},this.addHandler=function(B,e){return i.push(B,e),this},this.removeHandler=function(B){const e=i.indexOf(B);return e!==-1&&i.splice(e,2),this},this.getHandler=function(B){for(let e=0,a=i.length;e<a;e+=2){const k=i[e],J=i[e+1];if(k.global&&(k.lastIndex=0),k.test(B))return J}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const er=new kr;class ak{constructor(A){this.manager=A!==void 0?A:er,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,t){const I=this;return new Promise(function(C,s){I.load(A,C,t,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}abort(){return this}}ak.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ms=new WeakMap;class ar extends ak{constructor(A){super(A)}load(A,t,I,C){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);const s=this,g=lS.get(`image:${A}`);if(g!==void 0){if(g.complete===!0)s.manager.itemStart(A),setTimeout(function(){t&&t(g),s.manager.itemEnd(A)},0);else{let e=Ms.get(g);e===void 0&&(e=[],Ms.set(g,e)),e.push({onLoad:t,onError:C})}return g}const Q=Xg("img");function S(){B(),t&&t(this);const e=Ms.get(this)||[];for(let a=0;a<e.length;a++){const k=e[a];k.onLoad&&k.onLoad(this)}Ms.delete(this),s.manager.itemEnd(A)}function i(e){B(),C&&C(e),lS.remove(`image:${A}`);const a=Ms.get(this)||[];for(let k=0;k<a.length;k++){const J=a[k];J.onError&&J.onError(e)}Ms.delete(this),s.manager.itemError(A),s.manager.itemEnd(A)}function B(){Q.removeEventListener("load",S,!1),Q.removeEventListener("error",i,!1)}return Q.addEventListener("load",S,!1),Q.addEventListener("error",i,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(Q.crossOrigin=this.crossOrigin),lS.add(`image:${A}`,Q),s.manager.itemStart(A),Q.src=A,Q}}class hr extends ak{constructor(A){super(A)}load(A,t,I,C){const s=new aI,g=new ar(this.manager);return g.setCrossOrigin(this.crossOrigin),g.setPath(this.path),g.load(A,function(Q){s.image=Q,s.needsUpdate=!0,t!==void 0&&t(s)},I,C),s}}class hk extends mt{constructor(A,t=1){super(),this.isLight=!0,this.type="Light",this.color=new uA(A),this.intensity=t}dispose(){}copy(A,t){return super.copy(A,t),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){const t=super.toJSON(A);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Jr extends hk{constructor(A,t,I){super(A,I),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new uA(t)}copy(A,t){return super.copy(A,t),this.groundColor.copy(A.groundColor),this}}const MS=new at,Ye=new v,le=new v;class Ih{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pA(512,512),this.mapType=KC,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new BQ,this._frameExtents=new pA(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){const t=this.camera,I=this.matrix;Ye.setFromMatrixPosition(A.matrixWorld),t.position.copy(Ye),le.setFromMatrixPosition(A.target.matrixWorld),t.lookAt(le),t.updateMatrixWorld(),MS.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(MS,t.coordinateSystem,t.reversedDepth),t.reversedDepth?I.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):I.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),I.multiply(MS)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}}const Me=new at,hg=new v,wS=new v;class Gr extends Ih{constructor(){super(new bI(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pA(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new v(1,0,0),new v(-1,0,0),new v(0,0,1),new v(0,0,-1),new v(0,1,0),new v(0,-1,0)],this._cubeUps=[new v(0,1,0),new v(0,1,0),new v(0,1,0),new v(0,1,0),new v(0,0,1),new v(0,0,-1)]}updateMatrices(A,t=0){const I=this.camera,C=this.matrix,s=A.distance||I.far;s!==I.far&&(I.far=s,I.updateProjectionMatrix()),hg.setFromMatrixPosition(A.matrixWorld),I.position.copy(hg),wS.copy(I.position),wS.add(this._cubeDirections[t]),I.up.copy(this._cubeUps[t]),I.lookAt(wS),I.updateMatrixWorld(),C.makeTranslation(-hg.x,-hg.y,-hg.z),Me.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Me,I.coordinateSystem,I.reversedDepth)}}class CE extends hk{constructor(A,t,I=0,C=2){super(A,t),this.isPointLight=!0,this.type="PointLight",this.distance=I,this.decay=C,this.shadow=new Gr}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,t){return super.copy(A,t),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}}class Jk extends Ta{constructor(A=-1,t=1,I=1,C=-1,s=.1,g=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=t,this.top=I,this.bottom=C,this.near=s,this.far=g,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,t,I,C,s,g){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=I,this.view.offsetY=C,this.view.width=s,this.view.height=g,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const A=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),I=(this.right+this.left)/2,C=(this.top+this.bottom)/2;let s=I-A,g=I+A,Q=C+t,S=C-t;if(this.view!==null&&this.view.enabled){const i=(this.right-this.left)/this.view.fullWidth/this.zoom,B=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=i*this.view.offsetX,g=s+i*this.view.width,Q-=B*this.view.offsetY,S=Q-B*this.view.height}this.projectionMatrix.makeOrthographic(s,g,Q,S,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){const t=super.toJSON(A);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class rr extends Ih{constructor(){super(new Jk(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pS extends hk{constructor(A,t){super(A,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new rr}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}}class nr extends bI{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A}}class Ch{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();A=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=A}return A}}const we=new at;class or{constructor(A,t,I=0,C=1/0){this.ray=new ui(A,t),this.near=I,this.far=C,this.camera=null,this.layers=new gk,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,t){this.ray.set(A,t)}setFromCamera(A,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(A){return we.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(we),this}intersectObject(A,t=!0,I=[]){return uB(A,this,I,t),I.sort(pe),I}intersectObjects(A,t=!0,I=[]){for(let C=0,s=A.length;C<s;C++)uB(A[C],this,I,t);return I.sort(pe),I}}function pe(E,A){return E.distance-A.distance}function uB(E,A,t,I){let C=!0;if(E.layers.test(A.layers)&&E.raycast(A,t)===!1&&(C=!1),C===!0&&I===!0){const s=E.children;for(let g=0,Q=s.length;g<Q;g++)uB(s[g],A,t,!0)}}function Re(E,A,t,I){const C=Yr(I);switch(t){case ya:return E*A;case MC:return E*A/C.components*C.byteLength;case _B:return E*A/C.components*C.byteLength;case Ka:return E*A*2/C.components*C.byteLength;case $B:return E*A*2/C.components*C.byteLength;case ua:return E*A*3/C.components*C.byteLength;case ZI:return E*A*4/C.components*C.byteLength;case Ak:return E*A*4/C.components*C.byteLength;case Ii:case Ci:return Math.floor((E+3)/4)*Math.floor((A+3)/4)*8;case Ei:case si:return Math.floor((E+3)/4)*Math.floor((A+3)/4)*16;case tB:case CB:return Math.max(E,16)*Math.max(A,8)/4;case AB:case IB:return Math.max(E,8)*Math.max(A,8)/2;case EB:case sB:return Math.floor((E+3)/4)*Math.floor((A+3)/4)*8;case gB:return Math.floor((E+3)/4)*Math.floor((A+3)/4)*16;case QB:return Math.floor((E+3)/4)*Math.floor((A+3)/4)*16;case iB:return Math.floor((E+4)/5)*Math.floor((A+3)/4)*16;case SB:return Math.floor((E+4)/5)*Math.floor((A+4)/5)*16;case BB:return Math.floor((E+5)/6)*Math.floor((A+4)/5)*16;case kB:return Math.floor((E+5)/6)*Math.floor((A+5)/6)*16;case eB:return Math.floor((E+7)/8)*Math.floor((A+4)/5)*16;case aB:return Math.floor((E+7)/8)*Math.floor((A+5)/6)*16;case hB:return Math.floor((E+7)/8)*Math.floor((A+7)/8)*16;case JB:return Math.floor((E+9)/10)*Math.floor((A+4)/5)*16;case GB:return Math.floor((E+9)/10)*Math.floor((A+5)/6)*16;case rB:return Math.floor((E+9)/10)*Math.floor((A+7)/8)*16;case nB:return Math.floor((E+9)/10)*Math.floor((A+9)/10)*16;case oB:return Math.floor((E+11)/12)*Math.floor((A+9)/10)*16;case YB:return Math.floor((E+11)/12)*Math.floor((A+11)/12)*16;case lB:case MB:case wB:return Math.ceil(E/4)*Math.ceil(A/4)*16;case pB:case RB:return Math.ceil(E/4)*Math.ceil(A/4)*8;case mB:case cB:return Math.ceil(E/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yr(E){switch(E){case KC:case ba:return{byteLength:1,components:1};case qg:case Ua:case AE:return{byteLength:2,components:1};case HB:case PB:return{byteLength:2,components:4};case PE:case XB:case LI:return{byteLength:4,components:1};case Za:case Wa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${E}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:OB}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=OB);function Eh(){let E=null,A=!1,t=null,I=null;function C(s,g){t(s,g),I=E.requestAnimationFrame(C)}return{start:function(){A!==!0&&t!==null&&(I=E.requestAnimationFrame(C),A=!0)},stop:function(){E.cancelAnimationFrame(I),A=!1},setAnimationLoop:function(s){t=s},setContext:function(s){E=s}}}function lr(E){const A=new WeakMap;function t(Q,S){const i=Q.array,B=Q.usage,e=i.byteLength,a=E.createBuffer();E.bindBuffer(S,a),E.bufferData(S,i,B),Q.onUploadCallback();let k;if(i instanceof Float32Array)k=E.FLOAT;else if(typeof Float16Array<"u"&&i instanceof Float16Array)k=E.HALF_FLOAT;else if(i instanceof Uint16Array)Q.isFloat16BufferAttribute?k=E.HALF_FLOAT:k=E.UNSIGNED_SHORT;else if(i instanceof Int16Array)k=E.SHORT;else if(i instanceof Uint32Array)k=E.UNSIGNED_INT;else if(i instanceof Int32Array)k=E.INT;else if(i instanceof Int8Array)k=E.BYTE;else if(i instanceof Uint8Array)k=E.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)k=E.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+i);return{buffer:a,type:k,bytesPerElement:i.BYTES_PER_ELEMENT,version:Q.version,size:e}}function I(Q,S,i){const B=S.array,e=S.updateRanges;if(E.bindBuffer(i,Q),e.length===0)E.bufferSubData(i,0,B);else{e.sort((k,J)=>k.start-J.start);let a=0;for(let k=1;k<e.length;k++){const J=e[a],r=e[k];r.start<=J.start+J.count+1?J.count=Math.max(J.count,r.start+r.count-J.start):(++a,e[a]=r)}e.length=a+1;for(let k=0,J=e.length;k<J;k++){const r=e[k];E.bufferSubData(i,r.start*B.BYTES_PER_ELEMENT,B,r.start,r.count)}S.clearUpdateRanges()}S.onUploadCallback()}function C(Q){return Q.isInterleavedBufferAttribute&&(Q=Q.data),A.get(Q)}function s(Q){Q.isInterleavedBufferAttribute&&(Q=Q.data);const S=A.get(Q);S&&(E.deleteBuffer(S.buffer),A.delete(Q))}function g(Q,S){if(Q.isInterleavedBufferAttribute&&(Q=Q.data),Q.isGLBufferAttribute){const B=A.get(Q);(!B||B.version<Q.version)&&A.set(Q,{buffer:Q.buffer,type:Q.type,bytesPerElement:Q.elementSize,version:Q.version});return}const i=A.get(Q);if(i===void 0)A.set(Q,t(Q,S));else if(i.version<Q.version){if(i.size!==Q.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");I(i.buffer,Q,S),i.version=Q.version}}return{get:C,remove:s,update:g}}var Mr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wr=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,br=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ur=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zr=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ur=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kr=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nr=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dr=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lr=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xr=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qr=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fr=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Or=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vr=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_r="gl_FragColor = linearToOutputTexel( gl_FragColor );",$r=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,An=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tn=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,In=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cn=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,En=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sn=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gn=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qn=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sn=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bn=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kn=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,en=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,an=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hn=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Jn=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Gn=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rn=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nn=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,on=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yn=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ln=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mn=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wn=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pn=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rn=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mn=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cn=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bn=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Un=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zn=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wn=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yn=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,un=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kn=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nn=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dn=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ln=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dn=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fn=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jn=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xn=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tn=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vn=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qn=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fn=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,On=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vn=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zn=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xn=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hn=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pn=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_n=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$n=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ao=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,to=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Io=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Co=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eo=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,so=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,go=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qo=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,io=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,So=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bo=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ko=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,eo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ao=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ho=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jo=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Go=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ro=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,no=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lo=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mo=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wo=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,po=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ro=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,co=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bo=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Uo=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zo=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wo=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uo=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ko=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,No=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lo=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Do=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fo=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jo=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xo=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,To=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vo=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qo=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fo=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Oo=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vo=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zo=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xo=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ho=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Po=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_o=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$o=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AY=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tY=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,IY=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,It={alphahash_fragment:Mr,alphahash_pars_fragment:wr,alphamap_fragment:pr,alphamap_pars_fragment:Rr,alphatest_fragment:mr,alphatest_pars_fragment:cr,aomap_fragment:br,aomap_pars_fragment:Ur,batching_pars_vertex:Zr,batching_vertex:Wr,begin_vertex:yr,beginnormal_vertex:ur,bsdfs:Kr,iridescence_fragment:Nr,bumpmap_pars_fragment:dr,clipping_planes_fragment:Lr,clipping_planes_pars_fragment:Dr,clipping_planes_pars_vertex:Fr,clipping_planes_vertex:jr,color_fragment:xr,color_pars_fragment:Tr,color_pars_vertex:Vr,color_vertex:qr,common:fr,cube_uv_reflection_fragment:Or,defaultnormal_vertex:vr,displacementmap_pars_vertex:zr,displacementmap_vertex:Xr,emissivemap_fragment:Hr,emissivemap_pars_fragment:Pr,colorspace_fragment:_r,colorspace_pars_fragment:$r,envmap_fragment:An,envmap_common_pars_fragment:tn,envmap_pars_fragment:In,envmap_pars_vertex:Cn,envmap_physical_pars_fragment:Jn,envmap_vertex:En,fog_vertex:sn,fog_pars_vertex:gn,fog_fragment:Qn,fog_pars_fragment:Sn,gradientmap_pars_fragment:Bn,lightmap_pars_fragment:kn,lights_lambert_fragment:en,lights_lambert_pars_fragment:an,lights_pars_begin:hn,lights_toon_fragment:Gn,lights_toon_pars_fragment:rn,lights_phong_fragment:nn,lights_phong_pars_fragment:on,lights_physical_fragment:Yn,lights_physical_pars_fragment:ln,lights_fragment_begin:Mn,lights_fragment_maps:wn,lights_fragment_end:pn,logdepthbuf_fragment:Rn,logdepthbuf_pars_fragment:mn,logdepthbuf_pars_vertex:cn,logdepthbuf_vertex:bn,map_fragment:Un,map_pars_fragment:Zn,map_particle_fragment:Wn,map_particle_pars_fragment:yn,metalnessmap_fragment:un,metalnessmap_pars_fragment:Kn,morphinstance_vertex:Nn,morphcolor_vertex:dn,morphnormal_vertex:Ln,morphtarget_pars_vertex:Dn,morphtarget_vertex:Fn,normal_fragment_begin:jn,normal_fragment_maps:xn,normal_pars_fragment:Tn,normal_pars_vertex:Vn,normal_vertex:qn,normalmap_pars_fragment:fn,clearcoat_normal_fragment_begin:On,clearcoat_normal_fragment_maps:vn,clearcoat_pars_fragment:zn,iridescence_pars_fragment:Xn,opaque_fragment:Hn,packing:Pn,premultiplied_alpha_fragment:_n,project_vertex:$n,dithering_fragment:Ao,dithering_pars_fragment:to,roughnessmap_fragment:Io,roughnessmap_pars_fragment:Co,shadowmap_pars_fragment:Eo,shadowmap_pars_vertex:so,shadowmap_vertex:go,shadowmask_pars_fragment:Qo,skinbase_vertex:io,skinning_pars_vertex:So,skinning_vertex:Bo,skinnormal_vertex:ko,specularmap_fragment:eo,specularmap_pars_fragment:ao,tonemapping_fragment:ho,tonemapping_pars_fragment:Jo,transmission_fragment:Go,transmission_pars_fragment:ro,uv_pars_fragment:no,uv_pars_vertex:oo,uv_vertex:Yo,worldpos_vertex:lo,background_vert:Mo,background_frag:wo,backgroundCube_vert:po,backgroundCube_frag:Ro,cube_vert:mo,cube_frag:co,depth_vert:bo,depth_frag:Uo,distanceRGBA_vert:Zo,distanceRGBA_frag:Wo,equirect_vert:yo,equirect_frag:uo,linedashed_vert:Ko,linedashed_frag:No,meshbasic_vert:Lo,meshbasic_frag:Do,meshlambert_vert:Fo,meshlambert_frag:jo,meshmatcap_vert:xo,meshmatcap_frag:To,meshnormal_vert:Vo,meshnormal_frag:qo,meshphong_vert:fo,meshphong_frag:Oo,meshphysical_vert:vo,meshphysical_frag:zo,meshtoon_vert:Xo,meshtoon_frag:Ho,points_vert:Po,points_frag:_o,shadow_vert:$o,shadow_frag:AY,sprite_vert:tY,sprite_frag:IY},FA={common:{diffuse:{value:new uA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new pA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new uA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new uA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new uA(16777215)},opacity:{value:1},center:{value:new pA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},cC={basic:{uniforms:MI([FA.common,FA.specularmap,FA.envmap,FA.aomap,FA.lightmap,FA.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:MI([FA.common,FA.specularmap,FA.envmap,FA.aomap,FA.lightmap,FA.emissivemap,FA.bumpmap,FA.normalmap,FA.displacementmap,FA.fog,FA.lights,{emissive:{value:new uA(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:MI([FA.common,FA.specularmap,FA.envmap,FA.aomap,FA.lightmap,FA.emissivemap,FA.bumpmap,FA.normalmap,FA.displacementmap,FA.fog,FA.lights,{emissive:{value:new uA(0)},specular:{value:new uA(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:MI([FA.common,FA.envmap,FA.aomap,FA.lightmap,FA.emissivemap,FA.bumpmap,FA.normalmap,FA.displacementmap,FA.roughnessmap,FA.metalnessmap,FA.fog,FA.lights,{emissive:{value:new uA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:MI([FA.common,FA.aomap,FA.lightmap,FA.emissivemap,FA.bumpmap,FA.normalmap,FA.displacementmap,FA.gradientmap,FA.fog,FA.lights,{emissive:{value:new uA(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:MI([FA.common,FA.bumpmap,FA.normalmap,FA.displacementmap,FA.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:MI([FA.points,FA.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:MI([FA.common,FA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:MI([FA.common,FA.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:MI([FA.common,FA.bumpmap,FA.normalmap,FA.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:MI([FA.sprite,FA.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:MI([FA.common,FA.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:MI([FA.lights,FA.fog,{color:{value:new uA(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};cC.physical={uniforms:MI([cC.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new pA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new uA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new pA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new uA(0)},specularColor:{value:new uA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new pA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const vQ={r:0,b:0,g:0},KE=new FI,CY=new at;function EY(E,A,t,I,C,s,g){const Q=new uA(0);let S=s===!0?0:1,i,B,e=null,a=0,k=null;function J(n){let l=n.isScene===!0?n.background:null;return l&&l.isTexture&&(l=(n.backgroundBlurriness>0?t:A).get(l)),l}function r(n){let l=!1;const m=J(n);m===null?h(Q,S):m&&m.isColor&&(h(m,1),l=!0);const p=E.xr.getEnvironmentBlendMode();p==="additive"?I.buffers.color.setClear(0,0,0,1,g):p==="alpha-blend"&&I.buffers.color.setClear(0,0,0,0,g),(E.autoClear||l)&&(I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),E.clear(E.autoClearColor,E.autoClearDepth,E.autoClearStencil))}function G(n,l){const m=J(l);m&&(m.isCubeTexture||m.mapping===yi)?(B===void 0&&(B=new PA(new oC(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Vs(cC.backgroundCube.uniforms),vertexShader:cC.backgroundCube.vertexShader,fragmentShader:cC.backgroundCube.fragmentShader,side:pI,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),B.geometry.deleteAttribute("normal"),B.geometry.deleteAttribute("uv"),B.onBeforeRender=function(p,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(B.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),C.update(B)),KE.copy(l.backgroundRotation),KE.x*=-1,KE.y*=-1,KE.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(KE.y*=-1,KE.z*=-1),B.material.uniforms.envMap.value=m,B.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,B.material.uniforms.backgroundBlurriness.value=l.backgroundBlurriness,B.material.uniforms.backgroundIntensity.value=l.backgroundIntensity,B.material.uniforms.backgroundRotation.value.setFromMatrix4(CY.makeRotationFromEuler(KE)),B.material.toneMapped=nt.getTransfer(m.colorSpace)!==pt,(e!==m||a!==m.version||k!==E.toneMapping)&&(B.material.needsUpdate=!0,e=m,a=m.version,k=E.toneMapping),B.layers.enableAll(),n.unshift(B,B.geometry,B.material,0,0,null)):m&&m.isTexture&&(i===void 0&&(i=new PA(new qt(2,2),new Wt({name:"BackgroundMaterial",uniforms:Vs(cC.background.uniforms),vertexShader:cC.background.vertexShader,fragmentShader:cC.background.fragmentShader,side:uC,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),i.geometry.deleteAttribute("normal"),Object.defineProperty(i.material,"map",{get:function(){return this.uniforms.t2D.value}}),C.update(i)),i.material.uniforms.t2D.value=m,i.material.uniforms.backgroundIntensity.value=l.backgroundIntensity,i.material.toneMapped=nt.getTransfer(m.colorSpace)!==pt,m.matrixAutoUpdate===!0&&m.updateMatrix(),i.material.uniforms.uvTransform.value.copy(m.matrix),(e!==m||a!==m.version||k!==E.toneMapping)&&(i.material.needsUpdate=!0,e=m,a=m.version,k=E.toneMapping),i.layers.enableAll(),n.unshift(i,i.geometry,i.material,0,0,null))}function h(n,l){n.getRGB(vQ,xa(E)),I.buffers.color.setClear(vQ.r,vQ.g,vQ.b,l,g)}function Y(){B!==void 0&&(B.geometry.dispose(),B.material.dispose(),B=void 0),i!==void 0&&(i.geometry.dispose(),i.material.dispose(),i=void 0)}return{getClearColor:function(){return Q},setClearColor:function(n,l=1){Q.set(n),S=l,h(Q,S)},getClearAlpha:function(){return S},setClearAlpha:function(n){S=n,h(Q,S)},render:r,addToRenderList:G,dispose:Y}}function sY(E,A){const t=E.getParameter(E.MAX_VERTEX_ATTRIBS),I={},C=a(null);let s=C,g=!1;function Q(w,U,b,Z,K){let F=!1;const L=e(Z,b,U);s!==L&&(s=L,i(s.object)),F=k(w,Z,b,K),F&&J(w,Z,b,K),K!==null&&A.update(K,E.ELEMENT_ARRAY_BUFFER),(F||g)&&(g=!1,l(w,U,b,Z),K!==null&&E.bindBuffer(E.ELEMENT_ARRAY_BUFFER,A.get(K).buffer))}function S(){return E.createVertexArray()}function i(w){return E.bindVertexArray(w)}function B(w){return E.deleteVertexArray(w)}function e(w,U,b){const Z=b.wireframe===!0;let K=I[w.id];K===void 0&&(K={},I[w.id]=K);let F=K[U.id];F===void 0&&(F={},K[U.id]=F);let L=F[Z];return L===void 0&&(L=a(S()),F[Z]=L),L}function a(w){const U=[],b=[],Z=[];for(let K=0;K<t;K++)U[K]=0,b[K]=0,Z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:b,attributeDivisors:Z,object:w,attributes:{},index:null}}function k(w,U,b,Z){const K=s.attributes,F=U.attributes;let L=0;const V=b.getAttributes();for(const O in V)if(V[O].location>=0){const j=K[O];let W=F[O];if(W===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(W=w.instanceColor)),j===void 0||j.attribute!==W||W&&j.data!==W.data)return!0;L++}return s.attributesNum!==L||s.index!==Z}function J(w,U,b,Z){const K={},F=U.attributes;let L=0;const V=b.getAttributes();for(const O in V)if(V[O].location>=0){let j=F[O];j===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));const W={};W.attribute=j,j&&j.data&&(W.data=j.data),K[O]=W,L++}s.attributes=K,s.attributesNum=L,s.index=Z}function r(){const w=s.newAttributes;for(let U=0,b=w.length;U<b;U++)w[U]=0}function G(w){h(w,0)}function h(w,U){const b=s.newAttributes,Z=s.enabledAttributes,K=s.attributeDivisors;b[w]=1,Z[w]===0&&(E.enableVertexAttribArray(w),Z[w]=1),K[w]!==U&&(E.vertexAttribDivisor(w,U),K[w]=U)}function Y(){const w=s.newAttributes,U=s.enabledAttributes;for(let b=0,Z=U.length;b<Z;b++)U[b]!==w[b]&&(E.disableVertexAttribArray(b),U[b]=0)}function n(w,U,b,Z,K,F,L){L===!0?E.vertexAttribIPointer(w,U,b,K,F):E.vertexAttribPointer(w,U,b,Z,K,F)}function l(w,U,b,Z){r();const K=Z.attributes,F=b.getAttributes(),L=U.defaultAttributeValues;for(const V in F){const O=F[V];if(O.location>=0){let x=K[V];if(x===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(x=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(x=w.instanceColor)),x!==void 0){const j=x.normalized,W=x.itemSize,c=A.get(x);if(c===void 0)continue;const u=c.buffer,q=c.type,N=c.bytesPerElement,y=q===E.INT||q===E.UNSIGNED_INT||x.gpuType===XB;if(x.isInterleavedBufferAttribute){const d=x.data,f=d.stride,P=x.offset;if(d.isInstancedInterleavedBuffer){for(let _=0;_<O.locationSize;_++)h(O.location+_,d.meshPerAttribute);w.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=d.meshPerAttribute*d.count)}else for(let _=0;_<O.locationSize;_++)G(O.location+_);E.bindBuffer(E.ARRAY_BUFFER,u);for(let _=0;_<O.locationSize;_++)n(O.location+_,W/O.locationSize,q,j,f*N,(P+W/O.locationSize*_)*N,y)}else{if(x.isInstancedBufferAttribute){for(let d=0;d<O.locationSize;d++)h(O.location+d,x.meshPerAttribute);w.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=x.meshPerAttribute*x.count)}else for(let d=0;d<O.locationSize;d++)G(O.location+d);E.bindBuffer(E.ARRAY_BUFFER,u);for(let d=0;d<O.locationSize;d++)n(O.location+d,W/O.locationSize,q,j,W*N,W/O.locationSize*d*N,y)}}else if(L!==void 0){const j=L[V];if(j!==void 0)switch(j.length){case 2:E.vertexAttrib2fv(O.location,j);break;case 3:E.vertexAttrib3fv(O.location,j);break;case 4:E.vertexAttrib4fv(O.location,j);break;default:E.vertexAttrib1fv(O.location,j)}}}}Y()}function m(){R();for(const w in I){const U=I[w];for(const b in U){const Z=U[b];for(const K in Z)B(Z[K].object),delete Z[K];delete U[b]}delete I[w]}}function p(w){if(I[w.id]===void 0)return;const U=I[w.id];for(const b in U){const Z=U[b];for(const K in Z)B(Z[K].object),delete Z[K];delete U[b]}delete I[w.id]}function M(w){for(const U in I){const b=I[U];if(b[w.id]===void 0)continue;const Z=b[w.id];for(const K in Z)B(Z[K].object),delete Z[K];delete b[w.id]}}function R(){o(),g=!0,s!==C&&(s=C,i(s.object))}function o(){C.geometry=null,C.program=null,C.wireframe=!1}return{setup:Q,reset:R,resetDefaultState:o,dispose:m,releaseStatesOfGeometry:p,releaseStatesOfProgram:M,initAttributes:r,enableAttribute:G,disableUnusedAttributes:Y}}function gY(E,A,t){let I;function C(i){I=i}function s(i,B){E.drawArrays(I,i,B),t.update(B,I,1)}function g(i,B,e){e!==0&&(E.drawArraysInstanced(I,i,B,e),t.update(B,I,e))}function Q(i,B,e){if(e===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(I,i,0,B,0,e);let k=0;for(let J=0;J<e;J++)k+=B[J];t.update(k,I,1)}function S(i,B,e,a){if(e===0)return;const k=A.get("WEBGL_multi_draw");if(k===null)for(let J=0;J<i.length;J++)g(i[J],B[J],a[J]);else{k.multiDrawArraysInstancedWEBGL(I,i,0,B,0,a,0,e);let J=0;for(let r=0;r<e;r++)J+=B[r]*a[r];t.update(J,I,1)}}this.setMode=C,this.render=s,this.renderInstances=g,this.renderMultiDraw=Q,this.renderMultiDrawInstances=S}function QY(E,A,t,I){let C;function s(){if(C!==void 0)return C;if(A.has("EXT_texture_filter_anisotropic")===!0){const M=A.get("EXT_texture_filter_anisotropic");C=E.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else C=0;return C}function g(M){return!(M!==ZI&&I.convert(M)!==E.getParameter(E.IMPLEMENTATION_COLOR_READ_FORMAT))}function Q(M){const R=M===AE&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(M!==KC&&I.convert(M)!==E.getParameter(E.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==LI&&!R)}function S(M){if(M==="highp"){if(E.getShaderPrecisionFormat(E.VERTEX_SHADER,E.HIGH_FLOAT).precision>0&&E.getShaderPrecisionFormat(E.FRAGMENT_SHADER,E.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&E.getShaderPrecisionFormat(E.VERTEX_SHADER,E.MEDIUM_FLOAT).precision>0&&E.getShaderPrecisionFormat(E.FRAGMENT_SHADER,E.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let i=t.precision!==void 0?t.precision:"highp";const B=S(i);B!==i&&(console.warn("THREE.WebGLRenderer:",i,"not supported, using",B,"instead."),i=B);const e=t.logarithmicDepthBuffer===!0,a=t.reversedDepthBuffer===!0&&A.has("EXT_clip_control"),k=E.getParameter(E.MAX_TEXTURE_IMAGE_UNITS),J=E.getParameter(E.MAX_VERTEX_TEXTURE_IMAGE_UNITS),r=E.getParameter(E.MAX_TEXTURE_SIZE),G=E.getParameter(E.MAX_CUBE_MAP_TEXTURE_SIZE),h=E.getParameter(E.MAX_VERTEX_ATTRIBS),Y=E.getParameter(E.MAX_VERTEX_UNIFORM_VECTORS),n=E.getParameter(E.MAX_VARYING_VECTORS),l=E.getParameter(E.MAX_FRAGMENT_UNIFORM_VECTORS),m=J>0,p=E.getParameter(E.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:S,textureFormatReadable:g,textureTypeReadable:Q,precision:i,logarithmicDepthBuffer:e,reversedDepthBuffer:a,maxTextures:k,maxVertexTextures:J,maxTextureSize:r,maxCubemapSize:G,maxAttributes:h,maxVertexUniforms:Y,maxVaryings:n,maxFragmentUniforms:l,vertexTextures:m,maxSamples:p}}function iY(E){const A=this;let t=null,I=0,C=!1,s=!1;const g=new DE,Q=new st,S={value:null,needsUpdate:!1};this.uniform=S,this.numPlanes=0,this.numIntersection=0,this.init=function(e,a){const k=e.length!==0||a||I!==0||C;return C=a,I=e.length,k},this.beginShadows=function(){s=!0,B(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(e,a){t=B(e,a,0)},this.setState=function(e,a,k){const J=e.clippingPlanes,r=e.clipIntersection,G=e.clipShadows,h=E.get(e);if(!C||J===null||J.length===0||s&&!G)s?B(null):i();else{const Y=s?0:I,n=Y*4;let l=h.clippingState||null;S.value=l,l=B(J,a,n,k);for(let m=0;m!==n;++m)l[m]=t[m];h.clippingState=l,this.numIntersection=r?this.numPlanes:0,this.numPlanes+=Y}};function i(){S.value!==t&&(S.value=t,S.needsUpdate=I>0),A.numPlanes=I,A.numIntersection=0}function B(e,a,k,J){const r=e!==null?e.length:0;let G=null;if(r!==0){if(G=S.value,J!==!0||G===null){const h=k+r*4,Y=a.matrixWorldInverse;Q.getNormalMatrix(Y),(G===null||G.length<h)&&(G=new Float32Array(h));for(let n=0,l=k;n!==r;++n,l+=4)g.copy(e[n]).applyMatrix4(Y,Q),g.normal.toArray(G,l),G[l+3]=g.constant}S.value=G,S.needsUpdate=!0}return A.numPlanes=r,A.numIntersection=0,G}}function SY(E){let A=new WeakMap;function t(g,Q){return Q===Vg?g.mapping=js:Q===_S&&(g.mapping=xs),g}function I(g){if(g&&g.isTexture){const Q=g.mapping;if(Q===Vg||Q===_S)if(A.has(g)){const S=A.get(g).texture;return t(S,g.mapping)}else{const S=g.image;if(S&&S.height>0){const i=new mG(S.height);return i.fromEquirectangularTexture(E,g),A.set(g,i),g.addEventListener("dispose",C),t(i.texture,g.mapping)}else return null}}return g}function C(g){const Q=g.target;Q.removeEventListener("dispose",C);const S=A.get(Q);S!==void 0&&(A.delete(Q),S.dispose())}function s(){A=new WeakMap}return{get:I,dispose:s}}const us=4,me=[.125,.215,.35,.446,.526,.582],TE=20,RS=new Jk,ce=new uA;let mS=null,cS=0,bS=0,US=!1;const FE=(1+Math.sqrt(5))/2,ws=1/FE,be=[new v(-FE,ws,0),new v(FE,ws,0),new v(-ws,0,FE),new v(ws,0,FE),new v(0,FE,-ws),new v(0,FE,ws),new v(-1,1,-1),new v(1,1,-1),new v(-1,1,1),new v(1,1,1)],BY=new v;class Ue{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,t=0,I=.1,C=100,s={}){const{size:g=256,position:Q=BY}=s;mS=this._renderer.getRenderTarget(),cS=this._renderer.getActiveCubeFace(),bS=this._renderer.getActiveMipmapLevel(),US=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(g);const S=this._allocateTargets();return S.depthBuffer=!0,this._sceneToCubeUV(A,I,C,S,Q),t>0&&this._blur(S,0,0,t),this._applyPMREM(S),this._cleanup(S),S}fromEquirectangular(A,t=null){return this._fromTexture(A,t)}fromCubemap(A,t=null){return this._fromTexture(A,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ye(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=We(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(mS,cS,bS),this._renderer.xr.enabled=US,A.scissorTest=!1,zQ(A,0,0,A.width,A.height)}_fromTexture(A,t){A.mapping===js||A.mapping===xs?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),mS=this._renderer.getRenderTarget(),cS=this._renderer.getActiveCubeFace(),bS=this._renderer.getActiveMipmapLevel(),US=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const I=t||this._allocateTargets();return this._textureToCubeUV(A,I),this._applyPMREM(I),this._cleanup(I),I}_allocateTargets(){const A=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,I={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:AE,format:ZI,colorSpace:Ts,depthBuffer:!1},C=Ze(A,t,I);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ze(A,t,I);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kY(s)),this._blurMaterial=eY(s,A,t)}return C}_compileMaterial(A){const t=new PA(this._lodPlanes[0],A);this._renderer.compile(t,RS)}_sceneToCubeUV(A,t,I,C,s){const S=new bI(90,1,t,I),i=[1,-1,1,1,1,1],B=[1,1,1,-1,-1,-1],e=this._renderer,a=e.autoClear,k=e.toneMapping;e.getClearColor(ce),e.toneMapping=lE,e.autoClear=!1,e.state.buffers.depth.getReversed()&&(e.setRenderTarget(C),e.clearDepth(),e.setRenderTarget(null));const r=new dC({name:"PMREM.Background",side:pI,depthWrite:!1,depthTest:!1}),G=new PA(new oC,r);let h=!1;const Y=A.background;Y?Y.isColor&&(r.color.copy(Y),A.background=null,h=!0):(r.color.copy(ce),h=!0);for(let n=0;n<6;n++){const l=n%3;l===0?(S.up.set(0,i[n],0),S.position.set(s.x,s.y,s.z),S.lookAt(s.x+B[n],s.y,s.z)):l===1?(S.up.set(0,0,i[n]),S.position.set(s.x,s.y,s.z),S.lookAt(s.x,s.y+B[n],s.z)):(S.up.set(0,i[n],0),S.position.set(s.x,s.y,s.z),S.lookAt(s.x,s.y,s.z+B[n]));const m=this._cubeSize;zQ(C,l*m,n>2?m:0,m,m),e.setRenderTarget(C),h&&e.render(G,S),e.render(A,S)}G.geometry.dispose(),G.material.dispose(),e.toneMapping=k,e.autoClear=a,A.background=Y}_textureToCubeUV(A,t){const I=this._renderer,C=A.mapping===js||A.mapping===xs;C?(this._cubemapMaterial===null&&(this._cubemapMaterial=ye()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=We());const s=C?this._cubemapMaterial:this._equirectMaterial,g=new PA(this._lodPlanes[0],s),Q=s.uniforms;Q.envMap.value=A;const S=this._cubeSize;zQ(t,0,0,3*S,2*S),I.setRenderTarget(t),I.render(g,RS)}_applyPMREM(A){const t=this._renderer,I=t.autoClear;t.autoClear=!1;const C=this._lodPlanes.length;for(let s=1;s<C;s++){const g=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),Q=be[(C-s-1)%be.length];this._blur(A,s-1,s,g,Q)}t.autoClear=I}_blur(A,t,I,C,s){const g=this._pingPongRenderTarget;this._halfBlur(A,g,t,I,C,"latitudinal",s),this._halfBlur(g,A,I,I,C,"longitudinal",s)}_halfBlur(A,t,I,C,s,g,Q){const S=this._renderer,i=this._blurMaterial;g!=="latitudinal"&&g!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const B=3,e=new PA(this._lodPlanes[C],i),a=i.uniforms,k=this._sizeLods[I]-1,J=isFinite(s)?Math.PI/(2*k):2*Math.PI/(2*TE-1),r=s/J,G=isFinite(s)?1+Math.floor(B*r):TE;G>TE&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${G} samples when the maximum is set to ${TE}`);const h=[];let Y=0;for(let M=0;M<TE;++M){const R=M/r,o=Math.exp(-R*R/2);h.push(o),M===0?Y+=o:M<G&&(Y+=2*o)}for(let M=0;M<h.length;M++)h[M]=h[M]/Y;a.envMap.value=A.texture,a.samples.value=G,a.weights.value=h,a.latitudinal.value=g==="latitudinal",Q&&(a.poleAxis.value=Q);const{_lodMax:n}=this;a.dTheta.value=J,a.mipInt.value=n-I;const l=this._sizeLods[C],m=3*l*(C>n-us?C-n+us:0),p=4*(this._cubeSize-l);zQ(t,m,p,3*l,2*l),S.setRenderTarget(t),S.render(e,RS)}}function kY(E){const A=[],t=[],I=[];let C=E;const s=E-us+1+me.length;for(let g=0;g<s;g++){const Q=Math.pow(2,C);t.push(Q);let S=1/Q;g>E-us?S=me[g-E+us-1]:g===0&&(S=0),I.push(S);const i=1/(Q-2),B=-i,e=1+i,a=[B,B,e,B,e,e,B,B,e,e,B,e],k=6,J=6,r=3,G=2,h=1,Y=new Float32Array(r*J*k),n=new Float32Array(G*J*k),l=new Float32Array(h*J*k);for(let p=0;p<k;p++){const M=p%3*2/3-1,R=p>2?0:-1,o=[M,R,0,M+2/3,R,0,M+2/3,R+1,0,M,R,0,M+2/3,R+1,0,M,R+1,0];Y.set(o,r*J*p),n.set(a,G*J*p);const w=[p,p,p,p,p,p];l.set(w,h*J*p)}const m=new vA;m.setAttribute("position",new $A(Y,r)),m.setAttribute("uv",new $A(n,G)),m.setAttribute("faceIndex",new $A(l,h)),A.push(m),C>us&&C--}return{lodPlanes:A,sizeLods:t,sigmas:I}}function Ze(E,A,t){const I=new rC(E,A,t);return I.texture.mapping=yi,I.texture.name="PMREM.cubeUv",I.scissorTest=!0,I}function zQ(E,A,t,I,C){E.viewport.set(A,t,I,C),E.scissor.set(A,t,I,C)}function eY(E,A,t){const I=new Float32Array(TE),C=new v(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:TE,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${E}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:I},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:C}},vertexShader:Gk(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$C,depthTest:!1,depthWrite:!1})}function We(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gk(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$C,depthTest:!1,depthWrite:!1})}function ye(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gk(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$C,depthTest:!1,depthWrite:!1})}function Gk(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function aY(E){let A=new WeakMap,t=null;function I(Q){if(Q&&Q.isTexture){const S=Q.mapping,i=S===Vg||S===_S,B=S===js||S===xs;if(i||B){let e=A.get(Q);const a=e!==void 0?e.texture.pmremVersion:0;if(Q.isRenderTargetTexture&&Q.pmremVersion!==a)return t===null&&(t=new Ue(E)),e=i?t.fromEquirectangular(Q,e):t.fromCubemap(Q,e),e.texture.pmremVersion=Q.pmremVersion,A.set(Q,e),e.texture;if(e!==void 0)return e.texture;{const k=Q.image;return i&&k&&k.height>0||B&&k&&C(k)?(t===null&&(t=new Ue(E)),e=i?t.fromEquirectangular(Q):t.fromCubemap(Q),e.texture.pmremVersion=Q.pmremVersion,A.set(Q,e),Q.addEventListener("dispose",s),e.texture):null}}}return Q}function C(Q){let S=0;const i=6;for(let B=0;B<i;B++)Q[B]!==void 0&&S++;return S===i}function s(Q){const S=Q.target;S.removeEventListener("dispose",s);const i=A.get(S);i!==void 0&&(A.delete(S),i.dispose())}function g(){A=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:I,dispose:g}}function hY(E){const A={};function t(I){if(A[I]!==void 0)return A[I];let C;switch(I){case"WEBGL_depth_texture":C=E.getExtension("WEBGL_depth_texture")||E.getExtension("MOZ_WEBGL_depth_texture")||E.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":C=E.getExtension("EXT_texture_filter_anisotropic")||E.getExtension("MOZ_EXT_texture_filter_anisotropic")||E.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":C=E.getExtension("WEBGL_compressed_texture_s3tc")||E.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||E.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":C=E.getExtension("WEBGL_compressed_texture_pvrtc")||E.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:C=E.getExtension(I)}return A[I]=C,C}return{has:function(I){return t(I)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(I){const C=t(I);return C===null&&Hg("THREE.WebGLRenderer: "+I+" extension not supported."),C}}}function JY(E,A,t,I){const C={},s=new WeakMap;function g(e){const a=e.target;a.index!==null&&A.remove(a.index);for(const J in a.attributes)A.remove(a.attributes[J]);a.removeEventListener("dispose",g),delete C[a.id];const k=s.get(a);k&&(A.remove(k),s.delete(a)),I.releaseStatesOfGeometry(a),a.isInstancedBufferGeometry===!0&&delete a._maxInstanceCount,t.memory.geometries--}function Q(e,a){return C[a.id]===!0||(a.addEventListener("dispose",g),C[a.id]=!0,t.memory.geometries++),a}function S(e){const a=e.attributes;for(const k in a)A.update(a[k],E.ARRAY_BUFFER)}function i(e){const a=[],k=e.index,J=e.attributes.position;let r=0;if(k!==null){const Y=k.array;r=k.version;for(let n=0,l=Y.length;n<l;n+=3){const m=Y[n+0],p=Y[n+1],M=Y[n+2];a.push(m,p,p,M,M,m)}}else if(J!==void 0){const Y=J.array;r=J.version;for(let n=0,l=Y.length/3-1;n<l;n+=3){const m=n+0,p=n+1,M=n+2;a.push(m,p,p,M,M,m)}}else return;const G=new(da(a)?ja:Fa)(a,1);G.version=r;const h=s.get(e);h&&A.remove(h),s.set(e,G)}function B(e){const a=s.get(e);if(a){const k=e.index;k!==null&&a.version<k.version&&i(e)}else i(e);return s.get(e)}return{get:Q,update:S,getWireframeAttribute:B}}function GY(E,A,t){let I;function C(a){I=a}let s,g;function Q(a){s=a.type,g=a.bytesPerElement}function S(a,k){E.drawElements(I,k,s,a*g),t.update(k,I,1)}function i(a,k,J){J!==0&&(E.drawElementsInstanced(I,k,s,a*g,J),t.update(k,I,J))}function B(a,k,J){if(J===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(I,k,0,s,a,0,J);let G=0;for(let h=0;h<J;h++)G+=k[h];t.update(G,I,1)}function e(a,k,J,r){if(J===0)return;const G=A.get("WEBGL_multi_draw");if(G===null)for(let h=0;h<a.length;h++)i(a[h]/g,k[h],r[h]);else{G.multiDrawElementsInstancedWEBGL(I,k,0,s,a,0,r,0,J);let h=0;for(let Y=0;Y<J;Y++)h+=k[Y]*r[Y];t.update(h,I,1)}}this.setMode=C,this.setIndex=Q,this.render=S,this.renderInstances=i,this.renderMultiDraw=B,this.renderMultiDrawInstances=e}function rY(E){const A={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function I(s,g,Q){switch(t.calls++,g){case E.TRIANGLES:t.triangles+=Q*(s/3);break;case E.LINES:t.lines+=Q*(s/2);break;case E.LINE_STRIP:t.lines+=Q*(s-1);break;case E.LINE_LOOP:t.lines+=Q*s;break;case E.POINTS:t.points+=Q*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",g);break}}function C(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:A,render:t,programs:null,autoReset:!0,reset:C,update:I}}function nY(E,A,t){const I=new WeakMap,C=new Zt;function s(g,Q,S){const i=g.morphTargetInfluences,B=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,e=B!==void 0?B.length:0;let a=I.get(Q);if(a===void 0||a.count!==e){let w=function(){R.dispose(),I.delete(Q),Q.removeEventListener("dispose",w)};var k=w;a!==void 0&&a.texture.dispose();const J=Q.morphAttributes.position!==void 0,r=Q.morphAttributes.normal!==void 0,G=Q.morphAttributes.color!==void 0,h=Q.morphAttributes.position||[],Y=Q.morphAttributes.normal||[],n=Q.morphAttributes.color||[];let l=0;J===!0&&(l=1),r===!0&&(l=2),G===!0&&(l=3);let m=Q.attributes.position.count*l,p=1;m>A.maxTextureSize&&(p=Math.ceil(m/A.maxTextureSize),m=A.maxTextureSize);const M=new Float32Array(m*p*4*e),R=new La(M,m,p,e);R.type=LI,R.needsUpdate=!0;const o=l*4;for(let U=0;U<e;U++){const b=h[U],Z=Y[U],K=n[U],F=m*p*4*U;for(let L=0;L<b.count;L++){const V=L*o;J===!0&&(C.fromBufferAttribute(b,L),M[F+V+0]=C.x,M[F+V+1]=C.y,M[F+V+2]=C.z,M[F+V+3]=0),r===!0&&(C.fromBufferAttribute(Z,L),M[F+V+4]=C.x,M[F+V+5]=C.y,M[F+V+6]=C.z,M[F+V+7]=0),G===!0&&(C.fromBufferAttribute(K,L),M[F+V+8]=C.x,M[F+V+9]=C.y,M[F+V+10]=C.z,M[F+V+11]=K.itemSize===4?C.w:1)}}a={count:e,texture:R,size:new pA(m,p)},I.set(Q,a),Q.addEventListener("dispose",w)}if(g.isInstancedMesh===!0&&g.morphTexture!==null)S.getUniforms().setValue(E,"morphTexture",g.morphTexture,t);else{let J=0;for(let G=0;G<i.length;G++)J+=i[G];const r=Q.morphTargetsRelative?1:1-J;S.getUniforms().setValue(E,"morphTargetBaseInfluence",r),S.getUniforms().setValue(E,"morphTargetInfluences",i)}S.getUniforms().setValue(E,"morphTargetsTexture",a.texture,t),S.getUniforms().setValue(E,"morphTargetsTextureSize",a.size)}return{update:s}}function oY(E,A,t,I){let C=new WeakMap;function s(S){const i=I.render.frame,B=S.geometry,e=A.get(S,B);if(C.get(e)!==i&&(A.update(e),C.set(e,i)),S.isInstancedMesh&&(S.hasEventListener("dispose",Q)===!1&&S.addEventListener("dispose",Q),C.get(S)!==i&&(t.update(S.instanceMatrix,E.ARRAY_BUFFER),S.instanceColor!==null&&t.update(S.instanceColor,E.ARRAY_BUFFER),C.set(S,i))),S.isSkinnedMesh){const a=S.skeleton;C.get(a)!==i&&(a.update(),C.set(a,i))}return e}function g(){C=new WeakMap}function Q(S){const i=S.target;i.removeEventListener("dispose",Q),t.remove(i.instanceMatrix),i.instanceColor!==null&&t.remove(i.instanceColor)}return{update:s,dispose:g}}const sh=new aI,ue=new Sk(1,1),gh=new La,Qh=new BG,ih=new Va,Ke=[],Ne=[],de=new Float32Array(16),Le=new Float32Array(9),De=new Float32Array(4);function Xs(E,A,t){const I=E[0];if(I<=0||I>0)return E;const C=A*t;let s=Ke[C];if(s===void 0&&(s=new Float32Array(C),Ke[C]=s),A!==0){I.toArray(s,0);for(let g=1,Q=0;g!==A;++g)Q+=t,E[g].toArray(s,Q)}return s}function EI(E,A){if(E.length!==A.length)return!1;for(let t=0,I=E.length;t<I;t++)if(E[t]!==A[t])return!1;return!0}function sI(E,A){for(let t=0,I=A.length;t<I;t++)E[t]=A[t]}function di(E,A){let t=Ne[A];t===void 0&&(t=new Int32Array(A),Ne[A]=t);for(let I=0;I!==A;++I)t[I]=E.allocateTextureUnit();return t}function YY(E,A){const t=this.cache;t[0]!==A&&(E.uniform1f(this.addr,A),t[0]=A)}function lY(E,A){const t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(E.uniform2f(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(EI(t,A))return;E.uniform2fv(this.addr,A),sI(t,A)}}function MY(E,A){const t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(E.uniform3f(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else if(A.r!==void 0)(t[0]!==A.r||t[1]!==A.g||t[2]!==A.b)&&(E.uniform3f(this.addr,A.r,A.g,A.b),t[0]=A.r,t[1]=A.g,t[2]=A.b);else{if(EI(t,A))return;E.uniform3fv(this.addr,A),sI(t,A)}}function wY(E,A){const t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(E.uniform4f(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(EI(t,A))return;E.uniform4fv(this.addr,A),sI(t,A)}}function pY(E,A){const t=this.cache,I=A.elements;if(I===void 0){if(EI(t,A))return;E.uniformMatrix2fv(this.addr,!1,A),sI(t,A)}else{if(EI(t,I))return;De.set(I),E.uniformMatrix2fv(this.addr,!1,De),sI(t,I)}}function RY(E,A){const t=this.cache,I=A.elements;if(I===void 0){if(EI(t,A))return;E.uniformMatrix3fv(this.addr,!1,A),sI(t,A)}else{if(EI(t,I))return;Le.set(I),E.uniformMatrix3fv(this.addr,!1,Le),sI(t,I)}}function mY(E,A){const t=this.cache,I=A.elements;if(I===void 0){if(EI(t,A))return;E.uniformMatrix4fv(this.addr,!1,A),sI(t,A)}else{if(EI(t,I))return;de.set(I),E.uniformMatrix4fv(this.addr,!1,de),sI(t,I)}}function cY(E,A){const t=this.cache;t[0]!==A&&(E.uniform1i(this.addr,A),t[0]=A)}function bY(E,A){const t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(E.uniform2i(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(EI(t,A))return;E.uniform2iv(this.addr,A),sI(t,A)}}function UY(E,A){const t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(E.uniform3i(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(EI(t,A))return;E.uniform3iv(this.addr,A),sI(t,A)}}function ZY(E,A){const t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(E.uniform4i(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(EI(t,A))return;E.uniform4iv(this.addr,A),sI(t,A)}}function WY(E,A){const t=this.cache;t[0]!==A&&(E.uniform1ui(this.addr,A),t[0]=A)}function yY(E,A){const t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(E.uniform2ui(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(EI(t,A))return;E.uniform2uiv(this.addr,A),sI(t,A)}}function uY(E,A){const t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(E.uniform3ui(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(EI(t,A))return;E.uniform3uiv(this.addr,A),sI(t,A)}}function KY(E,A){const t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(E.uniform4ui(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(EI(t,A))return;E.uniform4uiv(this.addr,A),sI(t,A)}}function NY(E,A,t){const I=this.cache,C=t.allocateTextureUnit();I[0]!==C&&(E.uniform1i(this.addr,C),I[0]=C);let s;this.type===E.SAMPLER_2D_SHADOW?(ue.compareFunction=Na,s=ue):s=sh,t.setTexture2D(A||s,C)}function dY(E,A,t){const I=this.cache,C=t.allocateTextureUnit();I[0]!==C&&(E.uniform1i(this.addr,C),I[0]=C),t.setTexture3D(A||Qh,C)}function LY(E,A,t){const I=this.cache,C=t.allocateTextureUnit();I[0]!==C&&(E.uniform1i(this.addr,C),I[0]=C),t.setTextureCube(A||ih,C)}function DY(E,A,t){const I=this.cache,C=t.allocateTextureUnit();I[0]!==C&&(E.uniform1i(this.addr,C),I[0]=C),t.setTexture2DArray(A||gh,C)}function FY(E){switch(E){case 5126:return YY;case 35664:return lY;case 35665:return MY;case 35666:return wY;case 35674:return pY;case 35675:return RY;case 35676:return mY;case 5124:case 35670:return cY;case 35667:case 35671:return bY;case 35668:case 35672:return UY;case 35669:case 35673:return ZY;case 5125:return WY;case 36294:return yY;case 36295:return uY;case 36296:return KY;case 35678:case 36198:case 36298:case 36306:case 35682:return NY;case 35679:case 36299:case 36307:return dY;case 35680:case 36300:case 36308:case 36293:return LY;case 36289:case 36303:case 36311:case 36292:return DY}}function jY(E,A){E.uniform1fv(this.addr,A)}function xY(E,A){const t=Xs(A,this.size,2);E.uniform2fv(this.addr,t)}function TY(E,A){const t=Xs(A,this.size,3);E.uniform3fv(this.addr,t)}function VY(E,A){const t=Xs(A,this.size,4);E.uniform4fv(this.addr,t)}function qY(E,A){const t=Xs(A,this.size,4);E.uniformMatrix2fv(this.addr,!1,t)}function fY(E,A){const t=Xs(A,this.size,9);E.uniformMatrix3fv(this.addr,!1,t)}function OY(E,A){const t=Xs(A,this.size,16);E.uniformMatrix4fv(this.addr,!1,t)}function vY(E,A){E.uniform1iv(this.addr,A)}function zY(E,A){E.uniform2iv(this.addr,A)}function XY(E,A){E.uniform3iv(this.addr,A)}function HY(E,A){E.uniform4iv(this.addr,A)}function PY(E,A){E.uniform1uiv(this.addr,A)}function _Y(E,A){E.uniform2uiv(this.addr,A)}function $Y(E,A){E.uniform3uiv(this.addr,A)}function Al(E,A){E.uniform4uiv(this.addr,A)}function tl(E,A,t){const I=this.cache,C=A.length,s=di(t,C);EI(I,s)||(E.uniform1iv(this.addr,s),sI(I,s));for(let g=0;g!==C;++g)t.setTexture2D(A[g]||sh,s[g])}function Il(E,A,t){const I=this.cache,C=A.length,s=di(t,C);EI(I,s)||(E.uniform1iv(this.addr,s),sI(I,s));for(let g=0;g!==C;++g)t.setTexture3D(A[g]||Qh,s[g])}function Cl(E,A,t){const I=this.cache,C=A.length,s=di(t,C);EI(I,s)||(E.uniform1iv(this.addr,s),sI(I,s));for(let g=0;g!==C;++g)t.setTextureCube(A[g]||ih,s[g])}function El(E,A,t){const I=this.cache,C=A.length,s=di(t,C);EI(I,s)||(E.uniform1iv(this.addr,s),sI(I,s));for(let g=0;g!==C;++g)t.setTexture2DArray(A[g]||gh,s[g])}function sl(E){switch(E){case 5126:return jY;case 35664:return xY;case 35665:return TY;case 35666:return VY;case 35674:return qY;case 35675:return fY;case 35676:return OY;case 5124:case 35670:return vY;case 35667:case 35671:return zY;case 35668:case 35672:return XY;case 35669:case 35673:return HY;case 5125:return PY;case 36294:return _Y;case 36295:return $Y;case 36296:return Al;case 35678:case 36198:case 36298:case 36306:case 35682:return tl;case 35679:case 36299:case 36307:return Il;case 35680:case 36300:case 36308:case 36293:return Cl;case 36289:case 36303:case 36311:case 36292:return El}}class gl{constructor(A,t,I){this.id=A,this.addr=I,this.cache=[],this.type=t.type,this.setValue=FY(t.type)}}class Ql{constructor(A,t,I){this.id=A,this.addr=I,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sl(t.type)}}class il{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,t,I){const C=this.seq;for(let s=0,g=C.length;s!==g;++s){const Q=C[s];Q.setValue(A,t[Q.id],I)}}}const ZS=/(\w+)(\])?(\[|\.)?/g;function Fe(E,A){E.seq.push(A),E.map[A.id]=A}function Sl(E,A,t){const I=E.name,C=I.length;for(ZS.lastIndex=0;;){const s=ZS.exec(I),g=ZS.lastIndex;let Q=s[1];const S=s[2]==="]",i=s[3];if(S&&(Q=Q|0),i===void 0||i==="["&&g+2===C){Fe(t,i===void 0?new gl(Q,E,A):new Ql(Q,E,A));break}else{let e=t.map[Q];e===void 0&&(e=new il(Q),Fe(t,e)),t=e}}}class gi{constructor(A,t){this.seq=[],this.map={};const I=A.getProgramParameter(t,A.ACTIVE_UNIFORMS);for(let C=0;C<I;++C){const s=A.getActiveUniform(t,C),g=A.getUniformLocation(t,s.name);Sl(s,g,this)}}setValue(A,t,I,C){const s=this.map[t];s!==void 0&&s.setValue(A,I,C)}setOptional(A,t,I){const C=t[I];C!==void 0&&this.setValue(A,I,C)}static upload(A,t,I,C){for(let s=0,g=t.length;s!==g;++s){const Q=t[s],S=I[Q.id];S.needsUpdate!==!1&&Q.setValue(A,S.value,C)}}static seqWithValue(A,t){const I=[];for(let C=0,s=A.length;C!==s;++C){const g=A[C];g.id in t&&I.push(g)}return I}}function je(E,A,t){const I=E.createShader(A);return E.shaderSource(I,t),E.compileShader(I),I}const Bl=37297;let kl=0;function el(E,A){const t=E.split(`
`),I=[],C=Math.max(A-6,0),s=Math.min(A+6,t.length);for(let g=C;g<s;g++){const Q=g+1;I.push(`${Q===A?">":" "} ${Q}: ${t[g]}`)}return I.join(`
`)}const xe=new st;function al(E){nt._getMatrix(xe,nt.workingColorSpace,E);const A=`mat3( ${xe.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(E)){case Ji:return[A,"LinearTransferOETF"];case pt:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",E),[A,"LinearTransferOETF"]}}function Te(E,A,t){const I=E.getShaderParameter(A,E.COMPILE_STATUS),s=(E.getShaderInfoLog(A)||"").trim();if(I&&s==="")return"";const g=/ERROR: 0:(\d+)/.exec(s);if(g){const Q=parseInt(g[1]);return t.toUpperCase()+`

`+s+`

`+el(E.getShaderSource(A),Q)}else return s}function hl(E,A){const t=al(A);return[`vec4 ${E}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jl(E,A){let t;switch(A){case la:t="Linear";break;case Ma:t="Reinhard";break;case wa:t="Cineon";break;case zB:t="ACESFilmic";break;case Ra:t="AgX";break;case ma:t="Neutral";break;case pa:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),t="Linear"}return"vec3 "+E+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const XQ=new v;function Gl(){nt.getLuminanceCoefficients(XQ);const E=XQ.x.toFixed(4),A=XQ.y.toFixed(4),t=XQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${E}, ${A}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rl(E){return[E.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",E.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pg).join(`
`)}function nl(E){const A=[];for(const t in E){const I=E[t];I!==!1&&A.push("#define "+t+" "+I)}return A.join(`
`)}function ol(E,A){const t={},I=E.getProgramParameter(A,E.ACTIVE_ATTRIBUTES);for(let C=0;C<I;C++){const s=E.getActiveAttrib(A,C),g=s.name;let Q=1;s.type===E.FLOAT_MAT2&&(Q=2),s.type===E.FLOAT_MAT3&&(Q=3),s.type===E.FLOAT_MAT4&&(Q=4),t[g]={type:s.type,location:E.getAttribLocation(A,g),locationSize:Q}}return t}function pg(E){return E!==""}function Ve(E,A){const t=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return E.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function qe(E,A){return E.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}const Yl=/^[ \t]*#include +<([\w\d./]+)>/gm;function KB(E){return E.replace(Yl,Ml)}const ll=new Map;function Ml(E,A){let t=It[A];if(t===void 0){const I=ll.get(A);if(I!==void 0)t=It[I],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,I);else throw new Error("Can not resolve #include <"+A+">")}return KB(t)}const wl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fe(E){return E.replace(wl,pl)}function pl(E,A,t,I){let C="";for(let s=parseInt(A);s<parseInt(t);s++)C+=I.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return C}function Oe(E){let A=`precision ${E.precision} float;
	precision ${E.precision} int;
	precision ${E.precision} sampler2D;
	precision ${E.precision} samplerCube;
	precision ${E.precision} sampler3D;
	precision ${E.precision} sampler2DArray;
	precision ${E.precision} sampler2DShadow;
	precision ${E.precision} samplerCubeShadow;
	precision ${E.precision} sampler2DArrayShadow;
	precision ${E.precision} isampler2D;
	precision ${E.precision} isampler3D;
	precision ${E.precision} isamplerCube;
	precision ${E.precision} isampler2DArray;
	precision ${E.precision} usampler2D;
	precision ${E.precision} usampler3D;
	precision ${E.precision} usamplerCube;
	precision ${E.precision} usampler2DArray;
	`;return E.precision==="highp"?A+=`
#define HIGH_PRECISION`:E.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:E.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}function Rl(E){let A="SHADOWMAP_TYPE_BASIC";return E.shadowMapType===oa?A="SHADOWMAP_TYPE_PCF":E.shadowMapType===Ya?A="SHADOWMAP_TYPE_PCF_SOFT":E.shadowMapType===fC&&(A="SHADOWMAP_TYPE_VSM"),A}function ml(E){let A="ENVMAP_TYPE_CUBE";if(E.envMap)switch(E.envMapMode){case js:case xs:A="ENVMAP_TYPE_CUBE";break;case yi:A="ENVMAP_TYPE_CUBE_UV";break}return A}function cl(E){let A="ENVMAP_MODE_REFLECTION";return E.envMap&&E.envMapMode===xs&&(A="ENVMAP_MODE_REFRACTION"),A}function bl(E){let A="ENVMAP_BLENDING_NONE";if(E.envMap)switch(E.combine){case vB:A="ENVMAP_BLENDING_MULTIPLY";break;case bJ:A="ENVMAP_BLENDING_MIX";break;case UJ:A="ENVMAP_BLENDING_ADD";break}return A}function Ul(E){const A=E.envMapCubeUVHeight;if(A===null)return null;const t=Math.log2(A)-2,I=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:I,maxMip:t}}function Zl(E,A,t,I){const C=E.getContext(),s=t.defines;let g=t.vertexShader,Q=t.fragmentShader;const S=Rl(t),i=ml(t),B=cl(t),e=bl(t),a=Ul(t),k=rl(t),J=nl(s),r=C.createProgram();let G,h,Y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(G=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,J].filter(pg).join(`
`),G.length>0&&(G+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,J].filter(pg).join(`
`),h.length>0&&(h+=`
`)):(G=[Oe(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,J,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+B:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+S:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pg).join(`
`),h=[Oe(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,J,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+i:"",t.envMap?"#define "+B:"",t.envMap?"#define "+e:"",a?"#define CUBEUV_TEXEL_WIDTH "+a.texelWidth:"",a?"#define CUBEUV_TEXEL_HEIGHT "+a.texelHeight:"",a?"#define CUBEUV_MAX_MIP "+a.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+S:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lE?"#define TONE_MAPPING":"",t.toneMapping!==lE?It.tonemapping_pars_fragment:"",t.toneMapping!==lE?Jl("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,hl("linearToOutputTexel",t.outputColorSpace),Gl(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pg).join(`
`)),g=KB(g),g=Ve(g,t),g=qe(g,t),Q=KB(Q),Q=Ve(Q,t),Q=qe(Q,t),g=fe(g),Q=fe(Q),t.isRawShaderMaterial!==!0&&(Y=`#version 300 es
`,G=[k,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+G,h=["#define varying in",t.glslVersion===jk?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jk?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const n=Y+G+g,l=Y+h+Q,m=je(C,C.VERTEX_SHADER,n),p=je(C,C.FRAGMENT_SHADER,l);C.attachShader(r,m),C.attachShader(r,p),t.index0AttributeName!==void 0?C.bindAttribLocation(r,0,t.index0AttributeName):t.morphTargets===!0&&C.bindAttribLocation(r,0,"position"),C.linkProgram(r);function M(U){if(E.debug.checkShaderErrors){const b=C.getProgramInfoLog(r)||"",Z=C.getShaderInfoLog(m)||"",K=C.getShaderInfoLog(p)||"",F=b.trim(),L=Z.trim(),V=K.trim();let O=!0,x=!0;if(C.getProgramParameter(r,C.LINK_STATUS)===!1)if(O=!1,typeof E.debug.onShaderError=="function")E.debug.onShaderError(C,r,m,p);else{const j=Te(C,m,"vertex"),W=Te(C,p,"fragment");console.error("THREE.WebGLProgram: Shader Error "+C.getError()+" - VALIDATE_STATUS "+C.getProgramParameter(r,C.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+F+`
`+j+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||V==="")&&(x=!1);x&&(U.diagnostics={runnable:O,programLog:F,vertexShader:{log:L,prefix:G},fragmentShader:{log:V,prefix:h}})}C.deleteShader(m),C.deleteShader(p),R=new gi(C,r),o=ol(C,r)}let R;this.getUniforms=function(){return R===void 0&&M(this),R};let o;this.getAttributes=function(){return o===void 0&&M(this),o};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=C.getProgramParameter(r,Bl)),w},this.destroy=function(){I.releaseStatesOfProgram(this),C.deleteProgram(r),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kl++,this.cacheKey=A,this.usedTimes=1,this.program=r,this.vertexShader=m,this.fragmentShader=p,this}let Wl=0;class yl{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A){const t=A.vertexShader,I=A.fragmentShader,C=this._getShaderStage(t),s=this._getShaderStage(I),g=this._getShaderCacheForMaterial(A);return g.has(C)===!1&&(g.add(C),C.usedTimes++),g.has(s)===!1&&(g.add(s),s.usedTimes++),this}remove(A){const t=this.materialCache.get(A);for(const I of t)I.usedTimes--,I.usedTimes===0&&this.shaderCache.delete(I.code);return this.materialCache.delete(A),this}getVertexShaderID(A){return this._getShaderStage(A.vertexShader).id}getFragmentShaderID(A){return this._getShaderStage(A.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){const t=this.materialCache;let I=t.get(A);return I===void 0&&(I=new Set,t.set(A,I)),I}_getShaderStage(A){const t=this.shaderCache;let I=t.get(A);return I===void 0&&(I=new ul(A),t.set(A,I)),I}}class ul{constructor(A){this.id=Wl++,this.code=A,this.usedTimes=0}}function Kl(E,A,t,I,C,s,g){const Q=new gk,S=new yl,i=new Set,B=[],e=C.logarithmicDepthBuffer,a=C.vertexTextures;let k=C.precision;const J={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function r(o){return i.add(o),o===0?"uv":`uv${o}`}function G(o,w,U,b,Z){const K=b.fog,F=Z.geometry,L=o.isMeshStandardMaterial?b.environment:null,V=(o.isMeshStandardMaterial?t:A).get(o.envMap||L),O=V&&V.mapping===yi?V.image.height:null,x=J[o.type];o.precision!==null&&(k=C.getMaxPrecision(o.precision),k!==o.precision&&console.warn("THREE.WebGLProgram.getParameters:",o.precision,"not supported, using",k,"instead."));const j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=j!==void 0?j.length:0;let c=0;F.morphAttributes.position!==void 0&&(c=1),F.morphAttributes.normal!==void 0&&(c=2),F.morphAttributes.color!==void 0&&(c=3);let u,q,N,y;if(x){const kt=cC[x];u=kt.vertexShader,q=kt.fragmentShader}else u=o.vertexShader,q=o.fragmentShader,S.update(o),N=S.getVertexShaderID(o),y=S.getFragmentShaderID(o);const d=E.getRenderTarget(),f=E.state.buffers.depth.getReversed(),P=Z.isInstancedMesh===!0,_=Z.isBatchedMesh===!0,IA=!!o.map,rA=!!o.matcap,T=!!V,EA=!!o.aoMap,SA=!!o.lightMap,iA=!!o.bumpMap,gA=!!o.normalMap,aA=!!o.displacementMap,hA=!!o.emissiveMap,GA=!!o.metalnessMap,bA=!!o.roughnessMap,WA=o.anisotropy>0,z=o.clearcoat>0,D=o.dispersion>0,CA=o.iridescence>0,eA=o.sheen>0,$=o.transmission>0,H=WA&&!!o.anisotropyMap,QA=z&&!!o.clearcoatMap,sA=z&&!!o.clearcoatNormalMap,nA=z&&!!o.clearcoatRoughnessMap,wA=CA&&!!o.iridescenceMap,AA=CA&&!!o.iridescenceThicknessMap,JA=eA&&!!o.sheenColorMap,cA=eA&&!!o.sheenRoughnessMap,RA=!!o.specularMap,mA=!!o.specularColorMap,dA=!!o.specularIntensityMap,tA=$&&!!o.transmissionMap,ZA=$&&!!o.thicknessMap,UA=!!o.gradientMap,DA=!!o.alphaMap,yA=o.alphaTest>0,MA=!!o.alphaHash,qA=!!o.extensions;let At=lE;o.toneMapped&&(d===null||d.isXRRenderTarget===!0)&&(At=E.toneMapping);const ct={shaderID:x,shaderType:o.type,shaderName:o.name,vertexShader:u,fragmentShader:q,defines:o.defines,customVertexShaderID:N,customFragmentShaderID:y,isRawShaderMaterial:o.isRawShaderMaterial===!0,glslVersion:o.glslVersion,precision:k,batching:_,batchingColor:_&&Z._colorsTexture!==null,instancing:P,instancingColor:P&&Z.instanceColor!==null,instancingMorph:P&&Z.morphTexture!==null,supportsVertexTextures:a,outputColorSpace:d===null?E.outputColorSpace:d.isXRRenderTarget===!0?d.texture.colorSpace:Ts,alphaToCoverage:!!o.alphaToCoverage,map:IA,matcap:rA,envMap:T,envMapMode:T&&V.mapping,envMapCubeUVHeight:O,aoMap:EA,lightMap:SA,bumpMap:iA,normalMap:gA,displacementMap:a&&aA,emissiveMap:hA,normalMapObjectSpace:gA&&o.normalMapType===uJ,normalMapTangentSpace:gA&&o.normalMapType===Ik,metalnessMap:GA,roughnessMap:bA,anisotropy:WA,anisotropyMap:H,clearcoat:z,clearcoatMap:QA,clearcoatNormalMap:sA,clearcoatRoughnessMap:nA,dispersion:D,iridescence:CA,iridescenceMap:wA,iridescenceThicknessMap:AA,sheen:eA,sheenColorMap:JA,sheenRoughnessMap:cA,specularMap:RA,specularColorMap:mA,specularIntensityMap:dA,transmission:$,transmissionMap:tA,thicknessMap:ZA,gradientMap:UA,opaque:o.transparent===!1&&o.blending===ds&&o.alphaToCoverage===!1,alphaMap:DA,alphaTest:yA,alphaHash:MA,combine:o.combine,mapUv:IA&&r(o.map.channel),aoMapUv:EA&&r(o.aoMap.channel),lightMapUv:SA&&r(o.lightMap.channel),bumpMapUv:iA&&r(o.bumpMap.channel),normalMapUv:gA&&r(o.normalMap.channel),displacementMapUv:aA&&r(o.displacementMap.channel),emissiveMapUv:hA&&r(o.emissiveMap.channel),metalnessMapUv:GA&&r(o.metalnessMap.channel),roughnessMapUv:bA&&r(o.roughnessMap.channel),anisotropyMapUv:H&&r(o.anisotropyMap.channel),clearcoatMapUv:QA&&r(o.clearcoatMap.channel),clearcoatNormalMapUv:sA&&r(o.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nA&&r(o.clearcoatRoughnessMap.channel),iridescenceMapUv:wA&&r(o.iridescenceMap.channel),iridescenceThicknessMapUv:AA&&r(o.iridescenceThicknessMap.channel),sheenColorMapUv:JA&&r(o.sheenColorMap.channel),sheenRoughnessMapUv:cA&&r(o.sheenRoughnessMap.channel),specularMapUv:RA&&r(o.specularMap.channel),specularColorMapUv:mA&&r(o.specularColorMap.channel),specularIntensityMapUv:dA&&r(o.specularIntensityMap.channel),transmissionMapUv:tA&&r(o.transmissionMap.channel),thicknessMapUv:ZA&&r(o.thicknessMap.channel),alphaMapUv:DA&&r(o.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(gA||WA),vertexColors:o.vertexColors,vertexAlphas:o.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!F.attributes.uv&&(IA||DA),fog:!!K,useFog:o.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:o.flatShading===!0&&o.wireframe===!1,sizeAttenuation:o.sizeAttenuation===!0,logarithmicDepthBuffer:e,reversedDepthBuffer:f,skinning:Z.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:c,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:g.numPlanes,numClipIntersection:g.numIntersection,dithering:o.dithering,shadowMapEnabled:E.shadowMap.enabled&&U.length>0,shadowMapType:E.shadowMap.type,toneMapping:At,decodeVideoTexture:IA&&o.map.isVideoTexture===!0&&nt.getTransfer(o.map.colorSpace)===pt,decodeVideoTextureEmissive:hA&&o.emissiveMap.isVideoTexture===!0&&nt.getTransfer(o.emissiveMap.colorSpace)===pt,premultipliedAlpha:o.premultipliedAlpha,doubleSided:o.side===Bt,flipSided:o.side===pI,useDepthPacking:o.depthPacking>=0,depthPacking:o.depthPacking||0,index0AttributeName:o.index0AttributeName,extensionClipCullDistance:qA&&o.extensions.clipCullDistance===!0&&I.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qA&&o.extensions.multiDraw===!0||_)&&I.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:I.has("KHR_parallel_shader_compile"),customProgramCacheKey:o.customProgramCacheKey()};return ct.vertexUv1s=i.has(1),ct.vertexUv2s=i.has(2),ct.vertexUv3s=i.has(3),i.clear(),ct}function h(o){const w=[];if(o.shaderID?w.push(o.shaderID):(w.push(o.customVertexShaderID),w.push(o.customFragmentShaderID)),o.defines!==void 0)for(const U in o.defines)w.push(U),w.push(o.defines[U]);return o.isRawShaderMaterial===!1&&(Y(w,o),n(w,o),w.push(E.outputColorSpace)),w.push(o.customProgramCacheKey),w.join()}function Y(o,w){o.push(w.precision),o.push(w.outputColorSpace),o.push(w.envMapMode),o.push(w.envMapCubeUVHeight),o.push(w.mapUv),o.push(w.alphaMapUv),o.push(w.lightMapUv),o.push(w.aoMapUv),o.push(w.bumpMapUv),o.push(w.normalMapUv),o.push(w.displacementMapUv),o.push(w.emissiveMapUv),o.push(w.metalnessMapUv),o.push(w.roughnessMapUv),o.push(w.anisotropyMapUv),o.push(w.clearcoatMapUv),o.push(w.clearcoatNormalMapUv),o.push(w.clearcoatRoughnessMapUv),o.push(w.iridescenceMapUv),o.push(w.iridescenceThicknessMapUv),o.push(w.sheenColorMapUv),o.push(w.sheenRoughnessMapUv),o.push(w.specularMapUv),o.push(w.specularColorMapUv),o.push(w.specularIntensityMapUv),o.push(w.transmissionMapUv),o.push(w.thicknessMapUv),o.push(w.combine),o.push(w.fogExp2),o.push(w.sizeAttenuation),o.push(w.morphTargetsCount),o.push(w.morphAttributeCount),o.push(w.numDirLights),o.push(w.numPointLights),o.push(w.numSpotLights),o.push(w.numSpotLightMaps),o.push(w.numHemiLights),o.push(w.numRectAreaLights),o.push(w.numDirLightShadows),o.push(w.numPointLightShadows),o.push(w.numSpotLightShadows),o.push(w.numSpotLightShadowsWithMaps),o.push(w.numLightProbes),o.push(w.shadowMapType),o.push(w.toneMapping),o.push(w.numClippingPlanes),o.push(w.numClipIntersection),o.push(w.depthPacking)}function n(o,w){Q.disableAll(),w.supportsVertexTextures&&Q.enable(0),w.instancing&&Q.enable(1),w.instancingColor&&Q.enable(2),w.instancingMorph&&Q.enable(3),w.matcap&&Q.enable(4),w.envMap&&Q.enable(5),w.normalMapObjectSpace&&Q.enable(6),w.normalMapTangentSpace&&Q.enable(7),w.clearcoat&&Q.enable(8),w.iridescence&&Q.enable(9),w.alphaTest&&Q.enable(10),w.vertexColors&&Q.enable(11),w.vertexAlphas&&Q.enable(12),w.vertexUv1s&&Q.enable(13),w.vertexUv2s&&Q.enable(14),w.vertexUv3s&&Q.enable(15),w.vertexTangents&&Q.enable(16),w.anisotropy&&Q.enable(17),w.alphaHash&&Q.enable(18),w.batching&&Q.enable(19),w.dispersion&&Q.enable(20),w.batchingColor&&Q.enable(21),w.gradientMap&&Q.enable(22),o.push(Q.mask),Q.disableAll(),w.fog&&Q.enable(0),w.useFog&&Q.enable(1),w.flatShading&&Q.enable(2),w.logarithmicDepthBuffer&&Q.enable(3),w.reversedDepthBuffer&&Q.enable(4),w.skinning&&Q.enable(5),w.morphTargets&&Q.enable(6),w.morphNormals&&Q.enable(7),w.morphColors&&Q.enable(8),w.premultipliedAlpha&&Q.enable(9),w.shadowMapEnabled&&Q.enable(10),w.doubleSided&&Q.enable(11),w.flipSided&&Q.enable(12),w.useDepthPacking&&Q.enable(13),w.dithering&&Q.enable(14),w.transmission&&Q.enable(15),w.sheen&&Q.enable(16),w.opaque&&Q.enable(17),w.pointsUvs&&Q.enable(18),w.decodeVideoTexture&&Q.enable(19),w.decodeVideoTextureEmissive&&Q.enable(20),w.alphaToCoverage&&Q.enable(21),o.push(Q.mask)}function l(o){const w=J[o.type];let U;if(w){const b=cC[w];U=Pg.clone(b.uniforms)}else U=o.uniforms;return U}function m(o,w){let U;for(let b=0,Z=B.length;b<Z;b++){const K=B[b];if(K.cacheKey===w){U=K,++U.usedTimes;break}}return U===void 0&&(U=new Zl(E,w,o,s),B.push(U)),U}function p(o){if(--o.usedTimes===0){const w=B.indexOf(o);B[w]=B[B.length-1],B.pop(),o.destroy()}}function M(o){S.remove(o)}function R(){S.dispose()}return{getParameters:G,getProgramCacheKey:h,getUniforms:l,acquireProgram:m,releaseProgram:p,releaseShaderCache:M,programs:B,dispose:R}}function Nl(){let E=new WeakMap;function A(g){return E.has(g)}function t(g){let Q=E.get(g);return Q===void 0&&(Q={},E.set(g,Q)),Q}function I(g){E.delete(g)}function C(g,Q,S){E.get(g)[Q]=S}function s(){E=new WeakMap}return{has:A,get:t,remove:I,update:C,dispose:s}}function dl(E,A){return E.groupOrder!==A.groupOrder?E.groupOrder-A.groupOrder:E.renderOrder!==A.renderOrder?E.renderOrder-A.renderOrder:E.material.id!==A.material.id?E.material.id-A.material.id:E.z!==A.z?E.z-A.z:E.id-A.id}function ve(E,A){return E.groupOrder!==A.groupOrder?E.groupOrder-A.groupOrder:E.renderOrder!==A.renderOrder?E.renderOrder-A.renderOrder:E.z!==A.z?A.z-E.z:E.id-A.id}function ze(){const E=[];let A=0;const t=[],I=[],C=[];function s(){A=0,t.length=0,I.length=0,C.length=0}function g(e,a,k,J,r,G){let h=E[A];return h===void 0?(h={id:e.id,object:e,geometry:a,material:k,groupOrder:J,renderOrder:e.renderOrder,z:r,group:G},E[A]=h):(h.id=e.id,h.object=e,h.geometry=a,h.material=k,h.groupOrder=J,h.renderOrder=e.renderOrder,h.z=r,h.group=G),A++,h}function Q(e,a,k,J,r,G){const h=g(e,a,k,J,r,G);k.transmission>0?I.push(h):k.transparent===!0?C.push(h):t.push(h)}function S(e,a,k,J,r,G){const h=g(e,a,k,J,r,G);k.transmission>0?I.unshift(h):k.transparent===!0?C.unshift(h):t.unshift(h)}function i(e,a){t.length>1&&t.sort(e||dl),I.length>1&&I.sort(a||ve),C.length>1&&C.sort(a||ve)}function B(){for(let e=A,a=E.length;e<a;e++){const k=E[e];if(k.id===null)break;k.id=null,k.object=null,k.geometry=null,k.material=null,k.group=null}}return{opaque:t,transmissive:I,transparent:C,init:s,push:Q,unshift:S,finish:B,sort:i}}function Ll(){let E=new WeakMap;function A(I,C){const s=E.get(I);let g;return s===void 0?(g=new ze,E.set(I,[g])):C>=s.length?(g=new ze,s.push(g)):g=s[C],g}function t(){E=new WeakMap}return{get:A,dispose:t}}function Dl(){const E={};return{get:function(A){if(E[A.id]!==void 0)return E[A.id];let t;switch(A.type){case"DirectionalLight":t={direction:new v,color:new uA};break;case"SpotLight":t={position:new v,direction:new v,color:new uA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new v,color:new uA,distance:0,decay:0};break;case"HemisphereLight":t={direction:new v,skyColor:new uA,groundColor:new uA};break;case"RectAreaLight":t={color:new uA,position:new v,halfWidth:new v,halfHeight:new v};break}return E[A.id]=t,t}}}function Fl(){const E={};return{get:function(A){if(E[A.id]!==void 0)return E[A.id];let t;switch(A.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pA};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pA};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pA,shadowCameraNear:1,shadowCameraFar:1e3};break}return E[A.id]=t,t}}}let jl=0;function xl(E,A){return(A.castShadow?2:0)-(E.castShadow?2:0)+(A.map?1:0)-(E.map?1:0)}function Tl(E){const A=new Dl,t=Fl(),I={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let i=0;i<9;i++)I.probe.push(new v);const C=new v,s=new at,g=new at;function Q(i){let B=0,e=0,a=0;for(let o=0;o<9;o++)I.probe[o].set(0,0,0);let k=0,J=0,r=0,G=0,h=0,Y=0,n=0,l=0,m=0,p=0,M=0;i.sort(xl);for(let o=0,w=i.length;o<w;o++){const U=i[o],b=U.color,Z=U.intensity,K=U.distance,F=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)B+=b.r*Z,e+=b.g*Z,a+=b.b*Z;else if(U.isLightProbe){for(let L=0;L<9;L++)I.probe[L].addScaledVector(U.sh.coefficients[L],Z);M++}else if(U.isDirectionalLight){const L=A.get(U);if(L.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const V=U.shadow,O=t.get(U);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,I.directionalShadow[k]=O,I.directionalShadowMap[k]=F,I.directionalShadowMatrix[k]=U.shadow.matrix,Y++}I.directional[k]=L,k++}else if(U.isSpotLight){const L=A.get(U);L.position.setFromMatrixPosition(U.matrixWorld),L.color.copy(b).multiplyScalar(Z),L.distance=K,L.coneCos=Math.cos(U.angle),L.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),L.decay=U.decay,I.spot[r]=L;const V=U.shadow;if(U.map&&(I.spotLightMap[m]=U.map,m++,V.updateMatrices(U),U.castShadow&&p++),I.spotLightMatrix[r]=V.matrix,U.castShadow){const O=t.get(U);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,I.spotShadow[r]=O,I.spotShadowMap[r]=F,l++}r++}else if(U.isRectAreaLight){const L=A.get(U);L.color.copy(b).multiplyScalar(Z),L.halfWidth.set(U.width*.5,0,0),L.halfHeight.set(0,U.height*.5,0),I.rectArea[G]=L,G++}else if(U.isPointLight){const L=A.get(U);if(L.color.copy(U.color).multiplyScalar(U.intensity),L.distance=U.distance,L.decay=U.decay,U.castShadow){const V=U.shadow,O=t.get(U);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,I.pointShadow[J]=O,I.pointShadowMap[J]=F,I.pointShadowMatrix[J]=U.shadow.matrix,n++}I.point[J]=L,J++}else if(U.isHemisphereLight){const L=A.get(U);L.skyColor.copy(U.color).multiplyScalar(Z),L.groundColor.copy(U.groundColor).multiplyScalar(Z),I.hemi[h]=L,h++}}G>0&&(E.has("OES_texture_float_linear")===!0?(I.rectAreaLTC1=FA.LTC_FLOAT_1,I.rectAreaLTC2=FA.LTC_FLOAT_2):(I.rectAreaLTC1=FA.LTC_HALF_1,I.rectAreaLTC2=FA.LTC_HALF_2)),I.ambient[0]=B,I.ambient[1]=e,I.ambient[2]=a;const R=I.hash;(R.directionalLength!==k||R.pointLength!==J||R.spotLength!==r||R.rectAreaLength!==G||R.hemiLength!==h||R.numDirectionalShadows!==Y||R.numPointShadows!==n||R.numSpotShadows!==l||R.numSpotMaps!==m||R.numLightProbes!==M)&&(I.directional.length=k,I.spot.length=r,I.rectArea.length=G,I.point.length=J,I.hemi.length=h,I.directionalShadow.length=Y,I.directionalShadowMap.length=Y,I.pointShadow.length=n,I.pointShadowMap.length=n,I.spotShadow.length=l,I.spotShadowMap.length=l,I.directionalShadowMatrix.length=Y,I.pointShadowMatrix.length=n,I.spotLightMatrix.length=l+m-p,I.spotLightMap.length=m,I.numSpotLightShadowsWithMaps=p,I.numLightProbes=M,R.directionalLength=k,R.pointLength=J,R.spotLength=r,R.rectAreaLength=G,R.hemiLength=h,R.numDirectionalShadows=Y,R.numPointShadows=n,R.numSpotShadows=l,R.numSpotMaps=m,R.numLightProbes=M,I.version=jl++)}function S(i,B){let e=0,a=0,k=0,J=0,r=0;const G=B.matrixWorldInverse;for(let h=0,Y=i.length;h<Y;h++){const n=i[h];if(n.isDirectionalLight){const l=I.directional[e];l.direction.setFromMatrixPosition(n.matrixWorld),C.setFromMatrixPosition(n.target.matrixWorld),l.direction.sub(C),l.direction.transformDirection(G),e++}else if(n.isSpotLight){const l=I.spot[k];l.position.setFromMatrixPosition(n.matrixWorld),l.position.applyMatrix4(G),l.direction.setFromMatrixPosition(n.matrixWorld),C.setFromMatrixPosition(n.target.matrixWorld),l.direction.sub(C),l.direction.transformDirection(G),k++}else if(n.isRectAreaLight){const l=I.rectArea[J];l.position.setFromMatrixPosition(n.matrixWorld),l.position.applyMatrix4(G),g.identity(),s.copy(n.matrixWorld),s.premultiply(G),g.extractRotation(s),l.halfWidth.set(n.width*.5,0,0),l.halfHeight.set(0,n.height*.5,0),l.halfWidth.applyMatrix4(g),l.halfHeight.applyMatrix4(g),J++}else if(n.isPointLight){const l=I.point[a];l.position.setFromMatrixPosition(n.matrixWorld),l.position.applyMatrix4(G),a++}else if(n.isHemisphereLight){const l=I.hemi[r];l.direction.setFromMatrixPosition(n.matrixWorld),l.direction.transformDirection(G),r++}}}return{setup:Q,setupView:S,state:I}}function Xe(E){const A=new Tl(E),t=[],I=[];function C(B){i.camera=B,t.length=0,I.length=0}function s(B){t.push(B)}function g(B){I.push(B)}function Q(){A.setup(t)}function S(B){A.setupView(t,B)}const i={lightsArray:t,shadowsArray:I,camera:null,lights:A,transmissionRenderTarget:{}};return{init:C,state:i,setupLights:Q,setupLightsView:S,pushLight:s,pushShadow:g}}function Vl(E){let A=new WeakMap;function t(C,s=0){const g=A.get(C);let Q;return g===void 0?(Q=new Xe(E),A.set(C,[Q])):s>=g.length?(Q=new Xe(E),g.push(Q)):Q=g[s],Q}function I(){A=new WeakMap}return{get:t,dispose:I}}const ql=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ol(E,A,t){let I=new BQ;const C=new pA,s=new pA,g=new Zt,Q=new ek({depthPacking:tk}),S=new Br,i={},B=t.maxTextureSize,e={[uC]:pI,[pI]:uC,[Bt]:Bt},a=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pA},radius:{value:4}},vertexShader:ql,fragmentShader:fl}),k=a.clone();k.defines.HORIZONTAL_PASS=1;const J=new vA;J.setAttribute("position",new $A(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const r=new PA(J,a),G=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let h=this.type;this.render=function(p,M,R){if(G.enabled===!1||G.autoUpdate===!1&&G.needsUpdate===!1||p.length===0)return;const o=E.getRenderTarget(),w=E.getActiveCubeFace(),U=E.getActiveMipmapLevel(),b=E.state;b.setBlending($C),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);const Z=h!==fC&&this.type===fC,K=h===fC&&this.type!==fC;for(let F=0,L=p.length;F<L;F++){const V=p[F],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;C.copy(O.mapSize);const x=O.getFrameExtents();if(C.multiply(x),s.copy(O.mapSize),(C.x>B||C.y>B)&&(C.x>B&&(s.x=Math.floor(B/x.x),C.x=s.x*x.x,O.mapSize.x=s.x),C.y>B&&(s.y=Math.floor(B/x.y),C.y=s.y*x.y,O.mapSize.y=s.y)),O.map===null||Z===!0||K===!0){const W=this.type!==fC?{minFilter:DI,magFilter:DI}:{};O.map!==null&&O.map.dispose(),O.map=new rC(C.x,C.y,W),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}E.setRenderTarget(O.map),E.clear();const j=O.getViewportCount();for(let W=0;W<j;W++){const c=O.getViewport(W);g.set(s.x*c.x,s.y*c.y,s.x*c.z,s.y*c.w),b.viewport(g),O.updateMatrices(V,W),I=O.getFrustum(),l(M,R,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===fC&&Y(O,R),O.needsUpdate=!1}h=this.type,G.needsUpdate=!1,E.setRenderTarget(o,w,U)};function Y(p,M){const R=A.update(r);a.defines.VSM_SAMPLES!==p.blurSamples&&(a.defines.VSM_SAMPLES=p.blurSamples,k.defines.VSM_SAMPLES=p.blurSamples,a.needsUpdate=!0,k.needsUpdate=!0),p.mapPass===null&&(p.mapPass=new rC(C.x,C.y)),a.uniforms.shadow_pass.value=p.map.texture,a.uniforms.resolution.value=p.mapSize,a.uniforms.radius.value=p.radius,E.setRenderTarget(p.mapPass),E.clear(),E.renderBufferDirect(M,null,R,a,r,null),k.uniforms.shadow_pass.value=p.mapPass.texture,k.uniforms.resolution.value=p.mapSize,k.uniforms.radius.value=p.radius,E.setRenderTarget(p.map),E.clear(),E.renderBufferDirect(M,null,R,k,r,null)}function n(p,M,R,o){let w=null;const U=R.isPointLight===!0?p.customDistanceMaterial:p.customDepthMaterial;if(U!==void 0)w=U;else if(w=R.isPointLight===!0?S:Q,E.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const b=w.uuid,Z=M.uuid;let K=i[b];K===void 0&&(K={},i[b]=K);let F=K[Z];F===void 0&&(F=w.clone(),K[Z]=F,M.addEventListener("dispose",m)),w=F}if(w.visible=M.visible,w.wireframe=M.wireframe,o===fC?w.side=M.shadowSide!==null?M.shadowSide:M.side:w.side=M.shadowSide!==null?M.shadowSide:e[M.side],w.alphaMap=M.alphaMap,w.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,w.map=M.map,w.clipShadows=M.clipShadows,w.clippingPlanes=M.clippingPlanes,w.clipIntersection=M.clipIntersection,w.displacementMap=M.displacementMap,w.displacementScale=M.displacementScale,w.displacementBias=M.displacementBias,w.wireframeLinewidth=M.wireframeLinewidth,w.linewidth=M.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const b=E.properties.get(w);b.light=R}return w}function l(p,M,R,o,w){if(p.visible===!1)return;if(p.layers.test(M.layers)&&(p.isMesh||p.isLine||p.isPoints)&&(p.castShadow||p.receiveShadow&&w===fC)&&(!p.frustumCulled||I.intersectsObject(p))){p.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,p.matrixWorld);const Z=A.update(p),K=p.material;if(Array.isArray(K)){const F=Z.groups;for(let L=0,V=F.length;L<V;L++){const O=F[L],x=K[O.materialIndex];if(x&&x.visible){const j=n(p,x,o,w);p.onBeforeShadow(E,p,M,R,Z,j,O),E.renderBufferDirect(R,null,Z,j,p,O),p.onAfterShadow(E,p,M,R,Z,j,O)}}}else if(K.visible){const F=n(p,K,o,w);p.onBeforeShadow(E,p,M,R,Z,F,null),E.renderBufferDirect(R,null,Z,F,p,null),p.onAfterShadow(E,p,M,R,Z,F,null)}}const b=p.children;for(let Z=0,K=b.length;Z<K;Z++)l(b[Z],M,R,o,w)}function m(p){p.target.removeEventListener("dispose",m);for(const R in i){const o=i[R],w=p.target.uuid;w in o&&(o[w].dispose(),delete o[w])}}}const vl={[fS]:OS,[vS]:HS,[zS]:PS,[Fs]:XS,[OS]:fS,[HS]:vS,[PS]:zS,[XS]:Fs};function zl(E,A){function t(){let tA=!1;const ZA=new Zt;let UA=null;const DA=new Zt(0,0,0,0);return{setMask:function(yA){UA!==yA&&!tA&&(E.colorMask(yA,yA,yA,yA),UA=yA)},setLocked:function(yA){tA=yA},setClear:function(yA,MA,qA,At,ct){ct===!0&&(yA*=At,MA*=At,qA*=At),ZA.set(yA,MA,qA,At),DA.equals(ZA)===!1&&(E.clearColor(yA,MA,qA,At),DA.copy(ZA))},reset:function(){tA=!1,UA=null,DA.set(-1,0,0,0)}}}function I(){let tA=!1,ZA=!1,UA=null,DA=null,yA=null;return{setReversed:function(MA){if(ZA!==MA){const qA=A.get("EXT_clip_control");MA?qA.clipControlEXT(qA.LOWER_LEFT_EXT,qA.ZERO_TO_ONE_EXT):qA.clipControlEXT(qA.LOWER_LEFT_EXT,qA.NEGATIVE_ONE_TO_ONE_EXT),ZA=MA;const At=yA;yA=null,this.setClear(At)}},getReversed:function(){return ZA},setTest:function(MA){MA?d(E.DEPTH_TEST):f(E.DEPTH_TEST)},setMask:function(MA){UA!==MA&&!tA&&(E.depthMask(MA),UA=MA)},setFunc:function(MA){if(ZA&&(MA=vl[MA]),DA!==MA){switch(MA){case fS:E.depthFunc(E.NEVER);break;case OS:E.depthFunc(E.ALWAYS);break;case vS:E.depthFunc(E.LESS);break;case Fs:E.depthFunc(E.LEQUAL);break;case zS:E.depthFunc(E.EQUAL);break;case XS:E.depthFunc(E.GEQUAL);break;case HS:E.depthFunc(E.GREATER);break;case PS:E.depthFunc(E.NOTEQUAL);break;default:E.depthFunc(E.LEQUAL)}DA=MA}},setLocked:function(MA){tA=MA},setClear:function(MA){yA!==MA&&(ZA&&(MA=1-MA),E.clearDepth(MA),yA=MA)},reset:function(){tA=!1,UA=null,DA=null,yA=null,ZA=!1}}}function C(){let tA=!1,ZA=null,UA=null,DA=null,yA=null,MA=null,qA=null,At=null,ct=null;return{setTest:function(kt){tA||(kt?d(E.STENCIL_TEST):f(E.STENCIL_TEST))},setMask:function(kt){ZA!==kt&&!tA&&(E.stencilMask(kt),ZA=kt)},setFunc:function(kt,rI,gI){(UA!==kt||DA!==rI||yA!==gI)&&(E.stencilFunc(kt,rI,gI),UA=kt,DA=rI,yA=gI)},setOp:function(kt,rI,gI){(MA!==kt||qA!==rI||At!==gI)&&(E.stencilOp(kt,rI,gI),MA=kt,qA=rI,At=gI)},setLocked:function(kt){tA=kt},setClear:function(kt){ct!==kt&&(E.clearStencil(kt),ct=kt)},reset:function(){tA=!1,ZA=null,UA=null,DA=null,yA=null,MA=null,qA=null,At=null,ct=null}}}const s=new t,g=new I,Q=new C,S=new WeakMap,i=new WeakMap;let B={},e={},a=new WeakMap,k=[],J=null,r=!1,G=null,h=null,Y=null,n=null,l=null,m=null,p=null,M=new uA(0,0,0),R=0,o=!1,w=null,U=null,b=null,Z=null,K=null;const F=E.getParameter(E.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,V=0;const O=E.getParameter(E.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=V>=2);let x=null,j={};const W=E.getParameter(E.SCISSOR_BOX),c=E.getParameter(E.VIEWPORT),u=new Zt().fromArray(W),q=new Zt().fromArray(c);function N(tA,ZA,UA,DA){const yA=new Uint8Array(4),MA=E.createTexture();E.bindTexture(tA,MA),E.texParameteri(tA,E.TEXTURE_MIN_FILTER,E.NEAREST),E.texParameteri(tA,E.TEXTURE_MAG_FILTER,E.NEAREST);for(let qA=0;qA<UA;qA++)tA===E.TEXTURE_3D||tA===E.TEXTURE_2D_ARRAY?E.texImage3D(ZA,0,E.RGBA,1,1,DA,0,E.RGBA,E.UNSIGNED_BYTE,yA):E.texImage2D(ZA+qA,0,E.RGBA,1,1,0,E.RGBA,E.UNSIGNED_BYTE,yA);return MA}const y={};y[E.TEXTURE_2D]=N(E.TEXTURE_2D,E.TEXTURE_2D,1),y[E.TEXTURE_CUBE_MAP]=N(E.TEXTURE_CUBE_MAP,E.TEXTURE_CUBE_MAP_POSITIVE_X,6),y[E.TEXTURE_2D_ARRAY]=N(E.TEXTURE_2D_ARRAY,E.TEXTURE_2D_ARRAY,1,1),y[E.TEXTURE_3D]=N(E.TEXTURE_3D,E.TEXTURE_3D,1,1),s.setClear(0,0,0,1),g.setClear(1),Q.setClear(0),d(E.DEPTH_TEST),g.setFunc(Fs),iA(!1),gA(dk),d(E.CULL_FACE),EA($C);function d(tA){B[tA]!==!0&&(E.enable(tA),B[tA]=!0)}function f(tA){B[tA]!==!1&&(E.disable(tA),B[tA]=!1)}function P(tA,ZA){return e[tA]!==ZA?(E.bindFramebuffer(tA,ZA),e[tA]=ZA,tA===E.DRAW_FRAMEBUFFER&&(e[E.FRAMEBUFFER]=ZA),tA===E.FRAMEBUFFER&&(e[E.DRAW_FRAMEBUFFER]=ZA),!0):!1}function _(tA,ZA){let UA=k,DA=!1;if(tA){UA=a.get(ZA),UA===void 0&&(UA=[],a.set(ZA,UA));const yA=tA.textures;if(UA.length!==yA.length||UA[0]!==E.COLOR_ATTACHMENT0){for(let MA=0,qA=yA.length;MA<qA;MA++)UA[MA]=E.COLOR_ATTACHMENT0+MA;UA.length=yA.length,DA=!0}}else UA[0]!==E.BACK&&(UA[0]=E.BACK,DA=!0);DA&&E.drawBuffers(UA)}function IA(tA){return J!==tA?(E.useProgram(tA),J=tA,!0):!1}const rA={[xE]:E.FUNC_ADD,[kJ]:E.FUNC_SUBTRACT,[eJ]:E.FUNC_REVERSE_SUBTRACT};rA[aJ]=E.MIN,rA[hJ]=E.MAX;const T={[JJ]:E.ZERO,[GJ]:E.ONE,[rJ]:E.SRC_COLOR,[VS]:E.SRC_ALPHA,[wJ]:E.SRC_ALPHA_SATURATE,[lJ]:E.DST_COLOR,[oJ]:E.DST_ALPHA,[nJ]:E.ONE_MINUS_SRC_COLOR,[qS]:E.ONE_MINUS_SRC_ALPHA,[MJ]:E.ONE_MINUS_DST_COLOR,[YJ]:E.ONE_MINUS_DST_ALPHA,[pJ]:E.CONSTANT_COLOR,[RJ]:E.ONE_MINUS_CONSTANT_COLOR,[mJ]:E.CONSTANT_ALPHA,[cJ]:E.ONE_MINUS_CONSTANT_ALPHA};function EA(tA,ZA,UA,DA,yA,MA,qA,At,ct,kt){if(tA===$C){r===!0&&(f(E.BLEND),r=!1);return}if(r===!1&&(d(E.BLEND),r=!0),tA!==BJ){if(tA!==G||kt!==o){if((h!==xE||l!==xE)&&(E.blendEquation(E.FUNC_ADD),h=xE,l=xE),kt)switch(tA){case ds:E.blendFuncSeparate(E.ONE,E.ONE_MINUS_SRC_ALPHA,E.ONE,E.ONE_MINUS_SRC_ALPHA);break;case AC:E.blendFunc(E.ONE,E.ONE);break;case Lk:E.blendFuncSeparate(E.ZERO,E.ONE_MINUS_SRC_COLOR,E.ZERO,E.ONE);break;case Dk:E.blendFuncSeparate(E.DST_COLOR,E.ONE_MINUS_SRC_ALPHA,E.ZERO,E.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",tA);break}else switch(tA){case ds:E.blendFuncSeparate(E.SRC_ALPHA,E.ONE_MINUS_SRC_ALPHA,E.ONE,E.ONE_MINUS_SRC_ALPHA);break;case AC:E.blendFuncSeparate(E.SRC_ALPHA,E.ONE,E.ONE,E.ONE);break;case Lk:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dk:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",tA);break}Y=null,n=null,m=null,p=null,M.set(0,0,0),R=0,G=tA,o=kt}return}yA=yA||ZA,MA=MA||UA,qA=qA||DA,(ZA!==h||yA!==l)&&(E.blendEquationSeparate(rA[ZA],rA[yA]),h=ZA,l=yA),(UA!==Y||DA!==n||MA!==m||qA!==p)&&(E.blendFuncSeparate(T[UA],T[DA],T[MA],T[qA]),Y=UA,n=DA,m=MA,p=qA),(At.equals(M)===!1||ct!==R)&&(E.blendColor(At.r,At.g,At.b,ct),M.copy(At),R=ct),G=tA,o=!1}function SA(tA,ZA){tA.side===Bt?f(E.CULL_FACE):d(E.CULL_FACE);let UA=tA.side===pI;ZA&&(UA=!UA),iA(UA),tA.blending===ds&&tA.transparent===!1?EA($C):EA(tA.blending,tA.blendEquation,tA.blendSrc,tA.blendDst,tA.blendEquationAlpha,tA.blendSrcAlpha,tA.blendDstAlpha,tA.blendColor,tA.blendAlpha,tA.premultipliedAlpha),g.setFunc(tA.depthFunc),g.setTest(tA.depthTest),g.setMask(tA.depthWrite),s.setMask(tA.colorWrite);const DA=tA.stencilWrite;Q.setTest(DA),DA&&(Q.setMask(tA.stencilWriteMask),Q.setFunc(tA.stencilFunc,tA.stencilRef,tA.stencilFuncMask),Q.setOp(tA.stencilFail,tA.stencilZFail,tA.stencilZPass)),hA(tA.polygonOffset,tA.polygonOffsetFactor,tA.polygonOffsetUnits),tA.alphaToCoverage===!0?d(E.SAMPLE_ALPHA_TO_COVERAGE):f(E.SAMPLE_ALPHA_TO_COVERAGE)}function iA(tA){w!==tA&&(tA?E.frontFace(E.CW):E.frontFace(E.CCW),w=tA)}function gA(tA){tA!==iJ?(d(E.CULL_FACE),tA!==U&&(tA===dk?E.cullFace(E.BACK):tA===SJ?E.cullFace(E.FRONT):E.cullFace(E.FRONT_AND_BACK))):f(E.CULL_FACE),U=tA}function aA(tA){tA!==b&&(L&&E.lineWidth(tA),b=tA)}function hA(tA,ZA,UA){tA?(d(E.POLYGON_OFFSET_FILL),(Z!==ZA||K!==UA)&&(E.polygonOffset(ZA,UA),Z=ZA,K=UA)):f(E.POLYGON_OFFSET_FILL)}function GA(tA){tA?d(E.SCISSOR_TEST):f(E.SCISSOR_TEST)}function bA(tA){tA===void 0&&(tA=E.TEXTURE0+F-1),x!==tA&&(E.activeTexture(tA),x=tA)}function WA(tA,ZA,UA){UA===void 0&&(x===null?UA=E.TEXTURE0+F-1:UA=x);let DA=j[UA];DA===void 0&&(DA={type:void 0,texture:void 0},j[UA]=DA),(DA.type!==tA||DA.texture!==ZA)&&(x!==UA&&(E.activeTexture(UA),x=UA),E.bindTexture(tA,ZA||y[tA]),DA.type=tA,DA.texture=ZA)}function z(){const tA=j[x];tA!==void 0&&tA.type!==void 0&&(E.bindTexture(tA.type,null),tA.type=void 0,tA.texture=void 0)}function D(){try{E.compressedTexImage2D(...arguments)}catch(tA){console.error("THREE.WebGLState:",tA)}}function CA(){try{E.compressedTexImage3D(...arguments)}catch(tA){console.error("THREE.WebGLState:",tA)}}function eA(){try{E.texSubImage2D(...arguments)}catch(tA){console.error("THREE.WebGLState:",tA)}}function $(){try{E.texSubImage3D(...arguments)}catch(tA){console.error("THREE.WebGLState:",tA)}}function H(){try{E.compressedTexSubImage2D(...arguments)}catch(tA){console.error("THREE.WebGLState:",tA)}}function QA(){try{E.compressedTexSubImage3D(...arguments)}catch(tA){console.error("THREE.WebGLState:",tA)}}function sA(){try{E.texStorage2D(...arguments)}catch(tA){console.error("THREE.WebGLState:",tA)}}function nA(){try{E.texStorage3D(...arguments)}catch(tA){console.error("THREE.WebGLState:",tA)}}function wA(){try{E.texImage2D(...arguments)}catch(tA){console.error("THREE.WebGLState:",tA)}}function AA(){try{E.texImage3D(...arguments)}catch(tA){console.error("THREE.WebGLState:",tA)}}function JA(tA){u.equals(tA)===!1&&(E.scissor(tA.x,tA.y,tA.z,tA.w),u.copy(tA))}function cA(tA){q.equals(tA)===!1&&(E.viewport(tA.x,tA.y,tA.z,tA.w),q.copy(tA))}function RA(tA,ZA){let UA=i.get(ZA);UA===void 0&&(UA=new WeakMap,i.set(ZA,UA));let DA=UA.get(tA);DA===void 0&&(DA=E.getUniformBlockIndex(ZA,tA.name),UA.set(tA,DA))}function mA(tA,ZA){const DA=i.get(ZA).get(tA);S.get(ZA)!==DA&&(E.uniformBlockBinding(ZA,DA,tA.__bindingPointIndex),S.set(ZA,DA))}function dA(){E.disable(E.BLEND),E.disable(E.CULL_FACE),E.disable(E.DEPTH_TEST),E.disable(E.POLYGON_OFFSET_FILL),E.disable(E.SCISSOR_TEST),E.disable(E.STENCIL_TEST),E.disable(E.SAMPLE_ALPHA_TO_COVERAGE),E.blendEquation(E.FUNC_ADD),E.blendFunc(E.ONE,E.ZERO),E.blendFuncSeparate(E.ONE,E.ZERO,E.ONE,E.ZERO),E.blendColor(0,0,0,0),E.colorMask(!0,!0,!0,!0),E.clearColor(0,0,0,0),E.depthMask(!0),E.depthFunc(E.LESS),g.setReversed(!1),E.clearDepth(1),E.stencilMask(4294967295),E.stencilFunc(E.ALWAYS,0,4294967295),E.stencilOp(E.KEEP,E.KEEP,E.KEEP),E.clearStencil(0),E.cullFace(E.BACK),E.frontFace(E.CCW),E.polygonOffset(0,0),E.activeTexture(E.TEXTURE0),E.bindFramebuffer(E.FRAMEBUFFER,null),E.bindFramebuffer(E.DRAW_FRAMEBUFFER,null),E.bindFramebuffer(E.READ_FRAMEBUFFER,null),E.useProgram(null),E.lineWidth(1),E.scissor(0,0,E.canvas.width,E.canvas.height),E.viewport(0,0,E.canvas.width,E.canvas.height),B={},x=null,j={},e={},a=new WeakMap,k=[],J=null,r=!1,G=null,h=null,Y=null,n=null,l=null,m=null,p=null,M=new uA(0,0,0),R=0,o=!1,w=null,U=null,b=null,Z=null,K=null,u.set(0,0,E.canvas.width,E.canvas.height),q.set(0,0,E.canvas.width,E.canvas.height),s.reset(),g.reset(),Q.reset()}return{buffers:{color:s,depth:g,stencil:Q},enable:d,disable:f,bindFramebuffer:P,drawBuffers:_,useProgram:IA,setBlending:EA,setMaterial:SA,setFlipSided:iA,setCullFace:gA,setLineWidth:aA,setPolygonOffset:hA,setScissorTest:GA,activeTexture:bA,bindTexture:WA,unbindTexture:z,compressedTexImage2D:D,compressedTexImage3D:CA,texImage2D:wA,texImage3D:AA,updateUBOMapping:RA,uniformBlockBinding:mA,texStorage2D:sA,texStorage3D:nA,texSubImage2D:eA,texSubImage3D:$,compressedTexSubImage2D:H,compressedTexSubImage3D:QA,scissor:JA,viewport:cA,reset:dA}}function Xl(E,A,t,I,C,s,g){const Q=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,S=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),i=new pA,B=new WeakMap;let e;const a=new WeakMap;let k=!1;try{k=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function J(z,D){return k?new OffscreenCanvas(z,D):Xg("canvas")}function r(z,D,CA){let eA=1;const $=WA(z);if(($.width>CA||$.height>CA)&&(eA=CA/Math.max($.width,$.height)),eA<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const H=Math.floor(eA*$.width),QA=Math.floor(eA*$.height);e===void 0&&(e=J(H,QA));const sA=D?J(H,QA):e;return sA.width=H,sA.height=QA,sA.getContext("2d").drawImage(z,0,0,H,QA),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+H+"x"+QA+")."),sA}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),z;return z}function G(z){return z.generateMipmaps}function h(z){E.generateMipmap(z)}function Y(z){return z.isWebGLCubeRenderTarget?E.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?E.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?E.TEXTURE_2D_ARRAY:E.TEXTURE_2D}function n(z,D,CA,eA,$=!1){if(z!==null){if(E[z]!==void 0)return E[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let H=D;if(D===E.RED&&(CA===E.FLOAT&&(H=E.R32F),CA===E.HALF_FLOAT&&(H=E.R16F),CA===E.UNSIGNED_BYTE&&(H=E.R8)),D===E.RED_INTEGER&&(CA===E.UNSIGNED_BYTE&&(H=E.R8UI),CA===E.UNSIGNED_SHORT&&(H=E.R16UI),CA===E.UNSIGNED_INT&&(H=E.R32UI),CA===E.BYTE&&(H=E.R8I),CA===E.SHORT&&(H=E.R16I),CA===E.INT&&(H=E.R32I)),D===E.RG&&(CA===E.FLOAT&&(H=E.RG32F),CA===E.HALF_FLOAT&&(H=E.RG16F),CA===E.UNSIGNED_BYTE&&(H=E.RG8)),D===E.RG_INTEGER&&(CA===E.UNSIGNED_BYTE&&(H=E.RG8UI),CA===E.UNSIGNED_SHORT&&(H=E.RG16UI),CA===E.UNSIGNED_INT&&(H=E.RG32UI),CA===E.BYTE&&(H=E.RG8I),CA===E.SHORT&&(H=E.RG16I),CA===E.INT&&(H=E.RG32I)),D===E.RGB_INTEGER&&(CA===E.UNSIGNED_BYTE&&(H=E.RGB8UI),CA===E.UNSIGNED_SHORT&&(H=E.RGB16UI),CA===E.UNSIGNED_INT&&(H=E.RGB32UI),CA===E.BYTE&&(H=E.RGB8I),CA===E.SHORT&&(H=E.RGB16I),CA===E.INT&&(H=E.RGB32I)),D===E.RGBA_INTEGER&&(CA===E.UNSIGNED_BYTE&&(H=E.RGBA8UI),CA===E.UNSIGNED_SHORT&&(H=E.RGBA16UI),CA===E.UNSIGNED_INT&&(H=E.RGBA32UI),CA===E.BYTE&&(H=E.RGBA8I),CA===E.SHORT&&(H=E.RGBA16I),CA===E.INT&&(H=E.RGBA32I)),D===E.RGB&&(CA===E.UNSIGNED_INT_5_9_9_9_REV&&(H=E.RGB9_E5),CA===E.UNSIGNED_INT_10F_11F_11F_REV&&(H=E.R11F_G11F_B10F)),D===E.RGBA){const QA=$?Ji:nt.getTransfer(eA);CA===E.FLOAT&&(H=E.RGBA32F),CA===E.HALF_FLOAT&&(H=E.RGBA16F),CA===E.UNSIGNED_BYTE&&(H=QA===pt?E.SRGB8_ALPHA8:E.RGBA8),CA===E.UNSIGNED_SHORT_4_4_4_4&&(H=E.RGBA4),CA===E.UNSIGNED_SHORT_5_5_5_1&&(H=E.RGB5_A1)}return(H===E.R16F||H===E.R32F||H===E.RG16F||H===E.RG32F||H===E.RGBA16F||H===E.RGBA32F)&&A.get("EXT_color_buffer_float"),H}function l(z,D){let CA;return z?D===null||D===PE||D===fg?CA=E.DEPTH24_STENCIL8:D===LI?CA=E.DEPTH32F_STENCIL8:D===qg&&(CA=E.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===PE||D===fg?CA=E.DEPTH_COMPONENT24:D===LI?CA=E.DEPTH_COMPONENT32F:D===qg&&(CA=E.DEPTH_COMPONENT16),CA}function m(z,D){return G(z)===!0||z.isFramebufferTexture&&z.minFilter!==DI&&z.minFilter!==Vt?Math.log2(Math.max(D.width,D.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?D.mipmaps.length:1}function p(z){const D=z.target;D.removeEventListener("dispose",p),R(D),D.isVideoTexture&&B.delete(D)}function M(z){const D=z.target;D.removeEventListener("dispose",M),w(D)}function R(z){const D=I.get(z);if(D.__webglInit===void 0)return;const CA=z.source,eA=a.get(CA);if(eA){const $=eA[D.__cacheKey];$.usedTimes--,$.usedTimes===0&&o(z),Object.keys(eA).length===0&&a.delete(CA)}I.remove(z)}function o(z){const D=I.get(z);E.deleteTexture(D.__webglTexture);const CA=z.source,eA=a.get(CA);delete eA[D.__cacheKey],g.memory.textures--}function w(z){const D=I.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),I.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let eA=0;eA<6;eA++){if(Array.isArray(D.__webglFramebuffer[eA]))for(let $=0;$<D.__webglFramebuffer[eA].length;$++)E.deleteFramebuffer(D.__webglFramebuffer[eA][$]);else E.deleteFramebuffer(D.__webglFramebuffer[eA]);D.__webglDepthbuffer&&E.deleteRenderbuffer(D.__webglDepthbuffer[eA])}else{if(Array.isArray(D.__webglFramebuffer))for(let eA=0;eA<D.__webglFramebuffer.length;eA++)E.deleteFramebuffer(D.__webglFramebuffer[eA]);else E.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&E.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&E.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let eA=0;eA<D.__webglColorRenderbuffer.length;eA++)D.__webglColorRenderbuffer[eA]&&E.deleteRenderbuffer(D.__webglColorRenderbuffer[eA]);D.__webglDepthRenderbuffer&&E.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const CA=z.textures;for(let eA=0,$=CA.length;eA<$;eA++){const H=I.get(CA[eA]);H.__webglTexture&&(E.deleteTexture(H.__webglTexture),g.memory.textures--),I.remove(CA[eA])}I.remove(z)}let U=0;function b(){U=0}function Z(){const z=U;return z>=C.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+C.maxTextures),U+=1,z}function K(z){const D=[];return D.push(z.wrapS),D.push(z.wrapT),D.push(z.wrapR||0),D.push(z.magFilter),D.push(z.minFilter),D.push(z.anisotropy),D.push(z.internalFormat),D.push(z.format),D.push(z.type),D.push(z.generateMipmaps),D.push(z.premultiplyAlpha),D.push(z.flipY),D.push(z.unpackAlignment),D.push(z.colorSpace),D.join()}function F(z,D){const CA=I.get(z);if(z.isVideoTexture&&GA(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&CA.__version!==z.version){const eA=z.image;if(eA===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(eA.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{y(CA,z,D);return}}else z.isExternalTexture&&(CA.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(E.TEXTURE_2D,CA.__webglTexture,E.TEXTURE0+D)}function L(z,D){const CA=I.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&CA.__version!==z.version){y(CA,z,D);return}t.bindTexture(E.TEXTURE_2D_ARRAY,CA.__webglTexture,E.TEXTURE0+D)}function V(z,D){const CA=I.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&CA.__version!==z.version){y(CA,z,D);return}t.bindTexture(E.TEXTURE_3D,CA.__webglTexture,E.TEXTURE0+D)}function O(z,D){const CA=I.get(z);if(z.version>0&&CA.__version!==z.version){d(CA,z,D);return}t.bindTexture(E.TEXTURE_CUBE_MAP,CA.__webglTexture,E.TEXTURE0+D)}const x={[RI]:E.REPEAT,[qE]:E.CLAMP_TO_EDGE,[$S]:E.MIRRORED_REPEAT},j={[DI]:E.NEAREST,[ZJ]:E.NEAREST_MIPMAP_NEAREST,[nQ]:E.NEAREST_MIPMAP_LINEAR,[Vt]:E.LINEAR,[vi]:E.LINEAR_MIPMAP_NEAREST,[CI]:E.LINEAR_MIPMAP_LINEAR},W={[KJ]:E.NEVER,[jJ]:E.ALWAYS,[NJ]:E.LESS,[Na]:E.LEQUAL,[dJ]:E.EQUAL,[FJ]:E.GEQUAL,[LJ]:E.GREATER,[DJ]:E.NOTEQUAL};function c(z,D){if(D.type===LI&&A.has("OES_texture_float_linear")===!1&&(D.magFilter===Vt||D.magFilter===vi||D.magFilter===nQ||D.magFilter===CI||D.minFilter===Vt||D.minFilter===vi||D.minFilter===nQ||D.minFilter===CI)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),E.texParameteri(z,E.TEXTURE_WRAP_S,x[D.wrapS]),E.texParameteri(z,E.TEXTURE_WRAP_T,x[D.wrapT]),(z===E.TEXTURE_3D||z===E.TEXTURE_2D_ARRAY)&&E.texParameteri(z,E.TEXTURE_WRAP_R,x[D.wrapR]),E.texParameteri(z,E.TEXTURE_MAG_FILTER,j[D.magFilter]),E.texParameteri(z,E.TEXTURE_MIN_FILTER,j[D.minFilter]),D.compareFunction&&(E.texParameteri(z,E.TEXTURE_COMPARE_MODE,E.COMPARE_REF_TO_TEXTURE),E.texParameteri(z,E.TEXTURE_COMPARE_FUNC,W[D.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===DI||D.minFilter!==nQ&&D.minFilter!==CI||D.type===LI&&A.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||I.get(D).__currentAnisotropy){const CA=A.get("EXT_texture_filter_anisotropic");E.texParameterf(z,CA.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,C.getMaxAnisotropy())),I.get(D).__currentAnisotropy=D.anisotropy}}}function u(z,D){let CA=!1;z.__webglInit===void 0&&(z.__webglInit=!0,D.addEventListener("dispose",p));const eA=D.source;let $=a.get(eA);$===void 0&&($={},a.set(eA,$));const H=K(D);if(H!==z.__cacheKey){$[H]===void 0&&($[H]={texture:E.createTexture(),usedTimes:0},g.memory.textures++,CA=!0),$[H].usedTimes++;const QA=$[z.__cacheKey];QA!==void 0&&($[z.__cacheKey].usedTimes--,QA.usedTimes===0&&o(D)),z.__cacheKey=H,z.__webglTexture=$[H].texture}return CA}function q(z,D,CA){return Math.floor(Math.floor(z/CA)/D)}function N(z,D,CA,eA){const H=z.updateRanges;if(H.length===0)t.texSubImage2D(E.TEXTURE_2D,0,0,0,D.width,D.height,CA,eA,D.data);else{H.sort((AA,JA)=>AA.start-JA.start);let QA=0;for(let AA=1;AA<H.length;AA++){const JA=H[QA],cA=H[AA],RA=JA.start+JA.count,mA=q(cA.start,D.width,4),dA=q(JA.start,D.width,4);cA.start<=RA+1&&mA===dA&&q(cA.start+cA.count-1,D.width,4)===mA?JA.count=Math.max(JA.count,cA.start+cA.count-JA.start):(++QA,H[QA]=cA)}H.length=QA+1;const sA=E.getParameter(E.UNPACK_ROW_LENGTH),nA=E.getParameter(E.UNPACK_SKIP_PIXELS),wA=E.getParameter(E.UNPACK_SKIP_ROWS);E.pixelStorei(E.UNPACK_ROW_LENGTH,D.width);for(let AA=0,JA=H.length;AA<JA;AA++){const cA=H[AA],RA=Math.floor(cA.start/4),mA=Math.ceil(cA.count/4),dA=RA%D.width,tA=Math.floor(RA/D.width),ZA=mA,UA=1;E.pixelStorei(E.UNPACK_SKIP_PIXELS,dA),E.pixelStorei(E.UNPACK_SKIP_ROWS,tA),t.texSubImage2D(E.TEXTURE_2D,0,dA,tA,ZA,UA,CA,eA,D.data)}z.clearUpdateRanges(),E.pixelStorei(E.UNPACK_ROW_LENGTH,sA),E.pixelStorei(E.UNPACK_SKIP_PIXELS,nA),E.pixelStorei(E.UNPACK_SKIP_ROWS,wA)}}function y(z,D,CA){let eA=E.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(eA=E.TEXTURE_2D_ARRAY),D.isData3DTexture&&(eA=E.TEXTURE_3D);const $=u(z,D),H=D.source;t.bindTexture(eA,z.__webglTexture,E.TEXTURE0+CA);const QA=I.get(H);if(H.version!==QA.__version||$===!0){t.activeTexture(E.TEXTURE0+CA);const sA=nt.getPrimaries(nt.workingColorSpace),nA=D.colorSpace===nE?null:nt.getPrimaries(D.colorSpace),wA=D.colorSpace===nE||sA===nA?E.NONE:E.BROWSER_DEFAULT_WEBGL;E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,D.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,D.unpackAlignment),E.pixelStorei(E.UNPACK_COLORSPACE_CONVERSION_WEBGL,wA);let AA=r(D.image,!1,C.maxTextureSize);AA=bA(D,AA);const JA=s.convert(D.format,D.colorSpace),cA=s.convert(D.type);let RA=n(D.internalFormat,JA,cA,D.colorSpace,D.isVideoTexture);c(eA,D);let mA;const dA=D.mipmaps,tA=D.isVideoTexture!==!0,ZA=QA.__version===void 0||$===!0,UA=H.dataReady,DA=m(D,AA);if(D.isDepthTexture)RA=l(D.format===vg,D.type),ZA&&(tA?t.texStorage2D(E.TEXTURE_2D,1,RA,AA.width,AA.height):t.texImage2D(E.TEXTURE_2D,0,RA,AA.width,AA.height,0,JA,cA,null));else if(D.isDataTexture)if(dA.length>0){tA&&ZA&&t.texStorage2D(E.TEXTURE_2D,DA,RA,dA[0].width,dA[0].height);for(let yA=0,MA=dA.length;yA<MA;yA++)mA=dA[yA],tA?UA&&t.texSubImage2D(E.TEXTURE_2D,yA,0,0,mA.width,mA.height,JA,cA,mA.data):t.texImage2D(E.TEXTURE_2D,yA,RA,mA.width,mA.height,0,JA,cA,mA.data);D.generateMipmaps=!1}else tA?(ZA&&t.texStorage2D(E.TEXTURE_2D,DA,RA,AA.width,AA.height),UA&&N(D,AA,JA,cA)):t.texImage2D(E.TEXTURE_2D,0,RA,AA.width,AA.height,0,JA,cA,AA.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){tA&&ZA&&t.texStorage3D(E.TEXTURE_2D_ARRAY,DA,RA,dA[0].width,dA[0].height,AA.depth);for(let yA=0,MA=dA.length;yA<MA;yA++)if(mA=dA[yA],D.format!==ZI)if(JA!==null)if(tA){if(UA)if(D.layerUpdates.size>0){const qA=Re(mA.width,mA.height,D.format,D.type);for(const At of D.layerUpdates){const ct=mA.data.subarray(At*qA/mA.data.BYTES_PER_ELEMENT,(At+1)*qA/mA.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(E.TEXTURE_2D_ARRAY,yA,0,0,At,mA.width,mA.height,1,JA,ct)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(E.TEXTURE_2D_ARRAY,yA,0,0,0,mA.width,mA.height,AA.depth,JA,mA.data)}else t.compressedTexImage3D(E.TEXTURE_2D_ARRAY,yA,RA,mA.width,mA.height,AA.depth,0,mA.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tA?UA&&t.texSubImage3D(E.TEXTURE_2D_ARRAY,yA,0,0,0,mA.width,mA.height,AA.depth,JA,cA,mA.data):t.texImage3D(E.TEXTURE_2D_ARRAY,yA,RA,mA.width,mA.height,AA.depth,0,JA,cA,mA.data)}else{tA&&ZA&&t.texStorage2D(E.TEXTURE_2D,DA,RA,dA[0].width,dA[0].height);for(let yA=0,MA=dA.length;yA<MA;yA++)mA=dA[yA],D.format!==ZI?JA!==null?tA?UA&&t.compressedTexSubImage2D(E.TEXTURE_2D,yA,0,0,mA.width,mA.height,JA,mA.data):t.compressedTexImage2D(E.TEXTURE_2D,yA,RA,mA.width,mA.height,0,mA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tA?UA&&t.texSubImage2D(E.TEXTURE_2D,yA,0,0,mA.width,mA.height,JA,cA,mA.data):t.texImage2D(E.TEXTURE_2D,yA,RA,mA.width,mA.height,0,JA,cA,mA.data)}else if(D.isDataArrayTexture)if(tA){if(ZA&&t.texStorage3D(E.TEXTURE_2D_ARRAY,DA,RA,AA.width,AA.height,AA.depth),UA)if(D.layerUpdates.size>0){const yA=Re(AA.width,AA.height,D.format,D.type);for(const MA of D.layerUpdates){const qA=AA.data.subarray(MA*yA/AA.data.BYTES_PER_ELEMENT,(MA+1)*yA/AA.data.BYTES_PER_ELEMENT);t.texSubImage3D(E.TEXTURE_2D_ARRAY,0,0,0,MA,AA.width,AA.height,1,JA,cA,qA)}D.clearLayerUpdates()}else t.texSubImage3D(E.TEXTURE_2D_ARRAY,0,0,0,0,AA.width,AA.height,AA.depth,JA,cA,AA.data)}else t.texImage3D(E.TEXTURE_2D_ARRAY,0,RA,AA.width,AA.height,AA.depth,0,JA,cA,AA.data);else if(D.isData3DTexture)tA?(ZA&&t.texStorage3D(E.TEXTURE_3D,DA,RA,AA.width,AA.height,AA.depth),UA&&t.texSubImage3D(E.TEXTURE_3D,0,0,0,0,AA.width,AA.height,AA.depth,JA,cA,AA.data)):t.texImage3D(E.TEXTURE_3D,0,RA,AA.width,AA.height,AA.depth,0,JA,cA,AA.data);else if(D.isFramebufferTexture){if(ZA)if(tA)t.texStorage2D(E.TEXTURE_2D,DA,RA,AA.width,AA.height);else{let yA=AA.width,MA=AA.height;for(let qA=0;qA<DA;qA++)t.texImage2D(E.TEXTURE_2D,qA,RA,yA,MA,0,JA,cA,null),yA>>=1,MA>>=1}}else if(dA.length>0){if(tA&&ZA){const yA=WA(dA[0]);t.texStorage2D(E.TEXTURE_2D,DA,RA,yA.width,yA.height)}for(let yA=0,MA=dA.length;yA<MA;yA++)mA=dA[yA],tA?UA&&t.texSubImage2D(E.TEXTURE_2D,yA,0,0,JA,cA,mA):t.texImage2D(E.TEXTURE_2D,yA,RA,JA,cA,mA);D.generateMipmaps=!1}else if(tA){if(ZA){const yA=WA(AA);t.texStorage2D(E.TEXTURE_2D,DA,RA,yA.width,yA.height)}UA&&t.texSubImage2D(E.TEXTURE_2D,0,0,0,JA,cA,AA)}else t.texImage2D(E.TEXTURE_2D,0,RA,JA,cA,AA);G(D)&&h(eA),QA.__version=H.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function d(z,D,CA){if(D.image.length!==6)return;const eA=u(z,D),$=D.source;t.bindTexture(E.TEXTURE_CUBE_MAP,z.__webglTexture,E.TEXTURE0+CA);const H=I.get($);if($.version!==H.__version||eA===!0){t.activeTexture(E.TEXTURE0+CA);const QA=nt.getPrimaries(nt.workingColorSpace),sA=D.colorSpace===nE?null:nt.getPrimaries(D.colorSpace),nA=D.colorSpace===nE||QA===sA?E.NONE:E.BROWSER_DEFAULT_WEBGL;E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,D.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,D.unpackAlignment),E.pixelStorei(E.UNPACK_COLORSPACE_CONVERSION_WEBGL,nA);const wA=D.isCompressedTexture||D.image[0].isCompressedTexture,AA=D.image[0]&&D.image[0].isDataTexture,JA=[];for(let MA=0;MA<6;MA++)!wA&&!AA?JA[MA]=r(D.image[MA],!0,C.maxCubemapSize):JA[MA]=AA?D.image[MA].image:D.image[MA],JA[MA]=bA(D,JA[MA]);const cA=JA[0],RA=s.convert(D.format,D.colorSpace),mA=s.convert(D.type),dA=n(D.internalFormat,RA,mA,D.colorSpace),tA=D.isVideoTexture!==!0,ZA=H.__version===void 0||eA===!0,UA=$.dataReady;let DA=m(D,cA);c(E.TEXTURE_CUBE_MAP,D);let yA;if(wA){tA&&ZA&&t.texStorage2D(E.TEXTURE_CUBE_MAP,DA,dA,cA.width,cA.height);for(let MA=0;MA<6;MA++){yA=JA[MA].mipmaps;for(let qA=0;qA<yA.length;qA++){const At=yA[qA];D.format!==ZI?RA!==null?tA?UA&&t.compressedTexSubImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,qA,0,0,At.width,At.height,RA,At.data):t.compressedTexImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,qA,dA,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tA?UA&&t.texSubImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,qA,0,0,At.width,At.height,RA,mA,At.data):t.texImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,qA,dA,At.width,At.height,0,RA,mA,At.data)}}}else{if(yA=D.mipmaps,tA&&ZA){yA.length>0&&DA++;const MA=WA(JA[0]);t.texStorage2D(E.TEXTURE_CUBE_MAP,DA,dA,MA.width,MA.height)}for(let MA=0;MA<6;MA++)if(AA){tA?UA&&t.texSubImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,0,0,0,JA[MA].width,JA[MA].height,RA,mA,JA[MA].data):t.texImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,0,dA,JA[MA].width,JA[MA].height,0,RA,mA,JA[MA].data);for(let qA=0;qA<yA.length;qA++){const ct=yA[qA].image[MA].image;tA?UA&&t.texSubImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,qA+1,0,0,ct.width,ct.height,RA,mA,ct.data):t.texImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,qA+1,dA,ct.width,ct.height,0,RA,mA,ct.data)}}else{tA?UA&&t.texSubImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,0,0,0,RA,mA,JA[MA]):t.texImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,0,dA,RA,mA,JA[MA]);for(let qA=0;qA<yA.length;qA++){const At=yA[qA];tA?UA&&t.texSubImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,qA+1,0,0,RA,mA,At.image[MA]):t.texImage2D(E.TEXTURE_CUBE_MAP_POSITIVE_X+MA,qA+1,dA,RA,mA,At.image[MA])}}}G(D)&&h(E.TEXTURE_CUBE_MAP),H.__version=$.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function f(z,D,CA,eA,$,H){const QA=s.convert(CA.format,CA.colorSpace),sA=s.convert(CA.type),nA=n(CA.internalFormat,QA,sA,CA.colorSpace),wA=I.get(D),AA=I.get(CA);if(AA.__renderTarget=D,!wA.__hasExternalTextures){const JA=Math.max(1,D.width>>H),cA=Math.max(1,D.height>>H);$===E.TEXTURE_3D||$===E.TEXTURE_2D_ARRAY?t.texImage3D($,H,nA,JA,cA,D.depth,0,QA,sA,null):t.texImage2D($,H,nA,JA,cA,0,QA,sA,null)}t.bindFramebuffer(E.FRAMEBUFFER,z),hA(D)?Q.framebufferTexture2DMultisampleEXT(E.FRAMEBUFFER,eA,$,AA.__webglTexture,0,aA(D)):($===E.TEXTURE_2D||$>=E.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=E.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&E.framebufferTexture2D(E.FRAMEBUFFER,eA,$,AA.__webglTexture,H),t.bindFramebuffer(E.FRAMEBUFFER,null)}function P(z,D,CA){if(E.bindRenderbuffer(E.RENDERBUFFER,z),D.depthBuffer){const eA=D.depthTexture,$=eA&&eA.isDepthTexture?eA.type:null,H=l(D.stencilBuffer,$),QA=D.stencilBuffer?E.DEPTH_STENCIL_ATTACHMENT:E.DEPTH_ATTACHMENT,sA=aA(D);hA(D)?Q.renderbufferStorageMultisampleEXT(E.RENDERBUFFER,sA,H,D.width,D.height):CA?E.renderbufferStorageMultisample(E.RENDERBUFFER,sA,H,D.width,D.height):E.renderbufferStorage(E.RENDERBUFFER,H,D.width,D.height),E.framebufferRenderbuffer(E.FRAMEBUFFER,QA,E.RENDERBUFFER,z)}else{const eA=D.textures;for(let $=0;$<eA.length;$++){const H=eA[$],QA=s.convert(H.format,H.colorSpace),sA=s.convert(H.type),nA=n(H.internalFormat,QA,sA,H.colorSpace),wA=aA(D);CA&&hA(D)===!1?E.renderbufferStorageMultisample(E.RENDERBUFFER,wA,nA,D.width,D.height):hA(D)?Q.renderbufferStorageMultisampleEXT(E.RENDERBUFFER,wA,nA,D.width,D.height):E.renderbufferStorage(E.RENDERBUFFER,nA,D.width,D.height)}}E.bindRenderbuffer(E.RENDERBUFFER,null)}function _(z,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(E.FRAMEBUFFER,z),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const eA=I.get(D.depthTexture);eA.__renderTarget=D,(!eA.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),F(D.depthTexture,0);const $=eA.__webglTexture,H=aA(D);if(D.depthTexture.format===Og)hA(D)?Q.framebufferTexture2DMultisampleEXT(E.FRAMEBUFFER,E.DEPTH_ATTACHMENT,E.TEXTURE_2D,$,0,H):E.framebufferTexture2D(E.FRAMEBUFFER,E.DEPTH_ATTACHMENT,E.TEXTURE_2D,$,0);else if(D.depthTexture.format===vg)hA(D)?Q.framebufferTexture2DMultisampleEXT(E.FRAMEBUFFER,E.DEPTH_STENCIL_ATTACHMENT,E.TEXTURE_2D,$,0,H):E.framebufferTexture2D(E.FRAMEBUFFER,E.DEPTH_STENCIL_ATTACHMENT,E.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function IA(z){const D=I.get(z),CA=z.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==z.depthTexture){const eA=z.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),eA){const $=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,eA.removeEventListener("dispose",$)};eA.addEventListener("dispose",$),D.__depthDisposeCallback=$}D.__boundDepthTexture=eA}if(z.depthTexture&&!D.__autoAllocateDepthBuffer){if(CA)throw new Error("target.depthTexture not supported in Cube render targets");const eA=z.texture.mipmaps;eA&&eA.length>0?_(D.__webglFramebuffer[0],z):_(D.__webglFramebuffer,z)}else if(CA){D.__webglDepthbuffer=[];for(let eA=0;eA<6;eA++)if(t.bindFramebuffer(E.FRAMEBUFFER,D.__webglFramebuffer[eA]),D.__webglDepthbuffer[eA]===void 0)D.__webglDepthbuffer[eA]=E.createRenderbuffer(),P(D.__webglDepthbuffer[eA],z,!1);else{const $=z.stencilBuffer?E.DEPTH_STENCIL_ATTACHMENT:E.DEPTH_ATTACHMENT,H=D.__webglDepthbuffer[eA];E.bindRenderbuffer(E.RENDERBUFFER,H),E.framebufferRenderbuffer(E.FRAMEBUFFER,$,E.RENDERBUFFER,H)}}else{const eA=z.texture.mipmaps;if(eA&&eA.length>0?t.bindFramebuffer(E.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(E.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=E.createRenderbuffer(),P(D.__webglDepthbuffer,z,!1);else{const $=z.stencilBuffer?E.DEPTH_STENCIL_ATTACHMENT:E.DEPTH_ATTACHMENT,H=D.__webglDepthbuffer;E.bindRenderbuffer(E.RENDERBUFFER,H),E.framebufferRenderbuffer(E.FRAMEBUFFER,$,E.RENDERBUFFER,H)}}t.bindFramebuffer(E.FRAMEBUFFER,null)}function rA(z,D,CA){const eA=I.get(z);D!==void 0&&f(eA.__webglFramebuffer,z,z.texture,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,0),CA!==void 0&&IA(z)}function T(z){const D=z.texture,CA=I.get(z),eA=I.get(D);z.addEventListener("dispose",M);const $=z.textures,H=z.isWebGLCubeRenderTarget===!0,QA=$.length>1;if(QA||(eA.__webglTexture===void 0&&(eA.__webglTexture=E.createTexture()),eA.__version=D.version,g.memory.textures++),H){CA.__webglFramebuffer=[];for(let sA=0;sA<6;sA++)if(D.mipmaps&&D.mipmaps.length>0){CA.__webglFramebuffer[sA]=[];for(let nA=0;nA<D.mipmaps.length;nA++)CA.__webglFramebuffer[sA][nA]=E.createFramebuffer()}else CA.__webglFramebuffer[sA]=E.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){CA.__webglFramebuffer=[];for(let sA=0;sA<D.mipmaps.length;sA++)CA.__webglFramebuffer[sA]=E.createFramebuffer()}else CA.__webglFramebuffer=E.createFramebuffer();if(QA)for(let sA=0,nA=$.length;sA<nA;sA++){const wA=I.get($[sA]);wA.__webglTexture===void 0&&(wA.__webglTexture=E.createTexture(),g.memory.textures++)}if(z.samples>0&&hA(z)===!1){CA.__webglMultisampledFramebuffer=E.createFramebuffer(),CA.__webglColorRenderbuffer=[],t.bindFramebuffer(E.FRAMEBUFFER,CA.__webglMultisampledFramebuffer);for(let sA=0;sA<$.length;sA++){const nA=$[sA];CA.__webglColorRenderbuffer[sA]=E.createRenderbuffer(),E.bindRenderbuffer(E.RENDERBUFFER,CA.__webglColorRenderbuffer[sA]);const wA=s.convert(nA.format,nA.colorSpace),AA=s.convert(nA.type),JA=n(nA.internalFormat,wA,AA,nA.colorSpace,z.isXRRenderTarget===!0),cA=aA(z);E.renderbufferStorageMultisample(E.RENDERBUFFER,cA,JA,z.width,z.height),E.framebufferRenderbuffer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+sA,E.RENDERBUFFER,CA.__webglColorRenderbuffer[sA])}E.bindRenderbuffer(E.RENDERBUFFER,null),z.depthBuffer&&(CA.__webglDepthRenderbuffer=E.createRenderbuffer(),P(CA.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(E.FRAMEBUFFER,null)}}if(H){t.bindTexture(E.TEXTURE_CUBE_MAP,eA.__webglTexture),c(E.TEXTURE_CUBE_MAP,D);for(let sA=0;sA<6;sA++)if(D.mipmaps&&D.mipmaps.length>0)for(let nA=0;nA<D.mipmaps.length;nA++)f(CA.__webglFramebuffer[sA][nA],z,D,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+sA,nA);else f(CA.__webglFramebuffer[sA],z,D,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+sA,0);G(D)&&h(E.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(QA){for(let sA=0,nA=$.length;sA<nA;sA++){const wA=$[sA],AA=I.get(wA);let JA=E.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(JA=z.isWebGL3DRenderTarget?E.TEXTURE_3D:E.TEXTURE_2D_ARRAY),t.bindTexture(JA,AA.__webglTexture),c(JA,wA),f(CA.__webglFramebuffer,z,wA,E.COLOR_ATTACHMENT0+sA,JA,0),G(wA)&&h(JA)}t.unbindTexture()}else{let sA=E.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(sA=z.isWebGL3DRenderTarget?E.TEXTURE_3D:E.TEXTURE_2D_ARRAY),t.bindTexture(sA,eA.__webglTexture),c(sA,D),D.mipmaps&&D.mipmaps.length>0)for(let nA=0;nA<D.mipmaps.length;nA++)f(CA.__webglFramebuffer[nA],z,D,E.COLOR_ATTACHMENT0,sA,nA);else f(CA.__webglFramebuffer,z,D,E.COLOR_ATTACHMENT0,sA,0);G(D)&&h(sA),t.unbindTexture()}z.depthBuffer&&IA(z)}function EA(z){const D=z.textures;for(let CA=0,eA=D.length;CA<eA;CA++){const $=D[CA];if(G($)){const H=Y(z),QA=I.get($).__webglTexture;t.bindTexture(H,QA),h(H),t.unbindTexture()}}}const SA=[],iA=[];function gA(z){if(z.samples>0){if(hA(z)===!1){const D=z.textures,CA=z.width,eA=z.height;let $=E.COLOR_BUFFER_BIT;const H=z.stencilBuffer?E.DEPTH_STENCIL_ATTACHMENT:E.DEPTH_ATTACHMENT,QA=I.get(z),sA=D.length>1;if(sA)for(let wA=0;wA<D.length;wA++)t.bindFramebuffer(E.FRAMEBUFFER,QA.__webglMultisampledFramebuffer),E.framebufferRenderbuffer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+wA,E.RENDERBUFFER,null),t.bindFramebuffer(E.FRAMEBUFFER,QA.__webglFramebuffer),E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0+wA,E.TEXTURE_2D,null,0);t.bindFramebuffer(E.READ_FRAMEBUFFER,QA.__webglMultisampledFramebuffer);const nA=z.texture.mipmaps;nA&&nA.length>0?t.bindFramebuffer(E.DRAW_FRAMEBUFFER,QA.__webglFramebuffer[0]):t.bindFramebuffer(E.DRAW_FRAMEBUFFER,QA.__webglFramebuffer);for(let wA=0;wA<D.length;wA++){if(z.resolveDepthBuffer&&(z.depthBuffer&&($|=E.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&($|=E.STENCIL_BUFFER_BIT)),sA){E.framebufferRenderbuffer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.RENDERBUFFER,QA.__webglColorRenderbuffer[wA]);const AA=I.get(D[wA]).__webglTexture;E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,AA,0)}E.blitFramebuffer(0,0,CA,eA,0,0,CA,eA,$,E.NEAREST),S===!0&&(SA.length=0,iA.length=0,SA.push(E.COLOR_ATTACHMENT0+wA),z.depthBuffer&&z.resolveDepthBuffer===!1&&(SA.push(H),iA.push(H),E.invalidateFramebuffer(E.DRAW_FRAMEBUFFER,iA)),E.invalidateFramebuffer(E.READ_FRAMEBUFFER,SA))}if(t.bindFramebuffer(E.READ_FRAMEBUFFER,null),t.bindFramebuffer(E.DRAW_FRAMEBUFFER,null),sA)for(let wA=0;wA<D.length;wA++){t.bindFramebuffer(E.FRAMEBUFFER,QA.__webglMultisampledFramebuffer),E.framebufferRenderbuffer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+wA,E.RENDERBUFFER,QA.__webglColorRenderbuffer[wA]);const AA=I.get(D[wA]).__webglTexture;t.bindFramebuffer(E.FRAMEBUFFER,QA.__webglFramebuffer),E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0+wA,E.TEXTURE_2D,AA,0)}t.bindFramebuffer(E.DRAW_FRAMEBUFFER,QA.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&S){const D=z.stencilBuffer?E.DEPTH_STENCIL_ATTACHMENT:E.DEPTH_ATTACHMENT;E.invalidateFramebuffer(E.DRAW_FRAMEBUFFER,[D])}}}function aA(z){return Math.min(C.maxSamples,z.samples)}function hA(z){const D=I.get(z);return z.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function GA(z){const D=g.render.frame;B.get(z)!==D&&(B.set(z,D),z.update())}function bA(z,D){const CA=z.colorSpace,eA=z.format,$=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||CA!==Ts&&CA!==nE&&(nt.getTransfer(CA)===pt?(eA!==ZI||$!==KC)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",CA)),D}function WA(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(i.width=z.naturalWidth||z.width,i.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(i.width=z.displayWidth,i.height=z.displayHeight):(i.width=z.width,i.height=z.height),i}this.allocateTextureUnit=Z,this.resetTextureUnits=b,this.setTexture2D=F,this.setTexture2DArray=L,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=rA,this.setupRenderTarget=T,this.updateRenderTargetMipmap=EA,this.updateMultisampleRenderTarget=gA,this.setupDepthRenderbuffer=IA,this.setupFrameBufferTexture=f,this.useMultisampledRTT=hA}function Hl(E,A){function t(I,C=nE){let s;const g=nt.getTransfer(C);if(I===KC)return E.UNSIGNED_BYTE;if(I===HB)return E.UNSIGNED_SHORT_4_4_4_4;if(I===PB)return E.UNSIGNED_SHORT_5_5_5_1;if(I===Za)return E.UNSIGNED_INT_5_9_9_9_REV;if(I===Wa)return E.UNSIGNED_INT_10F_11F_11F_REV;if(I===ba)return E.BYTE;if(I===Ua)return E.SHORT;if(I===qg)return E.UNSIGNED_SHORT;if(I===XB)return E.INT;if(I===PE)return E.UNSIGNED_INT;if(I===LI)return E.FLOAT;if(I===AE)return E.HALF_FLOAT;if(I===ya)return E.ALPHA;if(I===ua)return E.RGB;if(I===ZI)return E.RGBA;if(I===Og)return E.DEPTH_COMPONENT;if(I===vg)return E.DEPTH_STENCIL;if(I===MC)return E.RED;if(I===_B)return E.RED_INTEGER;if(I===Ka)return E.RG;if(I===$B)return E.RG_INTEGER;if(I===Ak)return E.RGBA_INTEGER;if(I===Ii||I===Ci||I===Ei||I===si)if(g===pt)if(s=A.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(I===Ii)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(I===Ci)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(I===Ei)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(I===si)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=A.get("WEBGL_compressed_texture_s3tc"),s!==null){if(I===Ii)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(I===Ci)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(I===Ei)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(I===si)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(I===AB||I===tB||I===IB||I===CB)if(s=A.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(I===AB)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(I===tB)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(I===IB)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(I===CB)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(I===EB||I===sB||I===gB)if(s=A.get("WEBGL_compressed_texture_etc"),s!==null){if(I===EB||I===sB)return g===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(I===gB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(I===QB||I===iB||I===SB||I===BB||I===kB||I===eB||I===aB||I===hB||I===JB||I===GB||I===rB||I===nB||I===oB||I===YB)if(s=A.get("WEBGL_compressed_texture_astc"),s!==null){if(I===QB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(I===iB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(I===SB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(I===BB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(I===kB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(I===eB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(I===aB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(I===hB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(I===JB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(I===GB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(I===rB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(I===nB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(I===oB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(I===YB)return g===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(I===lB||I===MB||I===wB)if(s=A.get("EXT_texture_compression_bptc"),s!==null){if(I===lB)return g===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(I===MB)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(I===wB)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(I===pB||I===RB||I===mB||I===cB)if(s=A.get("EXT_texture_compression_rgtc"),s!==null){if(I===pB)return s.COMPRESSED_RED_RGTC1_EXT;if(I===RB)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(I===mB)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(I===cB)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return I===fg?E.UNSIGNED_INT_24_8:E[I]!==void 0?E[I]:null}return{convert:t}}const Pl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_l=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class $l{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,t){if(this.texture===null){const I=new Oa(A.texture);(A.depthNear!==t.depthNear||A.depthFar!==t.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=I}}getMesh(A){if(this.texture!==null&&this.mesh===null){const t=A.cameras[0].viewport,I=new Wt({vertexShader:Pl,fragmentShader:_l,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new PA(new qt(20,20),I)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class AM extends zs{constructor(A,t){super();const I=this;let C=null,s=1,g=null,Q="local-floor",S=1,i=null,B=null,e=null,a=null,k=null,J=null;const r=typeof XRWebGLBinding<"u",G=new $l,h={},Y=t.getContextAttributes();let n=null,l=null;const m=[],p=[],M=new pA;let R=null;const o=new bI;o.viewport=new Zt;const w=new bI;w.viewport=new Zt;const U=[o,w],b=new nr;let Z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(y){let d=m[y];return d===void 0&&(d=new hS,m[y]=d),d.getTargetRaySpace()},this.getControllerGrip=function(y){let d=m[y];return d===void 0&&(d=new hS,m[y]=d),d.getGripSpace()},this.getHand=function(y){let d=m[y];return d===void 0&&(d=new hS,m[y]=d),d.getHandSpace()};function F(y){const d=p.indexOf(y.inputSource);if(d===-1)return;const f=m[d];f!==void 0&&(f.update(y.inputSource,y.frame,i||g),f.dispatchEvent({type:y.type,data:y.inputSource}))}function L(){C.removeEventListener("select",F),C.removeEventListener("selectstart",F),C.removeEventListener("selectend",F),C.removeEventListener("squeeze",F),C.removeEventListener("squeezestart",F),C.removeEventListener("squeezeend",F),C.removeEventListener("end",L),C.removeEventListener("inputsourceschange",V);for(let y=0;y<m.length;y++){const d=p[y];d!==null&&(p[y]=null,m[y].disconnect(d))}Z=null,K=null,G.reset();for(const y in h)delete h[y];A.setRenderTarget(n),k=null,a=null,e=null,C=null,l=null,N.stop(),I.isPresenting=!1,A.setPixelRatio(R),A.setSize(M.width,M.height,!1),I.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(y){s=y,I.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(y){Q=y,I.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return i||g},this.setReferenceSpace=function(y){i=y},this.getBaseLayer=function(){return a!==null?a:k},this.getBinding=function(){return e===null&&r&&(e=new XRWebGLBinding(C,t)),e},this.getFrame=function(){return J},this.getSession=function(){return C},this.setSession=async function(y){if(C=y,C!==null){if(n=A.getRenderTarget(),C.addEventListener("select",F),C.addEventListener("selectstart",F),C.addEventListener("selectend",F),C.addEventListener("squeeze",F),C.addEventListener("squeezestart",F),C.addEventListener("squeezeend",F),C.addEventListener("end",L),C.addEventListener("inputsourceschange",V),Y.xrCompatible!==!0&&await t.makeXRCompatible(),R=A.getPixelRatio(),A.getSize(M),r&&"createProjectionLayer"in XRWebGLBinding.prototype){let f=null,P=null,_=null;Y.depth&&(_=Y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,f=Y.stencil?vg:Og,P=Y.stencil?fg:PE);const IA={colorFormat:t.RGBA8,depthFormat:_,scaleFactor:s};e=this.getBinding(),a=e.createProjectionLayer(IA),C.updateRenderState({layers:[a]}),A.setPixelRatio(1),A.setSize(a.textureWidth,a.textureHeight,!1),l=new rC(a.textureWidth,a.textureHeight,{format:ZI,type:KC,depthTexture:new Sk(a.textureWidth,a.textureHeight,P,void 0,void 0,void 0,void 0,void 0,void 0,f),stencilBuffer:Y.stencil,colorSpace:A.outputColorSpace,samples:Y.antialias?4:0,resolveDepthBuffer:a.ignoreDepthValues===!1,resolveStencilBuffer:a.ignoreDepthValues===!1})}else{const f={antialias:Y.antialias,alpha:!0,depth:Y.depth,stencil:Y.stencil,framebufferScaleFactor:s};k=new XRWebGLLayer(C,t,f),C.updateRenderState({baseLayer:k}),A.setPixelRatio(1),A.setSize(k.framebufferWidth,k.framebufferHeight,!1),l=new rC(k.framebufferWidth,k.framebufferHeight,{format:ZI,type:KC,colorSpace:A.outputColorSpace,stencilBuffer:Y.stencil,resolveDepthBuffer:k.ignoreDepthValues===!1,resolveStencilBuffer:k.ignoreDepthValues===!1})}l.isXRRenderTarget=!0,this.setFoveation(S),i=null,g=await C.requestReferenceSpace(Q),N.setContext(C),N.start(),I.isPresenting=!0,I.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(C!==null)return C.environmentBlendMode},this.getDepthTexture=function(){return G.getDepthTexture()};function V(y){for(let d=0;d<y.removed.length;d++){const f=y.removed[d],P=p.indexOf(f);P>=0&&(p[P]=null,m[P].disconnect(f))}for(let d=0;d<y.added.length;d++){const f=y.added[d];let P=p.indexOf(f);if(P===-1){for(let IA=0;IA<m.length;IA++)if(IA>=p.length){p.push(f),P=IA;break}else if(p[IA]===null){p[IA]=f,P=IA;break}if(P===-1)break}const _=m[P];_&&_.connect(f)}}const O=new v,x=new v;function j(y,d,f){O.setFromMatrixPosition(d.matrixWorld),x.setFromMatrixPosition(f.matrixWorld);const P=O.distanceTo(x),_=d.projectionMatrix.elements,IA=f.projectionMatrix.elements,rA=_[14]/(_[10]-1),T=_[14]/(_[10]+1),EA=(_[9]+1)/_[5],SA=(_[9]-1)/_[5],iA=(_[8]-1)/_[0],gA=(IA[8]+1)/IA[0],aA=rA*iA,hA=rA*gA,GA=P/(-iA+gA),bA=GA*-iA;if(d.matrixWorld.decompose(y.position,y.quaternion,y.scale),y.translateX(bA),y.translateZ(GA),y.matrixWorld.compose(y.position,y.quaternion,y.scale),y.matrixWorldInverse.copy(y.matrixWorld).invert(),_[10]===-1)y.projectionMatrix.copy(d.projectionMatrix),y.projectionMatrixInverse.copy(d.projectionMatrixInverse);else{const WA=rA+GA,z=T+GA,D=aA-bA,CA=hA+(P-bA),eA=EA*T/z*WA,$=SA*T/z*WA;y.projectionMatrix.makePerspective(D,CA,eA,$,WA,z),y.projectionMatrixInverse.copy(y.projectionMatrix).invert()}}function W(y,d){d===null?y.matrixWorld.copy(y.matrix):y.matrixWorld.multiplyMatrices(d.matrixWorld,y.matrix),y.matrixWorldInverse.copy(y.matrixWorld).invert()}this.updateCamera=function(y){if(C===null)return;let d=y.near,f=y.far;G.texture!==null&&(G.depthNear>0&&(d=G.depthNear),G.depthFar>0&&(f=G.depthFar)),b.near=w.near=o.near=d,b.far=w.far=o.far=f,(Z!==b.near||K!==b.far)&&(C.updateRenderState({depthNear:b.near,depthFar:b.far}),Z=b.near,K=b.far),b.layers.mask=y.layers.mask|6,o.layers.mask=b.layers.mask&3,w.layers.mask=b.layers.mask&5;const P=y.parent,_=b.cameras;W(b,P);for(let IA=0;IA<_.length;IA++)W(_[IA],P);_.length===2?j(b,o,w):b.projectionMatrix.copy(o.projectionMatrix),c(y,b,P)};function c(y,d,f){f===null?y.matrix.copy(d.matrixWorld):(y.matrix.copy(f.matrixWorld),y.matrix.invert(),y.matrix.multiply(d.matrixWorld)),y.matrix.decompose(y.position,y.quaternion,y.scale),y.updateMatrixWorld(!0),y.projectionMatrix.copy(d.projectionMatrix),y.projectionMatrixInverse.copy(d.projectionMatrixInverse),y.isPerspectiveCamera&&(y.fov=zg*2*Math.atan(1/y.projectionMatrix.elements[5]),y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(a===null&&k===null))return S},this.setFoveation=function(y){S=y,a!==null&&(a.fixedFoveation=y),k!==null&&k.fixedFoveation!==void 0&&(k.fixedFoveation=y)},this.hasDepthSensing=function(){return G.texture!==null},this.getDepthSensingMesh=function(){return G.getMesh(b)},this.getCameraTexture=function(y){return h[y]};let u=null;function q(y,d){if(B=d.getViewerPose(i||g),J=d,B!==null){const f=B.views;k!==null&&(A.setRenderTargetFramebuffer(l,k.framebuffer),A.setRenderTarget(l));let P=!1;f.length!==b.cameras.length&&(b.cameras.length=0,P=!0);for(let T=0;T<f.length;T++){const EA=f[T];let SA=null;if(k!==null)SA=k.getViewport(EA);else{const gA=e.getViewSubImage(a,EA);SA=gA.viewport,T===0&&(A.setRenderTargetTextures(l,gA.colorTexture,gA.depthStencilTexture),A.setRenderTarget(l))}let iA=U[T];iA===void 0&&(iA=new bI,iA.layers.enable(T),iA.viewport=new Zt,U[T]=iA),iA.matrix.fromArray(EA.transform.matrix),iA.matrix.decompose(iA.position,iA.quaternion,iA.scale),iA.projectionMatrix.fromArray(EA.projectionMatrix),iA.projectionMatrixInverse.copy(iA.projectionMatrix).invert(),iA.viewport.set(SA.x,SA.y,SA.width,SA.height),T===0&&(b.matrix.copy(iA.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),P===!0&&b.cameras.push(iA)}const _=C.enabledFeatures;if(_&&_.includes("depth-sensing")&&C.depthUsage=="gpu-optimized"&&r){e=I.getBinding();const T=e.getDepthInformation(f[0]);T&&T.isValid&&T.texture&&G.init(T,C.renderState)}if(_&&_.includes("camera-access")&&r){A.state.unbindTexture(),e=I.getBinding();for(let T=0;T<f.length;T++){const EA=f[T].camera;if(EA){let SA=h[EA];SA||(SA=new Oa,h[EA]=SA);const iA=e.getCameraImage(EA);SA.sourceTexture=iA}}}}for(let f=0;f<m.length;f++){const P=p[f],_=m[f];P!==null&&_!==void 0&&_.update(P,d,i||g)}u&&u(y,d),d.detectedPlanes&&I.dispatchEvent({type:"planesdetected",data:d}),J=null}const N=new Eh;N.setAnimationLoop(q),this.setAnimationLoop=function(y){u=y},this.dispose=function(){}}}const NE=new FI,tM=new at;function IM(E,A){function t(G,h){G.matrixAutoUpdate===!0&&G.updateMatrix(),h.value.copy(G.matrix)}function I(G,h){h.color.getRGB(G.fogColor.value,xa(E)),h.isFog?(G.fogNear.value=h.near,G.fogFar.value=h.far):h.isFogExp2&&(G.fogDensity.value=h.density)}function C(G,h,Y,n,l){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(G,h):h.isMeshToonMaterial?(s(G,h),e(G,h)):h.isMeshPhongMaterial?(s(G,h),B(G,h)):h.isMeshStandardMaterial?(s(G,h),a(G,h),h.isMeshPhysicalMaterial&&k(G,h,l)):h.isMeshMatcapMaterial?(s(G,h),J(G,h)):h.isMeshDepthMaterial?s(G,h):h.isMeshDistanceMaterial?(s(G,h),r(G,h)):h.isMeshNormalMaterial?s(G,h):h.isLineBasicMaterial?(g(G,h),h.isLineDashedMaterial&&Q(G,h)):h.isPointsMaterial?S(G,h,Y,n):h.isSpriteMaterial?i(G,h):h.isShadowMaterial?(G.color.value.copy(h.color),G.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(G,h){G.opacity.value=h.opacity,h.color&&G.diffuse.value.copy(h.color),h.emissive&&G.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(G.map.value=h.map,t(h.map,G.mapTransform)),h.alphaMap&&(G.alphaMap.value=h.alphaMap,t(h.alphaMap,G.alphaMapTransform)),h.bumpMap&&(G.bumpMap.value=h.bumpMap,t(h.bumpMap,G.bumpMapTransform),G.bumpScale.value=h.bumpScale,h.side===pI&&(G.bumpScale.value*=-1)),h.normalMap&&(G.normalMap.value=h.normalMap,t(h.normalMap,G.normalMapTransform),G.normalScale.value.copy(h.normalScale),h.side===pI&&G.normalScale.value.negate()),h.displacementMap&&(G.displacementMap.value=h.displacementMap,t(h.displacementMap,G.displacementMapTransform),G.displacementScale.value=h.displacementScale,G.displacementBias.value=h.displacementBias),h.emissiveMap&&(G.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,G.emissiveMapTransform)),h.specularMap&&(G.specularMap.value=h.specularMap,t(h.specularMap,G.specularMapTransform)),h.alphaTest>0&&(G.alphaTest.value=h.alphaTest);const Y=A.get(h),n=Y.envMap,l=Y.envMapRotation;n&&(G.envMap.value=n,NE.copy(l),NE.x*=-1,NE.y*=-1,NE.z*=-1,n.isCubeTexture&&n.isRenderTargetTexture===!1&&(NE.y*=-1,NE.z*=-1),G.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(NE)),G.flipEnvMap.value=n.isCubeTexture&&n.isRenderTargetTexture===!1?-1:1,G.reflectivity.value=h.reflectivity,G.ior.value=h.ior,G.refractionRatio.value=h.refractionRatio),h.lightMap&&(G.lightMap.value=h.lightMap,G.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,G.lightMapTransform)),h.aoMap&&(G.aoMap.value=h.aoMap,G.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,G.aoMapTransform))}function g(G,h){G.diffuse.value.copy(h.color),G.opacity.value=h.opacity,h.map&&(G.map.value=h.map,t(h.map,G.mapTransform))}function Q(G,h){G.dashSize.value=h.dashSize,G.totalSize.value=h.dashSize+h.gapSize,G.scale.value=h.scale}function S(G,h,Y,n){G.diffuse.value.copy(h.color),G.opacity.value=h.opacity,G.size.value=h.size*Y,G.scale.value=n*.5,h.map&&(G.map.value=h.map,t(h.map,G.uvTransform)),h.alphaMap&&(G.alphaMap.value=h.alphaMap,t(h.alphaMap,G.alphaMapTransform)),h.alphaTest>0&&(G.alphaTest.value=h.alphaTest)}function i(G,h){G.diffuse.value.copy(h.color),G.opacity.value=h.opacity,G.rotation.value=h.rotation,h.map&&(G.map.value=h.map,t(h.map,G.mapTransform)),h.alphaMap&&(G.alphaMap.value=h.alphaMap,t(h.alphaMap,G.alphaMapTransform)),h.alphaTest>0&&(G.alphaTest.value=h.alphaTest)}function B(G,h){G.specular.value.copy(h.specular),G.shininess.value=Math.max(h.shininess,1e-4)}function e(G,h){h.gradientMap&&(G.gradientMap.value=h.gradientMap)}function a(G,h){G.metalness.value=h.metalness,h.metalnessMap&&(G.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,G.metalnessMapTransform)),G.roughness.value=h.roughness,h.roughnessMap&&(G.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,G.roughnessMapTransform)),h.envMap&&(G.envMapIntensity.value=h.envMapIntensity)}function k(G,h,Y){G.ior.value=h.ior,h.sheen>0&&(G.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),G.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(G.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,G.sheenColorMapTransform)),h.sheenRoughnessMap&&(G.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,G.sheenRoughnessMapTransform))),h.clearcoat>0&&(G.clearcoat.value=h.clearcoat,G.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(G.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,G.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(G.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,G.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(G.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,G.clearcoatNormalMapTransform),G.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===pI&&G.clearcoatNormalScale.value.negate())),h.dispersion>0&&(G.dispersion.value=h.dispersion),h.iridescence>0&&(G.iridescence.value=h.iridescence,G.iridescenceIOR.value=h.iridescenceIOR,G.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],G.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(G.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,G.iridescenceMapTransform)),h.iridescenceThicknessMap&&(G.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,G.iridescenceThicknessMapTransform))),h.transmission>0&&(G.transmission.value=h.transmission,G.transmissionSamplerMap.value=Y.texture,G.transmissionSamplerSize.value.set(Y.width,Y.height),h.transmissionMap&&(G.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,G.transmissionMapTransform)),G.thickness.value=h.thickness,h.thicknessMap&&(G.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,G.thicknessMapTransform)),G.attenuationDistance.value=h.attenuationDistance,G.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(G.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(G.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,G.anisotropyMapTransform))),G.specularIntensity.value=h.specularIntensity,G.specularColor.value.copy(h.specularColor),h.specularColorMap&&(G.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,G.specularColorMapTransform)),h.specularIntensityMap&&(G.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,G.specularIntensityMapTransform))}function J(G,h){h.matcap&&(G.matcap.value=h.matcap)}function r(G,h){const Y=A.get(h).light;G.referencePosition.value.setFromMatrixPosition(Y.matrixWorld),G.nearDistance.value=Y.shadow.camera.near,G.farDistance.value=Y.shadow.camera.far}return{refreshFogUniforms:I,refreshMaterialUniforms:C}}function CM(E,A,t,I){let C={},s={},g=[];const Q=E.getParameter(E.MAX_UNIFORM_BUFFER_BINDINGS);function S(Y,n){const l=n.program;I.uniformBlockBinding(Y,l)}function i(Y,n){let l=C[Y.id];l===void 0&&(J(Y),l=B(Y),C[Y.id]=l,Y.addEventListener("dispose",G));const m=n.program;I.updateUBOMapping(Y,m);const p=A.render.frame;s[Y.id]!==p&&(a(Y),s[Y.id]=p)}function B(Y){const n=e();Y.__bindingPointIndex=n;const l=E.createBuffer(),m=Y.__size,p=Y.usage;return E.bindBuffer(E.UNIFORM_BUFFER,l),E.bufferData(E.UNIFORM_BUFFER,m,p),E.bindBuffer(E.UNIFORM_BUFFER,null),E.bindBufferBase(E.UNIFORM_BUFFER,n,l),l}function e(){for(let Y=0;Y<Q;Y++)if(g.indexOf(Y)===-1)return g.push(Y),Y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function a(Y){const n=C[Y.id],l=Y.uniforms,m=Y.__cache;E.bindBuffer(E.UNIFORM_BUFFER,n);for(let p=0,M=l.length;p<M;p++){const R=Array.isArray(l[p])?l[p]:[l[p]];for(let o=0,w=R.length;o<w;o++){const U=R[o];if(k(U,p,o,m)===!0){const b=U.__offset,Z=Array.isArray(U.value)?U.value:[U.value];let K=0;for(let F=0;F<Z.length;F++){const L=Z[F],V=r(L);typeof L=="number"||typeof L=="boolean"?(U.__data[0]=L,E.bufferSubData(E.UNIFORM_BUFFER,b+K,U.__data)):L.isMatrix3?(U.__data[0]=L.elements[0],U.__data[1]=L.elements[1],U.__data[2]=L.elements[2],U.__data[3]=0,U.__data[4]=L.elements[3],U.__data[5]=L.elements[4],U.__data[6]=L.elements[5],U.__data[7]=0,U.__data[8]=L.elements[6],U.__data[9]=L.elements[7],U.__data[10]=L.elements[8],U.__data[11]=0):(L.toArray(U.__data,K),K+=V.storage/Float32Array.BYTES_PER_ELEMENT)}E.bufferSubData(E.UNIFORM_BUFFER,b,U.__data)}}}E.bindBuffer(E.UNIFORM_BUFFER,null)}function k(Y,n,l,m){const p=Y.value,M=n+"_"+l;if(m[M]===void 0)return typeof p=="number"||typeof p=="boolean"?m[M]=p:m[M]=p.clone(),!0;{const R=m[M];if(typeof p=="number"||typeof p=="boolean"){if(R!==p)return m[M]=p,!0}else if(R.equals(p)===!1)return R.copy(p),!0}return!1}function J(Y){const n=Y.uniforms;let l=0;const m=16;for(let M=0,R=n.length;M<R;M++){const o=Array.isArray(n[M])?n[M]:[n[M]];for(let w=0,U=o.length;w<U;w++){const b=o[w],Z=Array.isArray(b.value)?b.value:[b.value];for(let K=0,F=Z.length;K<F;K++){const L=Z[K],V=r(L),O=l%m,x=O%V.boundary,j=O+x;l+=x,j!==0&&m-j<V.storage&&(l+=m-j),b.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=l,l+=V.storage}}}const p=l%m;return p>0&&(l+=m-p),Y.__size=l,Y.__cache={},this}function r(Y){const n={boundary:0,storage:0};return typeof Y=="number"||typeof Y=="boolean"?(n.boundary=4,n.storage=4):Y.isVector2?(n.boundary=8,n.storage=8):Y.isVector3||Y.isColor?(n.boundary=16,n.storage=12):Y.isVector4?(n.boundary=16,n.storage=16):Y.isMatrix3?(n.boundary=48,n.storage=48):Y.isMatrix4?(n.boundary=64,n.storage=64):Y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Y),n}function G(Y){const n=Y.target;n.removeEventListener("dispose",G);const l=g.indexOf(n.__bindingPointIndex);g.splice(l,1),E.deleteBuffer(C[n.id]),delete C[n.id],delete s[n.id]}function h(){for(const Y in C)E.deleteBuffer(C[Y]);g=[],C={},s={}}return{bind:S,update:i,dispose:h}}class EM{constructor(A={}){const{canvas:t=CG(),context:I=null,depth:C=!0,stencil:s=!1,alpha:g=!1,antialias:Q=!1,premultipliedAlpha:S=!0,preserveDrawingBuffer:i=!1,powerPreference:B="default",failIfMajorPerformanceCaveat:e=!1,reversedDepthBuffer:a=!1}=A;this.isWebGLRenderer=!0;let k;if(I!==null){if(typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");k=I.getContextAttributes().alpha}else k=g;const J=new Uint32Array(4),r=new Int32Array(4);let G=null,h=null;const Y=[],n=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lE,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const l=this;let m=!1;this._outputColorSpace=_t;let p=0,M=0,R=null,o=-1,w=null;const U=new Zt,b=new Zt;let Z=null;const K=new uA(0);let F=0,L=t.width,V=t.height,O=1,x=null,j=null;const W=new Zt(0,0,L,V),c=new Zt(0,0,L,V);let u=!1;const q=new BQ;let N=!1,y=!1;const d=new at,f=new v,P=new Zt,_={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let IA=!1;function rA(){return R===null?O:1}let T=I;function EA(X,BA){return t.getContext(X,BA)}try{const X={alpha:!0,depth:C,stencil:s,antialias:Q,premultipliedAlpha:S,preserveDrawingBuffer:i,powerPreference:B,failIfMajorPerformanceCaveat:e};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${OB}`),t.addEventListener("webglcontextlost",UA,!1),t.addEventListener("webglcontextrestored",DA,!1),t.addEventListener("webglcontextcreationerror",yA,!1),T===null){const BA="webgl2";if(T=EA(BA,X),T===null)throw EA(BA)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(X){throw console.error("THREE.WebGLRenderer: "+X.message),X}let SA,iA,gA,aA,hA,GA,bA,WA,z,D,CA,eA,$,H,QA,sA,nA,wA,AA,JA,cA,RA,mA,dA;function tA(){SA=new hY(T),SA.init(),RA=new Hl(T,SA),iA=new QY(T,SA,A,RA),gA=new zl(T,SA),iA.reversedDepthBuffer&&a&&gA.buffers.depth.setReversed(!0),aA=new rY(T),hA=new Nl,GA=new Xl(T,SA,gA,hA,iA,RA,aA),bA=new SY(l),WA=new aY(l),z=new lr(T),mA=new sY(T,z),D=new JY(T,z,aA,mA),CA=new oY(T,D,z,aA),AA=new nY(T,iA,GA),sA=new iY(hA),eA=new Kl(l,bA,WA,SA,iA,mA,sA),$=new IM(l,hA),H=new Ll,QA=new Vl(SA),wA=new EY(l,bA,WA,gA,CA,k,S),nA=new Ol(l,CA,iA),dA=new CM(T,aA,iA,gA),JA=new gY(T,SA,aA),cA=new GY(T,SA,aA),aA.programs=eA.programs,l.capabilities=iA,l.extensions=SA,l.properties=hA,l.renderLists=H,l.shadowMap=nA,l.state=gA,l.info=aA}tA();const ZA=new AM(l,T);this.xr=ZA,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const X=SA.get("WEBGL_lose_context");X&&X.loseContext()},this.forceContextRestore=function(){const X=SA.get("WEBGL_lose_context");X&&X.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(X){X!==void 0&&(O=X,this.setSize(L,V,!1))},this.getSize=function(X){return X.set(L,V)},this.setSize=function(X,BA,oA=!0){if(ZA.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=X,V=BA,t.width=Math.floor(X*O),t.height=Math.floor(BA*O),oA===!0&&(t.style.width=X+"px",t.style.height=BA+"px"),this.setViewport(0,0,X,BA)},this.getDrawingBufferSize=function(X){return X.set(L*O,V*O).floor()},this.setDrawingBufferSize=function(X,BA,oA){L=X,V=BA,O=oA,t.width=Math.floor(X*oA),t.height=Math.floor(BA*oA),this.setViewport(0,0,X,BA)},this.getCurrentViewport=function(X){return X.copy(U)},this.getViewport=function(X){return X.copy(W)},this.setViewport=function(X,BA,oA,YA){X.isVector4?W.set(X.x,X.y,X.z,X.w):W.set(X,BA,oA,YA),gA.viewport(U.copy(W).multiplyScalar(O).round())},this.getScissor=function(X){return X.copy(c)},this.setScissor=function(X,BA,oA,YA){X.isVector4?c.set(X.x,X.y,X.z,X.w):c.set(X,BA,oA,YA),gA.scissor(b.copy(c).multiplyScalar(O).round())},this.getScissorTest=function(){return u},this.setScissorTest=function(X){gA.setScissorTest(u=X)},this.setOpaqueSort=function(X){x=X},this.setTransparentSort=function(X){j=X},this.getClearColor=function(X){return X.copy(wA.getClearColor())},this.setClearColor=function(){wA.setClearColor(...arguments)},this.getClearAlpha=function(){return wA.getClearAlpha()},this.setClearAlpha=function(){wA.setClearAlpha(...arguments)},this.clear=function(X=!0,BA=!0,oA=!0){let YA=0;if(X){let kA=!1;if(R!==null){const KA=R.texture.format;kA=KA===Ak||KA===$B||KA===_B}if(kA){const KA=R.texture.type,jA=KA===KC||KA===PE||KA===qg||KA===fg||KA===HB||KA===PB,OA=wA.getClearColor(),VA=wA.getClearAlpha(),HA=OA.r,_A=OA.g,zA=OA.b;jA?(J[0]=HA,J[1]=_A,J[2]=zA,J[3]=VA,T.clearBufferuiv(T.COLOR,0,J)):(r[0]=HA,r[1]=_A,r[2]=zA,r[3]=VA,T.clearBufferiv(T.COLOR,0,r))}else YA|=T.COLOR_BUFFER_BIT}BA&&(YA|=T.DEPTH_BUFFER_BIT),oA&&(YA|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(YA)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",UA,!1),t.removeEventListener("webglcontextrestored",DA,!1),t.removeEventListener("webglcontextcreationerror",yA,!1),wA.dispose(),H.dispose(),QA.dispose(),hA.dispose(),bA.dispose(),WA.dispose(),CA.dispose(),mA.dispose(),dA.dispose(),eA.dispose(),ZA.dispose(),ZA.removeEventListener("sessionstart",gI),ZA.removeEventListener("sessionend",Ag),bE.stop()};function UA(X){X.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),m=!0}function DA(){console.log("THREE.WebGLRenderer: Context Restored."),m=!1;const X=aA.autoReset,BA=nA.enabled,oA=nA.autoUpdate,YA=nA.needsUpdate,kA=nA.type;tA(),aA.autoReset=X,nA.enabled=BA,nA.autoUpdate=oA,nA.needsUpdate=YA,nA.type=kA}function yA(X){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",X.statusMessage)}function MA(X){const BA=X.target;BA.removeEventListener("dispose",MA),qA(BA)}function qA(X){At(X),hA.remove(X)}function At(X){const BA=hA.get(X).programs;BA!==void 0&&(BA.forEach(function(oA){eA.releaseProgram(oA)}),X.isShaderMaterial&&eA.releaseShaderCache(X))}this.renderBufferDirect=function(X,BA,oA,YA,kA,KA){BA===null&&(BA=_);const jA=kA.isMesh&&kA.matrixWorld.determinant()<0,OA=Nh(X,BA,oA,YA,kA);gA.setMaterial(YA,jA);let VA=oA.index,HA=1;if(YA.wireframe===!0){if(VA=D.getWireframeAttribute(oA),VA===void 0)return;HA=2}const _A=oA.drawRange,zA=oA.attributes.position;let ht=_A.start*HA,bt=(_A.start+_A.count)*HA;KA!==null&&(ht=Math.max(ht,KA.start*HA),bt=Math.min(bt,(KA.start+KA.count)*HA)),VA!==null?(ht=Math.max(ht,0),bt=Math.min(bt,VA.count)):zA!=null&&(ht=Math.max(ht,0),bt=Math.min(bt,zA.count));const Ht=bt-ht;if(Ht<0||Ht===1/0)return;mA.setup(kA,YA,OA,oA,VA);let Lt,yt=JA;if(VA!==null&&(Lt=z.get(VA),yt=cA,yt.setIndex(Lt)),kA.isMesh)YA.wireframe===!0?(gA.setLineWidth(YA.wireframeLinewidth*rA()),yt.setMode(T.LINES)):yt.setMode(T.TRIANGLES);else if(kA.isLine){let XA=YA.linewidth;XA===void 0&&(XA=1),gA.setLineWidth(XA*rA()),kA.isLineSegments?yt.setMode(T.LINES):kA.isLineLoop?yt.setMode(T.LINE_LOOP):yt.setMode(T.LINE_STRIP)}else kA.isPoints?yt.setMode(T.POINTS):kA.isSprite&&yt.setMode(T.TRIANGLES);if(kA.isBatchedMesh)if(kA._multiDrawInstances!==null)Hg("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(kA._multiDrawStarts,kA._multiDrawCounts,kA._multiDrawCount,kA._multiDrawInstances);else if(SA.get("WEBGL_multi_draw"))yt.renderMultiDraw(kA._multiDrawStarts,kA._multiDrawCounts,kA._multiDrawCount);else{const XA=kA._multiDrawStarts,ft=kA._multiDrawCounts,ot=kA._multiDrawCount,WI=VA?z.get(VA).bytesPerElement:1,Is=hA.get(YA).currentProgram.getUniforms();for(let yI=0;yI<ot;yI++)Is.setValue(T,"_gl_DrawID",yI),yt.render(XA[yI]/WI,ft[yI])}else if(kA.isInstancedMesh)yt.renderInstances(ht,Ht,kA.count);else if(oA.isInstancedBufferGeometry){const XA=oA._maxInstanceCount!==void 0?oA._maxInstanceCount:1/0,ft=Math.min(oA.instanceCount,XA);yt.renderInstances(ht,Ht,ft)}else yt.render(ht,Ht)};function ct(X,BA,oA){X.transparent===!0&&X.side===Bt&&X.forceSinglePass===!1?(X.side=pI,X.needsUpdate=!0,JQ(X,BA,oA),X.side=uC,X.needsUpdate=!0,JQ(X,BA,oA),X.side=Bt):JQ(X,BA,oA)}this.compile=function(X,BA,oA=null){oA===null&&(oA=X),h=QA.get(oA),h.init(BA),n.push(h),oA.traverseVisible(function(kA){kA.isLight&&kA.layers.test(BA.layers)&&(h.pushLight(kA),kA.castShadow&&h.pushShadow(kA))}),X!==oA&&X.traverseVisible(function(kA){kA.isLight&&kA.layers.test(BA.layers)&&(h.pushLight(kA),kA.castShadow&&h.pushShadow(kA))}),h.setupLights();const YA=new Set;return X.traverse(function(kA){if(!(kA.isMesh||kA.isPoints||kA.isLine||kA.isSprite))return;const KA=kA.material;if(KA)if(Array.isArray(KA))for(let jA=0;jA<KA.length;jA++){const OA=KA[jA];ct(OA,oA,kA),YA.add(OA)}else ct(KA,oA,kA),YA.add(KA)}),h=n.pop(),YA},this.compileAsync=function(X,BA,oA=null){const YA=this.compile(X,BA,oA);return new Promise(kA=>{function KA(){if(YA.forEach(function(jA){hA.get(jA).currentProgram.isReady()&&YA.delete(jA)}),YA.size===0){kA(X);return}setTimeout(KA,10)}SA.get("KHR_parallel_shader_compile")!==null?KA():setTimeout(KA,10)})};let kt=null;function rI(X){kt&&kt(X)}function gI(){bE.stop()}function Ag(){bE.start()}const bE=new Eh;bE.setAnimationLoop(rI),typeof self<"u"&&bE.setContext(self),this.setAnimationLoop=function(X){kt=X,ZA.setAnimationLoop(X),X===null?bE.stop():bE.start()},ZA.addEventListener("sessionstart",gI),ZA.addEventListener("sessionend",Ag),this.render=function(X,BA){if(BA!==void 0&&BA.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;if(X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),BA.parent===null&&BA.matrixWorldAutoUpdate===!0&&BA.updateMatrixWorld(),ZA.enabled===!0&&ZA.isPresenting===!0&&(ZA.cameraAutoUpdate===!0&&ZA.updateCamera(BA),BA=ZA.getCamera()),X.isScene===!0&&X.onBeforeRender(l,X,BA,R),h=QA.get(X,n.length),h.init(BA),n.push(h),d.multiplyMatrices(BA.projectionMatrix,BA.matrixWorldInverse),q.setFromProjectionMatrix(d,UC,BA.reversedDepth),y=this.localClippingEnabled,N=sA.init(this.clippingPlanes,y),G=H.get(X,Y.length),G.init(),Y.push(G),ZA.enabled===!0&&ZA.isPresenting===!0){const KA=l.xr.getDepthSensingMesh();KA!==null&&xi(KA,BA,-1/0,l.sortObjects)}xi(X,BA,0,l.sortObjects),G.finish(),l.sortObjects===!0&&G.sort(x,j),IA=ZA.enabled===!1||ZA.isPresenting===!1||ZA.hasDepthSensing()===!1,IA&&wA.addToRenderList(G,X),this.info.render.frame++,N===!0&&sA.beginShadows();const oA=h.state.shadowsArray;nA.render(oA,X,BA),N===!0&&sA.endShadows(),this.info.autoReset===!0&&this.info.reset();const YA=G.opaque,kA=G.transmissive;if(h.setupLights(),BA.isArrayCamera){const KA=BA.cameras;if(kA.length>0)for(let jA=0,OA=KA.length;jA<OA;jA++){const VA=KA[jA];bk(YA,kA,X,VA)}IA&&wA.render(X);for(let jA=0,OA=KA.length;jA<OA;jA++){const VA=KA[jA];ck(G,X,VA,VA.viewport)}}else kA.length>0&&bk(YA,kA,X,BA),IA&&wA.render(X),ck(G,X,BA);R!==null&&M===0&&(GA.updateMultisampleRenderTarget(R),GA.updateRenderTargetMipmap(R)),X.isScene===!0&&X.onAfterRender(l,X,BA),mA.resetDefaultState(),o=-1,w=null,n.pop(),n.length>0?(h=n[n.length-1],N===!0&&sA.setGlobalState(l.clippingPlanes,h.state.camera)):h=null,Y.pop(),Y.length>0?G=Y[Y.length-1]:G=null};function xi(X,BA,oA,YA){if(X.visible===!1)return;if(X.layers.test(BA.layers)){if(X.isGroup)oA=X.renderOrder;else if(X.isLOD)X.autoUpdate===!0&&X.update(BA);else if(X.isLight)h.pushLight(X),X.castShadow&&h.pushShadow(X);else if(X.isSprite){if(!X.frustumCulled||q.intersectsSprite(X)){YA&&P.setFromMatrixPosition(X.matrixWorld).applyMatrix4(d);const jA=CA.update(X),OA=X.material;OA.visible&&G.push(X,jA,OA,oA,P.z,null)}}else if((X.isMesh||X.isLine||X.isPoints)&&(!X.frustumCulled||q.intersectsObject(X))){const jA=CA.update(X),OA=X.material;if(YA&&(X.boundingSphere!==void 0?(X.boundingSphere===null&&X.computeBoundingSphere(),P.copy(X.boundingSphere.center)):(jA.boundingSphere===null&&jA.computeBoundingSphere(),P.copy(jA.boundingSphere.center)),P.applyMatrix4(X.matrixWorld).applyMatrix4(d)),Array.isArray(OA)){const VA=jA.groups;for(let HA=0,_A=VA.length;HA<_A;HA++){const zA=VA[HA],ht=OA[zA.materialIndex];ht&&ht.visible&&G.push(X,jA,ht,oA,P.z,zA)}}else OA.visible&&G.push(X,jA,OA,oA,P.z,null)}}const KA=X.children;for(let jA=0,OA=KA.length;jA<OA;jA++)xi(KA[jA],BA,oA,YA)}function ck(X,BA,oA,YA){const kA=X.opaque,KA=X.transmissive,jA=X.transparent;h.setupLightsView(oA),N===!0&&sA.setGlobalState(l.clippingPlanes,oA),YA&&gA.viewport(U.copy(YA)),kA.length>0&&hQ(kA,BA,oA),KA.length>0&&hQ(KA,BA,oA),jA.length>0&&hQ(jA,BA,oA),gA.buffers.depth.setTest(!0),gA.buffers.depth.setMask(!0),gA.buffers.color.setMask(!0),gA.setPolygonOffset(!1)}function bk(X,BA,oA,YA){if((oA.isScene===!0?oA.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[YA.id]===void 0&&(h.state.transmissionRenderTarget[YA.id]=new rC(1,1,{generateMipmaps:!0,type:SA.has("EXT_color_buffer_half_float")||SA.has("EXT_color_buffer_float")?AE:KC,minFilter:CI,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const KA=h.state.transmissionRenderTarget[YA.id],jA=YA.viewport||U;KA.setSize(jA.z*l.transmissionResolutionScale,jA.w*l.transmissionResolutionScale);const OA=l.getRenderTarget(),VA=l.getActiveCubeFace(),HA=l.getActiveMipmapLevel();l.setRenderTarget(KA),l.getClearColor(K),F=l.getClearAlpha(),F<1&&l.setClearColor(16777215,.5),l.clear(),IA&&wA.render(oA);const _A=l.toneMapping;l.toneMapping=lE;const zA=YA.viewport;if(YA.viewport!==void 0&&(YA.viewport=void 0),h.setupLightsView(YA),N===!0&&sA.setGlobalState(l.clippingPlanes,YA),hQ(X,oA,YA),GA.updateMultisampleRenderTarget(KA),GA.updateRenderTargetMipmap(KA),SA.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let bt=0,Ht=BA.length;bt<Ht;bt++){const Lt=BA[bt],yt=Lt.object,XA=Lt.geometry,ft=Lt.material,ot=Lt.group;if(ft.side===Bt&&yt.layers.test(YA.layers)){const WI=ft.side;ft.side=pI,ft.needsUpdate=!0,Uk(yt,oA,YA,XA,ft,ot),ft.side=WI,ft.needsUpdate=!0,ht=!0}}ht===!0&&(GA.updateMultisampleRenderTarget(KA),GA.updateRenderTargetMipmap(KA))}l.setRenderTarget(OA,VA,HA),l.setClearColor(K,F),zA!==void 0&&(YA.viewport=zA),l.toneMapping=_A}function hQ(X,BA,oA){const YA=BA.isScene===!0?BA.overrideMaterial:null;for(let kA=0,KA=X.length;kA<KA;kA++){const jA=X[kA],OA=jA.object,VA=jA.geometry,HA=jA.group;let _A=jA.material;_A.allowOverride===!0&&YA!==null&&(_A=YA),OA.layers.test(oA.layers)&&Uk(OA,BA,oA,VA,_A,HA)}}function Uk(X,BA,oA,YA,kA,KA){X.onBeforeRender(l,BA,oA,YA,kA,KA),X.modelViewMatrix.multiplyMatrices(oA.matrixWorldInverse,X.matrixWorld),X.normalMatrix.getNormalMatrix(X.modelViewMatrix),kA.onBeforeRender(l,BA,oA,YA,X,KA),kA.transparent===!0&&kA.side===Bt&&kA.forceSinglePass===!1?(kA.side=pI,kA.needsUpdate=!0,l.renderBufferDirect(oA,BA,YA,kA,X,KA),kA.side=uC,kA.needsUpdate=!0,l.renderBufferDirect(oA,BA,YA,kA,X,KA),kA.side=Bt):l.renderBufferDirect(oA,BA,YA,kA,X,KA),X.onAfterRender(l,BA,oA,YA,kA,KA)}function JQ(X,BA,oA){BA.isScene!==!0&&(BA=_);const YA=hA.get(X),kA=h.state.lights,KA=h.state.shadowsArray,jA=kA.state.version,OA=eA.getParameters(X,kA.state,KA,BA,oA),VA=eA.getProgramCacheKey(OA);let HA=YA.programs;YA.environment=X.isMeshStandardMaterial?BA.environment:null,YA.fog=BA.fog,YA.envMap=(X.isMeshStandardMaterial?WA:bA).get(X.envMap||YA.environment),YA.envMapRotation=YA.environment!==null&&X.envMap===null?BA.environmentRotation:X.envMapRotation,HA===void 0&&(X.addEventListener("dispose",MA),HA=new Map,YA.programs=HA);let _A=HA.get(VA);if(_A!==void 0){if(YA.currentProgram===_A&&YA.lightsStateVersion===jA)return Wk(X,OA),_A}else OA.uniforms=eA.getUniforms(X),X.onBeforeCompile(OA,l),_A=eA.acquireProgram(OA,VA),HA.set(VA,_A),YA.uniforms=OA.uniforms;const zA=YA.uniforms;return(!X.isShaderMaterial&&!X.isRawShaderMaterial||X.clipping===!0)&&(zA.clippingPlanes=sA.uniform),Wk(X,OA),YA.needsLights=Lh(X),YA.lightsStateVersion=jA,YA.needsLights&&(zA.ambientLightColor.value=kA.state.ambient,zA.lightProbe.value=kA.state.probe,zA.directionalLights.value=kA.state.directional,zA.directionalLightShadows.value=kA.state.directionalShadow,zA.spotLights.value=kA.state.spot,zA.spotLightShadows.value=kA.state.spotShadow,zA.rectAreaLights.value=kA.state.rectArea,zA.ltc_1.value=kA.state.rectAreaLTC1,zA.ltc_2.value=kA.state.rectAreaLTC2,zA.pointLights.value=kA.state.point,zA.pointLightShadows.value=kA.state.pointShadow,zA.hemisphereLights.value=kA.state.hemi,zA.directionalShadowMap.value=kA.state.directionalShadowMap,zA.directionalShadowMatrix.value=kA.state.directionalShadowMatrix,zA.spotShadowMap.value=kA.state.spotShadowMap,zA.spotLightMatrix.value=kA.state.spotLightMatrix,zA.spotLightMap.value=kA.state.spotLightMap,zA.pointShadowMap.value=kA.state.pointShadowMap,zA.pointShadowMatrix.value=kA.state.pointShadowMatrix),YA.currentProgram=_A,YA.uniformsList=null,_A}function Zk(X){if(X.uniformsList===null){const BA=X.currentProgram.getUniforms();X.uniformsList=gi.seqWithValue(BA.seq,X.uniforms)}return X.uniformsList}function Wk(X,BA){const oA=hA.get(X);oA.outputColorSpace=BA.outputColorSpace,oA.batching=BA.batching,oA.batchingColor=BA.batchingColor,oA.instancing=BA.instancing,oA.instancingColor=BA.instancingColor,oA.instancingMorph=BA.instancingMorph,oA.skinning=BA.skinning,oA.morphTargets=BA.morphTargets,oA.morphNormals=BA.morphNormals,oA.morphColors=BA.morphColors,oA.morphTargetsCount=BA.morphTargetsCount,oA.numClippingPlanes=BA.numClippingPlanes,oA.numIntersection=BA.numClipIntersection,oA.vertexAlphas=BA.vertexAlphas,oA.vertexTangents=BA.vertexTangents,oA.toneMapping=BA.toneMapping}function Nh(X,BA,oA,YA,kA){BA.isScene!==!0&&(BA=_),GA.resetTextureUnits();const KA=BA.fog,jA=YA.isMeshStandardMaterial?BA.environment:null,OA=R===null?l.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ts,VA=(YA.isMeshStandardMaterial?WA:bA).get(YA.envMap||jA),HA=YA.vertexColors===!0&&!!oA.attributes.color&&oA.attributes.color.itemSize===4,_A=!!oA.attributes.tangent&&(!!YA.normalMap||YA.anisotropy>0),zA=!!oA.morphAttributes.position,ht=!!oA.morphAttributes.normal,bt=!!oA.morphAttributes.color;let Ht=lE;YA.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ht=l.toneMapping);const Lt=oA.morphAttributes.position||oA.morphAttributes.normal||oA.morphAttributes.color,yt=Lt!==void 0?Lt.length:0,XA=hA.get(YA),ft=h.state.lights;if(N===!0&&(y===!0||X!==w)){const nI=X===w&&YA.id===o;sA.setState(YA,X,nI)}let ot=!1;YA.version===XA.__version?(XA.needsLights&&XA.lightsStateVersion!==ft.state.version||XA.outputColorSpace!==OA||kA.isBatchedMesh&&XA.batching===!1||!kA.isBatchedMesh&&XA.batching===!0||kA.isBatchedMesh&&XA.batchingColor===!0&&kA.colorTexture===null||kA.isBatchedMesh&&XA.batchingColor===!1&&kA.colorTexture!==null||kA.isInstancedMesh&&XA.instancing===!1||!kA.isInstancedMesh&&XA.instancing===!0||kA.isSkinnedMesh&&XA.skinning===!1||!kA.isSkinnedMesh&&XA.skinning===!0||kA.isInstancedMesh&&XA.instancingColor===!0&&kA.instanceColor===null||kA.isInstancedMesh&&XA.instancingColor===!1&&kA.instanceColor!==null||kA.isInstancedMesh&&XA.instancingMorph===!0&&kA.morphTexture===null||kA.isInstancedMesh&&XA.instancingMorph===!1&&kA.morphTexture!==null||XA.envMap!==VA||YA.fog===!0&&XA.fog!==KA||XA.numClippingPlanes!==void 0&&(XA.numClippingPlanes!==sA.numPlanes||XA.numIntersection!==sA.numIntersection)||XA.vertexAlphas!==HA||XA.vertexTangents!==_A||XA.morphTargets!==zA||XA.morphNormals!==ht||XA.morphColors!==bt||XA.toneMapping!==Ht||XA.morphTargetsCount!==yt)&&(ot=!0):(ot=!0,XA.__version=YA.version);let WI=XA.currentProgram;ot===!0&&(WI=JQ(YA,BA,kA));let Is=!1,yI=!1,tg=!1;const Ot=WI.getUniforms(),TI=XA.uniforms;if(gA.useProgram(WI.program)&&(Is=!0,yI=!0,tg=!0),YA.id!==o&&(o=YA.id,yI=!0),Is||w!==X){gA.buffers.depth.getReversed()&&X.reversedDepth!==!0&&(X._reversedDepth=!0,X.updateProjectionMatrix()),Ot.setValue(T,"projectionMatrix",X.projectionMatrix),Ot.setValue(T,"viewMatrix",X.matrixWorldInverse);const mI=Ot.map.cameraPosition;mI!==void 0&&mI.setValue(T,f.setFromMatrixPosition(X.matrixWorld)),iA.logarithmicDepthBuffer&&Ot.setValue(T,"logDepthBufFC",2/(Math.log(X.far+1)/Math.LN2)),(YA.isMeshPhongMaterial||YA.isMeshToonMaterial||YA.isMeshLambertMaterial||YA.isMeshBasicMaterial||YA.isMeshStandardMaterial||YA.isShaderMaterial)&&Ot.setValue(T,"isOrthographic",X.isOrthographicCamera===!0),w!==X&&(w=X,yI=!0,tg=!0)}if(kA.isSkinnedMesh){Ot.setOptional(T,kA,"bindMatrix"),Ot.setOptional(T,kA,"bindMatrixInverse");const nI=kA.skeleton;nI&&(nI.boneTexture===null&&nI.computeBoneTexture(),Ot.setValue(T,"boneTexture",nI.boneTexture,GA))}kA.isBatchedMesh&&(Ot.setOptional(T,kA,"batchingTexture"),Ot.setValue(T,"batchingTexture",kA._matricesTexture,GA),Ot.setOptional(T,kA,"batchingIdTexture"),Ot.setValue(T,"batchingIdTexture",kA._indirectTexture,GA),Ot.setOptional(T,kA,"batchingColorTexture"),kA._colorsTexture!==null&&Ot.setValue(T,"batchingColorTexture",kA._colorsTexture,GA));const VI=oA.morphAttributes;if((VI.position!==void 0||VI.normal!==void 0||VI.color!==void 0)&&AA.update(kA,oA,WI),(yI||XA.receiveShadow!==kA.receiveShadow)&&(XA.receiveShadow=kA.receiveShadow,Ot.setValue(T,"receiveShadow",kA.receiveShadow)),YA.isMeshGouraudMaterial&&YA.envMap!==null&&(TI.envMap.value=VA,TI.flipEnvMap.value=VA.isCubeTexture&&VA.isRenderTargetTexture===!1?-1:1),YA.isMeshStandardMaterial&&YA.envMap===null&&BA.environment!==null&&(TI.envMapIntensity.value=BA.environmentIntensity),yI&&(Ot.setValue(T,"toneMappingExposure",l.toneMappingExposure),XA.needsLights&&dh(TI,tg),KA&&YA.fog===!0&&$.refreshFogUniforms(TI,KA),$.refreshMaterialUniforms(TI,YA,O,V,h.state.transmissionRenderTarget[X.id]),gi.upload(T,Zk(XA),TI,GA)),YA.isShaderMaterial&&YA.uniformsNeedUpdate===!0&&(gi.upload(T,Zk(XA),TI,GA),YA.uniformsNeedUpdate=!1),YA.isSpriteMaterial&&Ot.setValue(T,"center",kA.center),Ot.setValue(T,"modelViewMatrix",kA.modelViewMatrix),Ot.setValue(T,"normalMatrix",kA.normalMatrix),Ot.setValue(T,"modelMatrix",kA.matrixWorld),YA.isShaderMaterial||YA.isRawShaderMaterial){const nI=YA.uniformsGroups;for(let mI=0,Ti=nI.length;mI<Ti;mI++){const UE=nI[mI];dA.update(UE,WI),dA.bind(UE,WI)}}return WI}function dh(X,BA){X.ambientLightColor.needsUpdate=BA,X.lightProbe.needsUpdate=BA,X.directionalLights.needsUpdate=BA,X.directionalLightShadows.needsUpdate=BA,X.pointLights.needsUpdate=BA,X.pointLightShadows.needsUpdate=BA,X.spotLights.needsUpdate=BA,X.spotLightShadows.needsUpdate=BA,X.rectAreaLights.needsUpdate=BA,X.hemisphereLights.needsUpdate=BA}function Lh(X){return X.isMeshLambertMaterial||X.isMeshToonMaterial||X.isMeshPhongMaterial||X.isMeshStandardMaterial||X.isShadowMaterial||X.isShaderMaterial&&X.lights===!0}this.getActiveCubeFace=function(){return p},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(X,BA,oA){const YA=hA.get(X);YA.__autoAllocateDepthBuffer=X.resolveDepthBuffer===!1,YA.__autoAllocateDepthBuffer===!1&&(YA.__useRenderToTexture=!1),hA.get(X.texture).__webglTexture=BA,hA.get(X.depthTexture).__webglTexture=YA.__autoAllocateDepthBuffer?void 0:oA,YA.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(X,BA){const oA=hA.get(X);oA.__webglFramebuffer=BA,oA.__useDefaultFramebuffer=BA===void 0};const Dh=T.createFramebuffer();this.setRenderTarget=function(X,BA=0,oA=0){R=X,p=BA,M=oA;let YA=!0,kA=null,KA=!1,jA=!1;if(X){const VA=hA.get(X);if(VA.__useDefaultFramebuffer!==void 0)gA.bindFramebuffer(T.FRAMEBUFFER,null),YA=!1;else if(VA.__webglFramebuffer===void 0)GA.setupRenderTarget(X);else if(VA.__hasExternalTextures)GA.rebindTextures(X,hA.get(X.texture).__webglTexture,hA.get(X.depthTexture).__webglTexture);else if(X.depthBuffer){const zA=X.depthTexture;if(VA.__boundDepthTexture!==zA){if(zA!==null&&hA.has(zA)&&(X.width!==zA.image.width||X.height!==zA.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");GA.setupDepthRenderbuffer(X)}}const HA=X.texture;(HA.isData3DTexture||HA.isDataArrayTexture||HA.isCompressedArrayTexture)&&(jA=!0);const _A=hA.get(X).__webglFramebuffer;X.isWebGLCubeRenderTarget?(Array.isArray(_A[BA])?kA=_A[BA][oA]:kA=_A[BA],KA=!0):X.samples>0&&GA.useMultisampledRTT(X)===!1?kA=hA.get(X).__webglMultisampledFramebuffer:Array.isArray(_A)?kA=_A[oA]:kA=_A,U.copy(X.viewport),b.copy(X.scissor),Z=X.scissorTest}else U.copy(W).multiplyScalar(O).floor(),b.copy(c).multiplyScalar(O).floor(),Z=u;if(oA!==0&&(kA=Dh),gA.bindFramebuffer(T.FRAMEBUFFER,kA)&&YA&&gA.drawBuffers(X,kA),gA.viewport(U),gA.scissor(b),gA.setScissorTest(Z),KA){const VA=hA.get(X.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+BA,VA.__webglTexture,oA)}else if(jA){const VA=BA;for(let HA=0;HA<X.textures.length;HA++){const _A=hA.get(X.textures[HA]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+HA,_A.__webglTexture,oA,VA)}}else if(X!==null&&oA!==0){const VA=hA.get(X.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,VA.__webglTexture,oA)}o=-1},this.readRenderTargetPixels=function(X,BA,oA,YA,kA,KA,jA,OA=0){if(!(X&&X.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let VA=hA.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&jA!==void 0&&(VA=VA[jA]),VA){gA.bindFramebuffer(T.FRAMEBUFFER,VA);try{const HA=X.textures[OA],_A=HA.format,zA=HA.type;if(!iA.textureFormatReadable(_A)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!iA.textureTypeReadable(zA)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}BA>=0&&BA<=X.width-YA&&oA>=0&&oA<=X.height-kA&&(X.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+OA),T.readPixels(BA,oA,YA,kA,RA.convert(_A),RA.convert(zA),KA))}finally{const HA=R!==null?hA.get(R).__webglFramebuffer:null;gA.bindFramebuffer(T.FRAMEBUFFER,HA)}}},this.readRenderTargetPixelsAsync=async function(X,BA,oA,YA,kA,KA,jA,OA=0){if(!(X&&X.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let VA=hA.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&jA!==void 0&&(VA=VA[jA]),VA)if(BA>=0&&BA<=X.width-YA&&oA>=0&&oA<=X.height-kA){gA.bindFramebuffer(T.FRAMEBUFFER,VA);const HA=X.textures[OA],_A=HA.format,zA=HA.type;if(!iA.textureFormatReadable(_A))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!iA.textureTypeReadable(zA))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,ht),T.bufferData(T.PIXEL_PACK_BUFFER,KA.byteLength,T.STREAM_READ),X.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+OA),T.readPixels(BA,oA,YA,kA,RA.convert(_A),RA.convert(zA),0);const bt=R!==null?hA.get(R).__webglFramebuffer:null;gA.bindFramebuffer(T.FRAMEBUFFER,bt);const Ht=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await EG(T,Ht,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,ht),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,KA),T.deleteBuffer(ht),T.deleteSync(Ht),KA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(X,BA=null,oA=0){const YA=Math.pow(2,-oA),kA=Math.floor(X.image.width*YA),KA=Math.floor(X.image.height*YA),jA=BA!==null?BA.x:0,OA=BA!==null?BA.y:0;GA.setTexture2D(X,0),T.copyTexSubImage2D(T.TEXTURE_2D,oA,0,0,jA,OA,kA,KA),gA.unbindTexture()};const Fh=T.createFramebuffer(),jh=T.createFramebuffer();this.copyTextureToTexture=function(X,BA,oA=null,YA=null,kA=0,KA=null){KA===null&&(kA!==0?(Hg("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),KA=kA,kA=0):KA=0);let jA,OA,VA,HA,_A,zA,ht,bt,Ht;const Lt=X.isCompressedTexture?X.mipmaps[KA]:X.image;if(oA!==null)jA=oA.max.x-oA.min.x,OA=oA.max.y-oA.min.y,VA=oA.isBox3?oA.max.z-oA.min.z:1,HA=oA.min.x,_A=oA.min.y,zA=oA.isBox3?oA.min.z:0;else{const VI=Math.pow(2,-kA);jA=Math.floor(Lt.width*VI),OA=Math.floor(Lt.height*VI),X.isDataArrayTexture?VA=Lt.depth:X.isData3DTexture?VA=Math.floor(Lt.depth*VI):VA=1,HA=0,_A=0,zA=0}YA!==null?(ht=YA.x,bt=YA.y,Ht=YA.z):(ht=0,bt=0,Ht=0);const yt=RA.convert(BA.format),XA=RA.convert(BA.type);let ft;BA.isData3DTexture?(GA.setTexture3D(BA,0),ft=T.TEXTURE_3D):BA.isDataArrayTexture||BA.isCompressedArrayTexture?(GA.setTexture2DArray(BA,0),ft=T.TEXTURE_2D_ARRAY):(GA.setTexture2D(BA,0),ft=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,BA.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,BA.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,BA.unpackAlignment);const ot=T.getParameter(T.UNPACK_ROW_LENGTH),WI=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Is=T.getParameter(T.UNPACK_SKIP_PIXELS),yI=T.getParameter(T.UNPACK_SKIP_ROWS),tg=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Lt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Lt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,HA),T.pixelStorei(T.UNPACK_SKIP_ROWS,_A),T.pixelStorei(T.UNPACK_SKIP_IMAGES,zA);const Ot=X.isDataArrayTexture||X.isData3DTexture,TI=BA.isDataArrayTexture||BA.isData3DTexture;if(X.isDepthTexture){const VI=hA.get(X),nI=hA.get(BA),mI=hA.get(VI.__renderTarget),Ti=hA.get(nI.__renderTarget);gA.bindFramebuffer(T.READ_FRAMEBUFFER,mI.__webglFramebuffer),gA.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ti.__webglFramebuffer);for(let UE=0;UE<VA;UE++)Ot&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,hA.get(X).__webglTexture,kA,zA+UE),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,hA.get(BA).__webglTexture,KA,Ht+UE)),T.blitFramebuffer(HA,_A,jA,OA,ht,bt,jA,OA,T.DEPTH_BUFFER_BIT,T.NEAREST);gA.bindFramebuffer(T.READ_FRAMEBUFFER,null),gA.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(kA!==0||X.isRenderTargetTexture||hA.has(X)){const VI=hA.get(X),nI=hA.get(BA);gA.bindFramebuffer(T.READ_FRAMEBUFFER,Fh),gA.bindFramebuffer(T.DRAW_FRAMEBUFFER,jh);for(let mI=0;mI<VA;mI++)Ot?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,VI.__webglTexture,kA,zA+mI):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,VI.__webglTexture,kA),TI?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,nI.__webglTexture,KA,Ht+mI):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,nI.__webglTexture,KA),kA!==0?T.blitFramebuffer(HA,_A,jA,OA,ht,bt,jA,OA,T.COLOR_BUFFER_BIT,T.NEAREST):TI?T.copyTexSubImage3D(ft,KA,ht,bt,Ht+mI,HA,_A,jA,OA):T.copyTexSubImage2D(ft,KA,ht,bt,HA,_A,jA,OA);gA.bindFramebuffer(T.READ_FRAMEBUFFER,null),gA.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else TI?X.isDataTexture||X.isData3DTexture?T.texSubImage3D(ft,KA,ht,bt,Ht,jA,OA,VA,yt,XA,Lt.data):BA.isCompressedArrayTexture?T.compressedTexSubImage3D(ft,KA,ht,bt,Ht,jA,OA,VA,yt,Lt.data):T.texSubImage3D(ft,KA,ht,bt,Ht,jA,OA,VA,yt,XA,Lt):X.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,KA,ht,bt,jA,OA,yt,XA,Lt.data):X.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,KA,ht,bt,Lt.width,Lt.height,yt,Lt.data):T.texSubImage2D(T.TEXTURE_2D,KA,ht,bt,jA,OA,yt,XA,Lt);T.pixelStorei(T.UNPACK_ROW_LENGTH,ot),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,WI),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Is),T.pixelStorei(T.UNPACK_SKIP_ROWS,yI),T.pixelStorei(T.UNPACK_SKIP_IMAGES,tg),KA===0&&BA.generateMipmaps&&T.generateMipmap(ft),gA.unbindTexture()},this.initRenderTarget=function(X){hA.get(X).__webglFramebuffer===void 0&&GA.setupRenderTarget(X)},this.initTexture=function(X){X.isCubeTexture?GA.setTextureCube(X,0):X.isData3DTexture?GA.setTexture3D(X,0):X.isDataArrayTexture||X.isCompressedArrayTexture?GA.setTexture2DArray(X,0):GA.setTexture2D(X,0),gA.unbindTexture()},this.resetState=function(){p=0,M=0,R=null,gA.reset(),mA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return UC}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(A),t.unpackColorSpace=nt._getUnpackColorSpace()}}const RC=[{name:"暮雪",wide:[.24,2.11,-13.86,-2.11,3.01,-31.78,45],tall:[.06,1.98,-11.58,-2.07,3,-31.19,60],focus:16,aperture:.00164,travel:.415},{name:"相伴",wide:[2.39,.821,-20.33,.26,.614,-23.71,35.24],tall:[2.23,1.11,-19.41,.11,1.112,-23.88,64.8],focus:3.66,aperture:.0054,travel:.107},{name:"星门",wide:[-1.61,2.38,-25.64,-.28,2.94,-28.14,44],tall:[-1.63,2.21,-24.97,.07,3.06,-28.13,61],focus:2.81,aperture:.0094,travel:.113},{name:"树梢",wide:[-1.17,7.38,-27.01,-4.24,7.3,-29.18,31.6],tall:[-1.24,7.67,-26.24,-4.31,7.23,-29.31,42],focus:3.84,aperture:.0171,travel:.136},{name:"溪桥",wide:[-10.51,2.28,-28.932,-16.11,2.75,-42.71,41.3],tall:[-11.69,2.34,-29.26,-16.85,2.69,-42.56,51.1],focus:14,aperture:.00182,travel:.291},{name:"晚钟",wide:[-14.81,15.65,-73.61,-27.73,18.64,-96,36.8],tall:[-18.73,15.63,-75.8,-26.61,15.65,-96,52.3],focus:23,aperture:.00163,travel:.53}],{lerp:sM,smootherstep:gM,clamp:He}=lA;function QM(E,A,t=0,I=0,C=0){const s=RC[A],g=1-gM(E.aspect,.48,1.54),[Q,S,i,B,e,a,k]=s.wide.map((Y,n)=>sM(Y,s.tall[n],g)),J=Math.sin(.203*t)*s.travel;E.position.set(Q+J,S+.214*s.travel*Math.sin(.247*t),i+.33*J),E.lookAt(B,e,a),E.rotateY(I),E.rotateX(C),E.fov=k,E.updateProjectionMatrix();const r=Math.hypot(B-Q,e-S,a-i),G=Math.hypot(B-E.position.x,e-E.position.y,a-E.position.z);return{focus:s.focus+G-r+g*[1.43,.87,.67,.55,-.51,-2][A],aperture:s.aperture}}function iM(E,A,t){const I=E.root,C=document.createElement("section");C.className="lookout hide",C.setAttribute("aria-label","看雪景"),C.innerHTML=`
    <div class="vista-bar">
      <button class="vista-back" type="button">返回</button>
      <div class="vista-choices">
        <button type="button" aria-label="上一处" class="vista-prev"></button>
        <span aria-live="polite" aria-atomic="true"></span>
        <button type="button" aria-label="下一处" class="vista-next"></button>
      </div>
      <button type="button" class="vista-save">保存画面</button>
    </div>`,I.appendChild(C);const s=C.querySelector(".vista-next"),g=C.querySelector(".vista-back"),Q=C.querySelector(".vista-save"),S=C.querySelector("span");let i=!1,B=0,e=0,a=0,k=0,J=0,r,G=!1,h=0,Y=0;function n(){I.classList.remove("immersed"),clearTimeout(k),i&&(k=setTimeout(()=>{!i||r||I.querySelector(":focus-visible")||I.classList.add("immersed")},3840))}function l(M){B=e=(RC.length+M)%RC.length,a=A.time,h=Y=0,r=null,G=!0,Q.disabled=!0;const{name:R}=RC[B];S.textContent=R,S.setAttribute("aria-label",R+"，第 "+(B+1)+" 处，共 "+RC.length+" 处"),S.dataset.place="0"+(B+1)+"  /  "+String(RC.length).padStart(2,"0")}function m(M){if(i){if(n(),e=(e+M+RC.length)%RC.length,A.reducedMotion){l(e);return}C.classList.contains("turn")||(C.classList.add("turn"),J=setTimeout(()=>{i&&(l(e),C.classList.remove("turn"))},163))}}function p(){i=!1,r=null,G=!0,clearTimeout(k),clearTimeout(J),I.classList.remove("immersed","scenic"),C.classList.add("hide"),C.classList.remove("turn"),E.viewButton?.focus({preventScroll:!0})}return E.openView=()=>{A.replyKind&&(i=!0,I.classList.add("scenic"),C.classList.remove("hide"),l(0),n(),s.focus({preventScroll:!0}))},C.querySelector(".vista-prev").onclick=()=>m(-1),s.onclick=()=>m(1),g.onclick=p,Q.onclick=()=>{Q.disabled||C.classList.contains("turn")||(n(),E.showPrint(t,RC[B].name+" · 圣诞雪景","雪夜-"+RC[B].name+".png"))},C.addEventListener("pointerdown",M=>{M.target!==C||!M.isPrimary||M.button!==0||(r={x:M.clientX,y:M.clientY,a:h,b:Y,id:M.pointerId,moved:!1},C.setPointerCapture(M.pointerId))}),C.addEventListener("pointermove",M=>{if(!r||M.pointerId!==r.id)return;const R=M.clientX-r.x,o=M.clientY-r.y;!r.moved&&Math.hypot(R,o)<6||(r.moved=!0,h=He(r.a+R/innerWidth*.55,-.227,.227),Y=He(r.b+o/innerHeight*.51,-.146,.146),G=!0)}),C.addEventListener("pointerup",M=>{!r||M.pointerId!==r.id||(!r.moved&&!I.classList.contains("immersed")?I.classList.add("immersed"):(!r.moved||!I.classList.contains("immersed"))&&n(),r=null)}),C.addEventListener("lostpointercapture",()=>{r=null}),C.addEventListener("focusin",n),C.addEventListener("pointerover",M=>{M.target!==C&&n()}),window.addEventListener("keydown",M=>{if(!(!i||document.querySelector("dialog[open]"))){if(n(),M.key==="ArrowRight"||M.key==="ArrowLeft")M.repeat||m(M.key==="ArrowRight"?1:-1);else if(M.key==="Escape")p();else return;M.preventDefault(),M.stopImmediatePropagation()}},!0),{get active(){return i},get dirty(){return G},paint(M){return G&&(G=!1,Q.disabled=!1),i?QM(M,B,A.reducedMotion?0:A.time-a,h,Y):null},reset(){i&&p()}}}function SM(E){const A=E.geometry,t=A.attributes.position,I=A.parameters.widthSegments+1,C=Math.ceil(I/25),s=A.index.array,g=new Map,Q=new v;for(let B=0;B<s.length;B+=3){const e=s[B],a=Math.floor(e%I/25)+C*Math.floor(e/(I*25));let k=g.get(a);k||(k={bounds:new mE,show:!0,list:[]},g.set(a,k)),k.list.push(s[B],s[B+1],s[B+2])}const S=[...g.values()];for(const B of S){B.list=new s.constructor(B.list);for(const e of B.list)B.bounds.expandByPoint(Q.fromBufferAttribute(t,e));B.bounds.applyMatrix4(E.matrixWorld).expandByScalar(.15)}const i=A.index.setUsage(Ck);return B=>{let e=!1;for(const k of S){const J=B.intersectsBox(k.bounds);k.show!==J&&(k.show=J,e=!0)}if(!e)return;let a=0;for(const k of S)k.show&&(i.array.set(k.list,a),a+=k.list.length);A.setDrawRange(0,a),i.clearUpdateRanges(),a&&(i.addUpdateRange(0,a),i.needsUpdate=!0)}}function BM(E){const A=E.geometry;A.boundingBox||A.computeBoundingBox();const t=A.boundingBox.clone().expandByScalar(1.6),I=new at,C=Array.from({length:E.count},(g,Q)=>(E.getMatrixAt(Q,I),I.premultiply(E.matrixWorld),{i:Q,bounds:t.clone().applyMatrix4(I),show:!0}));E.computeBoundingSphere();const s=[E.instanceMatrix,E.instanceColor].filter(Boolean).map(g=>(g.setUsage(Ck),{dst:g,source:g.array.slice(),n:g.itemSize}));return g=>{let Q=!1;for(const i of C){const B=g.intersectsBox(i.bounds);i.show!==B&&(i.show=B,Q=!0)}if(!Q)return;let S=0;for(const{i,show:B}of C)if(B){for(const{source:e,dst:a,n:k}of s)for(let J=0;J<k;J++)a.array[S*k+J]=e[i*k+J];S++}if(E.count=S,S)for(const{dst:i,n:k}of s)i.clearUpdateRanges(),i.addUpdateRange(0,S*k),i.needsUpdate=!0}}function kM(E){E.updateMatrixWorld(!0);const A=[];E.traverse(C=>{if(!C.isMesh||C.castShadow)return;const s=C.geometry;C.isInstancedMesh&&s.attributes.bend&&C.material.isMeshLambertMaterial?A.push(BM(C)):s.type==="PlaneGeometry"&&s.index&&s.groups.length===0&&(s.attributes.trail||s.attributes.shelter)&&A.push(SM(C))});const t=new BQ,I=new at;return C=>{I.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),t.setFromProjectionMatrix(I);for(const s of A)s(t)}}function ts(E,A=!1){const t=E[0].index!==null,I=new Set(Object.keys(E[0].attributes)),C=new Set(Object.keys(E[0].morphAttributes)),s={},g={},Q=E[0].morphTargetsRelative,S=new vA;let i=0;for(let B=0;B<E.length;++B){const e=E[B];let a=0;if(t!==(e.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+B+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const k in e.attributes){if(!I.has(k))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+B+'. All geometries must have compatible attributes; make sure "'+k+'" attribute exists among all geometries, or in none of them.'),null;s[k]===void 0&&(s[k]=[]),s[k].push(e.attributes[k]),a++}if(a!==I.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+B+". Make sure all geometries have the same number of attributes."),null;if(Q!==e.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+B+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const k in e.morphAttributes){if(!C.has(k))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+B+".  .morphAttributes must be consistent throughout all geometries."),null;g[k]===void 0&&(g[k]=[]),g[k].push(e.morphAttributes[k])}if(A){let k;if(t)k=e.index.count;else if(e.attributes.position!==void 0)k=e.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+B+". The geometry must have either an index or a position attribute"),null;S.addGroup(i,k,B),i+=k}}if(t){let B=0;const e=[];for(let a=0;a<E.length;++a){const k=E[a].index;for(let J=0;J<k.count;++J)e.push(k.getX(J)+B);B+=E[a].attributes.position.count}S.setIndex(e)}for(const B in s){const e=Pe(s[B]);if(!e)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+B+" attribute."),null;S.setAttribute(B,e)}for(const B in g){const e=g[B][0].length;if(e===0)break;S.morphAttributes=S.morphAttributes||{},S.morphAttributes[B]=[];for(let a=0;a<e;++a){const k=[];for(let r=0;r<g[B].length;++r)k.push(g[B][r][a]);const J=Pe(k);if(!J)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+B+" morphAttribute."),null;S.morphAttributes[B].push(J)}}return S}function Pe(E){let A,t,I,C=-1,s=0;for(let i=0;i<E.length;++i){const B=E[i];if(A===void 0&&(A=B.array.constructor),A!==B.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=B.itemSize),t!==B.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(I===void 0&&(I=B.normalized),I!==B.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(C===-1&&(C=B.gpuType),C!==B.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=B.count*t}const g=new A(s),Q=new $A(g,t,I);let S=0;for(let i=0;i<E.length;++i){const B=E[i];if(B.isInterleavedBufferAttribute){const e=S/t;for(let a=0,k=B.count;a<k;a++)for(let J=0;J<t;J++){const r=B.getComponent(a,J);Q.setComponent(a+e,J,r)}}else g.set(B.array,S);S+=B.count*t}return C!==void 0&&(Q.gpuType=C),Q}function Li(E,A=1e-4){A=Math.max(A,Number.EPSILON);const t={},I=E.getIndex(),C=E.getAttribute("position"),s=I?I.count:C.count;let g=0;const Q=Object.keys(E.attributes),S={},i={},B=[],e=["getX","getY","getZ","getW"],a=["setX","setY","setZ","setW"];for(let Y=0,n=Q.length;Y<n;Y++){const l=Q[Y],m=E.attributes[l];S[l]=new m.constructor(new m.array.constructor(m.count*m.itemSize),m.itemSize,m.normalized);const p=E.morphAttributes[l];p&&(i[l]||(i[l]=[]),p.forEach((M,R)=>{const o=new M.array.constructor(M.count*M.itemSize);i[l][R]=new M.constructor(o,M.itemSize,M.normalized)}))}const k=A*.5,J=Math.log10(1/A),r=Math.pow(10,J),G=k*r;for(let Y=0;Y<s;Y++){const n=I?I.getX(Y):Y;let l="";for(let m=0,p=Q.length;m<p;m++){const M=Q[m],R=E.getAttribute(M),o=R.itemSize;for(let w=0;w<o;w++)l+=`${~~(R[e[w]](n)*r+G)},`}if(l in t)B.push(t[l]);else{for(let m=0,p=Q.length;m<p;m++){const M=Q[m],R=E.getAttribute(M),o=E.morphAttributes[M],w=R.itemSize,U=S[M],b=i[M];for(let Z=0;Z<w;Z++){const K=e[Z],F=a[Z];if(U[F](g,R[K](n)),o)for(let L=0,V=o.length;L<V;L++)b[L][F](g,o[L][K](n))}}t[l]=g,B.push(g),g++}}const h=E.clone();for(const Y in E.attributes){const n=S[Y];if(h.setAttribute(Y,new n.constructor(n.array.slice(0,g*n.itemSize),n.itemSize,n.normalized)),Y in i)for(let l=0;l<i[Y].length;l++){const m=i[Y][l];h.morphAttributes[Y][l]=new m.constructor(m.array.slice(0,g*m.itemSize),m.itemSize,m.normalized)}}return h.setIndex(B),h}const{min:VE,max:Rg,abs:HC,cos:wi,sin:OE,PI:rk,hypot:mg}=Math,CQ=lA.smoothstep,ps=lA.lerp,kQ=E=>()=>(E=Math.imul(1664525,E)+1013904223>>>0)/4294967296;function eM(E,A,t){const I=kQ(14021);for(const[C,s,g,Q,S]of[[-42,-94,6.7,22,2.8],[-35,-100,3.8,13,2.21],[-32,-91,2.7,10,1.09],[-35,-83,4.2,20,1.85],[-31,-81,2.8,11,1.26],[-37,-77,3.1,9,1.6],[-23.6,-84,2.34,8,.77],[-20.4,-81,3.2,12,1.43],[-17.55,-79.1,2.56,12,1.07],[-21.8,-91,1.6,11,.87],[-21.7,-88.2,1.15,9,.69],[-23.5,-85.7,1.29,12,.91],[-22.7,-82.4,2.11,13,1.23],[-31,-86.3,2.9,23,1.18],[-31.6,-89.5,1.54,9,1.37],[-21.6,-96.5,1.2,10,1.19],[-19.4,-94,1.8,6,.67],[-17.6,-99,2.18,7,.76],[-38,-109,6.1,19,2.75],[-25,-109,5.3,11,1.53],[-5,-100,5.7,20,2.97],[1,-91,4.1,16,2.37]])for(let i=0;i<Q;i++){const B=2*rk*I(),e=g*Math.sqrt(I()),a=C+wi(B)*e,k=s+OE(B)*e,J=S*(.27+.74*I()**1.42);if(t(a,k)<2.75||mg(a+26,k+96)<3.72||k>-73.8||k>-94&&HC(a+25.83-1.86*OE((k+93)*.333))<1.25+J*.53)continue;const r=A(a,k);mg(A(a+.28,k)-A(a-.28,k),A(a,k+.28)-A(a,k-.28))/.56>(J<1?1.76:1.24)||r<0||HC(a+26-.41*(k+96))<3.12&&r+J*3.68>14.36||E.some(h=>HC(k-h.z)<2&&mg(a-h.x,k-h.z)<.49*(h.s+J))||E.push({x:a,z:k,s:J,rot:B,summit:!0})}for(const[C,s,g]of[[-20.57,-93.52,1.69],[-19.89,-95.13,.94],[-20.34,-91.73,.59],[-21.48,-92.13,.719],[-20.09,-94.33,.45],[-19.67,-96.01,.64],[-20.09,-90.94,.993],[-21.33,-90.12,.373],[-28.24,-91.34,.68],[-27.82,-90.64,.342],[-28.06,-89.49,.48],[-29.95,-94.29,1.355],[-29.26,-93.52,.67],[-30.74,-92.77,.423]])E.some(Q=>HC(s-Q.z)<2&&mg(C-Q.x,s-Q.z)<.435*(Q.s+g))||E.push({x:C,z:s,s:g,rot:1.6*C+.7*s,summit:!0})}function aM(E,A,t,I){const C=A.ground.geometry,s=C.attributes.position,g=C.parameters.widthSegments,Q=g+1,S=Z=>s.getX(Z),i=Z=>s.getZ(Z*Q);function B(Z,K,F){let L=0,V=0;for(;Z(L)<K;)L++;for(;Z(V+1)<F;)V++;const O=[];for(let x=L;x<V;x++){const j=Z(x),W=Z(x+1),c=Math.ceil((W-j)/.58);for(let u=0;u<c;u++)O.push({value:ps(j,W,u/c),i:x,u:u/c})}return O.push({value:Z(V),i:V-1,u:1}),{samples:O,first:L,last:V}}const e=B(S,-55,-8),a=B(i,-117,-72),k=e.samples,J=a.samples,r=C.index.array,G=new r.constructor(r.length-6*(e.last-e.first)*(a.last-a.first));let h=0;for(let Z=0;Z<C.parameters.heightSegments;Z++){const K=Z*g*6;Z<a.first||Z>=a.last?(G.set(r.subarray(K,K+6*g),h),h+=6*g):(G.set(r.subarray(K,K+6*e.first),h),h+=6*e.first,G.set(r.subarray(K+6*e.last,K+6*g),h),h+=6*(g-e.last))}C.setIndex(new $A(G,1));const Y=new qt(1,1,k.length-1,J.length-1),n=Y.attributes.position,l=new Float32Array(n.count*3),m=new Float32Array(n.count).fill(4),p=new Float32Array(n.count);for(let Z=0;Z<J.length;Z++)for(let K=0;K<k.length;K++){const F=Z*k.length+K,{value:L,i:V,u:O}=k[K],{value:x,i:j,u:W}=J[Z],c=j*Q+V,u=s.getY(c+1)*VE(O,1-W)+s.getY(c+Q)*VE(W,1-O)+s.getY(c)*Rg(0,1-O-W)+s.getY(c+Q+1)*Rg(0,O+W-1),q=CQ(VE(L-k[0].value,k[k.length-1].value-L,x-J[0].value,J[J.length-1].value-x),0,2.2),N=A.heightAt(L,x);p[F]=q,n.setXYZ(F,L,ps(u,N,q),x)}Y.computeVertexNormals();const M=Y.attributes.normal,R=new uA(16445664),o=new uA(5984337),w=new uA;for(let Z=0;Z<n.count;Z++){const K=n.getX(Z),F=n.getY(Z),L=n.getZ(Z),V=I(.89*K,.84*L),O=I(K*.57+F*.24,L*.79+F*2.62+V),x=I(K*.36+L*.81,1.36*F-.48*K+.28*V),j=M.getY(Z)+.122*V+.107*O+.091*x,W=1-CQ(j,.57,.929),c=.91+.087*x+.04*O+.07*M.getX(Z);if(w.copy(R).lerp(o,W*.56).multiplyScalar(c),p[Z]<1){const u=k[Z%k.length],q=J[Math.floor(Z/k.length)],N=u.u,y=q.u,d=q.i*Q+u.i,f=C.attributes.color.array;for(let P=0;P<3;P++){const _=ps(ps(f[d*3+P],f[(d+1)*3+P],N),ps(f[(d+Q)*3+P],f[(d+Q+1)*3+P],N),y);l[Z*3+P]=ps(_,P===0?w.r:P===1?w.g:w.b,p[Z])}}else w.toArray(l,Z*3)}const U=(Z,K)=>{let F=0,L=Z.length-1;for(;F+1<L;){const V=F+L>>1;Z[V].value<=K?F=V:L=V}return F};for(const Z of t){const{x:K,z:F,s:L}=Z;if(K<k[0].value||K>=k[k.length-1].value||F<J[0].value||F>=J[J.length-1].value)continue;const V=U(k,K),O=U(J,F),x=O*k.length+V,j=(K-k[V].value)/(k[V+1].value-k[V].value),W=(F-J[O].value)/(J[O+1].value-J[O].value);Z.soil=n.getY(x+1)*VE(j,1-W)+n.getY(x+k.length)*VE(W,1-j)+n.getY(x)*Rg(0,1-j-W)+n.getY(x+k.length+1)*Rg(0,j+W-1);const c=U(k,K+L*2.1)+1,u=U(J,F+L*3.6)+1;for(let q=U(k,K-L);q<=c;q++)for(let N=U(J,F-L);N<=u;N++){const y=(k[q].value-K)/L,d=(J[N].value-F)/L,f=(y-.37*d)**2*3.8+(d-1.09)**2*.76,P=.37*Math.exp(-3.6*(y*y+d*d))+.229*Math.exp(-f),_=(q+N*k.length)*3;l[_]*=1-P,l[_+1]*=1-.93*P,l[_+2]*=1-.82*P}}Y.setAttribute("color",new $A(l,3)),Y.setAttribute("trail",new $A(m,1));const b=new PA(Y,nk());b.receiveShadow=!0,E.add(b),GM(E,A.heightAt,I)}let Jg;function hM(){if(Jg)return Jg;const E=document.createElement("canvas");E.width=1536,E.height=384;const A=E.getContext("2d"),t=kQ(9921),I=(C,s,g,Q,S,i)=>{A.beginPath(),A.moveTo(C,s),A.lineTo(g,Q),A.lineWidth=S,A.strokeStyle=i,A.stroke()};A.lineCap="round";for(let C=0;C<8;C++){const s=192*C+96,g=(t()-.5)*18,Q=.52+t()*.4,S=B=>s+g*(1-B)+2*OE(6*B+C);I(s,383,s+g,10,3,"#47433f"),I(s,382,S(.42),154,7,"#3a3333");const i=.16+.39*t();for(let B=0;B<51;B++){const e=(B+.85*t())/56,a=B%2?1:-1,k=a*(.35+.931*t())*66*e**Q,J=S(e),r=6+e*353,G=HC(k)*(.12+.52*t())-4,h=["#1d3a31","#294037","#34473c","#2a4041"][B%4];I(J,r,J+k,r+G,4,h);for(let Y=0;Y<19;Y++){const n=Y/19,l=J+k*n,m=r+G*n,p=(.47+.58*e)*(1-.56*n),M=l+a*p*(4+16*t()),R=m+p*(11+20*t());I(l,m,M,R,3+5*p,h),I(M,R,M+a*3,R+6,2,"#435548"),t()<i&&I(l,m-2,M,m+2+4*p,2.9+1.7*t(),t()>.4?"#788889":"#a1a7a8")}}}return Jg=new jI(E),Jg.colorSpace=_t,Jg}function JM(E,A,t,I){const C=A.attributes.position,s=A.attributes.normal,g=[],Q=[],S=[],i=[],B=kQ(25126+t),e=new Float32Array(C.count),a=A.parameters.widthSegments+1;for(let r=0;r<C.count-a-1;r++){const G=C.getX(r),h=C.getY(r),Y=C.getZ(r);if(Y>-112||G<-129||G>91||h<.42||s.getY(r)<.41)continue;const n=1-CQ(h,11+4*t,24+7*t),l=I(G*.054+t*.97,Y*.083),m=I(.186*G+.07*Y,.142*Y),p=CQ(.67*l+.47*m+.13*I(.69*G,.31*Y),-.27,.42),M=(.02+.94*p**2)*n;if(B()>M)continue;const R=1+Math.floor(B()*2.1*p),o=(1.51+2.57*B()**1.58)*(.56+.46*n);for(let w=0;w<R;w++){const U=w?.51+.43*B():.27*B(),b=(1-U)*B(),Z=c=>(1-U-b)*c(r)+U*c(r+1)+b*c(r+a),K=Z(c=>C.getX(c)),F=Z(c=>C.getY(c)),L=Z(c=>C.getZ(c)),V=o*(w?.38+.43*B():1),O=V*(.199+.124*B()),x=(B()-.5)*.109*V,j=.55+.68*B()+.15*s.getX(r),W=B()*.98-.48;for(let c=0;c<2;c++){const u=g.length/3,q=W+rk*.5*c,N=Math.floor(8*B());for(let y=0;y<4;y++){const d=y%2,f=Math.floor(y/2),P=O*(2*d-1);g.push(K+wi(q)*P+x*f,F-.206+V*f,L+OE(q)*P),Q.push((N+.01+.98*d)/8,f);const _=j*(.41+.48*f);S.push(.88*_,.94*_,_)}i.push(u,u+2,u+3,u,u+3,u+1)}}for(let w=0;w<=4;w++){const U=r+w*a;for(let b=-1;b<=2;b++){const Z=U+b;if(Z>=C.count)continue;const K=.92*Math.exp(-.86*(b-.24*w)**2-.18*(w-.61)**2);e[Z]=1-(1-e[Z])*(1-K*VE(1,o*.42))}}}A.setAttribute("shelter",new $A(e,1));const k=new vA;for(const[r,G,h]of[["position",g,3],["color",S,3],["uv",Q,2]])k.setAttribute(r,new LA(G,h));k.setIndex(i);const J=new dC({color:16777215,map:hM(),vertexColors:!0,alphaTest:.27,side:Bt,fog:!1});J.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight*=vec3(.573,.66,.79);
      outgoingLight+=vec3(.041,.038,.06);
      #include <opaque_fragment>`)},E.add(new PA(k,J))}function nk(){const E=kQ(961141),A=Uint8Array.from({length:256*256},()=>E()*256),t=new iI(A,256,256,MC);t.wrapS=t.wrapT=RI,t.minFilter=CI,t.magFilter=Vt,t.generateMipmaps=t.needsUpdate=!0;const I=new Xt({vertexColors:!0,roughness:.979});return I.onBeforeCompile=C=>{C.uniforms.bedrock={value:t};const s=`varying vec3 bedPos; varying vec3 bedNormal;
`;C.vertexShader=s+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bedPos=(modelMatrix*vec4(position,1.)).xyz;bedNormal=normalize(mat3(modelMatrix)*normal);`),C.fragmentShader=s+`uniform sampler2D bedrock;
`+C.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec2 cut=vec2(bedPos.x*.81-bedPos.z*.59,bedPos.y-.23*bedPos.x+.21*bedPos.z);
      float split=texture2D(bedrock,cut*.0041).r;
      float cleft=texture2D(bedrock,cut*vec2(.009,.027)+split*.0037).r;
      float bands=texture2D(bedrock,cut*vec2(.021,.096)+cleft*.006+split*.014).r;
      float shard=texture2D(bedrock,cut*vec2(.056,.039)+bands*.004).r;
      float fleck=texture2D(bedrock,cut*.114).r;
      float deposit=bedNormal.y+.31*(cleft-.5)+.28*(bands-.5)+.21*(shard-.5)+.19*(split-.5);
      float snow=smoothstep(.524,.768,deposit);
      vec3 rock=mix(vec3(.058,.054,.06),vec3(.31,.259,.241),.69*bands+.31*shard);
      rock*=.49+.48*cleft+.6*split+.24*fleck;
      vec3 drifts=diffuseColor.rgb*(.74+.29*split+.16*cleft+.07*shard);
      diffuseColor.rgb=mix(rock,drifts,snow);
      vec3 chipped=vec3(shard-.5,bands-.5,fleck-.5);
      normal=normalize(normal+mat3(viewMatrix)*chipped*mix(.54,.16,snow));
      `)},I}function GM(E,A,t){const I=kQ(23193),C=new xI(1,1);C.deleteAttribute("normal"),C.deleteAttribute("uv");const s=Li(C),g=s.attributes.position;C.dispose();const Q=[],S=[],i=[],B=new uA,e=new uA(6445152),a=new uA(15394526);for(const[r,G,h,Y,n]of[[-22.46,-89.1,2.31,49,.71],[-21.6,-86.34,2.91,52,.86],[-23.3,-83.12,2.5,41,.51],[-19.66,-89.75,3.16,49,.86],[-21.4,-94.71,1.66,18,.55],[-29.93,-84.95,3.69,37,.88],[-32.4,-89.78,3.1,41,.75],[-34.9,-86,4.7,28,.57],[-26.39,-89.16,1.44,12,.43]])for(let l=0;l<Y;l++){const m=I()*2*rk,p=h*Math.sqrt(I()),M=r+p*wi(m),R=G+p*OE(m),o=A(M,R),w=n*(.22+1.17*I()**2.29),U=-25.83+1.86*OE((R+93)*.333);if(HC(M-U)<1.02+w||o<1||mg(M+26,R+96)<3.5)continue;const b=.32+I()*.43,Z=wi(b),K=OE(b),F=w*(.75+.79*I()),L=w*(.51+.36*I()),V=w*(.26+.37*I()),O=.61+.53*I(),x=Q.length/3;for(const j of s.index.array)i.push(x+j);for(let j=0;j<g.count;j++){const W=g.getX(j),c=g.getY(j),u=g.getZ(j),q=t(M+W*2.16+c*.87,R-2.86*u),N=(1+.142*q)/Rg(.687,HC(W),HC(c),HC(u))**.86,y=W*F*N+.31*V*c,d=u*L*N-.24*V*c,f=M+Z*y-K*d,P=R+K*y+Z*d,_=o+V*(c*N-.23)+y*.195-.24*d+.091*w*q,IA=VE(_,A(f,P)+V*(c*N+.07)+.219*w);Q.push(f,IA,P);const rA=CQ(c+.18*q,.19,.52);B.copy(e).lerp(a,rA).multiplyScalar((.72+.29*c+.17*q)*O),S.push(B.r,B.g,B.b)}}s.dispose();const k=new vA;k.setAttribute("position",new LA(Q,3)),k.setAttribute("color",new LA(S,3)),k.setIndex(i),k.computeVertexNormals();const J=new PA(k,nk());J.receiveShadow=!0,E.add(J)}const Lg=128,NB=256,zC=8,_e=.1875,Yt=128,WS=new WeakMap,{abs:cs,sin:pi,cos:dB,max:OC,min:XI,hypot:$e}=Math,dE=lA.smoothstep,rM=[[.22,.37],[.16,.177]];let JE;function nM(){if(JE)return JE;const E=new Uint8Array(Yt*Yt*2*4);for(let A=0;A<2;A++){const[t,I]=rM[A],C=new Float32Array(Yt*Yt),s=new Float32Array(Yt*Yt),g=(B,e,a,k)=>$e(B/a,e/k)-1;let Q=13431+A;const S=()=>(Q=Math.imul(Q,1664525)+1013904223>>>0)/4294967296;for(let B=0;B<Yt;B++)for(let e=0;e<Yt;e++){const a=B*Yt+e,k=((e+.5)/Yt-.5)*t+67e-5*(S()-.5),J=((B+.5)/Yt-.5)*I+83e-5*(S()-.5),r=cs(k);let G,h;if(A){const n=XI(g(k,J+.014,.022,.019),g(r-.012,J+.025,.014,.012)),l=g(r-.011-(J-.029)*.08,J-.029,.0094,.0154),m=g(r-.033+(J-.011)*.23,J-.011,.0096,.014),p=g(r-.011,J-.049,.0022,.0047);G=XI(n*.016,l*.011,m*.011,p*.0031),h=.19*(1-dE(g(k,J,.049,.057),-.38,.12))+.81*(1-dE(G,-.0057,.0037))}else{const n=.012*Math.exp(-((J+.043)**2)/65e-5),l=g(k,J-.086,.061,.054),m=OC(r-.06+n,cs(J-.046)-.052),p=OC(r-.035,cs(J+.035)-.038),M=OC(g(k,J+.089,.055,.066)*.058,J+.055);G=XI(l*.054,m,p,M);const R=dE(dB(345*J-cs(k)*135),.04,.92),o=1-dE(cs(k),.001,.004),w=1-.31*R-.19*o;h=(1-dE(G,-.009,.006))*w*(1-.42*n/.012)}const Y=.68+.21*pi(k*321+J*83)+.13*S();s[a]=Y*dE(G,-.002,.004)*(1-dE(G,.005,A?.012:.016)),C[a]=XI(1,h*(.965+.07*S()))}for(let B=0;B<52;B++){const e=S()*Math.PI*2,a=.88+.53*S(),k=Yt*(.5+dB(e)*a*(A?.32:.33)),J=Yt*(.47+pi(e)*a*(A?.31:.36)),r=.8+2.9*S();for(let G=OC(1,Math.floor(J-r));G<XI(Yt-1,J+r);G++)for(let h=OC(1,Math.floor(k-r));h<XI(Yt-1,k+r);h++){const Y=G*Yt+h;s[Y]=OC(s[Y],.81*OC(0,1-$e(k-h,J-G)/r)*(1-C[Y]))}}const i=B=>(.37*s[B]-C[B])*(A?.009:.017);for(let B=0;B<Yt*Yt;B++){const e=4*(B+A*Yt*Yt),a=(k,J)=>128+Math.round(126*lA.clamp((i(B-k)-i(B+k))*Yt/(2*J),-1,1));E[e]=B%Yt===0||B%Yt===Yt-1?128:a(1,t),E[e+1]=B<Yt||B>=Yt*(Yt-1)?128:a(Yt,I),E[e+2]=Math.round(255*C[B]),E[e+3]=Math.round(255*XI(1,s[B]))}}return JE=new iI(E,Yt,Yt*2),JE.minFilter=CI,JE.magFilter=Vt,JE.generateMipmaps=JE.needsUpdate=!0,JE}function Sh(E){if(WS.has(E))return WS.get(E);const A=new iI(new Float32Array(Lg*NB*zC*4),Lg*zC,NB,ZI,LI);A.needsUpdate=!0;const t={texture:A,cells:new Map,wave:new v,fullUpload:!1,gold:[new v,new v]};return A.onUpdate=()=>{t.fullUpload=!1},WS.set(E,t),t}function yS(E,A,t){const{texture:I,cells:C}=E,s=I.image.data,{x:g,z:Q,radius:S}=A,i=k=>XI(Lg-1,OC(0,Math.floor((k+12)/_e))),B=k=>XI(NB-1,OC(0,Math.floor((k+32)/_e))),e=i(g-S),a=i(g+S);for(let k=B(Q-S);k<=B(Q+S);k++){for(let J=e;J<=a;J++){const r=k*Lg+J,G=r*zC*4,h=C.get(r)||[];if(t)h.push(A),C.set(r,h);else{const Y=h.indexOf(A);Y!==-1&&h.splice(Y,1),h.length===0&&C.delete(r)}s.fill(0,G,G+zC*4);for(let Y=0;Y<XI(h.length,zC);Y++){const n=h[h.length-1-Y],l=G+4*Y;s[l]=n.x,s[l+1]=n.z,s[l+2]=n.angle,s[l+3]=n.progress}}E.fullUpload||I.addUpdateRange((k*Lg+e)*zC*4,(a-e+1)*zC*4)}I.needsUpdate=!0}class Aa{constructor(A,t,{paw:I,goldRgb:C,max:s}){this.grid=Sh(t.ground.material),this.paw=I,this.grid.gold[Number(I)].fromArray(C),this.entries=new Array(s),this.head=0,this.focus=null}spawn(A,t,I,C=0){if(this.paw){const i=this.entries.length;for(let B=1;B<=XI(8,this.head,i);B++){const e=this.entries[(this.head-B)%i];if((e.x-A)**2+(e.z-t)**2<.072**2)return}}const s=this.head++%this.entries.length,g=this.entries[s];g&&yS(this.grid,g,!1);const Q=pi(A*15.16-t*25.3),S={x:A,z:t,angle:I+.072*Q,radius:this.paw?.12:.218,progress:(this.paw?-1:1)*(1+lA.clamp(C,0,1))};this.entries[s]=S,yS(this.grid,S,!0)}follow(A,t,I,C){const s=this.entries.length,g=pi(I),Q=dB(I);for(let S=1;S<=XI(12,this.head,s);S++){const{x:i,z:B}=this.entries[(this.head-S)%s],e=t.x-i,a=t.z-B;if(e*g+a*Q<.32||e*e+a*a>1.35**2||cs(e*Q-a*g)>.31)continue;const k=this.focus??(this.focus=new v(i,0,B)),J=1-Math.exp(-10*C);k.x+=(i-k.x)*J,k.z+=(B-k.z)*J,k.y=A(k.x,k.z);return}this.focus=null}applyShimmer(A,t,I){this.grid.wave.set(A,t,I)}clear(){for(const A of this.entries)A&&yS(this.grid,A,!1);this.entries.fill(null),this.head=0,this.focus=null,this.grid.wave.set(0,0,0),this.grid.cells.size||(this.grid.fullUpload=!0,this.grid.texture.clearUpdateRanges(),this.grid.texture.needsUpdate=!0)}}function oM(E,A){const t=Sh(A);Object.assign(E.uniforms,{trackGrid:{value:t.texture},padRelief:{value:nM()},trackWave:{value:t.wave},trackGold:{value:t.gold}}),E.fragmentShader=`
    uniform sampler2D trackGrid;
    uniform sampler2D padRelief;
    uniform vec3 trackWave;
    uniform vec3 trackGold[2];
`+E.fragmentShader.replace("#include <lights_physical_fragment>",`
    vec2 stampPos=snowPos.xz;
    vec2 stampCell=floor((stampPos+vec2(12.,32.))/.1875);
    float footprintPixel=max(length(dFdx(stampPos)),length(dFdy(stampPos)));
    if(all(greaterThanEqual(stampCell,vec2(0.)))&&all(lessThan(stampCell,vec2(128.,256.)))){
      vec2 slope=vec2(0.);
      vec3 goldGlow=vec3(0.);
      float depression=0.,bank=0.,shine=0.;
      vec3 eye=cameraPosition-snowPos;
      vec2 parallax=eye.xz/max(.36*length(eye),eye.y);
      for(int slot=0;slot<${zC};slot++){
        vec4 mark=texelFetch(trackGrid,ivec2(int(stampCell.x)*${zC}+slot,int(stampCell.y)),0);
        if(mark.w==0.)break;
        bool paw=mark.w<0.;
        float p=abs(mark.w)-1.;
        float cYaw=cos(mark.z),sYaw=sin(mark.z);
        mat2 toLocal=mat2(cYaw,sYaw,-sYaw,cYaw);
        vec2 span=paw?vec2(.16,.177):vec2(.22,.37);
        // A compressed heel and a rolling toe do not leave identical
        // impressions. Preserve the step centre and vary only the load.
        float pressure=sin(dot(mark.xy,vec2(23.53,-16.79)));
        span*=vec2(.98+.042*pressure,.994-.021*pressure);
        vec2 st=.5+toLocal*(stampPos-mark.xy)/span;
        if(any(lessThan(st,vec2(0.)))||any(greaterThan(st,vec2(1.))))continue;
        vec2 atlasOffset=vec2(0.,paw?.5:0.);
        vec2 atlasScale=vec2(1.,.5);
        float level=clamp(log2(max(.0001,footprintPixel)*128./span.x),0.,4.);
        vec4 imprint=textureLod(padRelief,atlasOffset+st*atlasScale,level);
        if(imprint.b>.04){
          // The darker floor of a print falls behind the snow lip in
          // oblique shots. Limit the offset at grazing incidence.
          vec2 shift=toLocal*parallax*(paw?.004:.008)*imprint.b/span;
          imprint=textureLod(padRelief,atlasOffset+clamp(st-shift,.02,.98)*atlasScale,level);
        }
        float weight=.947+.069*pressure;
        imprint.ba*=weight;
        if(imprint.b+.44*imprint.a>depression+.44*bank){
          slope=(imprint.rg*255.-128.)/126.*toLocal;
          depression=imprint.b;
          bank=imprint.a;
        }
        if(trackWave.x>0.){
          float front=1.12-1.28*trackWave.x;
          // Let the light catch individual crystals at slightly different
          // moments. The shimmer stays inside the existing relief atlas.
          float phase=pressure*.93+mark.z*.67;
          float lit=smoothstep(front-.16,front+.12,p+.021*pressure)*
            (.87+.105*sin(trackWave.y*3.2+p*18.+phase));
          // The light travels back along both trails. Ice loses its glow
          // behind the wave, revealing the pressed snow once more.
          float elapsed=trackWave.z-(.6+3.73*(1.-p));
          float embers=mix(.121,.023,smoothstep(3.46,6.,elapsed));
          float cooling=1.-(1.-embers)*smoothstep(.47,2.45,elapsed);
          float crystal=smoothstep(.49,.89,c);
          float wall=clamp(length(imprint.rg-.5)*2.,0.,1.);
          float glow=lit*cooling*(imprint.b*(.536+.063*pressure+.103*wall+.105*crystal)
            +imprint.a*(.127+.147*crystal));
          goldGlow=max(goldGlow,(paw?trackGold[1]:trackGold[0])*glow);
          shine=max(shine,glow);
        }
      }
      vec3 indent=mat3(viewMatrix)*vec3(slope.x,0.,slope.y);
      normal=normalize(normal+indent*.74);
      // Blue skylight in the hollow, warm powder and glancing light on
      // the displaced rim. Keep the original directional and lamp light.
      float lipLight=clamp(dot(slope,vec2(-.36,-.93)),-1.,1.);
      diffuseColor.rgb*=vec3(1.)-vec3(.49,.438,.377)*depression;
      diffuseColor.rgb*=1.+.195*bank+.167*lipLight;
      diffuseColor.rgb*=1.+.072*depression*(b-.5);
      roughnessFactor=clamp(roughnessFactor-.136*depression+.08*bank,.52,.97);
      totalEmissiveRadiance+=vec3(1.,.76,.49)*(.031*bank+.19*bank*smoothstep(.64,.94,c)+.071*max(0.,lipLight));
      totalEmissiveRadiance+=goldGlow*(1.+.098*shine);
    }
    #include <lights_physical_fragment>`)}const dI=new v(-26,0,-96),{sin:Os,cos:Bh,abs:_I,exp:Ri}=Math,lt=lA.smoothstep,ME=lA.lerp;function cg(E,A){let t=Math.imul(E,1540483477)^Math.imul(A,668265261);return t=Math.imul(t^t>>>16,2246822507),((t^t>>>13)>>>0)/2147483648-1}function fA(E,A){const t=Math.floor(E),I=Math.floor(A),C=E-t,s=A-I,g=C*C*(3-2*C),Q=s*s*(3-2*s);return ME(ME(cg(t,I),cg(t+1,I),g),ME(cg(t,I+1),cg(t+1,I+1),g),Q)}function ok(E){const A=-E-31,t=Math.max(0,E+36);return-9.2-.045*A-(4.4+1.8*Os(.077*A))*Os(.19*A-.1)-.15*t*t}function Dg(E,A){return A<-28?_I(E-ok(A)):100}function uS(E){const A=-10.94-.157*(E+30.44)**2;return ME(A,ok(E),lt(-E,32.8,38))+.73*Ri(-(((E+30.46)/3.57)**2))-.83*Ri(-(((E+36.59)/2.62)**2))}function Yk(E){const A=(uS(E+.04)-uS(E-.04))/.08,t=Math.hypot(1,A),I=1.78+.248*Os(.46*E+1.44)+.142*fA(.62*E,4)+.122*fA(.206*E,1.4)+.22*lt(E,-38,-28),C=ME(-.31+.0034*(-E-22),-1.34+.013*(E+50),lt(-E,52,70));return{center:uS(E),stretch:t,width:I,elevation:C}}function YM(E,A,t=0){if(A<-72||A>-19||E>1||E<-41)return!1;const{center:I,stretch:C,width:s}=Yk(A);return _I(E-I)<(s+t)*C}function kh(E,A,t){if(A<-78||A>-18||E>1||E<-41)return t;const{center:I,stretch:C,width:s,elevation:g}=Yk(A),Q=(E-I)/C;if(_I(Q)>s+3.15)return t;const S=fA(E*1.84,A*1.13),i=fA(E*.49,A*.76),B=_I(Q)-s+.207*i+.119*S,e=.252+.081*i+.033*S+.047*fA(.27*E,.28*A),a=g-.313+.031*S,k=g+e+.14*lt(B,.3,1.32),J=ME(a,k,lt(B,-.56,.49)),r=lt(-A,18,22)*(1-lt(-A,69,78));return ME(t,J,r*(1-lt(B,.53,2.9)))}function lM(E){const A=E.ground.geometry,t=A.attributes.position;for(let I=0;I<t.count;I++){const C=t.getX(I),s=t.getZ(I);C>-5||C<-41||s<-31||s>-18||t.setY(I,kh(C,s,t.getY(I)))}t.needsUpdate=!0,A.computeVertexNormals()}const HI={left:-21.99,right:-8.76,z:-40.83,rise:.804,rail:.927};function eh(E){return[E(HI.left,HI.z)+.105,E(HI.right,HI.z)+.13]}function ah(E,A){const t=lt(-A,31,42),I=_I(E-ok(A)),C=lt(I,2.15,14),s=8.4*Ri(-(((E-dI.x)/18)**2+((A-dI.z)/19)**2))+3*Ri(-(((E-dI.x+13)/24)**2+((A-dI.z-2)/15)**2)),g=lt(-A,64,86),Q=fA(.14*E-.08*A,.19*A),S=fA(.29*E+.04*A+Q,.38*A+Q*.4),i=fA(E*.079,A*.057)+.32*fA(.22*E,.17*A)+g*(1.7*Q+.74*S+.31*fA(.88*E,.7*A));return t*(-1.15+.014*(A+35)+C*(3.8+2.1*Os(A*.099+E*.045)+s+i))}const MM=ah(dI.x,dI.z);function ta(E,A){if(A>=-31)return 0;const t=lt(Math.hypot(E-dI.x,A-dI.z),3,11.5),I=kh(E,A,ME(MM,ah(E,A),t));if(A>-72||A<-119||E<-56||E>-7)return I;const C=-25.83+1.86*Os((A+93)*.333),s=lt(-A,72,82)*(1-lt(-A,108,119))*lt(_I(E-C),1.1,3.6)*lt(E,-56,-47)*(1-lt(E,-17,-7))*lt(Dg(E,A),2.7,6.8)*lt(Math.hypot(E+26,A+96),3.6,6.8),g=fA(.227*E+.115*A,.209*A),Q=E*.71+A*.37+.62*g,S=fA(Q,.347*A),i=fA(Q*2.17,.83*A-.31*E),B=lt(E,-21.42,-19.16)*(1-lt(E,-17.24,-15))*lt(-A,84,89)*(1-lt(-A,96,100)),e=I*.75+.68*S+.31*A,a=.38*Math.sin(3.9*e)+.16*Math.sin(8.13*e+i);return I+s*(.81*g+.52*S+.167*i+.096*fA(E*2.64,A*1.85)+B*(a+.42*i))}function wM(E,A){const t=new qt(1,1,18,264),I=t.attributes.position,C=[],s=new uA(12833500),g=new uA(7571098),Q=new uA,S=new Float32Array(I.count);for(let J=0;J<I.count;J++){const r=I.getX(J)*2,G=-19-(I.getY(J)+.5)*57,{center:h,stretch:Y,width:n,elevation:l}=Yk(G),m=r*(n+1.16),p=h+Y*m,M=fA(p*.78,G*.91),R=fA(p*.44,G*.65),o=lt(_I(m)-n+.212*M+.166*R,-1.23,.08),w=lt(G,-23,-19)+lt(-G,68,76),U=l-.96*lt(_I(m)-n,.23,1.16)-.82*w;I.setXYZ(J,p,U,G),S[J]=o,Q.copy(g).lerp(s,.17+.12*R+.053*M+.66*o),C.push(Q.r,Q.g,Q.b)}t.setAttribute("frost",new $A(S,1)),t.setAttribute("color",new LA(C,3)),t.computeVertexNormals();const i=new Xt({vertexColors:!0,roughness:.62,metalness:0}),B=new Uint8Array(256*256);for(let J=0;J<B.length;J++)B[J]=Math.round(127.5*(1+cg(J%256,J>>8)));const e=new iI(B,256,256,MC);e.wrapS=e.wrapT=RI,e.minFilter=CI,e.magFilter=Vt,e.generateMipmaps=!0,e.needsUpdate=!0;const a=eh(A);i.onBeforeCompile=J=>{J.uniforms.iceNoise={value:e},J.uniforms.sill={value:new v(a[0],a[1],HI.rise)},J.uniforms.riverSpan={value:new v(HI.left,HI.right-HI.left,HI.z+HI.rail)},J.uniforms.lampLevel=E.userData.bridgeGlow||{value:.65};const r=`varying vec3 icePoint; varying float hoar;
`;J.vertexShader="attribute float frost;"+r+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 icePoint=position;hoar=frost;`),J.fragmentShader=r+`uniform sampler2D iceNoise;uniform vec3 sill,riverSpan;uniform float lampLevel;
`+J.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec2 u=icePoint.xz;
        vec2 crosswind=mat2(.84,.54,-.54,.84)*u;
        float floe=texture2D(iceNoise,crosswind*vec2(.004,.008)).r;
        float ridge=texture2D(iceNoise,u*vec2(.011,.121)+floe*.0021).r;
        float etch=texture2D(iceNoise,crosswind*vec2(.03,.221)+.002*floe).r;
        float dust=smoothstep(.53,.84,.48*floe+.19*ridge+.33*etch+.221*hoar);
        float crust=hoar*smoothstep(.23,.76,.58*floe+.27*ridge+.15*etch);
        float hairline=1.-smoothstep(.001,.041,abs(etch-.58+.12*(floe-.5)));
        float penumbra=1.-.37*exp(-.258*pow(abs(u.y-riverSpan.z+.91),2.));
        roughnessFactor=.55+.074*floe+.141*hoar+.057*dust;
        vec3 nIce=mat3(viewMatrix)*vec3((etch-.5)*.044+(floe-.5)*.036,0.,(ridge-.5)*.062);
        normal=normalize(normal+nIce);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.81,.85),dust*.51)*penumbra;`).replace("#include <opaque_fragment>",`
        outgoingLight-=totalSpecular*.84;
        outgoingLight+=vec3(.083,.091,.11)*crust+vec3(.019,.016,.013)*hairline*hoar;
        outgoingLight+=vec3(.036,.017,.008)*smoothstep(.41,.85,.72*ridge+.28*etch);
        // Mirror the actual arc in the ice. Resolve the deck, handrail,
        // vertical posts and pool of light in the same reflected plane.
        vec3 ray=icePoint-cameraPosition;
        ray.y=-ray.y;
        float reach=(riverSpan.z-icePoint.z)/min(-.001,ray.z);
        if(reach>0.&&reach<2.){
          vec2 projected=icePoint.xy+ray.xy*reach;
          projected+=vec2((ridge-.5)*.57+(etch-.5)*.35,(floe-.5)*.48+(ridge-.5)*.53);
          float t=(projected.x-riverSpan.x)/riverSpan.y;
          float v=projected.y-mix(sill.x,sill.y,t)-sill.z*sin(3.14159265*t);
          float depth=smoothstep(0.,.08,t)*(1.-smoothstep(.92,1.,t))*(1.-.91*hoar);
          float deck=exp(-4.7*v*v)+.43*exp(-14.*(v-.87)*(v-.87));
          float posts=1.-smoothstep(.03,.18,abs(fract(10.*t+.5)-.5));
          float shadow=depth*(.29*deck+.126*posts*exp(-2.4*(v-.37)*(v-.37)));
          outgoingLight*=1.-shadow;
          float glimmer=.17+1.33*smoothstep(.26,.74,.79*ridge+.21*etch);
          float dx=(fract(2.*t+.5)-.5)*riverSpan.y*.5;
          float dy=v-1.19;
          float smear=exp(-8.4*dx*dx-.31*dy*dy)+.48*exp(-.89*dx*dx-.52*dy*dy);
          outgoingLight+=vec3(.79,.372,.129)*depth*glimmer*smear*lampLevel;
        }
        #include <opaque_fragment>`)};const k=new PA(t,i);k.receiveShadow=!0,E.add(k)}function pM(E,A,t){const I=E*142+t*1321,C=A-143-t*60,s=lt(_I(E),.73,1.26),Q=(.34+.66*lt(_I(E+.355),.065,.39))*(15+4*t)+s*(36+16*t),S=fA(.052*I,.047*C)*2.9+fA(.18*I,.11*C),i=12*fA(.032*I,t)+5*fA(.098*I+1,t),B=C-i,e=fA(.018*I+1.3,t+14),a=_I(B)/(B<0?32+8*e:24),k=Math.max(0,1-a**.82),J=fA(I*.029+t,C*.025);let r=0,G=.074,h=.147;for(let p=0;p<6;p++){const M=fA((I+S+.31*C)*G,(C+S)*G*.49);r+=h*((1-_I(M))**2-.46),G*=2.12,h*=.49}const Y=k*(.84+.24*e+.14*J)+r*Math.sqrt(k),n=lt(-A*Bh(E),112,128),l=fA(.111*I+.03*B,.078*C+S*.065),m=fA(.36*I+S,.26*C);return-4+Q*Y+1.6*fA(I*.096,C*.11)+n*k*(2.64*l+1.05*m+.4*fA(I*.91,C*.61))}let VC;function Ia(E,A){const t=new qt(1,1,320,34),I=t.attributes.position;for(let Q=0;Q<I.count;Q++){const S=I.getX(Q)*5.12,i=143+60*A+I.getY(Q)*92;I.setXYZ(Q,Os(S)*i,pM(S,i,A),-Bh(S)*i)}const C=t.parameters.widthSegments+1,s=Float32Array.from({length:I.count},(Q,S)=>I.getY(S));for(let Q=0;Q<I.count;Q++){if(Q%C<3||Q%C>C-4)continue;const S=.28*s[Q]+.21*(s[Q-1]+s[Q+1])+.106*(s[Q-2]+s[Q+2])+.044*(s[Q-3]+s[Q+3]);I.setY(Q,S)}if(t.computeVertexNormals(),!VC){let Q=59911;const S=Uint8Array.from({length:512*512},()=>(Q=Math.imul(16807,Q)>>>0)>>>24);VC=new iI(S,512,512,MC),VC.wrapS=VC.wrapT=RI,VC.minFilter=CI,VC.magFilter=Vt,VC.generateMipmaps=VC.needsUpdate=!0}const g=new IE({side:Bt});g.onBeforeCompile=Q=>{Q.uniforms.rockNoise={value:VC};const S=`varying float lee; varying vec3 rockPos;varying vec3 rockNormal;
`;Q.vertexShader=`attribute float shelter;
`+S+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rockPos=position;rockNormal=normal;lee=shelter;`),Q.fragmentShader=S+`uniform sampler2D rockNoise;
`+Q.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 n=normalize(rockNormal);
      float strike=atan(rockPos.x,-rockPos.z)*137.;
      float dip=rockPos.y+.38*strike+.1*rockPos.z;
      vec2 cliff=vec2(strike,dip);
      float warp=texture2D(rockNoise,cliff*.00061).r;
      vec2 fault=vec2(dot(rockPos,vec3(.71,-.06,-.63)),dot(rockPos,vec3(.37,.82,.56)));
      float faultFold=texture2D(rockNoise,fault*.00094).r;
      vec2 bend=vec2(warp-.5,faultFold-.5);
      float strata=texture2D(rockNoise,cliff*vec2(.0027,.0046)+.0063*bend).r;
      float veins=texture2D(rockNoise,fault*vec2(.014,.03)+.018*bend+.004*strata).r;
      float chute=texture2D(rockNoise,vec2(strike-rockPos.y*.25,rockPos.y)*vec2(.008,.0017)+bend*.005).r;
      float shelf=smoothstep(.37,.75,n.y+.27*(warp-.5)+.18*(strata-.5)+.23*(veins-.5)+.17*(chute-.5)
        +.18*smoothstep(11.,55.,rockPos.y));
      vec3 schist=mix(vec3(.082,.067,.076),vec3(.23,.214,.221),veins*.6+.4*strata);
      vec3 ice=mix(vec3(.45,.57,.64),vec3(.99,.927,.84),.47*chute+.53*warp);
      diffuseColor.rgb=mix(schist,ice,shelf)*(.72+.42*warp);
      `).replace("#include <opaque_fragment>",`
      // Near-summit light skims the cornices above the shadowed valley.
      float sunlight=smoothstep(.09,.79,dot(n,normalize(vec3(-.68,.44,-.28))));
      outgoingLight+=vec3(.52,.257,.131)*sunlight*diffuseColor.rgb*smoothstep(7.,42.,rockPos.y);
      float undergrowth=smoothstep(109.,134.,-rockPos.z);
      vec3 shade=mix(vec3(.25,.279,.365),vec3(.622,.701,.816),clamp(.49*strata+.51*warp,0.,1.));
      outgoingLight*=mix(vec3(1.),shade,undergrowth);
      outgoingLight*=1.-lee*(.82+.17*strata);
      #include <opaque_fragment>`)},E.add(new PA(t,g)),JM(E,t,A,fA)}function RM(E,A){wM(E,A),Ia(E,0),Ia(E,1)}const{sin:et,cos:Ft,PI:EE}=Math;function Hs(E){return()=>(E=Math.imul(1664525,E)+1013904223>>>0)/4294967296}const lk={value:0};let Rs,KS;function mM(){if(Rs)return Rs;const E=document.createElement("canvas");E.width=2048,E.height=1024;const A=E.getContext("2d"),t=Hs(12961);A.lineCap="round";const I=(s,g,Q,S,i,B)=>{A.beginPath(),A.moveTo(s,g),A.lineTo(Q,S),A.lineWidth=i,A.strokeStyle=B,A.stroke()},C=["#19382a","#244a31","#244535","#365641","#516c44","#678056","#92a862"];for(let s=0;s<8;s++){A.save(),A.translate(s%4*512,Math.floor(s/4)*512);const g=[0,0,.07,.14,.28,.43,.62,.78][s],Q=i=>253+12*et(5*i+s);A.beginPath(),A.rect(4,7,501,498),A.clip();const S=[];for(let i=0;i<30;i++){const B=i/30,e=1+427*B,a=Q(B);I(e,a,e+17,Q(B+1/30),10-7*B,"#594332");const k=(1-.79*B*B)*(.64+.29*t()),J=(94+78*t())*k,r=(84+101*t())*k*(i%2?1:-1),G=Math.atan2(r,J),h=t();I(e,a,e+J,a+r,4.6*k,"#37402b");for(let Y=0;Y<8;Y++){const n=(Y+.72*t())/8,l=e+n*J,m=a+n*r,p=G+(Y%2?1:-1)*(.34+.76*t()),M=(48+34*t())*(.46+.54*k)*(1-.46*n);S.push({px:l,py:m,angle:p,l:M,depth:h+.13*n,load:t()*.4+h*.6>.97-.81*g})}}for(let i=-1;i<=1;i++)S.push({px:418,py:Q(.98),angle:i*.57+.053*s,l:i?45:62,depth:.74,load:!1});S.sort((i,B)=>i.depth-B.depth);for(const{px:i,py:B,angle:e,l:a,depth:k,load:J}of S){const r=Ft(e)*a,G=et(e)*a;I(i,B,i+r,B+G,3.6,"#344b31");for(let m=0;m<36;m++){const p=m/36,M=i+r*p,R=B+G*p,o=e+(m%2?1:-1)*(.21+1.03*t()),w=(11+t()*19)*(1-.32*p),U=C[Math.min(6,Math.floor(2.5*k+p+t()*3.1))];I(M,R,M+w*Ft(o),R+w*et(o),1.7+t()*2.4,U)}if(!J||!g)continue;const h=(.53+.34*t())*a,Y=(4.5+7.5*t())*(1+.86*g);A.save(),A.translate(i,B),A.rotate(e);const n=m=>Y*(.53+.63*Math.sin(m*EE))*(1-.32*m),l=A.createLinearGradient(0,-Y,Y*.14,Y);l.addColorStop(0,"#f4f8f0"),l.addColorStop(.36,"#e3ebec"),l.addColorStop(.78,"#b2c1cc"),l.addColorStop(1,"#768da0"),A.beginPath(),A.moveTo(-4,0);for(let m=0;m<=12;m++){const p=m/12;A.lineTo(h*p,-n(p)*(.65+.55*t()))}A.lineTo(h+4,0);for(let m=12;m>=0;m--){const p=m/12;A.lineTo(h*p,n(p)*(.16+.69*t()))}A.closePath(),A.fillStyle=l,A.fill();for(let m=0;m<14;m++){const p=t(),M=p*h,R=n(p)*(t()*1.89-.98),o=.42+1.84*t();I(M,R,M+o,R+.58*o,o,t()<.53?"#f8fbec":"#aebac3")}for(let m=0;m<3;m++){const p=t()*h;I(p,Y*.72,p+6+t()*6,Y*(.58-t()),1.32,C[m+1])}A.restore()}A.restore()}return Rs=new jI(E),Rs.colorSpace=_t,Rs.anisotropy=8,Rs}function Mk(){if(KS)return KS;const E=Hs(9821),A=new iI(Uint8Array.from({length:512*512},()=>E()*256),512,512,MC);return A.wrapS=A.wrapT=RI,A.minFilter=CI,A.magFilter=Vt,A.generateMipmaps=A.needsUpdate=!0,KS=A,A}function wk(E){E.uniforms.forestTime=lk,E.vertexShader=`uniform float forestTime;attribute float bend;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    vec3 pivot=vec3(0.);
    #ifdef USE_INSTANCING
      pivot=instanceMatrix[3].xyz;
      // Independently vary branch length and loading around the crown.
      float phase=dot(pivot.xz,vec2(.91,1.3));
      float load=sin(phase+position.y*7.+dot(position.xz,vec2(2.1,3.7)));
      transformed.xz*=1.+.17*load;
      transformed.y+=.058*bend*load;
    #endif
    float drift=dot(pivot.xz,vec2(.31,.59)) + position.y*.71;
    float gust=sin(forestTime*.78+drift)+.48*sin(forestTime*1.93+drift*.57);
    float sway=bend*(.006*gust+.0014*sin(position.x*8.+forestTime*3.35+drift));
    transformed+=vec3(sway,sway*.62,sway*.4);`)}function hh(E=!1){const A=new IE({map:mM(),alphaTest:.36,side:Bt,vertexColors:!0});return A.onBeforeCompile=t=>{wk(t),t.uniforms.bounce={value:E?.29:.287},t.fragmentShader=`uniform float bounce;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
      float frost=smoothstep(.12,.53,diffuseColor.b);
      vec3 sunlight=normalize(mat3(viewMatrix)*vec3(-.39,.18,-1.));
      float transmission=pow(max(0.,dot(-normalize(vViewPosition),sunlight)),9.);
      // Needle tips glow in low backlight, and the underside stays green.
      float fringe=1.-smoothstep(.49,.97,diffuseColor.a);
      outgoingLight+=diffuseColor.rgb*vec3(.94,1.,.94)*bounce*(.63+frost*.38)
        +vec3(.066,.052,.016)*fringe*transmission
        +vec3(.34,.229,.123)*frost*transmission*(.24+.76*fringe)
        +vec3(1.,.71,.28)*transmission*(.008+diffuseColor.g*.31)*(1.-frost*.55);
      #include <opaque_fragment>`)},A}function NS(E,A=!1,t=!1){const I=Hs(E),C=[],s=[],g=[],Q=[],S=[],i=E%5,B=[.32,.43,.53,.28,.37][i],e=t===2,a=t===3,k=A?22:e?7:a?12:t?9:13,J=A?4.4:2.9,r=A?1.47:.95,G=A?.81:[.56,.74,.47,.7,.66][i],h=A?.48:B,Y=E%9*.7,n=A?.094:[.62,.49,.71,.6,.73][i];for(let m=0;m<k;m++){const p=m/k,M=2.39996*m+.72*I(),R=Math.floor((A?11:e?5.8:t?6.4:7.8)*(1-.32*p)+1.4*I()),o=h+(J-h)*p;for(let w=0;w<R;w++){const U=M+2*EE*(w+.72*I())/R,b=Ft(U),Z=et(U),K=Ft(U-Y),F=A?.86+.26*I():(.78+.38*I())*(1-.11*K+.085*et(m*1.2+E)),L=r*(1-p)**G*F,V=L*(.23+.22*I())*(1-p)**.92,O=L*(.11*I()+.32*p**4),x=o+.79*V+(J-h)*I()/k,j=(I()-.5)*.26*L,W=n+.11*K+.23*p+.27*(I()-.5),c=.75+.39*I(),u=(N,y,d,f,P,_,IA,rA,T)=>{const EA=C.length/3,SA=Math.min(7,Math.max(0,Math.floor(7*IA+3.2*(I()-.5)))),iA=T?2:1;for(let gA=0;gA<=rA;gA++){const aA=gA/rA,hA=N+y*aA,GA=L*hA,bA=x-V*hA*(1.6-.61*hA)+O*hA**3-f*aA**1.5,WA=P*(.59+.54*Math.min(1,aA*4))*(1-.29*aA**3);for(let z=0;z<=iA;z++){const D=z/iA,CA=D*2-1,eA=j*hA*hA+d*aA+CA*WA*Ft(_),$=WA*(CA*et(_)+(T?.55*CA*CA:0)),H=GA-CA*WA*(d/L)*.87;C.push(b*H-Z*eA,bA-$,Z*H+b*eA),s.push((SA%4+aA)*.25,1-(Math.floor(SA/4)+D)*.5);const QA=c*(.46+.61*hA+.16*p)*(1-.105*CA*CA)*(T?1:.97);if(g.push(QA*.98,QA,QA*.96),S.push(hA*hA*(.51+.58*p)),gA&&z){const sA=EA+gA*(iA+1)+z;Q.push(sA-iA-2,sA-iA-1,sA,sA-iA-2,sA,sA-1)}}}};u(0,1,0,0,L*(e?.52:t?.46:.34),I()-.5,W,A?3:e?1:t?1:2,!0);const q=e?2:a?3:t?2:A?6:4;for(let N=0;N<q;N++){const y=.06+.71*(N+.52*I())/q,d=N%2?1:-1,f=L*(1-.54*y)*(.79+.36*I()),P=f*(.134+.24*I())*(1-.42*p),_=f*(e?.33:t?.285:.22);u(y,Math.min(1.08-y,.23+.21*I()),d*f*(.11+.21*I()),P,_,(I()*.81+.19)*d,W-.17+.32*(I()-.5),1,!1)}}}if(!A){const m=e?8:a?28:t?12:24;for(let p=0;p<m;p++){const M=(p+.41*I())/m,R=J*(.626+.345*M),o=p*2.4+.56*I()+E,w=Ft(o),U=et(o),b=(.414+.22*I())*(1-.815*M),Z=(.65+.48*I())*b,K=C.length/3,F=Math.floor(2+6*I()),L=b*(.39+.33*I()),V=.073+.057*I()+M**5*.13;for(let O=0;O<3;O++){const x=O*.5,j=Z*x,W=R+V*x*x-.17*b*et(EE*x);for(const c of[-1,1]){const u=c*L*(.78+.32*et(EE*x));C.push(w*j-U*u,W-.21*u,U*j+w*u),s.push((F%4+x)*.25,1-(Math.floor(F/4)+(c+1)*.5)*.5);const q=.63+.48*x+.18*M;g.push(q*.98,q,q*.96),S.push(x*x*.81)}if(O){const c=K+2*O;Q.push(c-2,c-1,c+1,c-2,c+1,c)}}}}const l=new vA;for(const[m,p,M]of[["position",C,3],["uv",s,2],["color",g,3],["bend",S,1]])l.setAttribute(m,new LA(p,M));return l.setIndex(Q),l.computeVertexNormals(),l}function cM(){const E=new $t(.006,.074,2.91,11,14).translate(0,1.382,0),A=E.attributes.position;for(let I=0;I<A.count;I++){const C=A.getX(I),s=A.getY(I),g=A.getZ(I),Q=1+.07*et(5*Math.atan2(C,g)+s)+.48*Math.exp(-Math.max(s,0)*10);A.setXYZ(I,Q*C+.013*et(s*3),s,g*Q+.008*et(s*4))}E.computeVertexNormals();const t=new IE({color:5323309,map:Mk()});return t.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <map_fragment>",`
      float ridge=texture2D(map,vMapUv*vec2(.116,.038)).r;
      float grain=texture2D(map,vMapUv*vec2(.58,.25)).r;
      float striation=texture2D(map,vMapUv*vec2(.36,.117)+ridge*.018).r;
      float crack=smoothstep(.23,.47,striation+.19*grain);
      diffuseColor.rgb*=(.3+1.16*ridge+.34*grain)*(.36+.91*crack);
      diffuseColor.rgb+=vec3(.13,.16,.18)*smoothstep(.74,.95,ridge)*grain;
    `)},[E,t]}function bM(E,A){const t=E.ground.geometry,I=t.parameters.widthSegments+1,{position:C,color:s}=t.attributes,g=(Q,S)=>{let i=0,B=I;for(;i<B;){const e=i+B>>1;Q(e)<S?i=e+1:B=e}return i};for(const Q of A){const{x:S,z:i,s:B}=Q,e=Math.max(0,Math.min(I-2,g(m=>C.getX(m),S)-1)),k=Math.max(0,Math.min(I-2,g(m=>C.getZ(m*I),i)-1))*I+e,J=(S-C.getX(k))/(C.getX(k+1)-C.getX(k)),r=(i-C.getZ(k))/(C.getZ(k+I)-C.getZ(k));Q.soil=C.getY(k+1)*Math.min(J,1-r)+C.getY(k+I)*Math.min(r,1-J)+C.getY(k)*Math.max(0,1-J-r)+C.getY(k+I+1)*Math.max(0,J+r-1);const G=B*1.12,h=g(m=>C.getX(m),S-G),Y=g(m=>C.getX(m),S+G),n=g(m=>C.getZ(m*I),i-G),l=g(m=>C.getZ(m*I),i+G);for(let m=n;m<l;m++)for(let p=h;p<Y;p++){const M=m*I+p,R=((C.getX(M)-S)**2+(C.getZ(M)-i)**2)/(G*G);if(R>1)continue;const o=C.getX(M)-S,w=C.getZ(M)-i,U=Math.exp(-R*39);if(U>.001&&i>-37&&E.path.distance(C.getX(M),C.getZ(M))>1.42){const Z=fA(o*4.34+S,w*3.23+i),K=.082*B*U*(1+.43*Z+.37*et(5*Math.atan2(o,w)+S));C.setY(M,C.getY(M)+K)}const b=.39*(1-R)**3+.39*U+.18*Math.exp(-R*190);s.setXYZ(M,s.getX(M)*(1-b),s.getY(M)*(1-.94*b),s.getZ(M)*(1-.81*b))}}t.computeVertexNormals(),C.needsUpdate=s.needsUpdate=!0}function UM(E,A,t,I){const C=Hs(9238),s=new mt,g=A.path.samples,Q=(n,l)=>Math.sqrt(Math.min(...g.map(m=>(m.x-n)**2+(m.z-l)**2))),S=[];A.heightAt,A.updateBoughs=n=>{lk.value=n};for(let n=0;n<157;n++){const l=142*(C()-.5),m=28-C()*152;for(let p=0;p<4;p++){const M=l+C()*7,R=m+C()*7;Dg(M,R)<2.45||Q(M,R)<10||R<-18&&R>-36&&Math.abs(M)<10||R<-36&&Math.abs(M-.24*R)<8||Math.hypot(M+26,R+96)<6||S.push({x:M,z:R,rot:2*EE*C(),s:p?.43+C()*1.84:2+C()*2.6})}}const i=[];for(let n=0;n<64;n++){const l=2+Math.floor(C()*115),m=g[l],p=g[l+1].clone().sub(m).normalize(),M=(n%2?1:-1)*(2.5+3.6*C()),R=m.x-M*p.z,o=m.z+M*p.x;Q(R,o)<2.47||o<-19||Math.hypot(R-A.playSnow.x,o-A.playSnow.z)<1.25||t.push({x:R,z:o,s:.22+C()*.66,rot:C()*2*EE})}for(const n of t.slice(0,54))if(!(n.s<1.35||n.z<-70))for(let l=0;l<5;l++){const m=C()*2*EE,p=n.s*(.71+.65*C()),M=n.x+Ft(m)*p,R=n.z+et(m)*p;Q(M,R)<2.53||R<-18&&R>-35&&Math.abs(M)<5.85||Math.hypot(M+26,R+96)<7.5||t.push({x:M,z:R,rot:m,s:.16+.68*C()**1.87})}const B=[],e=[];for(const n of t.concat(S)){n.z<-37&&n.z>-44&&Math.abs(n.x)<1.32&&(n.x=n.x<0?-3.16:3.11+.51*et(n.rot),n.x>0&&(n.z-=1.92+.86*Ft(n.rot))),n.x>.49&&n.x<4.83&&n.z<-14.59&&n.z>-19.81&&(n.x+=4.64+.87*et(n.rot),n.z+=.37*Ft(2.7*n.rot));const l=Q(n.x,n.z);l<1.18+n.s*1.03||Dg(n.x,n.z)<2.23+.4*n.s||!I(n)||(l>10||n.s<.52?e:B).push(n)}for(const[n,l,m]of[[-1.94,-38.18,.44],[-2.4,-38.69,.37],[-2.13,-37.62,.18],[1.84,-35.62,.29],[1.38,-36.21,.18],[1.83,-36.61,.41],[-1.65,-41.34,.67],[-1.28,-41.97,.31],[2.71,-42.06,.61]])e.push({x:n,z:l,s:m,rot:n*2.9+l,sapling:!0});for(const n of e)Math.hypot(n.x-6.33,n.z+36.07)<.41&&(n.x=8.078,n.z=-35.78);eM(e,A.heightAt,Dg),bM(A,[...B,...e]),aM(E,A,e,fA);const[a,k]=cM(),J=new $t(.008,.075,2.94,6,2,!0).translate(0,1.38,0),r=[225,781,947,598,459].map(n=>NS(n,!1,2)),G=hh(),h=NS(725,!1,3),Y=new ek({depthPacking:tk,map:G.map,alphaTest:.39,side:Bt});Y.onBeforeCompile=wk;for(const[n,l]of[[B,!1],[e,!0]]){const m=new Map,p=l?48:22;for(const o of n){const w=Math.floor(o.x/p)+","+Math.floor(o.z/p);m.has(w)||m.set(w,[]),m.get(w).push(o)}const M=[225,781,947,598,459,2059,768,441,925].map(o=>NS(o,!1,l));let R=0;for(const o of m.values()){const w=l&&o.every(({x:V,z:O,s:x})=>x<.52||Math.hypot(V,O+11)>34),U=w&&o.some(V=>V.summit&&V.s>1.12&&V.z>-96&&V.x<-14),b=w&&!U?r:M,Z=w&&o.some(V=>V.x>5&&V.x<11&&V.z<-51&&V.z>-58&&V.s>2.5),K=b[R++%b.length],F=new YC(Z?h:K,G,o.length),L=new YC(l?J:a,k,o.length);o.forEach(({x:V,z:O,s:x,rot:j},W)=>{s.position.set(V,o[W].soil-.078,O),s.rotation.set(.054*Ft(j+V),j,.044*et(j-O),"YXZ");const c=.85+.125*Ft(V+j),u=x*c,q=o[W].summit||o[W].sapling?.36+.3*et(V+O):C();s.scale.set(u,x*(.94+q*.42),u*(1+.16*et(O*.52))),s.updateMatrix();const N=.91+.22*et(V*1.54+O*.79);if(F.setColorAt(W,new uA(N,N,N)),F.setMatrixAt(W,s.matrix),L.setMatrixAt(W,s.matrix),!(l||x<1.15||O<-27||W%3!==0))for(let y=0;y<38;y++){const d=C()*.71,f=d*16+j+C()*.27,P=.78*c*(1-d)**.78;i.push([V+Ft(f)*x*P,s.position.y+(.39+2.3*d)*s.scale.y,O+et(f)*x*P,.044+C()*.057])}}),F.receiveShadow=F.castShadow=L.castShadow=!l,F.customDepthMaterial=Y,E.add(F,L)}}return ZM(E,A),i}function ZM(E,A){const t=Hs(83952),I=j=>j[Math.floor(t()*j.length)],C=A.heightAt,s=A.path,g=(...j)=>new v(...j),Q=new mt,S=g(0,1,0),i=3951151,B=6700326,e=16775147,a=[],k=new IE;function J(j,W=k,c=!1){const u=[],q=(N,y,d,f,P)=>{Q.position.copy(N),Q.scale.copy(y),f?Q.quaternion.setFromUnitVectors(S,f):Q.rotation.set(.12*(t()-.5),P??t()*2*EE,.21*(t()-.5)),Q.updateMatrix(),u.push([Q.matrix.clone(),d])};return a.push(()=>{if(!u.length)return;const N=new YC(j,W,u.length),y=new uA;for(let d=0;d<u.length;d++){const[f,P]=u[d];N.setMatrixAt(d,f),N.setColorAt(d,y.setHex(P))}N.receiveShadow=!0,N.castShadow=c,E.add(N)}),q}const r=J(new $t(.53,1,1,4,1,!0)),G=J(new xt(1,7,4),new Xt({roughness:.39,emissive:2163456})),h=J(new xI(1,0)),Y=J(new Ni(1,0)),n=J(new $t(.89,1,1,16),k,!0),l=(j,W,c,u,q=r)=>{const N=W.clone().sub(j);q(j.clone().lerp(W,.5),g(c,N.length(),c),u,N.normalize())};function m(j,W){const c=s.curve.getPointAt(j),u=s.curve.getTangentAt(j);return c.x-=u.z*W,c.z+=u.x*W,c.y=C(c.x,c.z),c}function p(j,W=.46){return Math.hypot(j.x-A.playSnow.x,j.z-A.playSnow.z)<1.05+W?!1:!A.lanterns.some(({group:{position:c}})=>Math.hypot(j.x-c.x,j.z-c.z)<W+.17)}function M(j,W){const c=Math.floor(5+5*t());for(let u=0;u<c;u++){const q=2.4*u+1.25*t(),N=W*(.49+.49*t()),y=W*(.3+.49*t()),d=I([7354657,6762788,5190950]);let f=j.clone().add(g(y*.17*Ft(q),-.059,y*.17*et(q)));for(let P=1;P<=4;P++){const _=P/4,IA=y*Ft(q)*_,rA=N*(1.67*_-.7*_*_),T=y*et(q)*_,EA=j.clone().add(g(IA+.055*t(),rA+.043*t(),T+.051*t()));if(l(f,EA,W*(.021-.0035*P),d),f=EA,P===1)continue;const SA=q+(P%2===1?-1:1)*(.68+1.31*t()),iA=EA.clone().add(g(.143*Ft(SA),(.033+.172*t())*W,.143*et(SA)));if(l(EA,iA,.005*W,d),t()<.49&&h(iA.clone().lerp(EA,.67),g(.011,.031,.008),i,g(-et(SA),.35,Ft(SA)).normalize()),!(t()<.42))for(let gA=0;gA<4;gA++){const aA=2.4*gA+SA,hA=iA.clone().add(g(.019*et(aA),.018*t()-.007,.019*Ft(aA))),GA=.009+.006*t();G(hA,g(GA,GA*1.18,GA),I([15612693,11873048,13244683,14887697])),gA===2&&t()<.52&&h(hA.add(g(0,.012,0)),g(.016,.008,.018),e)}}}}for(const[j,W,c]of[[.039,2.14,.47],[.102,-2.28,.56],[.128,2.6,.61],[.178,-2.5,.34],[.23,2.54,.44],[.279,-2.35,.52],[.358,-2.3,.58],[.409,2.31,.48],[.497,-2.58,.45],[.556,2.35,.41],[.578,-2.29,.51],[.65,2.38,.69],[.712,-2.69,.47],[.76,2.43,.57],[.816,-2.8,.58],[.894,2.4,.51]]){const u=m(j,W<0&&j<.42?-3.99:W);p(u,.65)&&s.distance(u.x,u.z)>1.96&&M(u,c)}const R=new IE({vertexColors:!0});R.onBeforeCompile=j=>{j.uniforms.rockSalt={value:Mk()},j.vertexShader=`varying vec3 vein;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vein=(instanceMatrix*vec4(position,1.)).xyz;`),j.fragmentShader=`uniform sampler2D rockSalt; varying vec3 vein;
`+j.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 ledge=vec2(vein.x-vein.z*.56,vein.y+.28*vein.x+.36*vein.z);
        float split=texture2D(rockSalt,ledge*vec2(.028,.11)).r;
        float crack=texture2D(rockSalt,ledge*.49).r;
        float mineral=.78+.28*split+.23*crack;
        diffuseColor.rgb*=mineral;`)};const o=[];for(let j=0;j<5;j++){const W=new xI(1,3);W.deleteAttribute("normal"),W.deleteAttribute("uv");const c=Li(W),u=c.attributes.position,q=[];for(let N=0;N<u.count;N++){const y=u.getX(N),d=u.getY(N),f=u.getZ(N),P=fA(y*2.41+j+5*d,f*3.31+.63*d),_=fA(y*1.24+d-.5,f*1.6+j),IA=1+.079*P+.188*_,rA=lA.smoothstep(d+.24*_+.19*P,.17,.48);u.setXYZ(N,y*IA,IA*d+.13*rA,f*IA);const T=new uA(5588793).lerp(new uA(9734011),.5+.47*P);T.lerp(new uA(e),rA),q.push(T.r,T.g,T.b)}c.setAttribute("color",new LA(q,3)),c.computeVertexNormals(),o.push(J(c,R,!0))}const w=[9927525,12037011,12429449,15326672,15191729,10060398];for(let j=0;j<79;j++){const W=t()*.93,c=(j%2?1:-1)*(2.17+2.79*t()**1.4),u=m(W,c);if(!p(u,.73)||s.distance(u.x,u.z)<2.05)continue;const q=.115+.56*t()**1.83;for(let N=0;N<3;N++){const y=(t()-.5)*1.9*q,d=(t()-.5)*1.9*q,f=N===0?q:q*(.23+.48*t()),P=u.x+y,_=u.z+d;s.distance(P,_)<1.72+f||I(o)(g(P,C(P,_)-.22*f,_),g(f*(1.13+.38*t()),f*.78,f),16777215)}}for(const[j,W,c]of[[-19.7,-44.1,.89],[-16.9,-42,.8],[9.3,-34.7,.81],[-29.4,-86.3,1.83],[-22.6,-88.7,1.42],[-31.3,-81.2,.91]])for(let u=0;u<14;u++){const q=j+(t()-.5)*5.6,N=W+(t()-.5)*2.92;if(Dg(q,N)<3)continue;const y=c*(.32+.69*t())*(N<-72?.414:1),d=C(q,N),f=Math.min(d,C(q+y*.77,N),C(q-y*.77,N),C(q,N+y*.77));I(o)(g(q,f-y*.34,N),g(y*1.34,y*.98,y),16777215),u%4===0&&N>-60&&M(g(q+.4,C(q+.4,N),N),.87)}for(const[j,W]of[[.148,-3.36],[.38,-3.11],[.531,3.53],[.687,-3.62]]){const c=m(j-.024,W-.14),u=m(j+.028,W+.14);if([c,u].some(N=>!p(N)||s.distance(N.x,N.z)<2.28))continue;c.y+=.075,u.y+=.094;const q=u.clone().sub(c).normalize();l(c,u,.153,B,n);for(const[N,y]of[[c,-1],[u,1]])l(N,N.clone().addScaledVector(q,.004*y),.12,11830356,n);for(let N=0;N<12;N++){const y=c.clone().lerp(u,.05+.083*N);I(o)(y.clone().add(g(.033,.088,.017)),g(.168,.12,.171),e),N%4===0&&l(y,y.clone().add(g(.21*t(),.19+.18*t(),.21*t())),.023,B)}}for(let j=0;j<165;j++){const W=.021+t()*.91,c=(j%2?1:-1)*(.96+.6*t());if(W<.091||W>.874)continue;const u=m(W,c);if(p(u,.39)){for(let q=0;q<9;q++){const N=u.x+.48*(t()-.5),y=u.z+.48*(t()-.5),d=C(N,y),f=.007+.032*t()**3;h(g(N,d-.005,y),g(1.3*f,.53*f,f),I(w))}if(t()<.37){const q=u.clone(),N=q.clone().add(g(.27*(t()-.5),0,.31*(t()-.5)));N.y=C(N.x,N.z)+.007,l(q,N,.006,B),l(q.clone().lerp(N,.5),N.clone().add(g(.061,.019,-.027)),.0035,B)}}}const U=[],b=[],Z=[],K=[],F=new uA,L=new uA(16179122);for(let j=0;j<320;j++){const W=t()*.946,c=(j%2?1:-1)*(1.29+2.78*t()**1.32),u=m(W,c);if(!p(u)||s.distance(u.x,u.z)<1.22)continue;const q=c<0&&W<.42||Math.abs(c)<1.92?.101+.105*t():.15+.29*t(),N=.098*t(),y=7+Math.floor(t()*17);for(let d=0;d<y;d++){const f=2.4*d+.39*t(),P=.024+.118*t(),_=u.x+P*Ft(f),IA=u.z+P*et(f),rA=C(_,IA)-.037,T=q*(.51+.81*t()),EA=.003+.005*t(),SA=Ft(f)*T*.65,iA=et(f)*T*.65,gA=U.length/3,aA=I([13212242,10712886,12354883,9658412,13477492]);for(let hA=0;hA<=4;hA++){const GA=hA*.25,bA=_+GA*GA*(SA+N),WA=IA+GA*GA*iA,z=rA+T*(1.34*GA-.46*GA*GA),D=EA*(1-.89*GA);U.push(bA+et(f)*D,z,WA-Ft(f)*D,bA-et(f)*D,z,WA+Ft(f)*D),F.setHex(aA).lerp(L,GA**3*.79).multiplyScalar(.34+.73*GA);for(let CA=0;CA<2;CA++)b.push(F.r,F.g,F.b),Z.push(GA*GA);if(hA){const CA=gA+hA*2;K.push(CA-2,CA,CA+1,CA-2,CA+1,CA-1)}if(hA===4&&d%6===0){const CA=g(1.48*(SA+N),T*.63,iA*1.48).normalize();for(let eA=0;eA<5;eA++){const $=g(bA,z,WA).addScaledVector(CA,.009*eA);$.x+=eA%2?.003:-.003,Y($,g(.005,.011,.004),eA===4?e:14925183,CA)}}}}}for(const[j,W,c]of[[-1.51,-35.47,.61],[-1.64,-35.91,.43],[1.09,-37.02,.51],[-1.99,-39.86,.53],[2.33,-34.31,.43],[.63,-39.73,.47]]){M(g(j,C(j,W),W),c);for(let u=0;u<5;u++){const q=u*2.46,N=c*(.36+.41*t()),y=j+Ft(q)*N,d=W+et(q)*N,f=c*(.11+.38*t());I(o)(g(y,C(y,d)-f*.25,d),g(f*1.24,f*.81,f),16777215)}}const V=new vA;for(const[j,W,c]of[["position",U,3],["color",b,3],["flex",Z,1]])V.setAttribute(j,new LA(W,c));V.setIndex(K),V.computeVertexNormals();const O=new IE({side:Bt,vertexColors:!0});O.onBeforeCompile=j=>{j.uniforms.winterTime=lk,j.vertexShader=`uniform float winterTime; attribute float flex;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed.x+=.0037*flex*sin(1.7*winterTime+dot(position.xz,vec2(.68,.53)));`),j.fragmentShader=j.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(.18,.127,.061);
#include <opaque_fragment>`)};const x=new PA(V,O);x.receiveShadow=!0,E.add(x),a.forEach(j=>j())}function WM(E){const I=new Uint8Array(6291456),C=Hs(5891),s=(Q,S,i,B,e,a)=>{const k=(Q+12)*64,J=(S+48)*64,r=Math.ceil(Math.max(B,e)*64)+2,G=Math.sin(i),h=Math.cos(i);for(let Y=Math.floor(k)-r;Y<k+r;Y++)for(let n=Math.floor(J)-r;n<J+r;n++){const l=((Y-k)*h-(n-J)*G)/(B*64),m=((Y-k)*G+(n-J)*h)/(e*64),p=l*l+m*m;if(p>=1)continue;const M=.62+.32*Math.min(1,Math.abs(Math.sin(8*m+.93*Math.abs(l)))+.35),R=a*M*(1-lA.smoothstep(p,.25,1));I[Y+n*1536]=Math.max(I[Y+n*1536],R*255)}};for(let Q of[-1,1]){let S=1;for(let i=.43;i<E.length-.91;i+=.36+.25*C()){S*=-1;const B=i/E.length,e=E.curve.getPointAt(B),a=E.curve.getTangentAt(B),k=Q*(.52+.17*Math.sin(i*1.31)+C()*.13)+S*.088,J=Math.atan2(a.x,a.z)+S*.18+.38*(C()-.5),r=e.x-a.z*k,G=e.z+a.x*k,h=.16+.6*C()**1.22;s(r,G,J,.069,.101,h),s(r-.124*et(J),G-.124*Ft(J),J,.054,.071,h*.8);for(let Y=0;Y<13;Y++)s(r+.26*(C()-.5),G+.26*(C()-.5),J,.017+C()*.026,.05,h*C()*.31)}}for(const[Q,S]of(E.villageTrails||[]).entries()){const i=S.getLength();let B=1;for(let e=.12;e<i;e+=.39+.203*C()){const a=S.getPointAt(e/i),k=S.getTangentAt(e/i),J=Math.atan2(k.x,k.z)+.29*(C()-.5),r=B*.103+.16*et(e*1.4)+(Q?-.12:.38),G=a.x-k.z*r,h=a.z+k.x*r,Y=.37+.48*C();s(G,h,J,.082,.119,Y),s(G-.132*et(J),h-.132*Ft(J),J,.063,.083,Y*.81);for(let n=0;n<26;n++){const l=.08+.23*C(),m=C()*2*EE;s(G+et(m)*l,h+Ft(m)*l,J,.029,.021+C()*.059,Y*C()*.37)}B*=-1}if(Q)for(let e=.08;e<i;e+=.044){const a=S.getPointAt(e/i),k=S.getTangentAt(e/i),J=Math.atan2(k.x,k.z),r=(.49+.136*et(2.76*e)+.154*C())*lA.smoothstep(e,.08,.99);for(const G of[-1,1]){const h=G*.315+.007*et(e*14);s(a.x-k.z*h,a.z+k.x*h,J,.058+C()*.021,.121,r)}}}const g=new iI(I,1536,4096,MC);return g.generateMipmaps=g.needsUpdate=!0,g.minFilter=CI,g.magFilter=Vt,g.anisotropy=4,g}function yM(E){const A=It.lights_fragment_begin,t="getShadow( directionalShadowMap[ i ]";A.includes(t)&&(E.fragmentShader=E.fragmentShader.replace("#include <shadowmap_pars_fragment>",`
  #include <shadowmap_pars_fragment>
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    float snowShadow(sampler2D tex,vec2 size,float power,float bias,float radius,vec4 coord){
      vec3 p=coord.xyz/coord.w;
      if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
      p.z+=bias;
      // Look for the nearest average blocker. The map covers 56 m with
      // 102.5 m between the orthographic near/far planes of the setting sun.
      vec2 arm=vec2(.016,.007)/56.;
      mat2 turn=mat2(-.737369,.67549,-.67549,-.737369);
      float count=0.,distanceM=0.;
      for(int j=0;j<4;j++){
        float h=p.z-unpackRGBAToDepth(texture2D(tex,p.xy+arm*float(j)));
        count+=step(.000001,h);
        distanceM+=max(0.,h);
        arm=turn*arm;
      }
      if(count==0.)return 1.;
      float penumbra=clamp(.008+.011*102.5*distanceM/count, .83*56./size.x,.142);
      // The same disk stays registered to the light during a camera move.
      vec2 tap=vec2(.85,-.5268)*(penumbra/56.);
      float visibility=0.;
      for(int j=0;j<5;j++){
        vec2 offset=tap*sqrt((float(j)+.35)/5.);
        visibility+=texture2DCompare(tex,p.xy+offset,p.z);
        tap=turn*tap;
      }
      return mix(1.,visibility/5.,power);
    }
  #endif`).replace("#include <lights_fragment_begin>",A.replace(t,"snowShadow( directionalShadowMap[ i ]")))}function uM(E,A,t){const I=A.map(({group:Q})=>new v(Q.position.x,Q.position.z,1/Q.scale.x));E.roughness=.76;const C=WM(t),s=new URLSearchParams(globalThis.location?.search),g=s.get("capture")==="1"&&s.get("cinema")==="1";E.onBeforeCompile=Q=>{Q.uniforms.prints={value:C},Q.uniforms.crystals={value:Mk()},Q.uniforms.footings={value:I},Q.vertexShader=`attribute float trail; varying float shoulder; varying vec3 snowPos;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 snowPos=position;shoulder=trail;`),Q.fragmentShader=`varying float shoulder;uniform sampler2D prints;varying vec3 snowPos; uniform sampler2D crystals; uniform vec3 footings[3];
`+Q.fragmentShader.replace("#include <opaque_fragment>",`
        // Low-angle sunlight penetrates the powder. Break up the continuous
        // sheen before the camera crosses into the sun's reflection.
        outgoingLight-=totalSpecular*(.84-.24*gravel);
        #include <opaque_fragment>`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec2 uvSnow=snowPos.xz;
      vec2 wind=vec2(uvSnow.x*.83-uvSnow.y*.39,uvSnow.x*.39+uvSnow.y*.83);
      float cloud=texture2D(crystals,wind*.0017).r;
      float a=texture2D(crystals,wind*vec2(.0031,.019)+cloud*.0043).r;
      float b=texture2D(crystals,uvSnow*.094).r;
      float c=texture2D(crystals,uvSnow*.53).r;
      float ripple=texture2D(crystals,wind*vec2(.009,.089)+a*.0031).r;
      float crust=.21*a+.29*b+.29*c+.21*ripple;
      vec2 tracks=(uvSnow+vec2(12.,48.))/vec2(24.,64.);
      float pit=0.,hx=0.,hz=0.;
      if(tracks.x>0.&&tracks.x<1.&&tracks.y>0.&&tracks.y<1.){
        pit=texture2D(prints,tracks).r;
        if(pit>.002){
          vec2 tx=vec2(1./1536.,0.),tz=vec2(0.,1./4096.);
          hx=texture2D(prints,tracks+tx).r-texture2D(prints,tracks-tx).r;
          hz=texture2D(prints,tracks+tz).r-texture2D(prints,tracks-tz).r;
        }
      }
      float trailEdge=shoulder+.32*(a-.5)+.16*(b-.5);
      float worn=1.-smoothstep(.42,1.03,trailEdge);
      float grit=smoothstep(.54,.83,trailEdge)*(1.-smoothstep(1.06,1.49,trailEdge));
      float fleck=smoothstep(.65,.96,b*.33+c*.43+ripple*.24);
      float gravel=grit*fleck*smoothstep(.21,.63,cloud);
      vec3 grain=vec3(crust-.5,0.,texture2D(crystals,uvSnow*.071).r-.5);
      vec3 relief=grain*(.143+.027*worn+.124*grit)+vec3(hx,0.,hz)*.65;
      normal=normalize(normal+mat3(viewMatrix)*relief);
      diffuseColor.rgb*=.756+.21*crust+.11*cloud+.063*a+.035*ripple;
      diffuseColor.rgb*=1.-pit*.27-.36*grit*max(0.,a-.42);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.156,.093,.049),gravel*.94);
      // Compacted ice catches a wider reflection than open powder.
      roughnessFactor=mix(.89,.84+.097*b,worn+.13*pit);
      // The burner is screened by its opaque oil reservoir. Resolve the
      // penumbra in metres even where it is smaller than a terrain triangle.
      for(int j=0;j<3;j++){
        float radial=length(footings[j].xy-uvSnow)*footings[j].z;
        float d=radial+.013*(b-.5);
        diffuseColor.rgb*=.047+.66*smoothstep(.15,.255,d)+.293*smoothstep(.17,.396,d);
      }
      vec3 viewDirSnow=normalize(vViewPosition);
      float sparkle=pow(max(0.,dot(reflect(-viewDirSnow,normal),normalize(mat3(viewMatrix)*vec3(-.39,.18,-1.)))),59.);
      totalEmissiveRadiance+=vec3(1.,.83,.61)*smoothstep(.868,1.,c)*(.19+sparkle*1.98);
      float fuzz=pow(max(0.,1.-dot(viewDirSnow,normal)),4.);
      totalEmissiveRadiance+=vec3(.093,.061,.031)*fuzz*diffuseColor.rgb;`),g&&yM(Q),oM(Q,E)}}function KM(E,A,t){const I=t.nightTop===464932,C=t.nightTop===1708331,s={sundown:{value:0},time:{value:0},lit:{value:0},dusk:{value:0},skyAtlas:{value:null},useAtlas:{value:0},rose:{value:C?1:0},aurora:{value:I?1:0}},g=new PA(new xt(270,64,32),new Wt({uniforms:s,side:pI,depthWrite:!1,vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,fragmentShader:`varying vec3 ray;
    uniform sampler2D skyAtlas;
    uniform float time,lit,dusk,sundown,useAtlas,aurora,rose;
    float rnd(vec2 p){
      vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
    }
    void main(){
      vec3 d=normalize(ray),sun=normalize(vec3(-.39,.216,-1.));
      float h=asin(clamp(d.y,-1.,1.)),theta=atan(d.x,-d.z);
      float m=length(d-sun);
      // An original alpenglow plate spanning 102 degrees, with a second
      // mountain range across the valley and a continuous, deep upper sky.
      vec2 uv=vec2((theta+.372)/1.78+.196,(h-.063)/.704);
      float room=smoothstep(0.,.075,uv.x)*(1.-smoothstep(.94,1.,uv.x));
      float other=acos(clamp(cos(theta-1.1),-1.,1.))/3.141593;
      vec3 side=texture2D(skyAtlas,vec2(.575+.39*other,clamp(uv.y+.015,0.,1.))).rgb;
      vec3 scene=mix(side,texture2D(skyAtlas,clamp(uv,0.,1.)).rgb,room);
      vec3 high=vec3(.051,.162,.311);
      vec3 sky=mix(scene,high,smoothstep(.73,1.03,uv.y));
      sky=mix(mix(vec3(.64,.47,.39),high,smoothstep(.12,.69,h)),sky,useAtlas);
      sky=mix(vec3(.334,.275,.286),sky,smoothstep(-.05,.11,h));
      // Recover scene radiance around the photographed white point.
      float warm=smoothstep(.42,.95,sky.r);
      sky*=.88+.46*warm;
      sky+=vec3(.61,.275,.072)*exp(-m*8.);
      sky=mix(sky,sky*vec3(.51,.89,.92)+vec3(.036,.062,.06),aurora*.66);
      sky*=mix(vec3(1.),vec3(1.15,.73,1.02),rose);
      float blueHour=clamp(.16+.54*dusk+.24*aurora+.07*lit,0.,1.);
      float sunK=1.-smoothstep(.24,.78,blueHour);
      float zenith=smoothstep(.16,.78,h);
      sky*=mix(vec3(1.),mix(vec3(.61,.58,.89),vec3(.19,.34,.67),zenith),blueHour);
      float afterglow=1.-smoothstep(.09,.81,m);
      sky*=mix(vec3(1.),mix(vec3(.333,.62,.768),vec3(.68,.61,.586),afterglow),sundown*.89);
      sky+=vec3(.056,.016,.007)*sundown*afterglow;
      vec3 twilight=mix(vec3(.215,.257,.39),vec3(.043,.132,.197),smoothstep(.086,.46,h));
      sky=mix(sky,twilight,sundown*(.21+.13*smoothstep(.31,.6,h))*(1.-.87*afterglow));
      // Cold, slowly moving high veils remain clear of the sunset.
      vec2 v=d.xz/max(.13,h+.04);
      float w=sin(v.x*6.31+.018*time+1.38*cos(v.y*5.43-.023*time));
      float strands=sin(17.*v.y+5.*v.x+.043*time+w*2.7);
      sky+=vec3(.037,.023,.013)*max(.0,strands)*max(.0,w)*smoothstep(.28,.82,h);
      vec2 st=vec2(theta,h)*149.;
      float seed=rnd(floor(st)),dust=exp(-length(fract(st)-.5)*14.);
      sky+=vec3(.92,.89,1.)*step(.931,seed)*dust*(.84+.15*sin(2.7*time+seed*36.))*
        smoothstep(.18,.48,h)*(.29+.92*blueHour);
      float ribbon=h-.451-.093*sin(theta*3.8+.051*time+1.3*w);
      float line=.65+.23*cos(84.*theta+.04*time)+.12*sin(240.*theta+.19*time);
      sky+=aurora*line*exp(-abs(ribbon)*(ribbon>0.?7.:29.))*mix(vec3(.05,.38,.228),vec3(.107,.037,.225),smoothstep(0.,.26,ribbon));
      sky+=vec3(1.,.51,.16)*sunK*(2.4*exp(-m*32.)+11.*(1.-smoothstep(.011,.014,m)));
      gl_FragColor=vec4(max(sky,vec3(.0)),1.);
    }`}));g.frustumCulled=!1,g.renderOrder=-10,E.add(g),A.useSkyTexture=Q=>{s.skyAtlas.value=Q,s.useAtlas.value=1},A.setHorizonLight=(Q,S,i=0,B=0)=>{s.sundown.value=B,s.lit.value=Q,s.time.value=S,s.dusk.value=i}}function NM(E,A){const I=new vA,C=new Float32Array(28000*3),s=new Float32Array(28000*3);for(let i=0;i<28000;i++)C.set([A()*58-29,A()*19,A()*86-63],3*i),s.set([A(),A(),A()],3*i);I.setAttribute("position",new $A(C,3)),I.setAttribute("seed",new $A(s,3));const g={time:{value:0},res:{value:900},light:{value:0}},Q=new Wt({uniforms:g,depthWrite:!1,transparent:!0,vertexShader:`attribute vec3 seed;uniform float time,res,light;varying float opacity,stretch;varying vec3 color;
    void main(){
      vec3 p=position;
      float v=.31+.89*seed.x;
      p.y=mod(position.y-time*v,19.)-.15;
      p.x+=.65*sin(p.z*.19+time*.63)+.32*sin(time*1.2+seed.y*21.)+.33*sin(p.y*1.4+time*.48);
      p.z+=.63*sin(time*.45+.12*p.x+seed.z*26.);
      vec4 eye=modelViewMatrix*vec4(p,1.);float z=max(.07,-eye.z);
      gl_Position=projectionMatrix*eye;
      float coc=1.-smoothstep(.34,2.38,z);
      float r=res*(.008+.018*seed.z*seed.z+.012*pow(seed.y,18.))*projectionMatrix[1][1]*.427/z;
      gl_PointSize=clamp(r*(1.+coc*2.),1.25,res*.066);
      opacity=smoothstep(.12,.65,z)*(1.-smoothstep(13.,35.,z))*(.48+.39*seed.y)*(1.-.75*coc)*min(1.,r);
      float caustic=pow(max(0.,cos(3.61*time+seed.z*41.+seed.x*91.)),24.)*pow(seed.y,3.);
      color=vec3(3.58,2.9,1.87)*caustic + mix(vec3(.963,.969,1.026),vec3(1.49,1.08,.521),light*(1.-smoothstep(0.,8.,distance(p,vec3(.2,3.,-28.)))));
      stretch=mix(.52+seed.y*.32,.96,coc);
    }`,fragmentShader:`varying float opacity,stretch;varying vec3 color;
    void main(){vec2 d=gl_PointCoord-.5;d.x+=d.y*.22;d.x/=stretch;
      gl_FragColor=vec4(color,opacity*(1.-smoothstep(.04,.48,length(d))));}`}),S=new wC(I,Q);return S.frustumCulled=!1,E.add(S),{points:S,update(i){g.time.value=i},expose(i,B){g.res.value=i,g.light.value=B}}}function dt(E){return()=>(E=Math.imul(1664525,E)+1013904223>>>0)/4294967296}const{sin:Ca,cos:dM,PI:Ea}=Math,dS=lA.smoothstep;function pk(E,A,t=!1){const I=new vA;I.setAttribute("position",new LA(A.flatMap(Q=>Q.slice(0,3)),3)),I.setAttribute("radius",new LA(A.map(Q=>Q[3]),1));const C={time:{value:0},resolution:{value:1080},power:{value:1}},s=new Wt({uniforms:C,transparent:!0,depthWrite:!1,blending:AC,vertexShader:`attribute float radius;uniform float time,resolution,power; varying float strength;
    void main(){ vec4 pos=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*pos;
      float d=max(.1,-pos.z);
      gl_PointSize=clamp(radius*resolution/d,2.,260.);
      strength=power*(.91+.09*sin(1.5*time+position.x*43.+position.z*8.))*smoothstep(.34,1.3,d);
    }`,fragmentShader:`varying float strength;
    void main(){
      vec2 q=abs(gl_PointCoord-.5)*2.;float r=length(q);

      float f=exp(-r*6.)*.45+3.8*exp(-r*r*337.);
      gl_FragColor=vec4(vec3(1.,.39,.075)*f+vec3(.0,.19,.18)*max(0.,f-1.),strength);
    }`}),g=new wC(I,s);return g.frustumCulled=!1,E.add(g),(Q,S,i)=>{C.time.value=Q,C.resolution.value=S,C.power.value=t?i*.92:.47}}function LM(E,A,t){const I=dt(446),C=537,s=new vA,g=new $A(new Float32Array(C*3),3),Q=new $A(new Float32Array(C),1),S=Float32Array.from({length:C*4},I);s.setAttribute("position",g),s.setAttribute("radius",Q);const i=new wC(s,new Wt({transparent:!0,depthWrite:!1,blending:AC,uniforms:{res:{value:1e3}},vertexShader:`attribute float radius;uniform float res;
      void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(radius*res/max(1.,-p.z),1.,120.); if(radius<=0.)gl_Position.x=gl_Position.w*2.;}`,fragmentShader:`void main(){float r=length(gl_PointCoord-.5)*2.;
      gl_FragColor=vec4(vec3(1.,.48,.12)*(.8*exp(-4.*r)+4.*exp(-r*r*27.)),1.);}`}));i.frustumCulled=!1,E.add(i);const B=document.createElement("canvas");B.width=B.height=128;const e=B.getContext("2d"),a=e.createRadialGradient(64,64,1,64,64,64);a.addColorStop(0,"rgba(9,13,21,.53)"),a.addColorStop(.54,"rgba(8,15,23,.28)"),a.addColorStop(1,"rgba(8,15,23,0)"),e.fillStyle=a,e.fillRect(0,0,128,128);const k=new PA(new qt(1.23,.56).rotateX(-Ea/2),new dC({map:new jI(B),transparent:!0,depthWrite:!1}));return E.add(k),(J,r)=>{const G=t.group.position;k.position.set(G.x,A.heightAt(G.x,G.z)+.005,G.z),k.rotation.y=t.group.rotation.y,k.material.opacity=1-dS(G.y-k.position.y,.03,.47);const h=J.litSince<0?-1:J.time-J.litSince,Y=A.baseTop;if(i.visible=h>=0&&!J.reducedMotion,!i.visible||h>=7.7){i.visible=!1;return}i.material.uniforms.res.value=r;for(let n=0;n<C;n++){const l=S[4*n],m=h-2.7*l,p=S[4*n+1],M=S[4*n+2],R=S[4*n+3],o=Math.max(0,m),w=10*l+o*.9+n%2*Ea,U=3.9*(1-Math.exp(-o*1.46))*(.86+.3*p)+.39*o*p;g.setXYZ(n,Y.x+dM(w)*U,Y.y+(.42+2.3*M)*o+1.2*Ca(w*.93)*dS(o,0,1.7),Y.z+Ca(w)*U*.86),Q.setX(n,m>0?(.019+.123*R**3)*(1-dS(o,1.8,5)):0)}g.needsUpdate=Q.needsUpdate=!0}}function DM(E,A,t){const Q=new $A(new Float32Array(756),3),S=new $A(new Float32Array(756),3),i=new $A(new Float32Array(756),3),B=new vA;B.setAttribute("position",Q),B.setAttribute("velocity",S),B.setAttribute("state",i);const e={now:{value:0},scalePx:{value:720}},a=new wC(B,new Wt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
    attribute vec3 velocity,state;
    uniform float now,scalePx;
    varying float ink,soft;varying vec3 diffuseIce;
    void main(){
      float age=now-state.x;
      float live=step(.0,age)*(1.-step(state.z,age));
      float t=clamp(age,0.,1.);
      soft=step(state.y,.0);
      float lift=1.-exp(-t*3.3);
      vec3 grain=velocity*(lift*.303)+vec3(.148*t,t*(velocity.y*.141-3.58*t),0.);
      vec3 cloud=velocity*(1.-exp(-t*2.15)) + vec3(t*.113,.067*t*t,0.);
      vec3 p=position+mix(grain,cloud,soft);
      vec4 v=modelViewMatrix*vec4(p,1.);
      float z=max(.1,-v.z);
      gl_Position=projectionMatrix*v;
      float s=t/state.z;
      float width=abs(state.y)*mix(1.-.35*s,.41+s*1.28,soft);
      gl_PointSize=clamp(scalePx*.5*projectionMatrix[1][1]*width/z,1.53,235.);
      float halo=smoothstep(.0,.18,s)*(1.-smoothstep(.23,1.,s));
      diffuseIce=mix(vec3(1.32,1.11,.904),vec3(.92,.807,.73),soft);
      ink=live*smoothstep(.33,.66,z)*mix(.756*(1.-smoothstep(.47,1.,s)),.082*halo,soft);
      if(live==0.)gl_Position=vec4(3.,3.,0.,1.);
    }`,fragmentShader:`
    varying float ink,soft;varying vec3 diffuseIce;
    void main(){
      vec2 d=gl_PointCoord-.5;float r=dot(d,d);
      float w=mix(1.-smoothstep(.007,.243,r),exp(-19.*r),soft);
      gl_FragColor=vec4(diffuseIce,ink*w);
    }`}));a.frustumCulled=!1,E.add(a);let k=0,J=0,r=0,G=-1,h=0;const Y=new v,n=new v;function l(){k=0,J=0,r=0,h=0,G=-1;for(let R=0;R<252;R++)i.setXYZ(R,-200,0,1);i.needsUpdate=!0}function m(R,o,w,U,b){if(b<.69)return;const Z=dt(8019+J++),K=Math.sin(w),F=Math.cos(w),L=Math.min(1.23,.46+.27*b),V=A.heightAt(R,o)+.004;for(let O=0;O<18;O++){const x=k*18+O,j=(Z()-.5)*.88,W=Z()*.781+.21,c=j*.069,u=W*.032;Q.setXYZ(x,R+c*F-u*K,V,o-c*K-u*F),S.setXYZ(x,(j*F-W*K)*L,(.41+Z()*1.47)*L,(-j*K-F*W)*L),i.setXYZ(x,U+Z()*.023,.0027+.0084*Z()**2,.169+.22*Z())}k=(k+1)%13,h=U+.69,Q.needsUpdate=S.needsUpdate=i.needsUpdate=!0}function p(R){const o=R.time,w=Math.floor(15*o);if(!R.reducedMotion&&w!==G&&R.f.moving<.26&&R.f.mode!=="snowPlay"&&R.state!=="deliver"&&Math.cos(2.23*o+.31*Math.sin(o*.7))<-.33){G=w;const U=t.parts.headPivot;U.localToWorld(Y.set(.238,-.033,0)),n.set(1,-.27,.1*Math.sin(o*9)).transformDirection(U.matrixWorld);const b=dt(w*313),Z=234+r;Q.setXYZ(Z,Y.x,Y.y,Y.z),S.setXYZ(Z,n.x*(.2+b()*.116),n.y*.12+.093*(b()-.5),n.z*(.17+.087*b())),i.setXYZ(Z,o,-.116-b()*.091,.58+.352*b()),r=(r+1)%18,h=o+1.1,Q.needsUpdate=S.needsUpdate=i.needsUpdate=!0}}function M(R,o){const w=R.time;a.visible=w<h&&!R.reducedMotion,e.now.value=w,e.scalePx.value=o}return{reset:l,step:m,update:M,exhale:p}}const NI=(...E)=>new v(...E),{sin:FM,cos:jM,PI:sa}=Math;function xM(E,A){const t=new tC([A,NI(-4.92,8.13,-31.25),NI(-2.87,8.72,-34.9),NI(2.64,8.69,-42.34),NI(9.12,9.48,-49.17),NI(14.6,12.36,-56),NI(16.34,15.72,-69),NI(9.65,22.97,-85),NI(-9.5,25.6,-100.11),NI(-31.35,24.13,-110.51),NI(-53.14,21.82,-132.9),NI(-82.41,17.43,-150.36)]),I=G=>.58+G*G*6.7+2.24*G,C=dt(786109),s=NI(),g=NI(),Q={atmosphere:{value:0},extent:{value:0},heightPx:{value:1080},tint:{value:0}},S=`
    uniform float atmosphere,extent,heightPx,tint;
    float veer(float u){return sin(19.*u-1.1*atmosphere)*.079+sin(28.*u+.74*atmosphere)*.046;}
    float wave(float u){return sin(15.*u-.476*atmosphere)*.29+sin(9.*u+.38*atmosphere)*.24;}
    float stroke(float u){
      float d=extent-.922*u;
      return smoothstep(-.12,.08,d)*smoothstep(.0,.08,u)*(1.-smoothstep(.741,.984,u));
    }`,i=new it;E.add(i);for(let G=0;G<3;G++){const h=new qt(1,1,384,1),Y=h.attributes.position,n=[];for(let m=0;m<Y.count;m++){const p=h.attributes.uv.getX(m);t.getPoint(p,s),t.getTangent(p,g);const M=I(p);Y.setXYZ(m,s.x,s.y,s.z),n.push(M,g.x,g.z)}h.setAttribute("widthT",new LA(n,3));const l=new PA(h,new Wt({uniforms:{...Q,layer:{value:G}},side:Bt,depthWrite:!1,transparent:!0,blending:AC,vertexShader:S+`
        attribute vec3 widthT;uniform float layer;
        varying vec2 silk;varying float strength;
        void main(){
          float u=uv.x,v=uv.y*2.-1.,w=widthT.x;
          float a=.6*sin(u*10.74-atmosphere*.53)+layer*.687;
          vec3 P=position;
          vec3 side=normalize(vec3(-widthT.z,0.,widthT.y));
          float lean=wave(u)+layer*.139*sin(18.*u-layer+.31*atmosphere);
          P.y+=w*(lean+v*(1.16+.348*layer)*cos(a));
          P+=w*side*(veer(u)+v*sin(a)+layer*.137*cos(12.*u-atmosphere*.31));
          vec4 eye=modelViewMatrix*vec4(P,1.);
          silk=vec2(u,v);
          strength=stroke(u)*smoothstep(5.,17.,-eye.z)*(1.-.21*layer);
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`
        varying vec2 silk;varying float strength;uniform float atmosphere,layer,tint;
        float hash(vec2 p){
          vec3 s=fract(p.xyx*vec3(.1031,.103,.097));
          s+=dot(s,s.yzx+33.33);return fract((s.x+s.y)*s.z);
        }
        float noise(vec2 p){
          vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
          return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),
            mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
        }
        void main(){
          float u=silk.x,v=silk.y;
          float offset=atmosphere*.091;
          float g=noise(vec2(u*13.-offset,5.*v+layer));
          float t=u*34.-offset*2.61;
          float k=noise(vec2(t,v*12.+g*2.));
          float w=v+.106*(g-.55)+.027*(k-.5)+.061*cos(45.*u-3.*offset+layer);
          float thread=noise(vec2(t,(w+g*.083)*95.));
          float ripple=.42+.53*g+.24*cos(35.*u-layer-offset*4.)+.31*k;
          float glow=exp(-abs(w)*4.35)*(.063+.127*thread);
          float edge=exp(-abs(w)*20.)*(.128+.28*thread);
          float grain=pow(max(0.,thread-.34)*1.54,3.);
          vec3 fog=mix(vec3(.124,.48,.47),vec3(.39,.218,.391),.33+.28*sin(17.*u));
          vec3 gold=mix(vec3(1.,.523,.145),vec3(1.,.785,.456),g);
          vec3 strand=gold*(glow+edge)*ripple;
          strand+=vec3(1.,.694,.34)*exp(-abs(w)*6.)*grain*.28;
          strand+=fog*exp(-abs(w-.2)*3.6)*(.22+.46*k)*(.44+.34*layer+tint*.5);
          strand*=1.-smoothstep(.69,1.,abs(v));
          gl_FragColor=vec4(strand,strength*(.67-.096*layer));
        }`}));l.frustumCulled=!1,l.renderOrder=1,i.add(l)}const B=[],e=[],a=[],k=[];for(let G=0;G<3400;G++){const h=C()*.965;t.getPoint(h,s),t.getTangent(h,g);const Y=I(h),n=C()*sa*2,l=(.059+C()**2*.851)*Y,m=jM(n)*l,p=FM(n)*l;B.push(s.x+m*g.z,s.y+p,s.z-m*g.x);const M=C();e.push(h,Y,C()*sa*2,C()),a.push(g.x,g.y,g.z),k.push(.53+C()*.44,.19+.43*C(),.28+M**5*1.74)}const J=new vA;for(const[G,h,Y]of[["position",B,3],["grit",e,4],["velocity",a,3],["tone",k,3]])J.setAttribute(G,new LA(h,Y));const r=new wC(J,new Wt({uniforms:Q,transparent:!0,blending:AC,depthWrite:!1,vertexShader:S+`
      attribute vec4 grit;attribute vec3 velocity,tone;varying vec3 rgb;
      void main(){
        float u=grit.x,w=grit.y,a=grit.z;
        float t=fract(atmosphere*(.102+.14*grit.w)+a);
        float fade=sin(t*3.14159);
        vec3 side=normalize(vec3(-velocity.z,0.,velocity.x));
        vec3 P=position+w*(side*veer(u)+velocity*(t-.5)*1.37);
        P.y+=w*(wave(u)+.091*sin(a+.731*atmosphere));
        vec4 eye=modelViewMatrix*vec4(P,1.);
        gl_Position=projectionMatrix*eye;
        float flicker=.54+.46*cos(a+atmosphere*(1.63+grit.w*3.));
        float size=.011*heightPx*projectionMatrix[1][1]*w*tone.z/max(.1,-eye.z);
        float energy=stroke(u)*fade*(.13+flicker)*min(1.,size)*smoothstep(3.,11.,-eye.z);
        gl_PointSize=clamp(size*3.47,1.56,146.);
        rgb=vec3(1.,tone.x,tone.y)*energy;
      }`,fragmentShader:`
      varying vec3 rgb;
      void main(){
        vec2 q=gl_PointCoord*2.-1.;
        float r=length(q);
        gl_FragColor=vec4(rgb*(2.67*exp(-48.*r*r)+.27*exp(-4.39*r)),1.);
      }`}));return r.frustumCulled=!1,r.renderOrder=2,i.add(r),(G,h)=>{const Y=G.litSince>=0,n=Y?G.time-G.litSince:0;i.visible=Y&&n>.71,i.visible&&(Q.extent.value=G.reducedMotion?1.1:lA.smootherstep(n,.93,10.64)*1.057,Q.heightPx.value=h,Q.atmosphere.value=G.reducedMotion?11:n,Q.tint.value=G.config.theme==="aurora-pine"?1:0)}}const{cos:bs,sin:jE,PI:LB,exp:TM}=Math,ga=lA.smoothstep,Qa=2*LB;function VM(){const E=[],A=[],t=[],I=(s,g)=>{const Q=LB*.5+s*LB*.2,S=s&1?.471:1;return[S*bs(Q),S*jE(Q),g*(s&1?.068:.012)]};for(const s of[-1,1])for(let g=0;g<10;g++){const Q=I(g,s),S=I(g+1,s);E.push(0,0,s*.334,...Q,...S),A.push(0,0,...g&1?[0,1,1,0]:[1,0,0,1]);const i=s*(g&1?1:-1);t.push(i,i,i)}const C=new vA;return C.setAttribute("position",new LA(E,3)),C.setAttribute("uv",new LA(A,2)),C.setAttribute("seam",new LA(t,1)),C.computeVertexNormals(),C}function qM(E,A){const t=dt(7081),I=xM(E,A.crown),C=[[-6.43,2.81,-25.41,.165,2.7,.336],[-5.52,3.66,-29.43,.198,1.51,.378],[-8.13,3.52,-28.44,.107,3.41,.39],[6.84,2.19,-35.41,.19,3.88,.41],[6.12,1.46,-38.36,.12,2.59,.37],[7.82,1.55,-42.11,.142,5.13,.39],[-13.5,2.61,-47.31,.179,4.68,.39],[-18.21,2.18,-44.09,.237,4.67,.35],[-14.41,3.24,-51.78,.16,5.28,.43],[-19.32,4.14,-49.23,.123,2.78,.32],[-21.5,6.07,-67.47,.149,7.32,.446],[-19.7,5.18,-68.92,.232,8.43,.461],[-27.54,3.81,-75.11,.133,6.48,.42],[-16.11,3.72,-84.18,.231,9.71,.36],[4.57,4.03,-48.28,.138,6.67,.423],[-23.21,4.63,-55.93,.191,7.28,.394],[3.61,3.58,-44.69,.142,8.56,.37],[-14.91,3.77,-60.74,.178,9.88,.326],[-9.84,5.41,-80.68,.257,7.6,.485],[-33.39,6.12,-87.11,.193,9.72,.391]].map(([k,J,r,G,h,Y])=>({x:k,y:J,z:r,size:G,delay:h,speed:Y,angle:t()*Qa,phase:t()*Qa,tone:t(),amp:t(),rate:t()})),s=C.length,g=new YC(VM(),new Wt({side:Bt,transparent:!0,depthWrite:!1,vertexShader:`attribute float seam;varying vec2 vPaper;varying vec3 dye;
      varying float falloff,fold;
      void main(){
        vPaper=uv;fold=seam;
        vec4 eye=modelViewMatrix*instanceMatrix*vec4(position,1.);
        falloff=smoothstep(.57,2.74,-eye.z)*(1.-.51*smoothstep(48.,128.,-eye.z));
        dye=instanceColor;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`varying vec2 vPaper;varying float falloff,fold;varying vec3 dye;
      void main(){
        vec2 g=vPaper;
        float r=g.x+g.y;
        float px=max(.001,fwidth(r));
        float s=min(min(g.x,g.y*.65),1.-r);
        float border=(1.-smoothstep(.005,.016+px,s))*(1.-smoothstep(.03,.12,px));
        float holes=length(vec2(fract((r+fold*.3)*5.6)-.5,g.y*3.5-.37));
        float stars=(1.-smoothstep(.068,.126+px*4.,holes))*(1.-smoothstep(.014,.078,px));
        float yarn=sin(g.y*148.)*sin(171.*r)*.05*(1.-smoothstep(.001,.015,px));
        float glow=(.44+.56*pow(1.01-r,.58))*(.83+.15*fold+yarn)*(1.-border*.72);
        vec3 radiance=glow*dye+vec3(1.,.62,.14)*(3.5*stars+exp(-r*4.9)*3.9);
        gl_FragColor=vec4(radiance,falloff);
      }`}),s);g.frustumCulled=!1,g.instanceMatrix.setUsage(Ck);const Q=new vA,S=new $A(new Float32Array(s*3),3),i=new $A(new Float32Array(s*3),3);Q.setAttribute("position",S),Q.setAttribute("source",i);const B=new wC(Q,new Wt({transparent:!0,blending:AC,depthWrite:!1,uniforms:{h:{value:1080}},vertexShader:`attribute vec3 source;uniform float h;
      varying float energy,core;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*v;
        float metres=max(.1,-v.z);
        float size=source.x*h*projectionMatrix[1][1]/metres;
        gl_PointSize=clamp(size*5.,5.,250.);
        energy=source.y*smoothstep(1.,3.,metres)*min(1.,.31+size*.47);
        core=source.z;
      }`,fragmentShader:`varying float energy,core;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        float aura=.38*exp(-d*5.85)+core*exp(-d*d*111.);
        gl_FragColor=vec4(vec3(1.,.431,.074)*aura,energy);
      }`}));B.frustumCulled=!1,g.renderOrder=2,B.renderOrder=3,E.add(g,B);const e=new mt,a=new uA;return(k,J)=>{I(k,J);const r=k.litSince>=0;if(g.visible=B.visible=r,!r)return;const G=k.time-k.litSince,h=k.reducedMotion?18:G;B.material.uniforms.h.value=J;for(let Y=0;Y<s;Y++){const n=C[Y],l=n.angle,m=n.phase,p=18+n.amp*11,M=(h-n.delay)%p,R=Math.max(0,M),o=ga(M,0,1.8)*(1-ga(M,p-7,p)),w=1-TM(-.75*R),U=n.x+jE(R*.44+m)*.481+R*(-.063+.144*bs(l)),b=n.y+w*R*n.speed+.19*jE(R*.78+m),Z=n.z-.074*R+.53*bs(R*.34+m),K=.87+.071*bs(R*1.62+l)+.063*jE(R*2.81+m);S.setXYZ(Y,U,b,Z),i.setXYZ(Y,n.size*o,o*K,.32),e.position.set(U,b,Z),e.rotation.set(.187*jE(.55*R+m),.32*bs(l)+.48*jE(R*(.128+n.rate*.22)+l),.238*bs(.36*R+m)+.111*jE(R*.27+l)),e.scale.setScalar(n.size*o),e.updateMatrix(),g.setMatrixAt(Y,e.matrix),a.setRGB(3.61,.38+1.1*n.tone,.053+.219*n.tone**2).multiplyScalar(K),g.setColorAt(Y,a)}g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=!0,S.needsUpdate=i.needsUpdate=!0}}const Gg=new v;function fI(E,A,t,I,C,s){const g=2*Math.PI*C/4,Q=Math.max(s-2*C,0),S=Math.PI/4;Gg.copy(A),Gg[I]=0,Gg.normalize();const i=.5*g/(g+Q),B=1-Gg.angleTo(E)/S;return Math.sign(Gg[t])===1?B*i:Q/(g+Q)+i+i*(1-B)}class eQ extends oC{constructor(A=1,t=1,I=1,C=2,s=.1){const g=C*2+1;if(s=Math.min(A/2,t/2,I/2,s),super(1,1,1,g,g,g),this.type="RoundedBoxGeometry",this.parameters={width:A,height:t,depth:I,segments:C,radius:s},g===1)return;const Q=this.toNonIndexed();this.index=null,this.attributes.position=Q.attributes.position,this.attributes.normal=Q.attributes.normal,this.attributes.uv=Q.attributes.uv;const S=new v,i=new v,B=new v(A,t,I).divideScalar(2).subScalar(s),e=this.attributes.position.array,a=this.attributes.normal.array,k=this.attributes.uv.array,J=e.length/6,r=new v,G=.5/g;for(let h=0,Y=0;h<e.length;h+=3,Y+=2)switch(S.fromArray(e,h),i.copy(S),i.x-=Math.sign(i.x)*G,i.y-=Math.sign(i.y)*G,i.z-=Math.sign(i.z)*G,i.normalize(),e[h+0]=B.x*Math.sign(S.x)+i.x*s,e[h+1]=B.y*Math.sign(S.y)+i.y*s,e[h+2]=B.z*Math.sign(S.z)+i.z*s,a[h+0]=i.x,a[h+1]=i.y,a[h+2]=i.z,Math.floor(h/J)){case 0:r.set(1,0,0),k[Y+0]=fI(r,i,"z","y",s,I),k[Y+1]=1-fI(r,i,"y","z",s,t);break;case 1:r.set(-1,0,0),k[Y+0]=1-fI(r,i,"z","y",s,I),k[Y+1]=1-fI(r,i,"y","z",s,t);break;case 2:r.set(0,1,0),k[Y+0]=1-fI(r,i,"x","z",s,A),k[Y+1]=fI(r,i,"z","x",s,I);break;case 3:r.set(0,-1,0),k[Y+0]=1-fI(r,i,"x","z",s,A),k[Y+1]=1-fI(r,i,"z","x",s,I);break;case 4:r.set(0,0,1),k[Y+0]=1-fI(r,i,"x","y",s,A),k[Y+1]=1-fI(r,i,"y","x",s,t);break;case 5:r.set(0,0,-1),k[Y+0]=fI(r,i,"x","y",s,A),k[Y+1]=1-fI(r,i,"y","x",s,t);break}}static fromJSON(A){return new eQ(A.width,A.height,A.depth,A.segments,A.radius)}}const{PI:oE,sin:wI,cos:mi,abs:fM}=Math,Jh=2*oE,Gt=(...E)=>new v(...E),rg=Gt(0,1,0),OM=(E,A)=>new CC().setFromAxisAngle(E,A),BC=(E,A)=>new Xt({color:E,...A}),vM=(E,A,t=0)=>Gt(A*mi(E),t,A*wI(E)),zM=(E,A,t)=>E+t()*(A-E);function Gh(E,A,t){const I=document.createElement("canvas");I.width=E,I.height=A,t(I.getContext("2d"),E,A);const C=new jI(I);return C.wrapS=C.wrapT=RI,C.anisotropy=4,C}function XM(){const E=dt(2919);return Gh(128,512,(A,t,I)=>{A.fillStyle="#aaa6a0",A.fillRect(0,0,t,I);for(let C=0;C<435;C++){let s=E()*t,g=E()*I;A.lineWidth=.19+E()*2,A.strokeStyle=E()>.5?"rgba(255,245,212,.26)":"rgba(42,27,25,.31)";const Q=17+E()*358;A.beginPath(),A.moveTo(s,g),A.bezierCurveTo(s+5,g-Q*.48,s-6,g-Q*.66,s,g-Q),A.stroke()}})}function HM(){const E=dt(269);return Gh(512,192,(A,t,I)=>{const C=A.createLinearGradient(0,0,0,I);["#b74009","#ffb449","#fff9df","#ffd478","#dd580d"].forEach((s,g)=>C.addColorStop(g/4,s)),A.fillStyle=C,A.fillRect(0,0,t,I);for(let s=0;s<8e3;s++)A.fillStyle="rgba(167,55,8,"+E()*.27+")",A.fillRect(E()*t,E()*I,1,E()*3);for(let s=0;s<8;s++){const g=32+s*64;A.strokeStyle="#803008",A.lineWidth=2,A.beginPath(),A.moveTo(g,19),A.lineTo(g-28,95),A.lineTo(g,173),A.lineTo(g+28,95),A.closePath(),A.stroke();for(const Q of[6,18,174,186])A.fillRect(g-32,Q,64,2);A.beginPath();for(let Q=0;Q<16;Q++){const S=Q*oE/8,i=Q%2?6:Q%4?14:23;A.lineTo(g+wI(S)*i,97+mi(S)*i*1.24)}A.closePath(),A.lineWidth=1.18,A.stroke(),A.fillStyle="#c15416",A.beginPath(),A.arc(g,97,3,0,Jh),A.fill()}})}function PM(E){const A=new mt,t=new Map;function I(s,g,Q,S,i,B=1){t.has(s)||t.set(s,new Map);const e=t.get(s);e.has(g)||e.set(g,[]),A.position.copy(Q),A.scale.copy(S),A.quaternion.set(0,0,0,1),i&&A.quaternion.copy(i),A.updateMatrix(),e.get(g).push([A.matrix.clone(),B])}function C(){for(const[s,g]of t)for(const[Q,S]of g){const i=new YC(s,Q,S.length);i.castShadow=!Q.transparent&&!Q.userData.unlit,i.receiveShadow=!0;const B=new uA;for(let e=0;e<S.length;e++)i.setMatrixAt(e,S[e][0]),i.setColorAt(e,B.setScalar(S[e][1]));E.add(i)}}return{shape:I,commit:C}}function _M(){const E=[];for(let I=0;I<10;I++){let C=function(s){return[Math.sin(s*oE/5)*(s%2?.44:1),Math.cos(s*oE/5)*(s%2?.44:1),0]};var t=C;E.push(...C(I+1),...C(I),0,0,.27,...C(I),...C(I+1),0,0,-.27)}const A=new vA;return A.setAttribute("position",new LA(E,3)),A.computeVertexNormals(),A}const qC=(E=0,A=0,t=0)=>new CC().setFromEuler(new FI(E,A,t,"YXZ"));function $M(E,A){const{shape:t,commit:I}=PM(E),C=dt(51001),s=XM(),g=BC(7422250,{map:s,bumpMap:s,bumpScale:.006,roughness:.92}),Q=BC(12482620,{metalness:.71,roughness:.37}),S=BC(16763507,{metalness:.64,roughness:.22}),i=BC(3417120,{metalness:.54,roughness:.59}),B=BC(10754081,{roughness:.82,side:Bt,emissive:5113861,emissiveIntensity:.26}),e=BC(12792088,{roughness:.29,emissive:7475209,emissiveIntensity:.14}),a=BC(2117679,{roughness:1,side:Bt}),k=BC(15987956,{roughness:.95}),J=HM();J.colorSpace=_t;const r=BC(14394200,{map:J,emissive:16762488,emissiveMap:J,emissiveIntensity:1.93,roughness:.35}),G=BC(16768657,{emissive:16758596,emissiveIntensity:3.8});G.userData.unlit=r.userData.unlit=!0;const h=new $t(1,1,1,10),Y=new eQ(1,1,1,1,.052),n=new xt(1,9,7),l=new xt(1,12,9),m=new $t(.97,.78,1,8,1,!0),p=new $t(.31,1,1,8),M=new $t(1,1,1,8),R=new Mt(1,.102,5,26),o=_M(),w=new _E(1,1,4),U=new $t(1,1,1,8);function b(q,N,y,d,f,P=h,_=1){const IA=N.clone().sub(q),rA=q.clone().lerp(N,.5),T=Gt(y,IA.length(),d),EA=new CC().setFromUnitVectors(rg,IA.normalize());t(P,f,rA,T,EA,_)}function Z(q,N,y,d,f=h,P=1){b(q,N,y,y,d,f,P)}const K=[],F=[],L=[],V=[];function O(q,N,y){const d=N.clone().normalize(),f=Gt().crossVectors(N,rg).normalize(),P=q.clone().addScaledVector(d,y);Z(q,P,.005,g);for(let _=0;_<37;_++){const IA=C(),rA=C()>.5?1:-1,T=q.clone().lerp(P,IA),EA=.057+.043*C()-.038*IA,SA=T.clone().addScaledVector(f,EA*rA).addScaledVector(d,EA*(.93+C()));SA.y+=.051*C()-.019,b(T,SA,.011,.023,a,w,.57+.98*C()),_%6===0&&t(n,e,T.clone().addScaledVector(f,.058*rA).add(Gt(0,.027,0)),Gt(.018,.019,.018),null,.68+.49*C()),_%11===0&&t(n,k,T.clone().add(Gt(0,.036,0)),Gt(.054,.018,.045))}}function x(q,N,y){const d=OM(rg,N);for(const f of[-1,1]){const P=d.clone().multiply(qC(.08,0,f*.3)),_=q.clone().add(Gt(.069*f*y,.031*y,0).applyQuaternion(d));t(R,B,_,Gt(.082,.055,.145).multiplyScalar(y),P),V.push({p:q.clone(),yaw:N,s:y,side:f,phase:C()*Jh})}t(n,B,q,Gt(.049,.043,.047).multiplyScalar(y)),t(n,S,q.clone().add(Gt(0,0,.039*y).applyQuaternion(d)),Gt(.025,.024,.015).multiplyScalar(y))}function j(q,N,y){const d=(P,_,IA)=>q.clone().add(Gt(P,_,IA).multiplyScalar(N).applyAxisAngle(rg,y)),f=(P,_,IA,rA,T,EA=rA,SA=0)=>t(P,_,d(0,IA,0),Gt(rA*N,T*N,EA*N),qC(SA,y,0));f(m,r,0,.158,.329),f(p,i,.229,.218,.145),f(p,Q,.251,.211,.136),f(p,k,.279,.187,.109),f(l,k,.325,.082,.035),f(p,Q,-.221,.151,.105,.151,oE);for(const[P,_,IA,rA]of[[-.183,.158,.038,i],[-.155,.141,.017,S],[.153,.18,.018,S],[.176,.214,.022,Q],[.19,.217,.012,S],[.326,.047,.037,i]])f(M,rA,P,_,IA);f(l,S,-.284,.042,.057),f(l,S,.36,.033,.047),t(R,Q,d(0,.418,0),Gt(.046,.059,.067).multiplyScalar(N),qC(0,y,0));for(let P=0;P<8;P++){const _=P*oE/4+y,IA=(rA,T)=>q.clone().add(vM(_,rA*N,T*N));if(Z(IA(.124,-.16),IA(.157,.148),.009*N,Q),Z(IA(.206,.18),IA(.066,.311),.006*N,S),t(n,S,IA(.161,.12),Gt(.011,.011,.011).multiplyScalar(N)),P%2===0){const rA=IA(.196,.055-.053*C());Z(IA(.196,.176),rA,.0028*N,S),t(n,S,rA,Gt(.016,.023,.016).multiplyScalar(N))}}Z(d(0,-.293,0),d(0,-.454,0),.004*N,S),t(o,S,d(0,-.507,0),Gt(.06,.06,.06).multiplyScalar(N),qC(.05,y,.18)),F.push([q.x,q.y,q.z,N*1.32]),L.push(q)}for(const[q,N,y,d,f,P]of[[.139,1,2.12,2.57,.83,1.04],[.173,-1,2.94,3.12,.98,.93],[.275,1,2.69,1.98,.78,.79],[.399,-1,2.3,2.45,.75,.99],[.526,-1,2.04,2.97,.89,.87],[.611,1,2.26,2.6,.75,1.04],[.68,-1,2.93,1.99,.69,.66],[.745,1,3.44,2.73,.83,.84]]){const _=A.path.curve.getTangentAt(q),IA=Gt(_.z*N,0,-_.x*N),rA=_.clone().negate(),T=A.path.curve.getPointAt(q).addScaledVector(IA,-y);T.y=A.heightAt(T.x,T.z)-.072;const EA=(aA,hA,GA=0)=>T.clone().addScaledVector(IA,aA).addScaledVector(rg,hA).addScaledVector(rA,GA),SA=Math.atan2(rA.x,rA.z),iA=(aA,hA,GA,bA,WA,z=0)=>t(Y,WA,EA(z,aA),Gt(hA,GA,bA),qC(0,SA,0));iA(d*.5,.129,d+.35,.129,g),iA(.22,.212,.49,.212,g);for(const aA of[.13,.44,d-.35,d+.154])iA(aA,.163,.064,.16,i);for(const aA of[.23,.51,d-.295,d+.191])iA(aA,.174,.021,.175,S);iA(d,f+.35,.127,.147,g,f*.5-.108),iA(d+.093,f+.41,.077,.188,k,f*.5-.113),iA(d+.228,.207,.052,.202,Q),t(n,k,EA(0,d+.269),Gt(.124,.069,.124)),b(EA(0,d-.59),EA(f*.68,d-.045),.069,.062,g,Y);for(const[aA,hA]of[[0,d-.08],[0,d-.46],[.44,d],[f-.05,d]])t(l,S,EA(aA,hA,.071),Gt(.021,.021,.013),qC(0,SA,0));const gA=EA(f,d-.092);for(let aA=0;aA<4;aA++)t(R,Q,gA.clone().add(Gt(0,-.014-.037*aA,0)),Gt(.019,.028,.04),qC(0,SA+oE*.5*aA,0));j(gA.clone().add(Gt(0,-.155-.475*P,0)),P,SA+.14);for(let aA=0;aA<5;aA++)O(EA(.012,d-.19,.033),IA.clone().multiplyScalar(C()-.5).add(Gt(0,-.32,0)).addScaledVector(rA,.39*C()),zM(.2,.54,C));x(EA(.019,d-.186,.136),SA,1.14);for(let aA=0;aA<4;aA++)t(n,k,EA((C()-.5)*.18,.115,.08*(C()-.5)),Gt(.19,.094+.073*C(),.18));K.push({foot:T,top:EA(0,d+.08),light:L[L.length-1]})}for(const[q,N,y]of[[0,1,.475],[0,2,.25],[4,5,.38]]){const d=K[q].top,f=K[N].top,P=IA=>d.clone().lerp(f,IA).add(Gt(0,-4*IA*(1-IA)*y,0)),_=Math.round(d.distanceTo(f)/.273);for(let IA=0;IA<_;IA++){Z(P(IA/_),P((IA+1)/_),.008,i);const rA=P((IA+.42+.075*C())/_),T=.073+.035*C(),EA=rA.clone().add(Gt(0,-T,0));Z(rA,EA,.005,i);const SA=qC(0,C()*oE,0);if(t(U,Q,EA,Gt(.016,.035,.016),SA),EA.y-=.041,t(n,G,EA,Gt(.022,.03,.022),SA,.83+.47*C()),F.push([...EA.toArray(),.19+C()*.14]),IA%4===1){const iA=P((IA+.935)/_),gA=iA.clone().add(Gt(0,-.19-.16*C(),0));Z(iA,gA,.005,B),t(o,IA%8===1?S:e,gA,Gt(.087,.087,.087),qC(.11,1.31*C()-.45,.29*C()))}}}I();const W=Aw(E,V),c=tw(E,F),u=[0,1].map(()=>{const q=new CE(16756820,0,3.3,1.94);return E.add(q),q});A.stations=K,A.dressTrail=(q,N,y)=>{W(q),c(q,y);const d=L.slice().sort((f,P)=>f.distanceToSquared(N)-P.distanceToSquared(N));for(let f=0;f<2;f++){const P=d[f],_=P.distanceTo(N),IA=d[2].distanceTo(N)-_;u[f].position.copy(P),u[f].intensity=1.05*lA.smoothstep(IA,0,1.24)*(1-lA.smoothstep(_,4.8,9))}r.emissiveIntensity=2.21+.08*wI(5.6*q)+.051*wI(14.7*q)}}function Aw(E,A){const I=[-1,-.86,.86,1],C=A.length*19,s=new $A(new Float32Array(C*12),3),g=new $A(new Float32Array(C*12),3),Q=[],S=new vA,i=new uA;A.forEach((k,J)=>{for(let r=0;r<=18;r++)for(let G=0;G<4;G++){const h=4*(J*19+r)+G;i.set(G===0||G===3?15306802:11277085).multiplyScalar(.79+.21*wI(21*r/18)),g.setXYZ(h,i.r,i.g,i.b),G!==3&&r!==18&&Q.push(h,h+4,h+1,h+1,h+4,h+5)}}),S.setAttribute("position",s),S.setAttribute("color",g),S.setIndex(Q);const B=BC(16777215,{roughness:.79,vertexColors:!0,side:Bt}),e=new PA(S,B);e.frustumCulled=!1,e.receiveShadow=!0,E.add(e);function a(k){for(let J=0;J<A.length;J++){const{p:r,yaw:G,s:h,side:Y,phase:n}=A[J],l=mi(G),m=-wI(G),p=.7+.25*wI(.598*k+.27*r.z),M=Y>0;for(let R=0;R<=18;R++){const o=R/18,w=.31*wI(10*o+n-4.67*k)+.43*o*wI(2.7*k+n),U=Y*h*(.142*wI(o*2.4)+.026*wI(o*8+n)*o)+.079*o*o*wI(7*o-2.19*k),b=.033+.22*p*o*o+.014*wI(11*o+n-k*3.7),Z=-(M?.52:.394)*o*h+.062*o*o*wI(8*o+n-3.61*k);for(let K=0;K<4;K++){const F=I[K]*h*.034,L=U+F*mi(w),V=b+F*wI(w),O=R===18?.038*(1-fM(I[K])):0;s.setXYZ(4*(J*19+R)+K,r.x+L*l-V*m,r.y+Z+O,r.z+L*m+V*l)}}}s.needsUpdate=!0,S.computeVertexNormals()}return a(0),a}function tw(E,A){const t=new vA;t.setAttribute("position",new LA(A.flatMap(g=>g.slice(0,3)),3)),t.setAttribute("apparentSize",new LA(A.map(g=>g[3]),1));const I={time:{value:0},resolution:{value:1080}},C=new Wt({uniforms:I,blending:AC,depthWrite:!1,transparent:!0,vertexShader:`attribute float apparentSize;
    uniform float time,resolution;varying float vLampPower;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      float dist=-p.z;
      p.xyz*=1.-min(.6,apparentSize*.156/max(.001,dist));
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(apparentSize*resolution*projectionMatrix[1][1]*.56/max(.2,dist),3.,496.);
      vLampPower=smoothstep(.33,1.7,dist)*(.94+.061*sin(time*3.24+position.x*11.31))*(apparentSize>1.?1.16:.97);
    }`,fragmentShader:`varying float vLampPower;
    void main(){
      float r=length(gl_PointCoord-.5)*2.;
      float l=exp(-5.41*r)*.46+pow(max(0.,1.-r),26.)*.77;
      gl_FragColor=vec4(vec3(1.,.37,.09)*l,vLampPower*(1.-smoothstep(.83,1.,r)));
    }`}),s=new wC(t,C);return E.add(s),(g,Q)=>{I.time.value=g,I.resolution.value=Q}}const Iw="./assets/sky.webp",Cw="./assets/sky.webp";function Ew(E){const I=new Float32Array(131072);for(let s=0;s<128;s++)for(let g=0;g<256;g++){const Q=(g/256-.5)*Math.PI*2,S=(s/128-.5)*Math.PI,i=.22+.08*Math.sin(Q*13)+.08*Math.cos(Q*81),B=Math.exp(-((Q+1.93)**2+(S-.196)**2)*164),e=S>i?.43+.18*Math.sin(S):S<-.12?.39:.026,a=4*(s*256+g);I[a]=e*(S<0?.985:.79)+22*B,I[a+1]=e*.84+12*B,I[a+2]=e*(S<0?.85:1)+5*B,I[a+3]=1}const C=new iI(I,256,128,ZI,LI);C.mapping=Vg,C.needsUpdate=!0,E.environment=C,E.environmentIntensity=.31}function sw(){const A=new Uint8Array(65536);let t=12258703;const I=Float32Array.from({length:256*256},()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)),C=S=>S*S*(3-2*S),s=(S,i,B)=>S+(i-S)*B;function g(S,i,B){const e=Math.floor(S),a=Math.floor(i),k=C(S-e),J=C(i-a),r=(G,h)=>I[G%B+256*(h%B)];return s(s(r(e,a),r(e+1,a),k),s(r(e,a+1),r(e+1,a+1),k),J)}for(let S=0;S<A.length;S++){const i=S%256/256,B=Math.floor(S/256)/256,e=(k,J)=>g(i*k+J,B*k+.37*J,k),a=.508*e(8,1)+.269*e(16,5)+.153*e(32,13)+.07*e(64,24);A[S]=Math.min(255,Math.max(0,Math.round(128+(a-.5)*351)))}const Q=new iI(A,256,256,MC);return Q.wrapS=Q.wrapT=RI,Q.magFilter=Q.minFilter=Vt,Q.needsUpdate=!0,Q}function gw(E,A=!1){return{uniforms:{windMap:{value:sw()},keyMap:{value:null},keyView:{value:new at},tDiffuse:{value:null},depthMap:{value:null},focus:{value:3},aperture:{value:.004},veil:{value:0},aspect:{value:1},clock:{value:0},invView:{value:new at},focal:{value:1},haze:{value:new uA(4744323)},dawn:{value:0},dusk:{value:0},exposure:{value:1.05}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      uniform sampler2D tDiffuse,depthMap;
      uniform float aspect,focus,aperture,focal,clock,dawn,dusk,veil,exposure;
      uniform vec3 haze;
      #include <packing>
      uniform mat4 invView,keyView;
      uniform sampler2D keyMap,windMap;
      // Clip the ray to the shallow layer above the river and the forest
      // floor. This excludes the sky and the space behind intervening props.
      float driftLayer(vec3 eye,vec3 ray,float endM,float jitter){
        float lo=0.,hi=min(endM,62.);
        if(abs(ray.y)>.0001){
          float a=(-.74-eye.y)/ray.y,b=(4.26-eye.y)/ray.y;
          lo=clamp(min(a,b),0.,hi);
          hi=clamp(max(a,b),lo,hi);
        }else if(eye.y>4.26||eye.y<-.74)return 0.;
        if(hi-lo<.22)return 0.;
        if(hi<=2.)return 0.;
        vec2 p0=eye.xz+ray.xz*lo, p1=eye.xz+ray.xz*hi;
        if(min(p0.x,p1.x)>-6.13 && max(p0.x,p1.x)<4.68 &&
           min(p0.y,p1.y)>-32.99)return 0.;
        const int count=${E?9:A?3:4};
        float stride=(hi-lo)/float(count),total=0.;
        for(int i=0;i<count;i++){
          float t=lo+(float(i)+jitter)*stride;
          vec3 p=eye+ray*t;
          vec2 q=p.xz+vec2(-.156,.052)*clock;
          float textureA=texture2D(windMap,q*vec2(.015,.029)+vec2(.371,.125)+p.y*vec2(.0082,.052)).r;
          float textureB=texture2D(windMap,vec2(q.x+.28*q.y,q.y-.11*q.x)*vec2(.026,.046)
            +vec2(-.003*clock,.051*p.y)+textureA*.031).r;
          float density=smoothstep(.283,.82,.67*textureA+.33*textureB);
          float bed=smoothstep(6.14,11.,-p.x)*smoothstep(19.,27.,-p.z)*(1.-smoothstep(18.,30.,-p.x));
          float woods=smoothstep(6.,13.,abs(p.x+1.31))+.44*smoothstep(33.,53.,-p.z);
          float floe=p.y-.119-.47*textureA;
          float silva=p.y-.31-1.46*textureB;
          float rho=bed*.087*exp(-3.14*floe*floe)
            +.036*min(1.,woods)*exp(-.57*silva*silva);
          total+=density*rho*smoothstep(2.,8.,t);
        }
        return min(.81,stride*total);
      }

      // A stratified single-scattering integral through the actual canopy.
      // March in shadow space, with the same world-space light as the set.
      float sunbeam(vec3 origin,vec3 dir,float metres,float jitter){
        vec3 a=(keyView*vec4(origin,1.)).xyz;
        vec3 delta=(keyView*vec4(dir*min(44.,metres),0.)).xyz;
        float sum=0.;
        const int steps=${E?24:A?4:5};
        for(int i=0;i<steps;i++){
          float u=(float(i)+jitter)/float(steps);
          vec3 s=a+delta*u;
          float z=unpackRGBAToDepth(texture2D(keyMap,s.xy));
          float rim=max(abs(s.x-.5),abs(s.y-.5));
          sum+=mix(step(s.z-.00018,z),.61,smoothstep(.44,.5,rim));
        }
        return sum/float(steps);
      }
      varying vec2 vUv;
      float depth(vec2 p){return .07/(1.-texture2D(depthMap,p).r*(1.-.07/420.));}
      float hash(vec2 q){return fract(52.982*fract(dot(q,vec2(.06711056,.00583715))));}
      vec3 viewPos(vec2 p,float z){return vec3((2.*p-1.)*vec2(aspect,1.)/focal,-1.)*z;}
      // Local obstructions within two hemispheres in camera space. Derive
      // normals from short differences to avoid bleeding at silhouettes.
      float contact(vec2 p,float z,float grain){
        vec3 P=viewPos(p,z);
        vec3 dx=dFdx(P),dy=dFdy(P);
        vec3 N=normalize(cross(dx,dy));
        if(z>22.||abs(dx.z)+abs(dy.z)>.19*z)return 1.;
        float occ=0.;
        vec2 arm=vec2(cos(grain*6.283),sin(grain*6.283));
        float radius=min(.51,.22*z);
        const int probes=${E?16:A?4:5};
        for(int i=0;i<probes;i++){
          arm=mat2(-.73737,.67549,-.67549,-.73737)*arm;
          float k=(float(i)+.65)/float(probes);
          vec2 q=p+arm*vec2(1./aspect,1.)*(focal*.5*radius/z)*(.045+k*k*.94);
          vec3 l=viewPos(q,depth(q))-P;
          float r=length(l);
          float cosine=dot(N,l)/max(.001,r);
          occ+=max(0.,cosine-.085)*(1.-smoothstep(.01,radius,r));
        }
        return clamp(1.-occ*2.18/float(probes),.48,1.);
      }
      void main(){
        vec2 d=vUv-.5;
        float z=depth(vUv),noise=hash(gl_FragCoord.xy);
        float ao=contact(vUv,z,noise);
        vec3 relative=viewPos(vUv,z);
        vec3 dir=normalize(mat3(invView)*relative);
        vec3 origin=invView[3].xyz;
        float distanceM=min(length(relative),210.);
        vec3 world=origin+dir*distanceM;
        float r=min(.018,aperture*abs(1.-focus/z));
        float pageX=(veil<0.)?1.-vUv.x:vUv.x;
        float diffusion=abs(veil)*smoothstep(.462,.595,pageX);
        r=max(r,.0176*diffusion);
        vec3 c=texture2D(tDiffuse,vUv).rgb;
        if(r>.00095){
          float total=1.;
          vec2 arm=vec2(cos(6.28*noise),sin(6.28*noise));
          const int taps=${E?32:8};
          for(int i=0;i<taps;i++){
            arm=mat2(-.73737,.67549,-.67549,-.73737)*arm;
            float k=sqrt((float(i)+.6)/float(taps));
            vec2 p=vUv+arm*vec2(1./aspect,1.)*r*k;
            vec3 s=texture2D(tDiffuse,p).rgb;
            float w=mix(.065,1.,smoothstep(.7,1.,depth(p)/min(z,focus)))*(1.+min(.82,s.r*.39));
            w=mix(w,1.-.82*k*k,diffusion);
            c+=s*w;total+=w;
          }
          c/=total;
        }
        c*=mix(ao,1.,smoothstep(.25,1.5,c.r));
        // Analytic height fog integrated along the viewing ray. A thin,
        // slowly advecting bank collects in the valley below the pass.
        float falloff=.19;
        float x=dir.y*distanceM*falloff;
        float integral=abs(x)<.001?1.:(1.-exp(-x))/x;
        vec3 pm=origin+dir*distanceM*.55;
        float wisps=.81+.145*sin(pm.x*.27+pm.z*.21+clock*.116+sin(pm.z*.51))+.08*sin(pm.x*.77-clock*.21);
        float tau=distanceM*(.00142+.0135*exp(-max(-2.,origin.y)*falloff)*integral*wisps);
        float mie=pow(max(dot(dir,normalize(vec3(-.39,.216,-1.))),0.),13.);
        vec3 shaded=mix(vec3(.219,.265,.383),vec3(.112,.171,.25),dusk);
        vec3 air=mix(shaded,haze*.79,smoothstep(.0,.79,mie));
        float shaft=sunbeam(origin,dir,distanceM,noise);
        // Cool light settles in the hollows behind the houses. It keeps the
        // distant tree line distinct from the silhouettes by the gate.
        float bank=smoothstep(19.,67.,distanceM)*(1.-smoothstep(7.5,25.,world.y));
        tau+=bank*(.194+.134*dusk)*wisps;
        air=mix(air,mix(vec3(.304,.255,.286),vec3(.267,.207,.235),dusk),bank*.67);
        float trans=exp(-max(tau,0.));
        air*=.54+shaft*.68;
        air=mix(air,vec3(.097,.119,.175),smoothstep(40.,97.,distanceM)*.32);
        if(z<410.)c=mix(c,air,clamp(1.-trans,0.,.95));
        c+=vec3(.582,.257,.089)*shaft*(.033+.64*mie)*(1.-exp(-.056*distanceM))*(1.-.81*dusk);
        float eddy=driftLayer(origin,dir,distanceM,noise);
        vec3 fogLight=mix(vec3(.387,.417,.501),vec3(.627,.374,.233),mie*.67);
        fogLight*=(.655+.561*shaft)*(.949-.193*dusk);
        c=mix(c,fogLight,(1.-exp(-eddy))*.935);
        // Light scattered in suspension around the newly lit arch.
        vec3 lamp=vec3(.2,3.,-28.01)-origin;
        float nearLamp=clamp(dot(dir,lamp),0.,distanceM);
        vec3 gap=lamp-dir*nearLamp;
        c+=dawn*vec3(.097,.039,.007)*exp(-dot(gap,gap)*.124)*smoothstep(0.,3.,nearLamp);
        vec3 tree=vec3(-4.32,7.37,-29.31)-origin;
        float nearTree=clamp(dot(dir,tree),0.,distanceM);
        vec3 crown=tree-dir*nearTree;
        c+=dawn*vec3(.56,.201,.032)*exp(-length(crown)*1.57)*smoothstep(2.4,9.,nearTree);
        // Restrained silver retention in snow and warm practicals.
        float y=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(y),c,mix(.81,1.029,smoothstep(.007,.16,y)));
        c*=mix(vec3(.978,.997,1.04),vec3(1.034,1.011,.985),smoothstep(.12,.65,c.r));
        c*=1.-.284*smoothstep(.049,.52,dot(d,d));
        c=max(vec3(0.),c*.98+vec3(.001,.0016,.0021));
        float grain=hash(gl_FragCoord.xy+fract(clock*3.12)*129.)-.5;
        c+=grain*min(.006,.021*sqrt(max(0.,y)));
        const mat3 _aIn=mat3(vec3(.59719,.076,.0284),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));
        const mat3 _aOut=mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));
        vec3 _tc=_aIn*(c*(exposure/.6));
        _tc=(_tc*(_tc+.0245786)-.000090537)/(_tc*(.983729*_tc+.432951)+.238081);
        _tc=clamp(_aOut*_tc,0.,1.);
        _tc=mix(pow(_tc,vec3(1./2.4))*1.055-vec3(.055),_tc*12.92,vec3(lessThanEqual(_tc,vec3(.0031308))));
        gl_FragColor=vec4(_tc,1.);
      }`}}const Qw={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new pA(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.045;
		float _RelativeThreshold = 0.11;
		float _SubpixelBlending = 0.36;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			vec4 _aa = ApplyFXAA( tDiffuse, resolution.xy, vUv );
			vec3 _cN = texture( tDiffuse, vUv + vec2( 0.0, resolution.y ) ).rgb;
			vec3 _cS = texture( tDiffuse, vUv - vec2( 0.0, resolution.y ) ).rgb;
			vec3 _cE = texture( tDiffuse, vUv + vec2( resolution.x, 0.0 ) ).rgb;
			vec3 _cW = texture( tDiffuse, vUv - vec2( resolution.x, 0.0 ) ).rgb;
			vec3 _mn = min( _aa.rgb, min( min( _cN, _cS ), min( _cE, _cW ) ) );
			vec3 _mx = max( _aa.rgb, max( max( _cN, _cS ), max( _cE, _cW ) ) );
			vec3 _amp = clamp( min( _mn, 1.0 - _mx ) / max( _mx, vec3( 1e-4 ) ), 0.0, 1.0 );
			float _w = -0.16 * sqrt( max( _amp.r, max( _amp.g, _amp.b ) ) );
			vec3 _sharp = ( _aa.rgb + ( _cN + _cS + _cE + _cW ) * _w ) / ( 1.0 + 4.0 * _w );
			gl_FragColor = vec4( clamp( _sharp, 0.0, 1.0 ), _aa.a );

		}`},iw="./assets/bgm.m4a",Jt=(...E)=>new v(...E),{lerp:rh,smoothstep:YI,smootherstep:LE}=lA,{sin:pC,cos:HQ,PI:ng}=Math,Fg=[[4.5,0,.98,"valley"],[7,.98,1.95,"brass"],[11,1.95,3.21,"star"],[14,3.21,4.81,"eyes"],[17,4.81,7.16,"lift"],[21.5,7.16,11.49,"engraving"],[25,11.59,14.45,"track"],[27.5,14.45,16.57,"leap"],[30,19.67,21.217,"snow"],[33.5,21.217,22.585,"shake"],[35.5,25.38,27.4,"prints"],[38.5,28.46,32.128,"carry"],[42.5,32.18,37.68,"pines"],[46.5,39.12,44.06,"reveal"],[49.5,44.96,48.14,"steps"],[51.5,48.14,50.93,"nod"],[54,51.59,54.13,"wish"],[56.5,54.13,56.37,"casting"],[59,56.37,57.97,"orrery"],[61,57.97,58.7,"bells"],[62.5,58.7,59.21,"crown"],[64.5,59.21,60.08,"ignition"],[66,60.08,61.14,"messenger"],[70.5,61.14,64.66,"wax"],[76,65.06,69.94,"embrace"],[85,69.94,75.72,"town"],[95,75.72,82.7,"summit"],[108,82.7,91.72,"home"]],bg=Fg[Fg.length-1][0];function Sw(E){const A=Fg.findIndex(S=>E<S[0]);if(A<0||E<0)throw new RangeError("Outside the cut");const[t,I,C,s]=Fg[A],g=A?Fg[A-1][0]:0,Q=(E-g)/(t-g);return{i:A,name:s,u:Q,t:E,clock:rh(I,C,Q)}}function Bw(E,A,{name:t,u:I,t:C}){const s=E.position,g=A.f.pos,Q=A.world,S=A.star.position.clone(),i=Q.baseTop,B=A.fox.parts.headPivot.getWorldPosition(Jt());A.world.basePos;const e=(o,w,U=I)=>o.clone().lerp(w,U),a=(o,...w)=>o.clone().add(Jt(...w)),k=1-YI(E.aspect,.52,1.13),J=.58*I+.42*YI(I,0,1);let r=3,G=.003,h=43;const Y=(o,w,U,b=.003,Z=w)=>{s.copy(o),E.lookAt(w),r=Math.max(.15,E.getWorldDirection(Jt()).dot(Z.clone().sub(o))),G=b,h=U},n=()=>{A.hands.visible=!1,A.starState==="carried"&&(A.star.visible=!1)},l=(o,w,U)=>{A.star.position.copy(Jt(o,w,U).applyQuaternion(E.quaternion)).add(s),A.hands.position.copy(A.star.position),A.hands.quaternion.copy(E.quaternion)};switch(t){case"valley":{const o=e(Jt(3.1,8.41,13.4),Jt(-1.41,4.18,10.85),J);Y(o,e(Jt(-6.3,7.68,-11.3),Jt(-5.23,3.73,-4.34),I),43,83e-5,Jt(-5,3,-8));break}case"brass":{const o=Q.stations[0].light,w=a(o,.85-1.61*I,.164-.44*I,1.32);Y(w,a(o,-.35+.071*I,.02-.146*I,0),39,.012,o);break}case"star":{const o=LE(I,.15,.87),w=e(Jt(-4.19,.48,8.88),Jt(-3.49,.51,8.43),J);Y(w,e(S,B,.326+.175*o),34.8,.0125,e(S,B,YI(I,.38,.76)));break}case"eyes":{const o=a(g,-.17+.51*I,.626-.03*I,1.52-.205*I);Y(o,a(B,-.04,-.021,.04),27,.0138,a(B,0,0,.101));break}case"lift":{const o=YI(I,.05,.85),w=a(s,.124-.22*I,-.29*o,.1);Y(w,e(S,B,.201-.154*o),37,.009,S),A.hands.userData.hold(E,A.star,A.state,A.pickupT,A.time);break}case"engraving":{const o=a(s,-.091+.087*I,-.415,.035-.089*I);Y(o,a(S,0,.019,.002),29,.011,a(S,0,0,.036)),A.hands.userData.hold(E,A.star,"inspect",A.pickupT,A.time);break}case"track":{n();const o=a(g,-1.93-.46*I,.53+.29*I,-.247-.24*I);o.y=Math.max(o.y,Q.heightAt(o.x,o.z)+.32),Y(o,a(g,0,.383,-.129+.176*k),35,.0051,B);break}case"leap":{n();const o=e(Jt(-6.59,.334,-4.97),Jt(-6.92,.53,-4.38),I);Y(o,a(g,0,.36,0),41,.005,B);break}case"snow":{n();const o=-1.091+1.39*J,w=2.021-.262*I,U=a(g,w*pC(o),.452-.11*I,-w*HQ(o));Y(U,e(a(g,.143,.26,-.11),B,.47*J),31,.0075,B);break}case"shake":{n();const o=a(g,1.415-1.76*J,.538+.101*I,.36+1.045*pC(ng*.517*I));Y(o,e(a(g,0,.423,0),B,.37+.434*I),32,.0078,B);break}case"prints":{n();const o=.47+I*.31,w=-Math.sqrt(1-o*o),U=a(g,-o*1.38+w*.366,.355+.059*I,-w*1.38-o*.366),b=a(g,-o*.62,.027,-w*.62),Z=A.paws.focus||b;Y(U,a(b,o*.119,.084,w*.119),39,.006,e(b,Z,.75));break}case"carry":{const o=LE(I,.481,.952),w=a(s,.031*o,-.36-.145*o,.07),U=e(a(g,0,.58,0),a(B,-.077,.018,0),o);Y(w,U,48-8.1*o,.0014+.0023*o,B),l(-.436+.196*(1-YI(E.aspect,.5,1.25))+.062*o,-.342+.017*pC(C*4)+.028*o,-1.2);break}case"pines":{n();const o=e(Jt(-1.88,1.41,-7.95),Jt(-.73,.63,-10.95),J);Y(o,a(g,.26,.499,0),23,.004,B);break}case"reveal":{n();const o=a(g,-2.4+1.45*I,1.72-.36*I,2.11+1.43*I),w=e(a(g,-.19,.64,-.38),a(i,-.34,-1.36,0),(.348-.177*k)*LE(I,.03,1)),U=LE(I,.133,.627);o.addScaledVector(o.clone().sub(w).normalize(),1.02*U),w.y+=.187*U,Y(o,w,48,.002,e(B,i,YI(I,.63,.96)));break}case"steps":{n();const o=e(Jt(5.46,.872,-19.75),Jt(3.05,.54,-22.59),I);Y(o,a(g,-.22,.438,-.29),33,.005,B);break}case"nod":{n();const o=.072-1.043*J,w=1.55-.184*J,U=a(g,w*pC(o),.681+.193*J,w*HQ(o)),b=a(B,-.054,.034,.059);Y(U,a(B,-.101,.028+.017*I,-.054),32,.023,b);break}case"wish":{const o=YI(I,.43,1);Y(a(s,-.33+.19*I,-.016*o,.63-.47*I),a(i,-.38+.3*o,-.586+.057*o,0),48,.0013),A.starState==="carried"&&(l((-.28+.27*o)*(1-.58*k),-.33+.159*o-.052*k,-1.09+.139*k),r=rh(r,1.08-.139*k,YI(I,.11,.75)),G=.00132+.00159*YI(I,.18,.75));break}case"casting":{const o=YI(I,.03,.98);Y(a(s,.089-.441*I,-.046,.23),e(S,i,.3+.43*o),46,.0034,S),A.hands.quaternion.copy(E.quaternion);break}case"orrery":{const o=LE(I,0,.74),w=a(i,-1.97+2.54*I,-.67+.69*I,3.81-1.39*I);Y(w,e(S,i,.28+.68*o),32,.007,S);break}case"bells":{const o=Q.belfry.bell.getWorldPosition(Jt()),w=a(o,4.1-2.52*I,-1.71+1.96*I,6.52-.66*I);Y(w,a(o,-.094,-.713,-.02),36,.0062,o);break}case"crown":{const o=Q.crown,w=a(o,1.42-1.341*I,-.351+.68*I,2.858+.792*I);Y(w,a(o,.218-.237*k,-.157+.143*I,-.031),31,.0113,o);break}case"ignition":{const o=e(Jt(2.98,1.49,-18.05),Jt(.44,2.58,-16.36),J);Y(o,a(i,-1.543,.16+.207*I,-.54),47,.00233,Q.crown);break}case"messenger":{const o=a(g,-.82+.53*I,.381+.17*I,1.95-.31*I);Y(o,a(g,.012,.348,0),32,.0135,B);break}case"wax":{const o=YI(I,.196,.54)*(1-YI(I,.69,.956)),w=YI(I,0,.32),U=e(a(B,-.02,-.046,0),A.envelope.position,.74*o);Y(a(s,-.224+.16*w,-.09*w,.19),U,38,.0142,e(a(B,0,0,.093),A.envelope.position,o)),A.envelope.visible&&A.hands.userData.hold(E,A.envelope,"letter",A.f.deliverT,A.time);break}case"embrace":{const o=A.departurePos||s,w=.27*I+.73*LE(I,0,1),U=e(a(o,.331,.096,2.246),Jt(4.45,4.49,-13.35),w).add(Jt(-.39*pC(ng*I),-.24*pC(ng*I),0));A.pullbackT>=0&&(A.recipient.visible=!0);const b=e(a(o,-.68,-.16,0),a(g,0,.56,0),.54),Z=LE(I,.25,.976),K=e(b,Jt(-.833-k*1.28,3.29-.48*k,-30.84),Z*Z);Y(U,K,46,.0021,e(b,i,YI(I,.34,.95)));break}case"town":{const o=e(Jt(4.45,4.49,-13.35),Jt(.065,5.78,-11.46),J);Y(o,e(Jt(-.833-k*1.28,3.29-.48*k,-30.84),Jt(.653-k*2.44,2.51,-33.08),J),46,.0021,Q.crown);break}case"summit":{const o=e(Jt(2.93,8.41,-39.06),Jt(-7.04,12.56,-50.47),J),w=Q.belfry.bell.getWorldPosition(Jt());Y(o,a(w,6.61-1.27*I-4*k,1.91,0),36,.00143);break}case"home":{const o=e(Jt(-3.4,5.62,-10.86),Jt(2.37,6.3,-9.82),J);Y(o,e(Jt(-9.3+k*5.31,2.33,-32.24),Jt(-9.8+k*5.81,2.69,-31.63),I),47,.00169,Q.crown);break}}if(E.aspect<1.12&&t==="brass"){const o=Q.stations[0].light;E.lookAt(o)}const p=["track","carry","reveal"].includes(t)?.0033:C>70?4e-4:.00148;E.rotateZ(p*(pC(2.1*C)+.32*pC(5.52*C+1.8))),E.rotateX(p*(.62*pC(2.76*C+2)+.18*HQ(7.21*C))),E.rotateY(p*(pC(1.61*C+.93)+.24*HQ(4.52*C)));const M=1-YI(E.aspect,.46,1.27),R=["track","leap","snow","pines","reveal","steps","brass"].includes(t)?1.34:["eyes","engraving","messenger","wax","shake"].includes(t)?.54:.82;return E.fov=Math.min(86,Math.atan(Math.tan(h*ng/360)*(1+R*M))*360/ng),E.updateProjectionMatrix(),{focus:r,aperture:G}}function kw(E,A,t,I,C){const s=E.root;function g(c,u,q,N,y){const d=document.createElement(u);return d.className=q,d.textContent=N,y&&d.setAttribute("aria-label",y),c.appendChild(d),d}const Q=E.cover.querySelector(".cover-box"),S=Q.querySelector(".tour-enter")||g(Q,"button","tour-enter","自动漫游"),i=g(s,"div","tour-nav hide",""),B=g(i,"button","tour-pause","Ⅱ","暂停漫游"),e=g(i,"button","tour-exit","退出","退出漫游"),a=g(s,"div","tour-caption hide",""),k=g(a,"span","tour-line",""),J=g(a,"button","tour-expand hide","展开","展开全文");let r;function G(c,u){c.textContent=u[2],u[3]&&g(c,"span","tour-from","——"+u[3])}const h=()=>J.classList.toggle("hide",k.scrollHeight<=k.clientHeight+1);typeof ResizeObserver=="function"?new ResizeObserver(h).observe(k):window.addEventListener("resize",h),J.onclick=()=>{const c=!p;c&&F(!0);const u=g(document.body,"dialog","tour-sheet","","途中寄语"),q=g(u,"p","","");G(q,r);const N=g(u,"button","btn-primary small",c?"继续漫游":"返回雪夜");N.onclick=()=>u.close(),u.addEventListener("click",y=>{y.target===u&&u.close()}),u.addEventListener("close",()=>{u.remove(),c&&m&&p&&F(!1)},{once:!0}),ti(u)},Q.querySelector(".cover-title").classList.toggle("long",Array.from(A.config.toName).length>5);const n=new Audio;n.preload="auto";setTimeout(()=>{n.hasAttribute("src")||(n.src=iw,n.load())},150);let l=0,m=!1,p=!1,M=!1,R=!1,o=!1,_pllOff=0,_pllOn=!1;const w=[t.musicLevel,t.sfxLevel];let U=0,b=0;function Z(){R||(++U,R=!0,n.pause(),t.setMusicLevel(w[0]),t.setSfxLevel(w[1]))}function K(){if(R)return;n.hasAttribute("src")||(n.src=iw),n.muted=t.muted,o=!1,_pllOn=!1,b=0;const c=++U;n.play().then(()=>{if(c===U){o=!0;const u=performance.now()/1e3;_pllOff=n.currentTime-u,_pllOn=!0}}).catch(()=>{p||!m||document.hidden||c!==U||Z()})}function F(c){p=c,B.textContent=p?"▶":"Ⅱ",B.setAttribute("aria-label",p?"继续漫游":"暂停漫游"),p?(_pllOn=!1,n.pause()):K()}S.addEventListener("click",()=>{S.onclick||(l=0,m=!0,M=!1,R=!1,_pllOn=!1,A.auto=!0,A.reset(),s.classList.add("guided"),i.classList.remove("hide"),B.classList.remove("hide"),E.cover.inert=!0,E.cover.classList.add("hide"),n.readyState>=1&&n.currentTime>0&&(n.currentTime=0),t.setMusicLevel(0),t.setSfxLevel(0),t.start(),F(!1),I(),requestAnimationFrame(()=>B.focus({preventScroll:!0})))}),e.onclick=()=>{m=!1,p=!1,n.pause(),A.auto=!1,A.reset(),s.classList.remove("guided"),i.classList.add("hide"),a.classList.add("hide"),E.cover.inert=!1,E.cover.classList.remove("hide"),S.focus({preventScroll:!0}),C()},Q.querySelector(".btn-primary").addEventListener("click",()=>{t.setMusicLevel(w[0]),t.setSfxLevel(w[1])}),E.soundBtn.addEventListener("click",()=>{n.muted=t.muted}),B.onclick=()=>F(!p),document.addEventListener("visibilitychange",()=>{!m||p||l>=bg||(document.hidden?n.pause():K())}),window.addEventListener("keydown",c=>{!m||c.repeat||E.scenery?.active||document.querySelector("dialog[open]")||(c.key==="Escape"&&E.letter.classList.contains("hide")&&e.click(),c.code==="Space"&&A.pullbackT<0&&!c.target.closest?.("button")&&(c.preventDefault(),F(!p)))});const{note:L,walkLine:V,starText:O,fromName:x}=A.config,j=[[7.4,16.84,L,x],[32.75,37.9,V]];Array.from(O).length>26&&j.push([18.84,21.5,O]);function W(c){if(!p&&!document.hidden){if(R||l>=bg)l+=c;else if(n.ended)l=bg;else if(o){const _now=performance.now()/1e3,_raw=n.currentTime,_pred=_now+_pllOff,_err=_raw-_pred;if(!_pllOn||Math.abs(_err)>.12){_pllOff=_raw-_now,_pllOn=!0}else{_pllOff+=Math.max(-.002,Math.min(.002,_err*.08))}const _t=Math.max(l,_now+_pllOff);l=_t,b=0}else{l=Math.min(bg,l+c),(b+=c)>4.5&&Z()}}const u=j.find(([q,N])=>l>=q&&l<N);return a.classList.toggle("hide",!u),u&&(r!==u&&(r=u,G(k,u),h()),a.style.opacity=String(Math.min(1,(l-u[0])*2.3,(u[1]-l)*2.3))),l>=75.5&&!M&&(M=!0,t.setSfxLevel(w[1])),l>=bg&&B.classList.add("hide"),l}return{get active(){return m},get paused(){return p},frame:W}}const{sin:NA,cos:xA,PI:Et}=Math,JC=(...E)=>new v(...E),PC=(E,A={})=>new Xt({color:E,roughness:.78,...A});function aQ(E){return()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296}let PQ;function Ug(){if(PQ)return PQ;const E=512,A=aQ(12031),t=Float32Array.from({length:E*E},A),I=(Q,S)=>t[(Q&511)+E*(S&511)],C=Q=>Q*Q*(3-2*Q);function s(Q,S,i){const B=Math.floor(Q),e=Math.floor(S),a=C(Q-B),k=C(S-e),J=(B+1)%i,r=(e+1)%i;return(I(B,e)*(1-a)+I(J,e)*a)*(1-k)+(I(B,r)*(1-a)+I(J,r)*a)*k}function g(Q){const S=new Uint8ClampedArray(E*E*4);for(let B=0;B<E;B++)for(let e=0;e<E;e++){const a=e/E,k=B/E,J=t[e+B*E],r=s(a*8,k*8,8),G=s(a*41,k*41,41);let h=0;if(Q==="granite"){const n=Math.max(0,1-13*Math.abs(.57*r+.24*G+.19*s(a*101,k*101,101)-.46)),l=Math.max(0,1-42*Math.abs(.47*r+.45*s(a*17,k*17,17)+.08*G-.522));h=49+79*r+39*G+61*s(a*117,k*117,117)+54*J+39*n-58*l,J<.055&&(h*=.54)}else if(Q==="oak"){const n=NA(2*Et*(k*39+.87*r+.28*s(a*11,k*11,11)));h=82+74*s(a*8,k*8,8)+25*n+57*s(a*27,k*212,212)+29*J}else h=191+28*r+14*G+19*J;const Y=(e+B*E)*4;S[Y]=h,S[Y+1]=h,S[Y+2]=h,S[Y+3]=255}const i=new iI(new Uint8Array(S.buffer),E,E);return i.wrapS=i.wrapT=RI,i.minFilter=CI,i.magFilter=Vt,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}return PQ={granite:g("granite"),oak:g("oak"),snow:g("snow")},PQ}function iE(E,A=213,t=!1){const I=aQ(A),C=Ug(),s=new Map,g=(L,V,O,x={})=>PC(L,{vertexColors:!0,map:C[V],bumpMap:C[V],bumpScale:O,...x}),Q=g(11575694,"granite",.013,{roughness:.91}),S=g(14334866,"granite",.009),i=g(4341305,"granite",.013),B=g(9854521,"oak",.009),e=g(5124647,"oak",.007),a=g(15463935,"snow",.003,{roughness:.93}),k=g(15707984,"granite",.0022,{metalness:.62,roughness:.31}),J=g(3295298,"granite",.002,{metalness:.35,roughness:.49}),r=g(13115700,"snow",65e-5,{roughness:.52,side:Bt}),G=g(1462595,"granite",.0018,{roughness:.52,metalness:.32}),h=PC(2380861,{vertexColors:!0,roughness:.93,side:Bt}),Y={stone:Q,trim:S,dark:i,oak:B,timber:e,snow:a,brass:k,iron:J,red:r,blue:G,spruce:h};function n(L,V,O=0,x=0,j=0,W=0,c=0,u=0,q=1){const N=L.userData.sawn;L.index&&(L=L.toNonIndexed()),W&&L.rotateX(W),u&&L.rotateZ(u),c&&L.rotateY(c),(O||x||j)&&L.translate(O,x,j);const y=L.attributes.position,d=L.attributes.normal,f=L.attributes.uv,P=new Float32Array(y.count*3),_=I(),IA=I(),rA=.88+.2*I();for(let T=0;T<y.count;T++){const EA=y.getX(T),SA=y.getY(T),iA=y.getZ(T),gA=Math.abs(d.getX(T)),aA=Math.abs(d.getY(T)),hA=Math.abs(d.getZ(T));let GA=gA>hA?iA:EA,bA=aA>Math.max(gA,hA)?gA>hA?EA:iA:SA;if((V===e||V===B)&&Math.abs(u)>1.4&&([GA,bA]=[bA,GA]),N)f.setXY(T,f.getX(T)*.66+_,f.getY(T)*.83+IA);else if(V.userData.rooms){const z=((O<-.2?0:O>.2?1:2)+(Math.abs(j)<2?2:0)+V.userData.rooms)%4;f.setXY(T,(z+.008+.984*f.getX(T))/4,.01+.98*f.getY(T))}else V.emissiveMap||f.setXY(T,GA*.86+_,bA*.86+IA);let WA=q*(.84+.16*d.getY(T));if(V===Q||V===S){const z=.72+.19*xA(3*EA+SA+1.47*iA)+.07*NA(21*EA+SA*31);WA*=.56+.57*z}P.set([WA*rA,WA*(.55+.45*rA),WA*(1.7-.7*rA)],3*T)}L.setAttribute("color",new $A(P,3)),s.has(V)||s.set(V,[]),s.get(V).push(L)}function l(L,V,O,x,j,W,c,u=.008,q=0,N=0,y=1){t&&L!==a&&(u<=.016||L===Q)&&(u=0);const d=u?new eQ(V,O,x,L===Q&&x>1.5&&V<1.5?3:1,Math.min(u,V*.48,O*.48,x*.48)):new oC(V,O,x);if(L===B||L===e){const{position:f,normal:P,uv:_}=d.attributes;d.userData.sawn=!0;for(let IA=0;IA<f.count;IA++){const rA=f.getX(IA),T=f.getY(IA),EA=f.getZ(IA),SA=Math.abs(P.getX(IA)),iA=Math.abs(P.getY(IA)),gA=Math.abs(P.getZ(IA));O>Math.max(V,x)?_.setXY(IA,iA>.8?rA:T,iA>.8||SA>gA?EA:rA):x>V?_.setXY(IA,gA>.8?rA:EA,gA>.8||SA>iA?T:rA):_.setXY(IA,SA>.8?EA:rA,iA>.8?EA:T)}}if(L===Q||L===S||L===a){const f=d.attributes.position;for(let P=0;P<f.count;P++){const _=f.getX(P),IA=f.getY(P),rA=f.getZ(P);let T=Math.min(L===a?.023:.009,O*.057);if(L===Q&&x>1.5&&V<1.5){const EA=Math.max(0,NA(_*44+j*72)+.45*xA(_*81-IA*7)-.72);T+=.013*EA}f.setXYZ(P,_+T*.39*NA(IA*21+W+rA*8),IA+T*(NA(_*17+j*7+rA*4)+.46*NA(rA*22-W*5)),rA+T*xA(_*12+IA*13+c))}}n(d,L,j,W,c,0,q,N,y)}function m(L,V,O,x,j=x){const W=JC(...V),c=JC(...O),u=c.clone().sub(W),q=W.lerp(c,.5),N=new $t(j,x,u.length(),t||x<=.013?6:10);N.applyQuaternion(new CC().setFromUnitVectors(JC(0,1,0),u.normalize())),n(N,L,q.x,q.y,q.z)}function p(L,V,O,x,j,W,c){const u=t?4:j>.08?9:j<.03?4:5,q=new xt(1,u<5?6:u===9?14:8,u),N=q.attributes.position;for(let y=0;y<N.count;y++){const d=N.getX(y),f=N.getY(y),P=N.getZ(y);N.setY(y,f*(.88+.12*NA(d*6+x*6)+.06*xA(P*8+V)))}q.scale(j,W,c),q.computeVertexNormals(),n(q,L,V,O,x)}function M(L,V,O,x=V.length*2,j=6){const W=new tC(V.map(c=>Array.isArray(c)?JC(...c):c));n(new UI(W,x,O,j,!1),L)}function R(L,V,O,x,j,W,c=1,u=.011){const q=[];for(let N=0;N<=17;N++){const y=W+c*N*.47,d=j*(1-N*.052);q.push([V+d*xA(y),O+d*NA(y),x])}M(L,q,u,27)}function o(L,V,O,x,j,W=8,c=0){const u=new cE;for(let q=0;q<2*W;q++){const N=Et*q/W+c+Et/2,y=q%2?.3*j:q%4?.73*j:j;q?u.lineTo(y*xA(N),y*NA(N)):u.moveTo(y*xA(N),y*NA(N))}u.closePath(),n(new QE(u,{depth:.009,bevelSize:.003,bevelThickness:.004,bevelSegments:1}),L,V,O,x)}function w(L,V,O,x,j,W,c=0){const u=new qt(2,2,x<.3?9:15,x<.3?6:10),q=u.attributes.position;for(let N=0;N<q.count;N++){const y=q.getX(N),d=q.getY(N),f=.12*xA(y*9+d*4+L*7)+.089*NA(d*7+y*13+V)+.064*xA(21*y-12*d)+.037*NA(29*d+L),P=Math.max(0,1-y*y-d*d+f*.56),_=lA.smoothstep(y*y+d*d,.77,1.29);q.setXYZ(N,y*x*(1+.19*f),j*(P**.8*(1+f)-.044)-.016-_*(.038+.36*j),d*-W*(1+.23*f))}u.computeVertexNormals(),n(u,a,L,V,O,0,c)}function U(L,V){const O=[[-.991,.24],[-1,.41],[-.955,.62],[-.82,.815],[-.581,.932],[-.323,.974],[0,1],[.302,.979],[.571,.935],[.804,.837],[.939,.671],[.996,.478],[.995,.286],[.947,.104],[.839,0],[.57,-.119],[-.56,-.119],[-.88,0]],x=[],j=[],W=O.length;for(let u=0;u<=L;u++){const q=V(u/L);for(let N=0;N<W;N++)if(x.push(...q(...O[N])),u<L){const y=u*W+N,d=u*W+(N+1)%W;j.push(y,y+W,d,d,y+W,d+W)}}for(let u=1;u<W-1;u++)j.push(0,u,u+1,L*W,L*W+u+1,L*W+u);const c=new vA;c.setAttribute("position",new LA(x,3)),c.setAttribute("uv",new $A(new Float32Array(x.length*2/3),2)),c.setIndex(j),c.computeVertexNormals(),n(c,a)}function b(L,V,O,x,j,W,c=15){U(c,u=>{const q=xA(Et*u),N=NA(Et*u)**.72,y=.32+.68*N**.49;return(d,f)=>{const P=.096*NA(L+q*4+d*2)+.073*xA(q*8-O-3*d)+.041*NA(q*13+L*6+d*7);return[L+x*q,V-.013+j*f*(.14+.86*N**.61)*(1+P),O+W*d*y*(1+.14*P)]}})}function Z(L,V,O,x,j,W=1){const c=xA(x),u=NA(x),q=[];for(let y=0;y<37;y++){const d=I(),f=y%2?1:-1,P=(.104+.19*I())*j*(1-.58*d)*f,_=(.19+.12*I())*j,IA=L+c*d*j,rA=V+u*d*j,T=O+.062*d,EA=j*.047;q.push(IA-u*EA,rA+c*EA,T,IA+u*EA,rA-c*EA,T,IA+c*_-P*u,rA+u*_+P*c,T+.036*(I()-.3))}const N=new vA;N.setAttribute("position",new LA(q,3)),N.setAttribute("uv",new LA(new Float32Array(q.length*2/3),2)),N.computeVertexNormals(),n(N,h,0,0,0,0,0,0,W*(.58+.87*I()))}function K(L,V,O,x,j=0){for(const W of[-1,1])for(const c of[!1,!0]){const u=new qt(1,1,6,22),q=u.attributes.position;for(let N=0;N<q.count;N++){const y=q.getX(N),d=q.getY(N)+.5,f=Et*d;let P,_,IA;c?(P=W*(d*.34+.09*NA(d*5)+.29*y),_=-d*(W===1?1.64:1.36)+.25*Math.abs(y)*d,IA=.11*NA(d*7)+.08*xA(4*y+d*2)):(P=W*(.92+.29*y)*NA(f),_=.31*NA(2*f)+.13*NA(f)+y*.36,IA=.41*NA(f)+.125*xA(f)+.093*xA(5*y)),q.setXYZ(N,P*x,_*x,IA*x)}u.computeVertexNormals(),n(u,r,L,V,O,0,0,j)}l(r,x*.352,x*.346,x*.353,L,V,O+.111*x,.044,0,j),p(k,L,V,O+.288*x,.09*x,.09*x,.062*x)}function F(){for(const[L,V]of s){const O=ts(V),x=new PA(O,L);x.castShadow=L.emissive.getHex()===0&&L!==k&&L!==h&&L!==G&&L!==r,x.receiveShadow=L.emissive.getHex()===0,E.add(x);for(const j of V)j.dispose()}s.clear()}return{add:n,box:l,rod:m,lump:p,finish:F,rnd:I,curve:M,scroll:R,drift:w,snowCap:b,mantle:U,sprig:Z,bow:K,star:o,...Y}}const DB=[[-1.47,.184,2.102,.86],[1.39,.361,1.618,.82]];function ew(E,A,t,I,C,s){const g=new it;g.position.set(t,I,C),E.add(g);const{stone:Q,trim:S,snow:i,brass:B,iron:e,blue:a,red:k,dark:J,rnd:r,box:G,add:h,rod:Y,lump:n,finish:l,scroll:m,star:p,curve:M,drift:R,spruce:o,mantle:w,snowCap:U}=iE(g);for(let W=0;W<4;W++){const c=.18*(W+1),u=2.34-.43*W,q=3.88-.11*W,N=u+.79;G(J,q-.041,.194,N-.039,0,c-.117,(u-.829)/2,.012);let y=-q/2;const d=[6,5,7,4][W];for(let f=0;f<d;f++){const P=f===d-1?q/2-y:q/d*(.872+.245*r());G(Q,P-.006,.208,N,y+P/2,c-.103,(u-.79)/2,.018,.004*(r()-.5),.012*(r()-.5),.81+.44*r()),y+=P}for(const f of[-1,1]){const P=NA(W*15.532+f*5.117);U(f*(.956+.192*P),c+.002,u-.226+.028*P,.372+.159*r(),.036+.047*r(),.125+.041*xA(W*1.76+f)**2,10);for(let _=0;_<9;_++){const IA=f*(.17+r()*.79),rA=u-.103-.246*r(),T=c+.005;Y(o,[IA,T,rA],[IA+.089*f*(r()-.5),T+.002,rA+r()*.057],.0028,.001),_%3===1&&n(i,IA,T-.006,rA,.017+.031*P**2,.012,.017)}}}const b=DB.map(([W,c,u,q])=>[W,c+.242*q,u]),Z=i.clone(),K={value:.31};g.userData.bankLighting=K,Z.onBeforeCompile=W=>{W.uniforms.bouncePower=K,W.vertexShader=`attribute float bounce; varying float warmSnow;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 warmSnow=bounce;`),W.fragmentShader=`varying float warmSnow; uniform float bouncePower;
`+W.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.0,0.402,0.092)*warmSnow*bouncePower;`)};const F=lA.smoothstep;for(const W of[-1,1]){const c=new qt(1,1,48,66),u=c.attributes.position;for(let y=0;y<u.count;y++){const d=.16+2.354*(u.getX(y)+.5),f=-.626+3.519*(.5-u.getY(y)),P=.122*NA(f*8+d*11+W)+.074*xA(16*f+d*8)+.029*xA(24*d-21*f),_=.834+.214*NA(12*f+W*2)+P*.92+.097*xA(8*f+d),IA=F(d,_,_+.594),rA=1-F(d+P*.265,1.764,2.29+.109*NA(f*4));let T=0;for(let gA=0;gA<4;gA++){const aA=2.34-.43*gA;T+=.18*(1-F(f+.047*P,aA-.138,aA+.221))}const EA=IA*rA*F(f,-.44,.285)*(1-F(f+P*.686,2.267,2.764)),SA=.184+.048*NA(d*8+f*9)+P*.208;let iA=-.024+EA*(T+SA);for(const[gA,aA,hA,GA]of DB){const bA=Math.hypot(d*W-gA,f-hA),WA=F(bA,.138*GA,.153*GA+.166);iA-=(1-WA)*Math.max(0,iA-aA-.009*GA)}u.setXYZ(y,d*W,iA,f)}if(W===-1){const y=c.index.array;for(let d=0;d<y.length;d+=3)[y[d+1],y[d+2]]=[y[d+2],y[d+1]]}c.computeVertexNormals();const q=c.attributes.normal,N=[];for(let y=0;y<u.count;y++){let d=0;for(const[f,P,_]of b){const IA=f-u.getX(y),rA=P-u.getY(y),T=_-u.getZ(y),EA=IA*IA+rA*rA+T*T,SA=Math.max(.035,IA*q.getX(y)+rA*q.getY(y)+T*q.getZ(y));d+=.083*SA/(.047+EA)**1.5}N.push(d)}c.setAttribute("bounce",new LA(N,1)),h(c,Z)}for(let W=0;W<4;W++){const c=[21,24,19,26][W];for(let u=0;u<c;u++){const q=.13+(Et-.26)*(u+.5)/c,N=5.18*xA(q),y=-3.81*NA(q),d=s(N+t,y+C)-I+.171*W,f=(Et-.26)*Math.hypot(5.18*NA(q),3.81*xA(q))/c,P=Math.atan2(-3.81*xA(q),5.18*NA(q));G(Q,f+.025,.19,.53+.11*r(),N,d,y,.036,P,.043*(r()-.5),.49+.5*r())}}const L=W=>s(t+5.18*xA(W),C-3.81*NA(W))-I+.604,V=W=>.179+.032*NA(8*W)+.024*xA(23*W)+.017*NA(41*W);g.userData.wallSurface=W=>L(W)+V(W),w(134,W=>{const c=.134+W*(Et-.268),u=5.18*NA(c),q=3.81*xA(c),N=Math.hypot(u,q),y=L(c),d=V(c),f=.301+.017*xA(19*c)+.02*NA(38*c),P=F(Math.min(W,1-W),0,.024);return(_,IA)=>{const rA=f*_*(.69+.31*P);return[5.18*xA(c)-q*rA/N,y-.023+d*IA*(.43+.57*P)*(1+.068*NA(c*72+_*5)),-3.81*NA(c)+u*rA/N]}});for(const W of[-1,1]){const c=W*1.285;G(S,.91,.173,1.04,c,.804,0,.028),G(Q,.79,.147,.966,c,.96,0,.022),G(J,.565,1.55,.681,c,1.79,0,.016);const u=[[.39,0],[.405,.043],[.366,.072],[.374,.122],[.325,.176],[.31,.228],[.291,.276],[.268,1.256],[.294,1.292],[.301,1.322],[.286,1.347],[.327,1.39],[.379,1.503],[.386,1.53]],q=new IC(u.map(N=>new pA(...N)),32);q.scale(1,1,1.23),h(q,Q,c,1.024,0);for(const N of[-.234,.234]){const y=new IC(u.map(([d,f])=>new pA(d*.282,f)),16);h(y,a,c+N,1.024,.318);for(const[d,f]of[[1.154,.105],[1.247,.098],[2.339,.088],[2.402,.093],[2.511,.105]])h(new $t(f,f,.027,16),B,c+N,d,.318);Y(B,[c+N,1.236,.404],[c+N,2.317,.393],.009)}G(a,.327,1.245,.061,c,1.81,.355,.028);for(const N of[-1,1]){G(B,.018,1.153,.029,c+N*.143,1.811,.384);for(const y of[-1,1])M(B,[[c,1.81,.402],[c+N*.116,1.81+y*.202,.405],[c,1.81+y*.488,.407]],.008),m(B,c+N*.067,1.81+y*.264,.414,.047,0,y*N,.006)}p(B,c,1.809,.399,.119),n(S,c,1.81,.417,.036,.036,.024),G(B,.763,.055,.905,c,2.552,0,.015),G(S,.775,.089,.932,c,2.593,0,.015),G(a,.859,.161,1.013,c,2.694,0,.02),G(S,.902,.079,1.061,c,2.791,0,.011),G(B,.895,.027,1.067,c,2.751,0,.009);for(let N=-3;N<=3;N++)p(B,c+.119*N,2.688,.508,.052,4);U(c,2.831,.348,.466,.137,.199,28);for(let N=0;N<8;N++){const y=c+(r()-.5)*.75,d=.038+.15*r()**2;Y(i,[y,2.861,.525],[y+.003,2.835-d,.529],.009+.01*r(),.001)}R(W*1.845,.016,.28,.714,.383,1.131),R(W*1.863,.026,1.314,.525,.253,1.261),Y(e,[c,2.759,.304],[W*2.336,2.759,.304],.036),Y(B,[c,2.797,.31],[W*2.39,2.797,.31],.015),n(B,W*2.397,2.779,.308,.063,.063,.064),m(e,W*1.876,2.536,.298,.213,Et/2,W,.021),M(e,[[c,2.027,.294],[W*1.737,2.235,.294],[W*2.134,2.724,.29]],.028)}const O=2.825,x=(W,c,u,q,N,y,d,f,P=1)=>{const _=(u+c)*.5*(N-q),IA=new eQ(_,u-c,y,1,f),rA=IA.attributes.position,T=IA.attributes.normal;for(let EA=0;EA<rA.count;EA++){const SA=(q+N)/2-rA.getX(EA)*(N-q)/_,iA=(u+c)*.5+rA.getY(EA),gA=T.getX(EA),aA=T.getY(EA);rA.setXYZ(EA,iA*xA(SA),O+iA*NA(SA),rA.getZ(EA)),T.setXYZ(EA,gA*NA(SA)+aA*xA(SA),aA*NA(SA)-gA*xA(SA),T.getZ(EA))}h(IA,W,0,0,d,0,0,0,P)};for(let W=0;W<19;W++){const c=W*Et/19,u=(W+1)*Et/19,q=W===9;x(J,1,1.58,c-.002,u+.002,.764,0,.005),x(q?S:Q,q?.867:.957,q?1.734:1.606,c+.003,u-.003,q?1.02:.86+r()*.046,0,.016,.78+.36*r()),x(S,1.598,1.681,c+.001,u-.001,.945,0,.012),x(a,.943,1.073,c-.001,u+.001,.941,0,.012),x(B,.938,.968,c-.002,u+.002,.968,0,.008),x(B,1.052,1.076,c-.001,u+.001,.959,0,.006),x(a,1.507,1.604,c,u,.964,0,.009),x(B,1.565,1.591,c,u,1,0,.007);const N=(c+u)*.5;p(B,1.009*xA(N),O+1.009*NA(N),.475,.044,4,N),n(B,1.537*xA(N),O+1.537*NA(N),.486,.017,.017,.017)}w(88,W=>{const c=W*2.725+.209,u=.221*NA(c)**1.29*(1+.17*NA(c*12));return(q,N)=>{const y=1.65+u*N*(1+.07*xA(c*41+q*4)+.047*NA(q*14-c*31));return[y*xA(c),O+y*NA(c),q*(.524+.016*NA(19*c)+.012*xA(34*c))]}});for(let W=0;W<27;W++){const c=.44+r()*2.2,u=.053+.153*r()**2,q=1.66*xA(c),N=O+1.66*NA(c);Y(i,[q,N+.044,.49],[q+.011,N-u,.501],.011+u*.071,.001)}for(const W of[-1,1])m(e,W*.374,4.659,.026,.226,Math.PI*.5,-W,.025),M(B,[[W*.72,4.443,.029],[W*.368,4.692,.028],[0,5.04,.03]],.017),m(B,W*.192,4.756,.026,.1,.24,W,.014),n(B,W*.374,4.66,.034,.053,.053,.051);Y(a,[0,4.357,.023],[0,5.137,.023],.054,.019),p(B,0,5.033,.075,.229,8),n(k,0,5.034,.092,.049,.049,.041);for(const W of[-.416,.379]){const c=new Mt(.533,.011,7,70);c.rotateY(W),c.rotateZ(W*2),h(c,B,0,3,-.085)}for(let W=0;W<8;W++){const c=Et*W/4+Et/8,u=.479;Y(e,[.411*xA(c),3+.411*NA(c),.03],[.51*xA(c),3+.51*NA(c),-.051],.014),p(B,u*xA(c),3+u*NA(c),-.025,W%2?.063:.046,4,c)}const j=PC(6438945,{emissive:16028729,emissiveIntensity:0});A.socketMat=j,j.color.setHex(6438945),j.roughness=.38,j.metalness=.46;for(const W of[-1,0,1]){const c=JC(.31*W,W?3.248:3.415,.035),u=JC(.638*W,W?3.55:3.751,.035),q=u.clone().sub(c),N=Math.ceil(q.length()/.036),y=Math.atan2(q.y,q.x)-Et/2;for(let d=0;d<=N;d++){const f=c.clone().lerp(u,d/N),P=new Mt(.017,.0045,5,14);P.scale(.74,1.49,1),P.rotateY(d%2?1.22:0),P.rotateZ(y),h(P,B,f.x,f.y,f.z)}}for(const[W,c,u,q]of[[.399,.026,.026,e],[.418,.007,.048,B],[.38,.011,.058,B],[.329,.009,.064,j]])h(new Mt(W,c,8,72),q,0,3,u);for(let W=0;W<30;W++){const c=2*Et*W/30;Y(B,[.327*xA(c),3+.327*NA(c),.067],[.38*xA(c+.065),3+.38*NA(c+.065),.055],.005),W%3===0&&n(B,.396*xA(c),3+.396*NA(c),.058,.014,.014,.013)}for(let W=0;W<10;W++){const c=u=>{const q=Et/2+Et*u/5,N=u%2?.134:.296;return[N*xA(q),3+NA(q)*N,.088]};Y(j,c(W),c(W+1),.0095),W%2===0&&Y(B,c(W),c(W).map((u,q)=>q===1?(u-3)*1.116+3:u*1.116),.006)}return l(),g}function aw(E){const I=new Uint8Array(786432),C=aQ(526);for(let S=0;S<768;S++)for(let i=0;i<256;i++){const B=i/256-.5,e=S/768,a=Math.abs(B),k=3*(e-.624),J=Math.hypot(B,k),r=Math.atan2(k,B),G=.9+.048*xA(i*Et)+.048*xA(S*Et)+.096*C(),h=Math.abs(a-.422)<.012||Math.abs(a-.376)<.006||Math.abs(e-.039)<.006||Math.abs(e-.948)<.005,Y=Math.abs(a-.326-.025*xA(41*e))<.006,n=J<.061+.211*(.5+.5*xA(8*r))**4*(.82+.18*xA(4*r)),l=Math.abs(J-.26)<.006||Math.abs(J-.286)<.009&&NA(29*r)>.2,m=Math.abs(a+Math.abs((e*8+.16)%1-.5)*.22-.083)<.009&&(e<.474||e>.767),p=h||Y||l||n||m,M=4*(S*256+i),R=1+.09*xA(63*e+12*B)*NA(78*e-39*B),o=p?[249,183,77]:[168,13,42];for(let w=0;w<3;w++)I[M+w]=Math.min(255,o[w]*G*R);I[M+3]=255}const s=new iI(I,256,768);s.colorSpace=_t,s.anisotropy=4,s.generateMipmaps=!0,s.minFilter=CI,s.magFilter=Vt,s.needsUpdate=!0;const g=new Xt({map:s,roughness:.7,side:Bt,emissive:4722970,emissiveIntensity:.18}),Q=[-1,1].map(S=>{const i=new qt(1,1,19,32),B=new PA(i,g);return B.castShadow=B.receiveShadow=!0,B.position.set(2.014*S,2.788,.359),E.add(B),e=>{const a=i.attributes.position,k=i.attributes.uv,J=.106+.046*xA(e*1.27+S)+.017*xA(2.8*e);for(let r=0;r<a.count;r++){const G=k.getX(r)-.5,h=1-k.getY(r),Y=xA(21*G+h*2+S),n=NA(e*2.86-h*8+G*3+S),l=G*.529+h*h*(J+.036*n),m=-h*(1.67-.19*(1-2*Math.abs(G)))+.054*h*n+.039*h*Y,p=.027*Y+.11*h*n+h*h*J;a.setXYZ(r,l,m,p)}a.needsUpdate=!0,i.computeVertexNormals()}});return S=>Q.forEach(i=>i(S))}function nh(E,A,t){const I=new Uint8ClampedArray(E*A*4);for(let s=0;s<A;s++)for(let g=0;g<E;g++){const[Q,S,i]=t((g+.5)/E,(s+.5)/A);I.set([Q*255,S*255,i*255,255],4*(s*E+g))}const C=new iI(new Uint8Array(I.buffer),E,A);return C.magFilter=Vt,C.minFilter=CI,C.generateMipmaps=!0,C.needsUpdate=!0,C}function hw(E,A){const t=iE(E,915),{rnd:I,iron:C,blue:s,brass:g,red:Q,oak:S,timber:i,snow:B,add:e,box:a,rod:k,lump:J,finish:r,sprig:G,bow:h,drift:Y,curve:n,star:l}=t,m=A(16767884,.025,!1,.32,3.12);m.emissiveMap=nh(256,96,(x,j)=>{const W=x*8%1-.5,c=j-.421,u=Math.exp(-1.34*W*W-4.8*c*c),q=Math.exp(-38*W*W-15*c*c),N=.978+.022*xA(x*388+NA(j*35));return[(u+.398*q+.058)*N,.62*u+.42*q,.246*u+.564*q]});const p=A(16763251,.065,!1,.035,3.19),M=[],R=aw(E),o=x=>JC((1.303+.021*NA(13*x))*xA(x),2.801+1.29*NA(x)+.038*xA(11*x),.534);n(C,Array.from({length:49},(x,j)=>o(j*Et/48)),.029,60);for(let x=0;x<239;x++){const j=x/238*Et,W=o(j),c=j+Math.sign(x-119)*(1.278+1.67*(I()-.5)),u=W.x+.122*(I()-.5),q=W.y+.105*(I()-.5),N=W.z+.083*I();if(G(u,q,N,c,.134+.141*I(),1.16),x%9===1){for(let y=0;y<5;y++)J(Q,u+.096*(I()-.5),q+.104*(I()-.5),N+.091,.025,.025,.024);x%3===1&&J(g,u-.06,q-.047,N+.084,.034,.034,.035)}x%11===6&&NA(j)>.42&&J(B,u,q+.087,N,.148,.048,.108),x%4===1&&M.push([u,q,N+.136])}for(const x of[.64,Et-.634]){const j=o(x);h(j.x,j.y,j.z+.161,.171+.027*I(),x-Et*.5>0?.23:-.31)}h(0,4.209,.718,.245,.014);const w=(x,j,W,c,u=!1)=>{const q=(N,y,d,f,P)=>e(new $t(y*c,d*c,f*c,8),N,x,j+P*c,W,0,Et/8);q(C,.144,.15,.049,.026),q(g,.139,.137,.018,.056),q(s,.134,.12,.041,.084),q(m,.122,.093,.291,.242),q(C,.17,.167,.02,.399),q(g,.157,.164,.018,.414),q(s,.056,.162,.119,.479),q(g,.059,.06,.032,.551),u||J(B,x,j+.527*c,W,.116*c,.039*c,.113*c),e(new Mt(.052*c,.008*c,6,15),g,x,j+.615*c,W);for(let N=0;N<8;N++){const y=(N+.5)*Et/4,d=c*xA(y),f=c*NA(y);k(C,[x+d*.117,j+.087*c,W+f*.117],[x+d*.145,j+.409*c,W+f*.145],.012*c),k(g,[x+d*.144,j+.407*c,W+f*.144],[x+d*.058,j+.546*c,W+f*.058],.006*c)}},U=[];for(const x of[-1,1]){const j=x*1.285;n(C,[[j,2.283,.41],[j,2.43,.66],[j,2.45,.756],[j,2.394,.783]],.019),k(g,[j,2.384,.385],[j,2.393,.797],.012),w(j,1.958,.778,.686,!0),U.push([j,2.133,1.011])}for(const[x,j,W,c]of DB)e(new $t(.148*c,.158*c,.036,8),C,x,j-.009,W),w(x,j,W,c);Y(2.548,.013,1.092,.319,.077,.297),Y(2.756,.008,1.247,.343,.051,.286);for(const x of[-.29,.29]){const j=3.52+x;Y(j,.013,.26,.173,.059,1.019),Y(j+.041,.017,1.021,.194,.069,.358),n(C,[[j,.013,-.667],[j,.013,.301],[j,.016,1.12],[j,.139,1.397],[j,.318,1.428],[j,.422,1.328],[j,.362,1.17]],.026);for(const W of[-.371,.9])a(S,.084,.229,.093,j,.134,W);k(g,[j,.412,1.32],[j,.282,1.004],.017)}for(let x=-2;x<=2;x++)a(S,.148,.067,1.782,3.52+.16*x,.244,.246,.017);for(const x of[-.375,.904])a(i,.832,.064,.113,3.52,.201,x);k(S,[3.197,.388,1.36],[3.843,.388,1.36],.028);const b=PC(10250048,{roughness:.94,map:Ug().oak});n(b,[[3.235,.38,1.37],[3.158,.074,1.831],[3.188,.015,1.938],[3.369,.015,2.05],[3.58,.015,1.996],[3.744,.039,1.818],[3.811,.38,1.37]],.016);const Z=PC(15187063,{roughness:.77,map:Ug().oak}),K=PC(1995603,{roughness:.83,map:Ug().snow}),F=PC(15707475,{roughness:.37,metalness:.32,map:Ug().snow});for(const[x,j,W,c,u,q]of[[3.52,.28,-.179,.616,.608,Q],[3.48,.28,.469,.475,.321,K],[3.472,.612,.449,.331,.219,Q],[3.556,.89,-.159,.361,.282,Z],[-3.945,0,1.089,.399,.317,K],[-4.48,0,.835,.624,.493,Q],[-5.054,0,.846,.446,.341,Z]]){a(q,c,u,c,x,j+u*.5,W,.012),a(q,c+.02,u*.224,c+.02,x,j+.893*u,W,.013);const N=q===Z?Q:F;for(const y of[0,Et/2])a(N,.097*c,u+.021,c+.03,x,j+.506*u,W,.006,y);if(q===Q||q===K){for(const y of[-1,1])for(const d of[0,1]){const f=x+y*c*.263,P=j+u*(.329+.353*d);l(g,f,P,W+c*.5,.052*c,4)}a(Z,c*.094,c*.157,.007,x-.088*c,j+u*.892,W+c*.5+.024,.003,0,-.234)}j||Y(x,j+.015,W+c*.42,.574*c,.056,c*.385),h(x,j+u+.046,W+.073,c*.228,.06)}for(let x=0;x<27;x++){const j=.108+(Et-.177)*(x+.5)/27,W=4.84*xA(j),c=-3.51*NA(j),u=Math.max(Math.exp(-((x-2.08)**2)/.968),Math.exp(-((x-6.82)**2)/.79)),q=.593+.422*I(),N=.183+.226*I();if(W>2.03?t.snowCap(W,-.029,c+.104,q*.891,N*.72+.082+u*.198,.561,11):Y(W,.014,c,q,N,.583,.27),!(W<2.03)){for(let y=0;y<27;y++){const d=W+.461*(I()-.5),f=.086+.213*I(),P=Et*.5+2.68*(I()-.5),_=(.14+.265*I())*(1-.72*u)*(.917+.163*xA(7*d+c*3.7));G(d,f-.086*u,c+.235+.074*NA(y*1.73+x),P,_,1.31+.324*xA(3.71*y))}if(x===3){const y=5.18*xA(j),d=-3.81*NA(j);w(y,E.userData.wallSurface(j)-.056,d,.789+.217*I())}}}const L=new mt,V=new YC(new xt(.0185,9,7),p,M.length);M.forEach(([x,j,W],c)=>{L.position.set(x,j,W),L.scale.setScalar(.91+.38*I()),L.updateMatrix(),V.setMatrixAt(c,L.matrix)}),E.add(V);const O=U.map(([x,j,W])=>{const c=new CE(16751673,0,3.571,1.86);return c.position.set(x,j,W),E.add(c),c});return r(),(x,j)=>{R(x),E.userData.bankLighting.value=.22+.64*j;for(let W=0;W<O.length;W++){const c=.066*NA(x*11+W*4)+.046*xA(x*6.7+W*1.213);O[W].intensity=(.37+.92*j)*(1+c)}}}function Jw(E,A,t,I,C){const{peak:s,slope:g,pitch:Q,width:S,front:i}=t,{box:B,add:e,rod:a,lump:k,curve:J,oak:r,timber:G,red:h,blue:Y,iron:n,snow:l,stone:m,bow:p}=E,M=S/2,R=b=>s-Math.abs(b)*g+.24+.122/xA(Q),o=M+.513,w=i,U=(b,Z,K,F,L,V=0)=>{B(G,F+.189,L+.164,.114,b,Z,K,0,V);const O=b+.064*NA(V),x=K+.064*xA(V);B(I,F,L,.031,O,Z,x,0,V),B(r,.048,L+.042,.12,O,Z,x,0,V),B(r,F+.048,.045,.12,O,Z+.041,x,0,V),B(G,F+.326,.109,.306,O,Z-L*.5-.125,x,.01,V),B(l,F+.328,.087,.326,O,Z-L*.5-.052,x,.018,V)};if(A===3){for(const K of[-1.438,1.333]){const F=M-.113,L=R(F),V=L+1.141,O=.613;B(r,1.318,1.449,1.339,F-.668,V-.724,K,0);const x=new cE;x.moveTo(-.678,0),x.lineTo(0,O),x.lineTo(.678,0),x.closePath(),e(new QE(x,{depth:1.607,bevelEnabled:!1}),r,F-1.61,V,K,0,Et/2);for(const j of[-1,1]){const W=K+.422*j,c=V+.257,u=j*Math.atan(O/.678);B(G,1.186,.137,1.981,F-.777,c,W,.013,Et/2,u),B(l,1.241,.139,2.042,F-.777,c+.134,W,.045,Et/2,u),B(h,1.161,.142,.063,F+.22,c-.013,W,.011,Et/2,u),B(G,.114,1.148,.117,F+.023,V-.572,K+j*.608,0),a(r,[F+.039,V-.412,K+j*.582],[F+.042,V+.471,K+.163*j],.042);for(let q=0;q<4;q++){const N=.099+.191*q;C.push([F+.261,V+O-.138-N*.913,K+N*j,.041])}}U(F+.019,V-.501,K,.802,.73,Et/2),B(r,.149,.12,1.312,F+.035,V-.012,K,.008),B(l,.382,.147,1.574,F+.087,L-.013,K,.036)}for(const K of[M+.101,.606]){const F=R(K)+.077;a(r,[K,F,-w-.45],[K,F,w+.45],.047);for(let L=0;L<7;L++){const V=(L-3)*.943;a(n,[K-.046,F-.197,V],[K+.061,F+.072,V],.022)}}B(r,.136,.185,2*w+1.271,o,s-g*o-.035,0,.008);for(let K=0;K<18;K++){const F=(K-8.5)*.369,L=.034+.241*NA(K*7.12)**4;a(l,[o+.041,s-g*o+.173,F],[o+.061,s-g*o-L,F],.026,.002)}for(const K of[-1.36,1.36]){for(const F of[-1,1]){B(h,.142,1.19,.231,M+.144,1.302,K+F*.726,.01);for(const L of[.948,1.697])B(n,.157,.058,.216,M+.166,L,K+F*.724,0)}B(Y,.289,.183,1.43,M+.179,.577,K,.008)}for(const K of[-.427,.427])B(G,.09,1.41,.094,M+.428,.576,K,.008);B(r,.092,.106,1.04,M+.428,1.211,0,.01);for(const[K,F]of[[-.201,h],[.05,Y]])B(F,.057,.497,.168,M+.489,1.022,K,.012),B(F,.197,.08,.174,M+.411,1.281,K,.017),B(l,.06,.038,.163,M+.492,.856,K,.006);for(const K of[-2.346,-2.528])B(r,.071,1.923,.139,M+.304,.861,K,.013,0,.186),a(h,[M+.171,1.511,K],[M+.133,1.804,K],.061);const b=.26,Z=.078;B(m,.518,1.759,.669,b,s+.083,Z,.015),B(n,.607,.102,.759,b,s+.791,Z,.01),B(l,.642,.131,.78,b,s+.89,Z,.036);for(const K of[-.171,.171])a(r,[b,s+.912,Z+K],[b,s+1.209,Z+K],.122,.091),a(n,[b,s+1.195,Z+K],[b,s+1.241,Z+K],.124);return JC(b,s+1.264,Z+.171)}if(A===1){B(Y,1.221,1.038,.776,0,3.146,w+.421,.007),U(0,3.146+.027,w+.818,.848,.737);for(const F of[-1,1]){const L=F*.681;B(r,.116,.954,.825,L,3.146,w+.418,.013),B(h,.153,.967,.157,L,3.146,w+.869,.007);const V=-F*.576;B(G,1.059,.112,1.249,F*.424,3.829,w+.521,.012,0,V),B(l,1.125,.136,1.283,F*.424,3.944,w+.53,.032,0,V),B(h,1.076,.083,.094,F*.424,3.772,w+1.166,.01,0,V),a(r,[L,3.627,w+.854],[F*.078,4.023,w+.859],.057)}B(r,1.482,.122,.973,0,3.623,w+.446,.013);for(const F of[-1,1]){const L=F*1.363,V=w+1.201;J(Y,[[F*.512,2.272,V],[L,2.054,V],[F*2.231,2.288,V]],.079,13,6);for(let O=0;O<8;O++){const x=O/7;C.push([F*(.52+x*1.698),2.19-.213*NA(Et*x),V+.07,.043])}p(F*2.107,2.244,V+.027,.147,.057*F);for(const O of[F*.719,F*2.276])B(r,.113,1.141,.163,O,1.011,w+.988,.01),B(l,.157,.091,.202,O,1.612,w+.988,.026)}B(r,1.39,2.527,2.347,-M-.315,.331,w-1.196,0);for(const F of[w-.066,w-2.24])B(G,.117,2.765,.127,-M-1.047,.333,F,0);B(G,1.745,.139,2.642,-M-.498,1.888,w-1.229,.007,0,.291),B(l,1.78,.151,2.711,-M-.498,2.036,w-1.229,.038,0,.291);for(let F=0;F<4;F++)for(let L=0;L<4;L++){const V=-M-.164-.217*L+.042*(F%2),O=.213+.192*F;a(G,[V,O,w-.41],[V,O,w+.071],.11),a(r,[V,O,w+.067],[V,O,w+.078],.093)}const Z=-1.23,K=-.742;B(m,.635,1.99,.659,Z,s-.269,K,.013);for(let F=0;F<11;F++){const L=s-.904+.149*F;B(h,.652,.135,.671,Z,L,K,.006,0,0,.33+.22*NA(8*F)**2)}return B(G,.779,.086,.801,Z,s+.727,K,.009),B(l,.786,.102,.842,Z,s+.816,K,.021),a(r,[Z,s+.785,K],[Z,s+1.174,K],.173,.135),a(n,[Z,s+1.13,K],[Z,s+1.197,K],.176),JC(Z,s+1.202,K)}if(A===4){const K=R(-1.754);B(n,1.294,.137,1.492,-1.754,K+.039,.862,.013,0,Q),B(I,1.026,.077,1.248,-1.754,K+.152,.862,.006,0,Q),B(r,1.16,.094,.059,-1.754,K+.197,.862,.008,0,Q),B(r,.055,.08,1.303,-1.754,K+.197,.862,.007,0,Q),B(l,.246,.153,1.565,-1.754-.512,K-.231,.862,.041,0,Q)}}let _Q;function Gw(){if(_Q)return _Q;const E=aQ(431),A=lA.smoothstep;return _Q=nh(512,128,(t,I)=>{const C=Math.floor(t*4),s=t*4-C,g=[.59,.344,.68,.398][C],Q=s-g,S=Math.cos(129*s+5*I+NA(27*s+4*I)),i=Math.min(s,1-s),B=.084+.087*NA(4*I+1.2)+.033*C,e=A(i,B-.02,B+.022),a=.33+.119*S+.07*NA(72*s+2*I);let J=.298+.627*Math.exp(-10*Q*Q-6*(I-.523)**2)+.051*NA(4*I+C),r=0;if(C===1){if(I>.728&&(J*=.39+.61*A(Math.abs(Q),.006,.017)),I>.584&&I<.751){const G=A(Math.abs(Q),.063+.44*(.75-I),.078+.44*(.75-I));J*=.46+.54*G,r+=(1-G)*.19}r+=.49*Math.exp(-159*Q*Q-192*(I-.572)**2)}else if(C===2){for(const[G,h]of[[.639,.246],[.748,.172],[.294,.144]])I<h&&(J*=.34+.66*A(Math.abs(s-G),.014,.027)),r+=.65*Math.exp(-590*(s-G)**2-495*(I-h-.025)**2);I<.082&&(J*=.44)}else if(C===3){const G=.257*(.729-I)+.027*NA(57*I+2*s)+.033*E();J*=.281+.719*A(Math.abs(s-.648),G-.027,G+.022)}return J=(J+r)*((1-e)*a+e),J*=.726+.274*A(Math.min(i,I,1-I),0,.092),J+=.032*E()+.026*NA(s*46+NA(I*14)),[J,J*(.821+.173*e)+.117*r,J*(.48+.32*e)+.59*r]}),_Q}function rw(E,A,t,I,C){const s=iE(E,672+I,!0),{stone:g,timber:Q,oak:S,snow:i,iron:B,red:e,blue:a,box:k,add:J,rod:r,lump:G,finish:h,sprig:Y,bow:n,curve:l}=s,m=A([16756298,16762486,16749892][I%3],t,!0,[.47,.33,.388,.42,.308][I%5],2.73);m.emissiveMap=Gw(),m.userData.rooms=I+1,S.color.setHex([9193781,9069126,9984066,6308146,9656652][I%5]);const p=4.44+I%2*1.3,M=p*.5,R=5.31+.26*(I%3),o=[5.31,4.44,4.84,5.77,4.64][I%5],w=2.63,U=(o-w)/(R*.5),b=Math.atan(U);k(g,R+.22,2.9,p+.15,0,-1.16,0,.042);for(let W=0;W<6;W++)k(g,R+.25,.246,.28,0,.12-W*.25,M+.03,.031);k(Q,R,2.59,p,0,1.36,0,0);const Z=new cE;Z.moveTo(-R*.5,w),Z.lineTo(0,o),Z.lineTo(R*.5,w),Z.closePath(),J(new QE(Z,{depth:p,bevelEnabled:!1}),S,0,0,-M);for(let W=0;W<17;W++){const c=.32+W*.223,u=c>w?2*(o-c)/U:R;k(S,u,.212,.079,0,c,M+.015,.015,0,0,.75+.36*(W%3/2))}for(const W of[-1,1]){const c=W*R*.5,u=(R*.5+.52)/xA(b);k(Q,u,.22,p+1.34,c*.596,o-.596*(o-w),0,.02,0,-W*b),k(i,u+.12,.244,p+1.55,c*.596,o-.596*(o-w)+.24,0,.104,0,-W*b),k(Q,.187,2.43,.16,c*.962,1.41,M+.06);for(let y=0;y<6;y++)r(Q,[c-.11*W,2.52,-M+y*p/5],[c+.46*W,2.37-U*.47,-M+y*p/5],.092);const q=aQ(9898+I+W*729);for(let y=0;y<(I===0?22:10);y++){const d=.24+q()*(R*.5+.21),f=.032+.28*q()**3,P=o-d*U+.052;r(i,[W*d,P,M+.722],[W*d+.012,P-f,M+.723],.009+f*.042,.001)}const N=W*1.53;k(Q,1.34,1.33,.14,N,1.39,M+.094),k(m,1.12,1.12,.056,N,1.39,M+.155,0),k(Q,.059,1.134,.08,N,1.39,M+.197,0);for(const y of[-.19,.19])k(Q,1.142,.042,.06,N,1.39+y,M+.198,0);if(k(i,1.462,.109,.257,N,.762,M+.171,.047),I%2===0)for(const y of[-1,1]){k(Q,.32,1.29,.115,N+.791*y,1.39,M+.12,.01,.11*y);for(let d=0;d<8;d++)k(S,.336,.12,.073,N+.791*y,.862+.147*d,M+.157,.007)}for(let y=0;y<4;y++)G(i,W*(1.16+.52*y),-.061-y*.028,M+.194,.66,.31+.065*NA(8*y),.611);for(let y=0;y<11;y++)k(S,.089,.213,p,c,.328+y*.218,0,.009,0,0,.7+.35*NA(y*8.31)**2);for(let y=0;y<8;y++)k(g,.18,.265,p+.18,c,.105-.266*y,0,.025,0,0,.69+.21*xA(y)**2),G(i,c+.1*W,-.024-.093*y,M-.808*y,.61,.37,.82);for(const y of[-p*.236,p*.236])k(Q,.13,1.248,1.264,c+W*.073,1.31,y,0),k(m,.073,1.03,1.015,c+W*.126,1.31,y,0),k(Q,.08,.058,1.19,c+W*.161,1.31,y,0),k(Q,.08,1.13,.059,c+W*.161,1.31,y,0),k(i,.257,.108,1.341,c+W*.161,.704,y,.038)}k(Q,1.024,2.1,.113,0,1.16,M+.07),k(S,.841,1.969,.125,0,1.137,M+.088);const K=(W,c)=>{if(!C)return 0;const u=E.localToWorld(JC(W,0,c));return(C(u.x,u.z)-u.y)/E.scale.y};for(const W of[-1,1]){const c=W*.5;if(k(Q,.11,2.18,.21,c,1.18,M+.109),r(Q,[c,1.96,M+.22],[c,2.314,M+.65],.041),I!==1&&I!==2){let u;for(let q=0;q<6;q++){const N=W*(.971+.728*q),y=M+1.862+.09*q*(W*.781+.466),d=K(N,y)+.029*NA(q*3+W);if(r(Q,[N,d-.211,y],[N+.027,d+.713,y],.057,.042),G(i,N+.027,d+.721,y,.083,.044,.082),u){const[f,P,_]=u;for(const IA of[.247,.526])r(S,[N,d+IA,y],[f,P+IA,_],.047);r(i,[N,d+.569,y],[f,P+.569,_],.036),I%2===0&&r(S,[N,d+(q%2?.247:.526),y],[f,P+(q%2?.526:.247),_],.03)}u=[N,d,y]}}}k(Q,1.46,.117,.795,0,2.32,M+.373,.015),k(i,1.57,.154,.839,0,2.439,M+.393,.069),k(m,.372,.461,.014,0,1.698,M+.156,0);const L=K(0,M+1.612)<-.122?7:2;for(let W=0;W<L;W++){const c=M+.293+.285*W,u=K(0,c),q=Math.min(u,K(-.68,c+.18),K(.68,c+.18)),N=W===0?.175:Math.min(.164,u+.092-.04*W/L),y=Math.max(.238,N-q+.262);if(k(g,1.314,y,.319,0,N-y*.5-.066,c,.01),k(S,1.411,.069,.299,0,N-.032,c,.01),W===0||W%2===1)for(const d of[-1,1])s.snowCap(d*.614,N-.013,c,.153,.126,.156,7);W===L-1&&(I===0?s.snowCap(.599,N-.016,c+.014,.178,.09,.152,10):s.snowCap(0,N-.018,c+.051,.683,.079,.107,11))}if(I===1||I===3){for(const W of[-1,1])for(let c=0;c<4;c++){const u=W*(1.031+c*.49),q=M+.212;s.drift(u,K(u,q)-.028,q,.579,.175+.154*NA(c*7.63)**2,.591)}if(I===3)for(let W=0;W<7;W++){const c=(W-3)*.929,u=R/2+.142;s.drift(u,K(u,c)-.036,c,.504,.177+.179*xA(W*11)**2,.763)}}if(I===1||I===2){k(Q,4.7,.14,1.243,0,2.35,M+.521),k(i,4.76,.18,1.31,0,2.49,M+.56,.065);for(const W of[-1,1]){const c=2.06*W;k(Q,.153,3.66,.158,c,.49,M+.947),r(Q,[c,1.625,M+.949],[c-.659*W,2.32,M+.949],.054),k(Q,1.24,.073,.162,c-.54*W,.862,M+.947),k(S,1.253,.173,.169,c-.54*W,.224,M+.947,.01),k(g,1.311,.802,1.047,c-.54*W,-.251,M+.527,.013),k(i,1.236,.095,.172,c-.54*W,.917,M+.947,.026);for(let u=0;u<7;u++)k(Q,.06,1.55,.06,c-.18*u*W,.06,M+.947)}}k(I===0||I===4?m:Q,.72,.72,.143,0,3.41,M+.06,0);for(const W of[0,Et/2])k(Q,.068,.777,.154,0,3.41,M+.079,0,0,W);const V=A(I%2?16758869:16766340,t,!1,[.41,.34,.47,.31,.37][I%5],3.54),O=I===3||I===1?e:I===0?a:S,x=[];k(Q,R+.19,.161,.187,0,w-.023,M+.069,.022),k(Q,.151,o-w,.183,0,.5*(o+w),M+.071,.006);for(const W of[-1,1]){const c=W*R*.5,u=-W*b,q=o-.596*(o-w);k(O,(R*.5+.515)/xA(b),.173,.126,c*.596,q-.082,M+.67,.016,0,u),k(S,(R*.5+.492)/xA(b),.041,.15,c*.596,q-.179,M+.67,.01,0,u),r(Q,[c*.77,w+.017,M+.094],[.416*W,o-.43,M+.109],.092),r(Q,[W*.624,w+.049,M+.108],[W*.624,o-.624*U,M+.108],.061);for(let y=0;y<16;y++){const d=(y+.52)*(R*.5+.426)/16,f=o-d*U-.207,P=.036+.127*xA(y*.562+I)**2;if(r(B,[W*d,f+.173,M+.683],[W*d,f-P,M+.728],.012),r(B,[W*d,f-P+.008,M+.725],[W*d,f-P+.059,M+.719],.024),x.push([W*d,f-P-.013,M+.729,.038]),y%3===1){const _=.086+.072*Math.abs(NA(y*375+I));k(i,.328,.134,.335,W*d,f+.49,M+.684,.045,0,u),r(i,[W*d,f+.286,M+.809],[W*d,f+.121-_,M+.809],.015,.001)}}for(let y=0;y<16;y++){const d=(y+.5)/16,f=(d-.5)*(p+1.064),P=o-(R*.5+.446)*U-.284-.071*NA(2*Et*d);r(B,[W*(R*.5+.47),P-.015,f],[W*(R*.5+.47),P+.343,f],.012),r(B,[W*(R*.5+.47),P+.018,f],[W*(R*.5+.47),P+.069,f],.027),x.push([W*(R*.5+.473),P,f,I===3?.051:.035])}l(B,[[W*(R*.5+.462),o-(R*.5+.446)*U-.243,-M-.51],[W*(R*.5+.47),o-(R*.5+.446)*U-.304,0],[W*(R*.5+.462),o-(R*.5+.446)*U-.243,M+.51]],.011);const N=W*1.53;k(O,1.498,.24,.291,N,.647,M+.266,.017);for(const y of[.547,.736])k(S,1.525,.041,.317,N,y,M+.268,.008);for(let y=0;y<14;y+=I>0?2:1){const d=N+(y-6.5)*.103;Y(d,.739,M+.414,.5*Et+NA(y*271)*1.213,.171+.068*NA(y*9)),y%3===0&&G(e,d,.794,M+.486,.039,.039,.041),y%4===1&&x.push([d,.81,M+.485,.024])}if(!(W>0||I===3||I===1)){for(let y=0;y<3;y++)for(let d=0;d<5-y;d++){const f=c-.23-.172*(d+.5*y),P=.116+.149*y;r(Q,[f,P,M-.384],[f,P,M+.486],.088),r(S,[f,P,M+.478],[f,P,M+.492],.075)}k(Q,1.323,.128,1.126,c-.465,.664,M,.02,0,.142),k(i,1.346,.133,1.144,c-.465,.785,M,.049,0,.142)}}if(I===0||I===3){k(Q,2.621,.171,.967,0,2.683,M+.526,.023);for(const W of[-1,1]){r(Q,[W*1.189,2.714,M+.945],[W*1.189,o-1.19*U,M+.684],.069);for(let c=1;c<=6;c++){const u=.173*c*W;k(O,.119,.677,.063,u,3.043,M+.989,.009),k(S,.146,.184,.076,u,2.895,M+.99,.014)}}k(S,2.644,.101,.123,0,3.387,M+.99,.016),k(i,2.618,.087,.133,0,3.464,M+.99,.037);for(let W=0;W<21;W++){const c=(W-10)*.12,u=3.277-.246*xA(c*1.3);Y(c,u,M+1.083,-1.421+.732*NA(W),.146),W%2===0&&x.push([c,u,M+1.16,.027])}n(0,3.022,M+1.183,.229,.122)}for(let W=0;W<22;W+=I>0?2:1){const c=Et*W/11;Y(.149*xA(c),1.264+.149*NA(c),M+.181,c+1.223,.119)}n(0,1.413,M+.264,.097,0);const j=Jw(s,I,{peak:o,slope:U,pitch:b,width:R,front:M},m,x);for(const[W,c,u,q]of x)J(new xt(q,I>0?5:6,I>0?3:4),V,W,c,u);return j?(h(),E.localToWorld(j)):(k(g,.53,1.98,.58,-1.3,o-.35,-.63,.03),k(B,.69,.113,.72,-1.3,o+.69,-.63),k(i,.693,.132,.742,-1.3,o+.78,-.63,.042),h(),E.localToWorld(JC(-1.3,o+.85,-.63)))}function nw(E){const{brass:A,iron:t,add:I,rod:C,lump:s,finish:g}=iE(E),Q=(B,e)=>I(new IC(e.map(a=>new pA(...a)),40),B);Q(t,[[0,-.06],[.15,-.06],[.155,.06],[.154,.089],[.136,.105],[.128,.158],[.107,.18],[.02,.18]]),Q(t,[[.158,.505],[.169,.519],[.155,.531],[.096,.555],[.07,.627],[.073,.643],[.034,.66],[0,.66]]);for(const[B,e]of[[.152,.081],[.134,.119],[.122,.163],[.163,.512],[.075,.63]])I(new Mt(B,.007,8,40),A,0,e,0,Et/2);for(let B=0;B<6;B++){const e=B*Et/3+.25,a=.13*xA(e),k=.13*NA(e);C(t,[a,.116,k],[a,.513,k],.011),s(A,a,.494,k,.014,.018,.014),s(A,a,.184,k,.014,.018,.014)}for(const B of[-1,1])C(A,[B*.12,.526,0],[B*.12,.673,0],.009);I(new Mt(.12,.009,7,36,Et),A,0,.673,0),s(A,0,.198,0,.073,.045,.073),g();const S=new PA(new IC([[.061,.19],[.099,.247],[.105,.316],[.084,.44],[.071,.516]].map(B=>new pA(...B)),32),PC(14199934,{roughness:.16,metalness:.14,transparent:!0,depthWrite:!1,opacity:.32,side:Bt,emissive:16746530,emissiveIntensity:.65})),i=new PA(new xt(1,20,14),PC(16763761,{emissive:16751412,roughness:.63}));return i.position.y=.328,i.scale.set(.043,.095,.043),E.add(S,i),i}const{sin:lI,cos:QC,PI:Qi,abs:$Q}=Math,{clamp:ow,lerp:Yw}=lA,lw=[[[-4.8,-24.7],[-5.37,-29.5],[-6.28,-33.68],[-7.13,-35.77],[-8.16,-39.41],[-9.25,-40.89]],[[-21.86,-40.83],[-23.14,-42.57],[-22.81,-45.42],[-21.56,-46.69],[-19.84,-48.91]],[[3.02,-24.06],[4.97,-25.62],[5.12,-28.37],[5.87,-31.11],[5.42,-34.65],[6.14,-37.18],[7.71,-40.11]],[[.21,-29],[.88,-30.26],[2.99,-31.28],[5.68,-31.55]],[[-3.25,-32.73],[-5.26,-32.81],[-6.55,-34.39]],[[.46,-22.74],[.28,-23.54],[.27,-24.52],[.08,-25.71]],[[3.21,-31.87],[1.62,-33.02],[.48,-34.7],[-.72,-36.83],[-.93,-39.48],[-.16,-41.12],[1.64,-42.97],[1.87,-45.57]]],oh=lw.map(E=>new tC(E.map(([A,t])=>new v(A,0,t)))),Mw=oh.slice(-2),ww=oh.flatMap(E=>{const A=E.getPoints(15);return A.slice(1).map((t,I)=>{const C=A[I],s=t.x-C.x,g=t.z-C.z;return[C.x,C.z,s,g,1/(s*s+g*g)]})}),ii=new Map;for(const E of ww){const[A,t,I,C]=E;for(let s=Math.floor(Math.min(A,A+I)/4)-1;s<=Math.floor(Math.max(A,A+I)/4)+1;s++)for(let g=Math.floor(Math.min(t,t+C)/4)-1;g<=Math.floor(Math.max(t,t+C)/4)+1;g++){const Q=s*64+g;ii.has(Q)||ii.set(Q,[]),ii.get(Q).push(E)}}function ci(E,A){if(A>-22||E<-26||E>10||A<-53)return 4;const t=ii.get(Math.floor(E/4)*64+Math.floor(A/4));if(!t)return 4;let I=16;for(const[C,s,g,Q,S]of t){const i=E-C,B=A-s,e=ow((i*g+B*Q)*S,0,1);I=Math.min(I,(i-e*g)**2+(B-e*Q)**2)}return Math.sqrt(I)}function pw(E,A){lM(A);const t={value:.45};E.userData.bridgeGlow=t;const I=new it;E.add(I);const C=iE(I,596,!0),s=A.heightAt,{oak:g,timber:Q,stone:S,brass:i,iron:B,snow:e,rod:a,box:k,lump:J,rnd:r}=C,G=new Xt({color:16767140,emissive:16756297,emissiveIntensity:3.6,vertexColors:!0}),h=[];function Y(N,y,d){a(B,[N,y,d],[N,y+.066,d],.098,.118),C.add(new $t(.105,.082,.247,8),G,N,y+.165,d),C.add(new _E(.161,.162,8),B,N,y+.358,d),C.add(new _E(.159,.138,8),e,N,y+.406,d);for(let f=0;f<4;f++)a(B,[N+.081*QC(f*1.57),y,d+.081*lI(f*1.57)],[N+.116*QC(f*1.57),y+.303,d+.116*lI(f*1.57)],.013);h.push([N,y+.17,d,2.12])}const{left:n,right:l,z:m,rise:p}=HI,M=l-n,[R,o]=eh(s),w=N=>Yw(R,o,N)+lI(Qi*N)*p,U=(N,y,d)=>[n+M*N,w(N)+d,m+y];for(const N of[-1,1]){const y=N*HI.rail,d=(P,_,IA)=>C.curve(IA,Array.from({length:9},(rA,T)=>U(T/8,y,P)),_,25,7);d(-.223,.133,Q);const f=Array.from({length:17},(P,_)=>{const IA=.2+.6*_/16;return U(IA,y,-.693+.357*lI(Qi*_/16))});C.curve(g,f,.093,31,7),d(-.13,.051,g),d(.88,.053,g),d(.942,.032,e),d(.221,.054,Q);for(let P=0;P<=10;P++){const _=P*.1,[IA,rA,T]=U(_,y,0),EA=P===10?0:(P+1)*.1,SA=P%2===0,iA=s(IA,T)-.16;if(SA&&P!==4&&P!==6){const gA=Math.max(rA-.95,iA+.18);a(Q,[IA,gA-.18,T],[IA,rA+.18,T],.133,.11);for(let aA=0;aA<3;aA++)k(S,.53-aA*.061,(gA-iA)/3+.067,.64-aA*.065,IA,iA+(gA-iA)*(aA+.5)/3,T,.008);J(e,IA,gA+.013,T,.244,.071,.296);for(const aA of[-1,1])_+aA*.078>=0&&_+aA*.078<=1&&a(g,[IA,gA,T],U(_+aA*.078,y,-.212),.075)}if(a(Q,[IA,rA-.243,T],[IA,rA+1.046,T],.084),a(i,[IA,rA+.97,T],[IA,rA+1.046,T],.096),P%5===0?Y(IA,rA+1.042,T):J(e,IA,rA+1.061,T,.109,.068,.112),P!==10&&(a(g,U(_,y,P%2?.766:.221),U(EA,y,P%2?.221:.766),.029),N===1)){C.curve(B,[U(_,y+.067,.827),U(_+.05,y+.067,.692),U(EA,y+.067,.827)],.008,6,4);for(let gA=1;gA<=3;gA++){const aA=_+gA/40;h.push(U(aA,y+.067,.827-.133*lI(gA*.25*Qi)).concat(.279))}}}}for(let N=0;N<58;N++){const y=(N+.5)/58,d=(w(y+.01)-w(y-.01))/.02,f=Math.atan2(d,M),P=n+y*M,_=w(y);k(N%4?g:Q,M/58-.005,.123,2.18,P,_-.059,m,0,0,f),N%3===1&&a(Q,[P,_-.174,m-1.241],[P,_-.174,m+1.241],.071);for(const IA of[-1,1])J(e,P,_,m+IA*.701,.21,.047+.053*r(),.21+.23*r())}function b(N){let y;for(let d=0;d<N.length;d++){const[f,P]=N[d],_=s(f,P)-.05,IA=.76+.147*r(),rA=[f+.074*(r()-.5),_+IA,P];if(a(Q,[f,_-.131,P],rA,.063,.055),J(e,...rA,.071,.044,.071),y){for(const T of[.195,.511])a(T<.3?g:Q,[y[0],y[1]-T,y[2]],[f,rA[1]-T,P],.043);$Q(y[1]-rA[1])<.46&&a(e,[y[0],y[1]-.155,y[2]],[f,rA[1]-.155,P],.029)}y=rA}}b([[-20.42,-45.72],[-20.98,-44.46],[-21.46,-42.91]]),b([[-8.32,-38.68],[-7.96,-37.17],[-7.31,-35.53]]);const Z=[],K=[],F=[],L=[1,2].map(N=>{const y=new xI(1,N);return y.deleteAttribute("normal"),y.deleteAttribute("uv"),Li(y)}),V=new uA(15856623),O=new uA(4668985),x=new uA(9142649),j=new uA;function W(N,y,d,f,P){const _=L[f>.343?1:0].clone(),IA=_.attributes.position,rA=P*.46+lI(2.36*d),T=.065+.491*r(),EA=f*(.89+.39*r()),SA=f*(.47+.34*r()),iA=f*(.54+.37*r()),gA=Math.min(y,s(N+EA*.59,d),s(N-EA*.59,d),s(N,d+iA*.66));for(let GA=0;GA<IA.count;GA++){const bA=IA.getX(GA),WA=IA.getY(GA),z=IA.getZ(GA),CA=(.968+.177*fA(1.73*bA+.76*WA+N,z*2.63+d))/Math.max(.742,$Q(bA),$Q(WA),$Q(z)),eA=EA*bA*CA,$=SA*WA*CA,H=eA*QC(T)+$*lI(T),QA=iA*z*CA;IA.setXYZ(GA,N+H*QC(rA)-QA*lI(rA),gA+$*QC(T)-eA*lI(T)-SA*.316,d+QA*QC(rA)+H*lI(rA))}_.computeVertexNormals();const aA=_.attributes.normal,hA=Z.length/3;for(let GA=0;GA<IA.count;GA++){const bA=IA.getX(GA),WA=IA.getY(GA),z=IA.getZ(GA),D=fA(bA*7.13+WA*3.1,z*6.89),CA=aA.getY(GA)+.207*D+.113*aA.getX(GA),eA=lA.smoothstep(CA,.264,.692),$=fA(bA*17.1,z*14.93+WA*2.1),H=eA*f*(.219+.064*D+.046*$);Z.push(bA+H*aA.getX(GA)*.26,WA+H,z+H*aA.getZ(GA)*.26),j.copy(O).lerp(x,.5+.43*D).lerp(V,eA),j.multiplyScalar((.75+.17*aA.getY(GA)+.085*$)*(1-.27*(1-lA.smoothstep(WA-gA,-.071,.11)))),K.push(j.r,j.g,j.b)}for(const GA of _.index.array)F.push(hA+GA);_.dispose()}for(const[N,y,d,f]of[[-17.36,-38.52,.81,5]])for(let P=0;P<f;P++){const _=Rw*r(),IA=d*r(),rA=N+QC(_)*IA,T=y+lI(_)*IA,EA=.088+r()**2*.57,SA=s(rA,T);if(ci(rA,T)<.63+EA*.36||(W(rA,SA,T,EA,_),P!==1))continue;const iA=rA+QC(_)*EA*.87,gA=T+lI(_)*EA*.87,aA=s(iA,gA);if(ci(iA,gA)<.72)continue;const hA=.41+.62*r(),GA=2+Math.floor(r()*3);for(let bA=0;bA<GA;bA++){const WA=_+bA*2.4+.79*r(),z=hA*(.16+.64*r()),D=QC(WA)*z,CA=lI(WA)*z,eA=hA*(.35+.61*r()),$=[iA+.12*D,aA-.114,gA+.12*CA],H=[iA+.39*D,aA+.68*eA,gA+.39*CA],QA=[iA+D,aA+eA,gA+CA];a(Q,$,H,.014,.009),a(Q,H,QA,.009,.003);const sA=[QA[0]-.21*QC(WA+.78),QA[1]-.15*r(),QA[2]-.17*lI(WA+.78)];if(a(Q,H,sA,.006,.002),r()<.31)continue;const nA=r()>.39?QA:sA,wA=1+Math.floor(3*r());for(let AA=0;AA<wA;AA++){const JA=.015+.013*r();J(C.red,nA[0]+QC(AA*2.4)*.023,nA[1]-.031*r(),nA[2]+lI(AA*2.4)*.022,JA,JA*1.29,JA)}}}L.forEach(N=>N.dispose());const c=new vA;c.setAttribute("position",new LA(Z,3)),c.setAttribute("color",new LA(K,3)),c.setIndex(F),c.computeVertexNormals();const u=new PA(c,new IE({vertexColors:!0}));u.receiveShadow=!0,I.add(u),C.finish();const q=pk(E,h);return(N,y,d)=>{t.value=.36+d*.49,G.emissiveIntensity=2.31+d*2.83,q(N,y,d)}}const Rw=2*Qi;function mw(E,A,t){const C=19*A.length,s=new Float32Array(C*3),g=new Float32Array(C),Q=new vA;Q.setAttribute("position",new $A(s,3)),Q.setAttribute("phase",new $A(g,1));const S=new Wt({transparent:!0,depthWrite:!1,uniforms:{soft:{value:t},size:{value:1}},vertexShader:`attribute float phase; varying float mist;
      uniform float size;
      void main(){vec4 p=modelViewMatrix*vec4(position,1.);
      mist=.102*sin(3.14159*phase); gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(size*(.22+.72*phase)/max(1.,-p.z),1.,size*.069);}`,fragmentShader:`varying float mist; uniform sampler2D soft;
      void main(){gl_FragColor=vec4(.86,.68,.76,texture2D(soft,gl_PointCoord).a*mist);
      #include <colorspace_fragment>
      }`}),i=new wC(Q,S);return i.frustumCulled=!1,E.add(i),(B,e)=>{S.uniforms.size.value=e,A.forEach((a,k)=>{for(let J=0;J<19;J++){const r=k*19+J,G=(B*.13+J/19+k*.24)%1;g[r]=G,s[r*3]=a.x+.87*G*G+.12*G*Math.sin(B*.7+4*G),s[r*3+1]=a.y+2.52*G,s[r*3+2]=a.z+.22*G}}),Q.attributes.position.needsUpdate=!0,Q.attributes.phase.needsUpdate=!0}}function cw(E,A){const I=new Float32Array(720),C=S=>lA.euclideanModulo(Math.sin(72.19*S+19.6)*47284.2,1);for(let S=0;S<240;S++)I[3*S]=(C(S+.1)-.5)*25,I[3*S+1]=C(S+.4)*12,I[3*S+2]=-39+C(S+.8)*27;const s=new vA;s.setAttribute("position",new $A(I,3));const g=new Wt({transparent:!0,depthWrite:!1,uniforms:{clock:{value:0},power:{value:0},pixels:{value:1},flake:{value:A}},vertexShader:`uniform float clock,pixels; varying float warmth,alpha;
      void main() {
        vec3 p=position;
        float seed=fract(sin(dot(p.xz,vec2(12.989,78.233)))*4375.);
        p.y=mod(p.y-clock*(.22+.25*seed),12.);
        p.x+=.38*sin(clock*.44+position.y)+.16*sin(p.y);
        vec3 v=(modelViewMatrix*vec4(p,1.)).xyz;
        warmth=exp(-length(p-vec3(-2.,3.3,-28.))*.16);
        alpha=(.30+.66*seed)*smoothstep(0.,.75,p.y)*smoothstep(0.,3.,-v.z);
        gl_PointSize=clamp(pixels*(.025+.048*seed)/max(1.,-v.z),1.1,6.0);
        gl_Position=projectionMatrix*vec4(v,1.);
      }`,fragmentShader:`uniform float power; uniform sampler2D flake; varying float warmth,alpha;
      void main() {
        vec3 color=mix(vec3(.80,.82,1.),vec3(1.,.72,.31),warmth);
        gl_FragColor=vec4(color,texture2D(flake,gl_PointCoord).a*alpha*power);
        #include <colorspace_fragment>
      }`}),Q=new wC(s,g);return Q.frustumCulled=!1,E.add(Q),(S,i,B)=>{Q.visible=i>.01,g.uniforms.clock.value=S,g.uniforms.power.value=i,g.uniforms.pixels.value=B}}const{sin:Ut,cos:vt,PI:EQ,exp:FB}=Math,NC=2*EQ,vE=(...E)=>new v(...E),Si=(E,A=0,t=1)=>Math.max(A,Math.min(t,E)),Di=E=>()=>(E=Math.imul(1664525,E)+1013904223>>>0)/4294967296,sQ=(E,A)=>new Xt({color:E,...A});function gQ(E,A){const t=Si((E-.65)/6.32),I=2.066*(1-t)**.784,C=lA.smoothstep(t,0,.196),s=.054*Ut(6.48*E+.64*Ut(4*A))+.032*vt(3*A+1.91*E);return I*(1+C*s-.021*vt(2*A+3*E))}const QQ=(E,A,t)=>vE(t*vt(E),A,t*Ut(E));function sE(E,A,t,I=!1){const C=new PA(A,t);return C.castShadow=I,C.receiveShadow=!0,E.add(C),C}function Zg(E,A,t,I,C=!1){const s=new YC(A,t,I.length),g=new mt;return I.forEach(({p:Q,r:S,scale:i,color:B,angle:e=0},a)=>{g.position.copy(Q),g.rotation.set(0,e,0),i?g.scale.copy(i):g.scale.setScalar(S),g.updateMatrix(),s.setMatrixAt(a,g.matrix),B!==void 0&&s.setColorAt(a,new uA(B))}),s.castShadow=C,s.receiveShadow=!0,E.add(s),s}function bi(E,A,t={}){const I=new vA;I.setAttribute("position",new LA(E,3));for(const[C,[s,g]]of Object.entries(t))I.setAttribute(C,new LA(s,g));return I.setIndex(A),I.computeVertexNormals(),I}function bw(E){const A=new Map,t=(C,s,g)=>C+32*s+1024*g,I=C=>Math.floor(C*2.5);for(const{p:C,r:s}of E){const g=I(C.x),Q=I(C.y),S=I(C.z);for(let i=g-1;i<=g+1;i++)for(let B=Q-1;B<=Q+1;B++)for(let e=S-1;e<=S+1;e++){const a=t(i,B,e);A.has(a)||A.set(a,[]),A.get(a).push([C,s])}}return(C,s,g)=>{let Q=0;const S=A.get(t(I(C),I(s),I(g)));if(S)for(const[i,B]of S){const e=(C-i.x)**2+(s-i.y)**2+(g-i.z)**2;e<.148&&(Q+=B*FB(-43*e))}return Math.min(.085,Q)}}function Uw(E,A,t){const I=Di(7391),C=bw(A),s=[],g=[],Q=[],S=[],i=[],B=[],e=[],a=[],k=[];for(let m=0;m<=21;m++){const p=m/21,M=.703+6.048*(1.22*p-.22*p*p)-.21*p**8,R=Math.round(17.4-10.7*p),o=2.39996*m+.36*I();for(let w=0;w<R;w++){let c=function(_,IA,rA){const T=_*L,EA=IA+x*_*_,SA=K+V*(1-_)**1.57+O*_**4+rA,iA=m===0?(.277+.269*(.5+.5*vt(4.97*U+1.03))+.073*Ut(7*U))*_**1.65:0;return[b*T-Z*EA,SA+.209*Si((.692-SA)*2.09)**1.4-iA,Z*T+b*EA]},u=function(_,IA,rA,T,EA,SA,iA,gA){const aA=gA?6:3,hA=gA?2:1,GA=Si(Math.floor(iA+2.5*(I()-.5)),0,7),bA=s.length/3;for(let WA=0;WA<=aA;WA++){const z=WA/aA,D=_+IA*z,CA=EA*(.45+.64*Ut(EQ*(.81*z+.074)));for(let eA=0;eA<=hA;eA++){const $=eA/hA,H=$*2-1,QA=-T*z**1.46-CA*(H*Ut(SA)+(gA?.46*H*H:0)),sA=rA*z+CA*H*vt(SA),nA=c(Si(D-.64*H*CA*rA/(L*L)),sA,QA);s.push(...nA),B.push(C(...nA)),g.push((GA%4+z)*.25,1-(Math.floor(GA/4)+$)*.5);const wA=j*(.37+.76*D+.125*p)*(1-.064*H*H);if(Q.push(.744*wA,1.058*wA,1.175*wA),i.push(D*D*(.56+.75*p)),WA&&eA){const AA=bA+WA*(hA+1)+eA;S.push(AA-hA-2,AA-hA-1,AA,AA-hA-2,AA,AA-1)}}}};var n=c,l=u;const U=o+NC*(w+.53*I())/R,b=vt(U),Z=Ut(U),K=M+(.145+.063*(1-p))*(I()-.5)+.052*Ut(3*U+m),F=lA.smoothstep(p,.021,.237),L=gQ(K,U)*(.908+.136*I()+(.023+.066*F)*vt(5*U+m))+p*.046,V=L*(.206+.125*I())*(1-.54*p),O=.057+.154*I()+.172*p**5,x=(I()-.5)*.18*L,j=.718+.387*I(),W=.84+2.85*I()+.83*Ut(3*U+m*2.1);u(0,1,0,0,.213*L,I()-.5,W,!0);for(let _=0;_<13;_++){const IA=.082+.736*(_+.69*I())/13,rA=_%2?-1:1,T=Math.min(L*(1.08-.74*IA),.808)*(1.04-.31*p),EA=T*(.143+.296*I())-.049*p,SA=Math.min(1-IA,.187+.172*I());u(IA,SA,T*rA*(.23+.31*I()),EA,T*(.21+.129*I()),rA*(.29+.97*I()),W-.88,!1)}if(W<2.45||p>.91||I()<.32)continue;const q=.502+.226*I(),N=.136+.131*I(),y=Math.min(.147,L*.119),d=e.length/3,f=(I()-.5)*y,P=.018+.026*I();for(let _=0;_<=10;_++){const IA=_/10,rA=q+N*IA,T=Ut(EQ*IA)**.54,EA=y*T*(.71+.33*I()),SA=P*T*(.84+.38*I());for(let iA=0;iA<8;iA++){const gA=NC*iA/8,aA=c(rA,f+EA*vt(gA),SA*(Ut(gA)+.41)-.01);e.push(...aA);const hA=(.64+.28*Ut(gA)+.094*vt(gA*3))*(.59+.38*IA);if(k.push(hA,hA*.969,hA*.927),_){const GA=d+8*_+iA,bA=d+8*_+(iA+1)%8;a.push(GA-8,GA,bA,bA,bA-8,GA-8)}}}}}const J=hh(!0),r=J.onBeforeCompile;J.customProgramCacheKey=()=>"fir_bounced",J.onBeforeCompile=m=>{r(m),m.uniforms.branchPower={get value(){return t.emissiveIntensity}},m.vertexShader=`attribute float warmth; varying float vWarmth;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWarmth=warmth;`),m.fragmentShader=`varying float vWarmth; uniform float branchPower;
`+m.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight += vec3(1.,.432,.067)*vWarmth*branchPower*(.37+2.4*diffuseColor.g);
#include <opaque_fragment>`)};const G=bi(s,S,{uv:[g,2],color:[Q,3],bend:[i,1],warmth:[B,1]}),h=sE(E,G,J,!0),Y=new ek({depthPacking:tk,map:J.map,alphaTest:J.alphaTest,side:Bt});Y.onBeforeCompile=wk,h.customDepthMaterial=Y,sE(E,bi(e,a,{color:[k,3]}),sQ(15922687,{vertexColors:!0,roughness:.94})),sE(E,new $t(.026,.182,6.97,15).translate(0,3.426,0),sQ(5847077,{roughness:.91}),!0)}const Yh=4.42,jB=3.86;function lh(E){const A=Yh-NC*jB*E,t=4.64*A+.65*vt(2.3*A)+.32*Ut(9*E),I=.761+5.794*E+(.207-.103*E)*vt(t)+.034*Ut(A*9),C=(.5+.5*vt(t))**4,s=gQ(I,A)+.004+.045*Ut(3*A)-.137*C;return{a:A,y:I,r:s,gather:C}}function Zw(E){const A=[-1,-.945,-.884,-.86,-.71,-.55,-.39,-.21,0,.21,.39,.55,.71,.86,.884,.945,1],t=[],I=[],C=[],s=[],g=new uA(16764277),Q=new uA(12911649);for(let i=0;i<=624;i++){const B=i/624,{a:e,y:a,r:k,gather:J}=lh(B),r=(.105-.049*B)*(.977-.584*J),G=.718*Ut(4.59*e)+.42*vt(e*7.26)+.206*vt(e*19.68)+.534*J;for(let h=0;h<A.length;h++){const Y=A[h],n=Y*r,l=Math.abs(Y)>.87,m=r*(.231*Ut(3.77*Y+8*e)+.084*vt(9*Y-3.4*e)+(.124+.37*J)*Ut(Y*7.73+4.5*e)),p=n*vt(G)-m*Ut(G),M=k+n*Ut(G)-.31*p+.035*(1-Y*Y)+m*vt(G)+(Math.abs(Y)===.945?.006:0),R=QQ(e+.038*Y*vt(3.89*e),a+p,M);t.push(R.x,R.y,R.z),s.push(B*134,Y*.5+.5);const o=l?g:Q,w=.783+.144*vt(3.77*Y+8*e)+.148*Ut(11*e)+.081*Ut(7*Y);if(C.push(o.r*w,o.g*w,o.b*w),i&&h){const U=i*A.length+h;I.push(U-A.length-1,U-A.length,U,U-A.length-1,U,U-1)}}}const S=new lC({side:Bt,vertexColors:!0,roughness:.416,anisotropy:.69,sheen:.84,sheenColor:16745364,sheenRoughness:.45});S.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
      float rim=smoothstep(.426,.454,abs(vUv.y-.5));
      float nap=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.4);
      outgoingLight+=diffuseColor.rgb*(.034+.254*rim)
        +mix(vec3(.402,.048,.069),vec3(.81,.429,.121),rim)*nap;
      #include <opaque_fragment>`)},sE(E,bi(t,I,{color:[C,3],uv:[s,2]}),S,!0)}function Ww(E,A){const t=Di(1089),I=[],C=[],s=A(16765320,.14,!1,.049,3.615);for(let g=0;g<2;g++){const Q=B=>{const e=NC*(B*4.48+g*.491)+.72,a=.672+B*5.994+(.194-.128*B)*vt(4*e+.7*g+1.23*Ut(.83*e))+.045*Ut(9*e),k=gQ(a,e)+.026+.07*Ut(5*e+.4*g)+.037*vt(9*e);return QQ(e,a,k)},S=new tC(Array.from({length:269},(B,e)=>Q(e/268)));S.arcLengthDivisions=750,C.push(new UI(S,348,.0056,4,!1));const i=Math.round(S.getLength()/.164);for(let B=0;B<i;B++){const e=S.getPointAt((B+.76*t())/i),a=(.0117+.0165*t()**1.23)*(1.113-.036*e.y);e.y-=a*.72,I.push({p:e,r:a,color:B%4===0?16762233:16774105})}}for(let g=0;g<132;g++){const Q=NC*t(),S=.741+5.783*t()**1.31;I.push({p:QQ(Q,S,gQ(S,Q)*(.857+.131*t())),r:.012+.009*t(),color:16764810})}return sE(E,ts(C),sQ(2109473,{roughness:.794})),Zg(E,new xt(1,7,5),s,I),{light:I,material:s}}function yw(){const t=new Float32Array(131072),I=Di(628);for(let s=0;s<128;s++)for(let g=0;g<256;g++){const Q=g/256,S=s/128,i=S-.53-.105*Ut(NC*3*Q)-.011*I(),B=.047+.316*lA.smoothstep(S,.643,.771),e=.198*(1-lA.smoothstep(S,.225,.391)),a=B+e,k=Q*9%1-.5,J=(Math.abs(k)<.103&&Math.abs(i)<.037?1.49:0)+29*FB(-213*k*k-1938*i*i)+21*FB(-563*((Q-.787)**2+(S-.772)**2)),r=4*(g+s*256);t[r]=a+J,t[r+1]=.84*a+.78*J,t[r+2]=.61*a+.431*J,t[r+3]=1}const C=new iI(t,256,128,ZI,LI);return C.mapping=Vg,C.needsUpdate=!0,C}function uw(E){const A=Di(574),t=[],I=[],C=[],s=[],g=[],Q=sQ(15182675,{roughness:.261,metalness:.786,envMapIntensity:1.97}),S=new lC({roughness:.126,metalness:.64,clearcoat:.81,clearcoatRoughness:.091,envMap:yw(),envMapIntensity:.637}),i=[];for(let e=0;e<950&&i.length<87;e++){const a=NC*A(),k=.624+5.963*A()**1.36,J=i.length%6===1,r=(J?.109+.036*A():.051+.066*A()**1.73)*(1.042-k*.056),G=gQ(k,a)+r*.17-.074+.105*A(),h=QQ(a,k,G),Y=(Yh-a)/NC,n=(Y+Math.round(jB*(k-.761)/5.794-Y))/jB;if(n>=0&&n<=1&&Math.abs(lh(n).y-k)<r+.156-.067*n||i.some(o=>h.distanceTo(o.p)<r+o.r+.146))continue;i.push({p:h,r});const m=A()>.374?A()<.52?12321823:9568279:A()<.73?15114828:15978379;J?(I.push({p:h,r}),C.push({p:vE(h.x,h.y-.753*r,h.z),r:.202*r})):t.push({p:h,r,color:m}),s.push({p:vE(h.x,h.y+.987*r,h.z),r});const p=QQ(a,k+r+.078+.087*A(),G-.154),M=vE(h.x,h.y+1.062*r,h.z),R=new Ws(M,p);g.push(new UI(R,1,.0039,4,!1))}const B=(e,a)=>new IC(e.map(k=>new pA(...k)),a);Zg(E,new xt(1,18,12),S,t,!0),Zg(E,B([[.196,.872],[.192,1.081],[.132,1.119],[.04,1.12],[0,1.136]],8),Q,s),Zg(E,B([[.733,-.532],[.855,-.689],[.944,-.724],[.986,-.639],[.949,-.559],[.841,-.514],[.707,-.294],[.617,.032],[.588,.406],[.514,.677],[.369,.85],[.16,.944],[0,.944]],18),Q,I,!0),Zg(E,new xt(1,9,6),Q,C),sE(E,ts(g),Q)}function Kw(E,A){const t=new it;t.position.y=7.239,t.rotation.y=.249,E.add(t);const I=[],C=[],s=[],g=[],Q=sQ(14981943,{roughness:.23,metalness:.776,envMapIntensity:1.6,emissive:9123848,emissiveIntensity:.11}),S=A(16763761,.732,!1,.046,1.58);S.color.set(7417877),S.roughness=.265,S.metalness=.34,S.vertexColors=!0,S.onBeforeCompile=a=>{a.vertexShader=`varying vec3 glassPoint;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 glassPoint=position;`),a.fragmentShader=`varying vec3 glassPoint;
`+a.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      vec2 pG=glassPoint.xy;
      float radius=length(pG);
      vec2 grain=floor(1400.*pG);
      float mote=fract(52.982*fract(dot(grain,vec2(.06711056,.00583715))));
      float filaments=.089*sin(424.*radius+sin(79.*pG.x)+2.6*cos(37.*pG.y));
      totalEmissiveRadiance*=vColor.rgb*(.78+.16*mote+filaments+.61*exp(-radius*5.));
      totalEmissiveRadiance+=vec3(.072,.03,.018)*pow(mote,4.);`)};const i=(a,k)=>{const J=EQ*.5+EQ*a/5,r=a%2?.215:.539;return vE(r*vt(J),r*Ut(J),k*(a%2?.056:.021))};for(let a=0;a<10;a++){for(const J of[-1,1]){const r=i(a,J),G=i(a+1,J),h=I.length/3;I.push(0,0,J*.171,...r.toArray(),...G.toArray());const Y=a%2?.89:.36;if(C.push(1.56,1.387,1.12,Y,Y*.694,Y*.337,Y,Y*.664,Y*.378),J>0){const n=vE(0,0,.174);g.push(new UI(new Ws(n,r),1,a%2?.0034:.0057,7,!1));const l=(o,w)=>n.clone().lerp(o,w).add(vE(0,0,.003));g.push(new UI(new Ws(l(r,.925),l(G,.925)),1,.00266,6,!1));const m=l(r,.232),p=l(G,.232);g.push(new UI(new $g(m,l(r.clone().lerp(G,.5),.538),p),14,.0035,6,!1));const M=a%2?G:r,R=a%2?r:G;for(const o of[.52,.682]){const w=l(M,o);g.push(new UI(new $g(w,l(M.clone().lerp(R,.13),o-.012),l(M.clone().lerp(R,.317),o+.12)),8,.003,6,!1))}s.push(h,h+1,h+2)}else s.push(h,h+2,h+1);g.push(new UI(new Ws(r,G),1,.013,6,!1))}const k=I.length/3;for(const J of[i(a,1),i(a,-1),i(a+1,-1),i(a+1,1)])I.push(...J.toArray()),C.push(.47,.31,.114);s.push(k,k+1,k+2,k,k+2,k+3),g.push(new UI(new Ws(i(a,-1),i(a,1)),1,.013,6,!1))}sE(t,bi(I,s,{color:[C,3]}),S);const B=new IC([[.067,-.545],[.065,-.427],[.048,-.391],[.035,-.382],[.028,-.204],[.053,-.181]].map(a=>new pA(...a)),16);g.push(B);for(const[a,k]of[[.052,.166],[.043,.17],[.023,.177]])g.push(new Mt(a,.0031,8,48).translate(0,0,k));for(let a=0;a<15;a++)g.push(new xt(a%3===0?.0091:.0057,12,6).translate(.066*Ut(a*NC/15),.066*vt(a*NC/15),.157));const e=A(16772026,.711,!1,.156,3.42);sE(t,new xI(.019,1).translate(0,0,.178),e),sE(t,ts(g),Q)}function Nw(E,A,t,I,C){const s=new it;s.position.set(A,t,I),E.add(s);const{light:g,material:Q}=Ww(s,C);Uw(s,g,Q),Zw(s),uw(s),Kw(s,C)}const{PI:AI,sin:jt,cos:eI,abs:Bi}=Math,ia=(...E)=>new v(...E),wE=(E,A={})=>new Xt({color:E,metalness:.64,roughness:.39,...A});function XC(E,A,t,I=0,C=0,s=0){const g=new PA(A,t);return g.position.set(I,C,s),g.receiveShadow=!0,E.add(g),g}function dw(){const E=[[.104,-.085],[.165,-.09],[.218,-.114],[.299,-.128],[.377,-.156],[.421,-.197],[.442,-.249],[.451,-.298],[.469,-.311],[.469,-.326],[.454,-.341],[.463,-.388],[.471,-.462],[.483,-.565],[.501,-.674],[.519,-.776],[.546,-.888],[.58,-.976],[.628,-1.063],[.695,-1.144],[.772,-1.216],[.847,-1.256],[.873,-1.267],[.876,-1.29],[.859,-1.309],[.861,-1.341],[.884,-1.367],[.901,-1.383],[.897,-1.403],[.869,-1.421],[.815,-1.426],[.781,-1.413]],A=[[.742,-1.366],[.696,-1.279],[.642,-1.21],[.568,-1.117],[.493,-1.002],[.439,-.834],[.399,-.619],[.373,-.409],[.349,-.312],[.286,-.245],[.167,-.202],[0,-.182]],t=new IC([...E,...A].reverse().map(k=>new pA(...k)),88),I=t.attributes.position,C=t.attributes.uv,s=t.attributes.normal,g=[];for(let k=0;k<I.count;k++){const J=-I.getY(k),r=I.getX(k),G=I.getZ(k),h=C.getX(k),n=r*s.getX(k)+G*s.getZ(k)<0?.171:1,l=.0024*jt(34*AI*h+J*.91)*eI(J*36)+.0011*jt(92*AI*h-J*19);I.setXYZ(k,r*(1+l),-J,G*(1+l)),C.setXY(k,h,J/1.433),g.push(n,n,n)}t.setAttribute("color",new LA(g,3));const Q=512,S=256,i=new Uint8ClampedArray(Q*S*4);let B=78216;for(let k=0;k<S;k++)for(let J=0;J<Q;J++){const r=J/Q,G=k/S,h=2*AI*r,Y=(w,U)=>fA(w*eI(h)+.723*U*G,w*jt(h)-.69*U*G),n=Y(3,6)+.54*Y(7,16)+.28*Y(16,41),l=Y(12,4),m=(B=Math.imul(B,1664525)+1013904223>>>0)/4294967296,p=lA.smoothstep(n+.32*l+.34*m,.68,1.39),M=.17*Math.exp(-((G-.302)**2)*969)+.115*Math.exp(-((G-.751)**2)*424),R=.818+.153*m+.081*n+.048*l+.039*jt(252*G+.74*l)-M,o=(k*Q+J)*4;i[o]=Math.min(255,R*(222-148*p)),i[o+1]=R*(122+11*p),i[o+2]=R*(54+55*p),i[o+3]=255}const e=new iI(new Uint8Array(i.buffer),Q,S);e.wrapS=RI,e.colorSpace=_t,e.magFilter=Vt,e.minFilter=CI,e.generateMipmaps=!0,e.needsUpdate=!0;const a=wE(16772307,{map:e,bumpMap:e,bumpScale:.003,roughness:.38,metalness:.56,vertexColors:!0,emissiveMap:e});return{lathe:t,bronze:a}}function Lw(E){const A=new it;A.position.y=4.55,E.add(A);const{lathe:t,bronze:I}=dw(),C=XC(A,t,I),{oak:s,brass:g,blue:Q,iron:S,red:i,box:B,rod:e,add:a,curve:k,lump:J,finish:r}=iE(A,962);g.color.setHex(16761952),g.metalness=.55,g.roughness=.282,g.emissive.setHex(5709571),g.emissiveIntensity=.419,B(s,1.176,.199,.284,0,.063,0,.026);for(const l of[-1,1])B(S,.077,.248,.318,.417*l,.052,0,.01),e(g,[.417*l,.068,.153],[.417*l,.068,.177],.036),a(new Mt(.089,.027,7,22),S,.131*l,-.056,0,0,.492*l),e(S,[.285*l,-.051,.077],[.234*l,-.143,.061],.026);const G=(l,m,p,M)=>a(new Mt(m,M,6,74),l,0,-p,0,AI/2);for(const[l,m,p]of[[.433,.239,.013],[.469,.317,.015],[.469,.382,.008],[.474,.462,.014],[.559,.912,.009],[.581,.975,.015],[.604,1.014,.008],[.71,1.153,.014],[.752,1.198,.01],[.874,1.276,.014],[.866,1.327,.008],[.898,1.394,.015]])G(g,l,m,p);for(const l of[-1,1]){const m=[];for(let p=0;p<=96;p++){const M=2*AI*p/96,R=1.081+l*.047*eI(12*M),o=.654+(R-1.081)*.834;m.push([o*jt(M),-R,o*eI(M)])}k(g,m,.008,144,5)}for(let l=0;l<24;l++){const m=AI*l/12;J(g,.469*jt(m),-.416,.469*eI(m),.017,.018,.017),J(g,.652*jt(m),-1.081,.652*eI(m),.016,.017,.016)}for(const l of[-1,1]){const m=new $t(.189,.176,.041,40);m.rotateX(AI/2-.187*l),a(m,Q,0,-.699,.513*l),a(new Mt(.172,.013,7,42),g,0,-.699,.536*l,-.187*l);const p=new cE;for(let M=0;M<16;M++){const R=M*AI/8,o=M%2?.048:M%4?.113:.156;M?p.lineTo(o*jt(R),o*eI(R)):p.moveTo(0,o)}p.closePath(),a(new QE(p,{depth:.012,bevelSize:.004,bevelThickness:.003,bevelSegments:1}),g,0,-.697,.539*l,-.187,l<0?AI:0),J(i,0,-.696,.563*l,.034,.034,.021);for(let M=0;M<2;M++){const R=l*(.227+M*.067);k(g,[[R*.83,-.521,.423-M*.041],[R*1.042,-.725,.455-M*.043],[R*.94,-.886,.514-M*.048]],.009);for(let o=0;o<3;o++)J(g,R,-.592-o*.072,.448+.009*o-M*.043,.017,.023,.016)}}r();const h=new it;A.add(h),h.position.y=-.172;const Y=wE(5651241,{roughness:.36,metalness:.54});XC(h,new $t(.041,.031,1.224,14),Y,0,-.608),XC(h,new xt(.134,18,12),Y,0,-1.218);const n=wE(11766356);return XC(h,new $t(.049,.032,.12,14),n,0,-1.357),XC(h,new xt(.042,12,8),n,0,-1.413),{pivot:A,bell:C,bronze:I,tongue:h}}function Dw(E){const A=iE(E,726),{box:t,rod:I,add:C,lump:s,snowCap:g,scroll:Q,curve:S,sprig:i,bow:B,star:e,rnd:a,finish:k,stone:J,trim:r,oak:G,timber:h,brass:Y,blue:n,iron:l,snow:m,red:p}=A;G.color.setHex(11564870),h.color.setHex(7685945),Y.color.setHex(16759908),Y.metalness=.492;const M=XC(E,new oC(4.807,1.34,3.83),new Xt({color:7497564,roughness:.92}),0,-.431,0);for(let o=0;o<3;o++){const w=o%2?6:7;for(let U=0;U<w;U++){const b=((U+.5)/w-.5)*4.91;t(J,4.9/w,.26,.266,b,.155-o*.259,1.892,.03,0,0,.8+.38*a()),o===0&&g(b,.287,1.827,.386,.116,.227,8)}}t(m,4.86,.138,3.993,0,.258,0,.063);for(const o of[-1,1]){const w=1.689*o;for(const U of[-1,1]){const b=1.452*U;t(J,.851,.651,.799,w,.51,b,.032),t(r,.879,.155,.822,w,.864,b,.017),t(h,.436,4.324,.432,w,2.957,b,.022),t(G,.32,3.678,.054,w,2.922,b+U*.208,.009,0,0,.794);for(const Z of[1.004,1.359,3.96,4.504,4.789]){t(n,.512,Z<1.1?.187:.101,.523,w,Z,b,.014);for(const K of[-.156,.156])s(Y,w+K,Z,b+.261,.022,.022,.019)}if(t(h,.611,.221,.686,w,4.919,b,.017),t(G,.739,.103,.775,w,5.065,b,.012),t(G,.179,1.318,.242,w-.419*o,4.462,b,.014,0,o*.719),t(G,.184,1.263,.219,w,4.482,b-.387*U,.015,AI/2,-U*.684),I(l,[w,4.42,b],[w,4.42,b+.261],.043),g(w,.934,b+.232*U,.431,.076,.197,9),U===1){const Z=b+.174;S(l,[[w,3.947,Z],[o*1.309,4.266,Z],[o*.997,4.745,Z]],.023),Q(Y,1.344*o,4.531,Z,.18,-AI/2,-o,.021),e(Y,w,4.253,b+.262,.114);for(let K=0;K<32;K++){const F=K/31,L=w+.087*jt(F*11+o);i(L,3.13+F*.91,b+.225,-AI/2+jt(K*.845)*.911,.164+.135*a()),K%4===0&&s(p,L+.043,3.167+.92*F,b+.324,.037,.037,.036)}B(w,3.887,b+.412,.222,o*.239)}}t(h,3.927,.262,.412,w,4.931,0,.014,AI/2),t(h,4.214,.258,.326,0,4.808,1.455*o,.016),t(G,4.519,.243,.326,0,5.015,1.809*o,.024),t(n,4.571,.067,.35,0,4.929,1.846*o,.009),t(Y,4.594,.022,.37,0,4.959,1.855*o,.007);for(let U=-8;U<=8;U++){const b=U*.243,Z=new cE;Z.moveTo(-.117,.105),Z.lineTo(.117,.105),Z.lineTo(.117,-.017),Z.quadraticCurveTo(.063,-.041,0,-.145),Z.quadraticCurveTo(-.063,-.041,-.117,-.017),Z.closePath();const K=new ZB;K.moveTo(0,.07),K.lineTo(.049,.007),K.lineTo(0,-.061),K.lineTo(-.049,.007),K.closePath(),Z.holes.push(K),C(new QE(Z,{depth:.046,bevelEnabled:!1,curveSegments:3}),G,b,5.003,1.983*o),s(Y,b,5.078,2.038*o,.013,.015,.009)}t(l,.278,.267,.279,0,4.653,1.404*o,.024),I(Y,[0,4.55,1.538*o],[0,4.55,1.611*o],.109),I(l,[0,4.55,1.606*o],[0,4.55,1.658*o],.054),C(new Mt(.091,.011,6,27),Y,0,4.55,1.617*o),t(h,.164,.197,2.93,w,1.946,0,.015);for(let U=-4;U<=4;U++)t(G,.091,.931,.11,w,1.439,U*.266,.009);t(h,.157,.113,2.887,w,1.063,0,.009),t(m,.194,.087,2.867,w,2.086,0,.036)}I(l,[0,4.55,-1.57],[0,4.55,1.57],.061);const R=wE(13411694,{metalness:0,roughness:.97,map:G.map});C(new Mt(.577,.047,8,48),G,0,4.55,-.576);for(let o=0;o<6;o++){const w=AI*o/3;I(l,[0,4.55,-.576],[.583*eI(w),4.55+.56*jt(w),-.576],.024)}for(const o of[-1,1])S(R,[[-.469,4.944,-.607],[-1.327,4.337,-.63],[-1.423,3.582,-.616],[-1.428+o*.019,2.64,-.738+o*.013],[-1.483+o*.071,1.771,-1.185],[-1.51,1.633,-1.343]],.019);for(let o=0;o<5;o++)C(new Mt(.281,.018,6,18),R,-1.689,1.584+.039*o,-1.452,AI/2);for(let o=0;o<17;o++){const w=(o-8)*.239;i(w,5.188,2.193,-AI*.5+.968*jt(o),.112+.083*a()),o%2===0&&s(p,w,5.124,2.282,.027,.027,.027)}return k(),{base:M,opening:E.children.find(o=>o.material===h)}}function Fw(E){const{add:A,box:t,rod:I,lump:C,star:s,curve:g,rnd:Q,finish:S,blue:i,iron:B,brass:e,oak:a,snow:k,timber:J}=iE(E,386),r=wE(6440241,{roughness:.91,metalness:0}),G=XC(E,new _E(3.053,3.198,4),r,0,6.949);G.rotation.y=AI/4;const h=wE(12243674,{roughness:.246,metalness:.12}),Y=5.321,n=8.74,l=R=>2.404*(1-R)+.126*R-.182*jt(R*AI),m=R=>Y+(n-Y)*R,p=(R,o,w,U)=>[o*eI(R)+U*jt(R),w,U*eI(R)-o*jt(R)];for(let R=0;R<4;R++){const o=R*AI/2;for(let Z=0;Z<16;Z++){const K=Z/16,F=l(K),L=Math.max(2,Math.ceil(2*F/.244));for(let V=0;V<L;V++){const O=V/L*2-1,x=(V+1)/L*2-1,j=Q()*.031,W=K+.068,c=new oC(1,1,1),u=c.attributes.position;for(let q=0;q<u.count;q++){const N=u.getY(q)>0,y=N?W:K,d=u.getX(q)>0?x-.002:O+.002,f=l(y)+(N?-.023:.032)+u.getZ(q)*.069;u.setXYZ(q,d*l(y),m(y)-(N?0:j),f)}c.computeVertexNormals(),A(c,V%4?a:J,0,0,0,0,o,0,.513+.42*Q())}}const w=new qt(1,1,40,27),U=w.attributes.position;for(let Z=0;Z<U.count;Z++){const K=2*U.getX(Z),F=U.getY(Z)+.5,L=.071*jt(8*K+4*R)+.039*eI(14*K)+.018*jt(39*K+R),O=(.046+.039*(1+jt(3.5*K-R))+.106*Math.exp(-((K-(R%2?.33:-.42))**2)*19)+L)*(1-F)+F,j=(.129+.068*eI(8*K+F*5)+.026*jt(F*18+14*K)+.015*eI(33*K-F*22))*lA.smoothstep(F,0,.116)*(1-F**3)*(.954-.799*Bi(K)**5);U.setXYZ(Z,K*l(O),m(O)+.047+j,l(O)+.024+j)}w.computeVertexNormals(),A(w,k,0,0,0,0,o);const b=[];for(let Z=0;Z<=16;Z++){const K=Z/16,F=l(K);b.push(p(o,F,m(K)+.051,F))}g(i,b,.064,25,8),g(k,b.map(([Z,K,F])=>[Z,K+.076,F]),.062,25,8);for(const[Z,K,F,L]of[[J,5.264,2.129,.197],[i,5.32,2.251,.104],[e,5.264,2.269,.027]])t(Z,F*2,L,.129,...p(o,0,K,F),.012,o);for(let Z=-7;Z<=7;Z++){const K=Z*.286;t(J,.106,.142,.524,...p(o,K,5.178,2.029),.006,o),C(e,...p(o,K,5.176,2.304),.023,.023,.023)}for(let Z=0;Z<17;Z++){const K=(Q()-.5)*4.49;C(k,...p(o,K,5.404,2.338),.086+.194*Q(),.049+.065*Q(),.123);const F=.068+.388*Q()**2;I(h,p(o,K,5.389,2.367),p(o,K+.017,5.389-F,2.361),.013+F*.066,.001)}}const M=XC(E,new $t(.155,.314,.472,8),wE(4615781,{metalness:.51}),0,8.756);for(const[R,o]of[[.296,8.567],[.249,8.784],[.184,8.979]])A(new Mt(R,.024,6,32),e,0,o,0,AI/2);return I(B,[0,8.878,0],[0,10.172,0],.054,.027),C(e,0,9.122,0,.161,.181,.161),I(B,[-.568,9.482,0],[.578,9.482,0],.03),A(new _E(.148,.309,4).rotateZ(-AI/2),e,.598,9.482,0),t(e,.31,.249,.051,-.432,9.482,0,.013),s(e,0,9.971,.052,.27),S(),{roof:G,cap:M}}function jw(E,A){let t=27741;const I=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,C=[],s=new uA,g=new uA(15331324),Q=new uA(6576980),S=new xI(1,4);S.deleteAttribute("uv"),S.deleteAttribute("normal");const i=Li(S);S.dispose();const B=ia(),e=lA.smoothstep;for(let k=0;k<37;k++){const J=k%2?-1:1,r=J*(3.72+3.39*I()),G=2.36+10.17*I(),h=E.localToWorld(ia(r,0,G)),Y=A(h.x,h.z)-E.position.y,n=.549+I()**1.4*1.41,l=.691+I()*1.36,m=.177+.95*I(),p=.269+.258*I(),M=I()*1.471;if(J>0)continue;const R=i.clone(),o=R.attributes.position,w=[],U=[];for(let b=0;b<o.count;b++){const Z=o.getX(b),K=o.getY(b),F=o.getZ(b),L=Z*eI(M)-F*jt(M),V=F*eI(M)+Z*jt(M),O=fA(1.56*Z+1.42*K+r,3.31*F+G),x=.347*O+.144*fA(8*K-G+2*Z,5*F+r)+.037*fA(14*K+Z,6*F),j=(Bi(Z)**4.8+Bi(K)**4.8+Bi(F)**4.8)**(-1/4.8),W=K*j-.27*L+.144*V+.068*O,c=.071*jt(W*10.4+G)+.053*eI(W*6.8+r),u=r+n*(L*j*(1+c)+.19*K+x*.293),q=G+l*(V*j*(1+c)-.276*K+x*.267);B.set(u,0,q).applyMatrix4(E.matrixWorld);const N=A(B.x,B.z)-E.position.y,y=.629*m+.128*n,d=.61*L*p-.313*V+.061*Z*K,f=Y+y+d+.473*x,P=e(Y-N,.451,1.867),_=N+(.39+y)*(1-P)-.174*P,IA=Math.min(f,_)-(.849+.46*y)*(1-K*j);o.setXYZ(b,u,IA,q),U.push(.39*K+.21*x+.074*Z-.08*F)}R.computeVertexNormals();for(let b=0;b<o.count;b++){const Z=o.getX(b),K=o.getY(b),F=o.getZ(b),L=fA(Z*.87+F*.53,K*3.1-.53*Z+.42*F),V=e(U[b]+.69*R.attributes.normal.getY(b)+.142*L,.484,.721);s.copy(Q).multiplyScalar(.85+.172*jt(r)+.22*L).lerp(g,V),s.multiplyScalar(.826+.125*U[b]+.089*L),w.push(s.r,s.g,s.b)}R.setAttribute("color",new LA(w,3)),C.push(R)}const a=XC(E,ts(C),nk());a.castShadow=!0,i.dispose(),C.forEach(k=>k.dispose())}function xw(E,A,t,I){const C=lA.smoothstep,s=166,g=16,Q=new qt(1,1,g,s),S=Q.attributes.position;let i=1;for(let B=0;B<=s;B++){const e=B/s,a=e*I,k=E.getPointAt(a),J=E.getTangentAt(a),r=A(k.x,k.z)+.139;for(;i<t.length-1&&a>t[i].t;)i++;const G=t[i-1],h=t[i],Y=R=>lA.lerp(G[R],h[R],C(a,G.t,h.t)),n=.351+.124*Y("edge"),l=.697-.096*e+.068*Y("edge"),m=1.336+.334*Y("width")+.066*jt(23*e),p=.038+.081*Y("depth"),M=C(e,0,.083)*(1-C(e,.814,1));for(let R=0;R<=g;R++){const o=lA.lerp(n,m,R/g),w=k.x+o*J.z,U=k.z-o*J.x,b=A(w,U),Z=fA(w*3.74,U*3.31),K=C(o+.018*Z,l,m-.041),F=C(o,n,l)*(1-K),L=r+p+.029*Z-.215*Math.max(0,o-l),V=b-.118,O=V+M*F*lA.clamp(L-V,.149,.729);S.setXYZ(B*(g+1)+R,w,O,U)}}return Q.computeVertexNormals(),Q}function Tw(E,A,t){const{box:I,rod:C,lump:s,curve:g,add:Q,stone:S,iron:i,timber:B,snow:e,brass:a,rnd:k,finish:J}=iE(E,864,!0),r=new Xt({color:14527592,emissive:16759657,emissiveIntensity:1.41}),G=wE(9991250,{metalness:0,roughness:.89}),h=m=>{const p=A.getPointAt(m),M=A.getTangentAt(m);return{t:m,x:p.x,z:p.z,y:t(p.x,p.z),angle:Math.atan2(M.x,M.z)}},Y=[h(0)];for(let m=1;m<=173;m++){const p=h(.288*m/173),M=Y[Y.length-1];(Math.hypot(p.x-M.x,p.z-M.z)>.346||M.y-p.y>.173)&&Y.push(p)}const n=[{t:0,edge:.46,width:.21,depth:.32}];let l;Y.forEach(({x:m,y:p,z:M,angle:R},o)=>{const w=1.488-.205*o/Y.length+.042*k(),U=.613*w,b=m+U*eI(R),Z=M-U*jt(R),K=t(b,Z),F=Math.max(.682,p-K+.683),L=p+.154;if(I(S,w,F,.477,m,L-.5*F,M,.017,R,0,.683+k()*.344),I(e,w+.036,.064,.389,m,L+.017,M,.026,R),o%3===1)if(o+3<Y.length)n.push({t:Y[o].t,edge:k(),width:k(),depth:k()});else{const O=Y[Y.length-1].t+.013;n.push({t:O,edge:.26,width:.48,depth:.28}),Q(xw(A,t,n,O),e)}if(o%6!==0&&o<Y.length-1)return;const V=L+.83;if(C(B,[b,K-.337,Z],[b,V+.038,Z],.076,.058),C(i,[b,V-.155,Z],[b,V-.092,Z],.074),l){const O=[(l[0]+b)/2,(l[1]+V)*.5-.215,(l[2]+Z)/2];g(G,[l,O,[b,V-.121,Z]],.023,8,5)}if(l=[b,V-.121,Z],o%18!==0){s(e,b,V,Z,.098,.06,.093);return}I(a,.249,.061,.25,b,V,Z,.009,R),I(r,.172,.276,.176,b,V+.164,Z,.011,R),I(i,.261,.055,.261,b,V+.321,Z,.012,R),s(e,b,V+.359,Z,.166,.071,.165)}),J()}function Vw(E,A){const t=new it;t.position.copy(dI),t.position.y=A(dI.x,dI.z),t.rotation.y=Math.atan2(2.8-dI.x,-9.7-dI.z),E.add(t);const{base:I,opening:C}=Dw(t),{roof:s,cap:g}=Fw(t),{pivot:Q,bell:S,bronze:i,tongue:B}=Lw(t);jw(t,A);const e=new v(0,0,1.9).applyAxisAngle(new v(0,1,0),t.rotation.y).add(t.position);e.y=0;const a=new tC([e,new v(-24,0,-89),new v(-27.4,0,-80),new v(-23,0,-68),new v(-19,0,-60),new v(-14.3,0,-49.2)]),k=new qt(1,1,6,96),J=k.attributes.position,r=[],G=new uA(10333893);for(let l=0;l<J.count;l++){const m=2*J.getX(l),p=J.getY(l)+.5,M=a.getPointAt(p),R=a.getTangentAt(p),o=M.x+R.z*m*.95,w=M.z-R.x*m*.95;J.setXYZ(l,o,A(o,w)+.065,w),r.push(G.r,G.g,G.b,.23*(1-m*m)*(1-lA.smoothstep(p,.91,1)))}k.setAttribute("color",new LA(r,4)),k.computeVertexNormals(),E.add(new PA(k,new Xt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Bt}))),Tw(E,a,A);const h=new mt,Y=new za(new v(.2,3.05,-28),new v(-3,5.8,-44),new v(1,10.5,-62),t.position.clone().add(new v(0,4,0))),n=new YC(new Ni(1),new dC({color:16768926,toneMapped:!1}),40);return n.frustumCulled=!1,E.add(n),{bell:S,targets:[C,I,s,g,S],update(l,m,p,M){if(n.visible=!M&&p>=0&&p<4.6,n.visible){for(let R=0;R<n.count;R++){const o=lA.clamp((p-R*.034)/3.15,0,1);Y.getPoint(o,h.position);const w=Math.sin(Math.PI*o);h.position.x+=w*.29*Math.sin(R*2.6+l*2),h.position.y+=w*.21*Math.cos(R*1.9+l*2),h.scale.setScalar(w*(.034+.028*(1+Math.sin(R*1.1)))),h.scale.y*=1.7,h.updateMatrix(),n.setMatrixAt(R,h.matrix)}n.instanceMatrix.needsUpdate=!0}i.emissive.setRGB(.167*m,.092*m,.029*m),B.rotation.z=M||p<0?0:-.41*Math.exp(-p*1.08)*Math.sin(p*7-.47)*Math.min(1,p*21),Q.rotation.z=M||p<0?0:.52*Math.exp(-p*1.15)*Math.sin(p*7)}}}const Mh={starAmber:16765562},Sa={"snow-night":{nightTop:725030,nightHorizon:2376304,ridgeNear:2901081,moonTint:9354751,hemiSky:7641817,hemiGround:6840720},"aurora-pine":{nightTop:464932,nightHorizon:3500915,ridgeNear:1919565,moonTint:10939615,hemiSky:9099727,hemiGround:6123138},"rose-dusk":{nightTop:1708331,nightHorizon:8149114,ridgeNear:4666711,moonTint:15779048,hemiSky:13214934,hemiGround:8217983}};function wh(E){return Sa[E]||Sa["snow-night"]}function qw(E,A={}){return new Xt({color:E,roughness:.95,metalness:0,flatShading:!0,...A})}function fw(){const E=[new v(-2,0,9),new v(-4.8,0,1.2),new v(-5.7,0,-5),new v(-1.4,0,-10.3),new v(6.3,0,-15.7),new v(4.9,0,-20.5),new v(.2,0,-22.8)],A=new tC(E,!1,"catmullrom",.4),t=A.getSpacedPoints(120),I=A.getLength();return{curve:A,samples:t,length:I}}function Ow(E,A){const t=[{x:-9,z:2,r:7,h:.9},{x:8,z:-3,r:8,h:1.1},{x:-7,z:-10,r:6,h:.7},{x:10,z:8,r:9,h:.8},{x:3,z:14,r:7,h:.6}],I=E.samples.slice(0,-1).map((s,g)=>{const Q=E.samples[g+1],S=Q.x-s.x,i=Q.z-s.z;return{x:s.x,z:s.z,dx:S,dz:i,inv:1/(S*S+i*i)}});E.distance=(s,g)=>{if(s<-11||s>12||g>15||g<-28)return 9;let Q=81;for(const S of I){const i=s-S.x,B=g-S.z;if(Math.abs(i)>6||Math.abs(B)>6)continue;const e=Math.min(1,Math.max(0,(i*S.dx+B*S.dz)*S.inv)),a=(i-e*S.dx)**2+(B-e*S.dz)**2;a<Q&&(Q=a)}return Math.sqrt(Q)};const C=Ds.map(([s,g,Q,S],i)=>{const B=s+Ps,e=g+_s,a=Math.cos(Q),k=Math.sin(Q),J=(2.22+.65*(i%2))*S,r=ta(B+J*k,e+J*a);return{x:B,z:e,c:a,s:k,depth:J,width:(2.7+.13*(i%3))*S,y:r}});return function(g,Q){if(Q<-31){let p=ta(g,Q);if(Q>-48&&g>-5&&g<4){const R=lA.smoothstep,o=R(-Q,32,34)*(1-R(-Q,44,48))*R(g,-5,-3)*(1-R(g,2,4)),w=fA(g*.73,Q*.89),U=fA(g*1.88,Q*1.19),b=ci(g,Q)+.119*w+.069*U,Z=R(b,.41,.92),K=Z*(1-R(b,1.12,1.71));p+=o*(Z*(.1+.122*w+.036*U)+.136*K-.044*(1-Z))}for(const R of C){const o=g-R.x,w=Q-R.z;if(o*o+w*w>90)continue;const U=o*R.c-w*R.s,b=o*R.s+w*R.c,Z=Math.hypot(Math.max(0,Math.abs(U)-R.width),Math.max(0,Math.abs(b)-R.depth));if(Z>3.5)continue;const K=1-lA.smoothstep(Z,0,3.5),F=fA(g*.76,Q*.66),L=lA.smoothstep(Math.abs(U),.63,2)*(.07+.09*F);p=lA.lerp(p,R.y+L,K)}const M=ph(g,Q);if(M<1.53){const R=1-lA.smoothstep(M,.333,.85),o=1-lA.smoothstep(M,.84,1.51);p+=o*(.066+.028*fA(g*2,Q*3))-.11*R;const w=C[0],U=g-w.x,b=Q-w.z,Z=(U*w.s+b*w.c)/Ds[0][3];if(Z>4.22&&Z<5.96){const K=(U*w.c-b*w.s)/Ds[0][3],F=lA.smoothstep(Z,4.22,4.481)*(1-lA.smoothstep(Z,4.49,5.96)),L=1-lA.smoothstep(Math.abs(K-.116),.541,1.206);p+=L*F*(.117+.053*K+.021*fA(3.7*g,Q*4))}}return p}let S=0;for(const p of t){const M=g-p.x,R=Q-p.z,o=(M*M+R*R)/(p.r*p.r);o<1&&(S+=p.h*(1-o)*(1-o))}const i=fA(.35*g,.43*Q),B=fA(g*.64,Q*.8),e=fA(g*1.91,Q*1.4),a=fA(3.34*g,3.91*Q),k=E.distance(g,Q)+.21*i+.11*e,J=lA.smoothstep(k,.8,2.91),r=lA.smoothstep(k,.71,1.58),G=lA.smoothstep(Q,-25,-20),h=Math.max(0,1-((g-A.x)/1.1)**2-((Q-A.z)/1.5)**2),Y=fA(g*1.35-Q*.59,g*1.13+Q*3.25+i),n=.032*Y+.013*fA(g*3.22,Q*5.2+Y),l=lA.smoothstep(k,.46,1.27),m=G*(.011*e+.007*a+n*l+r*(.136+.08*i+.058*B+.042*e+.014*a)+.12*r*(1-J)*(.76+i+.51*B)+.19*i*J);return S*J+.13*h*h+m}}function vw(E,A,t="snow-night"){const I=wh(t),C={lanterns:[],theme:I},s=fw();C.path=s,s.villageTrails=Mw;const g=s.curve.getPointAt(.324),Q=s.curve.getTangentAt(.324);g.addScaledVector(new v(-Q.z,0,Q.x),1.28);const S=Ow(s,g);C.playSnow=g,C.heightAt=S;for(const[l,m,p,M]of[[.072,-1.76,.74,.46],[.44,1.92,.68,.34],[.77,-1.85,.7,.38]]){const R=s.curve.getPointAt(l),o=s.curve.getTangentAt(l);R.addScaledVector(new v(-o.z,0,o.x),m),R.y=S(R.x,R.z);const w=$w(E,R,p,M);C.lanterns.push(w)}const i=240,B=new qt(2,2,i,i);B.rotateX(-Math.PI/2);const e=B.attributes.position,a=new Float32Array(e.count*3),k=new uA(16775144),J=new uA(14275527),r=new Float32Array(e.count),G=new uA;for(let l=0;l<e.count;l++){const m=e.getX(l),p=e.getZ(l),M=m*16+m**7*124,R=-9+p*30+p**7*109;let o=S(M,R),w=Hw(M,R);for(const{group:j}of C.lanterns){const W=((M-j.position.x)**2+(R-j.position.z)**2)/j.scale.x**2;if(W>.38)continue;const c=Math.exp(-W*18);o+=c*(.021+.012*fA(M*9,R*8)),w*=1-.86*Math.exp(-W*21)}const U=M-(Ps+Ks.x),b=R-(_s+Ks.z);if(Math.abs(U)<2.57&&Math.abs(b)<2.57){const j=Math.hypot(U,b*1.042),W=fA(M*2.09,R*1.67)+.4*fA(M*4.41,R*3.45),c=Math.atan2(b,U),u=.126*W+.096*Math.sin(8*c)+.047*Math.cos(15*c),q=1-lA.smoothstep(j-u,.81,2.31),N=1-lA.smoothstep(j-.59*u,1.17,2.29);w*=1-.913*q,o+=N*(.111+.083*W)+.034*u*N}e.setXYZ(l,M,o,R);const Z=s.distance(M,R)+fA(M*1.6,R*1.6)*.13,K=lA.smoothstep(R,-27,-22),F=ci(M,R)+.12*fA(.74*M,R*1.1);r[l]=Math.min(4,Z+(1-K)*2.5,F*1.21,ph(M,R)*1.49);const L=1-lA.smoothstep(r[l],.47,1.16),V=lA.smoothstep(-R,32,35)*(1-lA.smoothstep(-R,43,48)),O=fA(.98*M,.71*R)*.059+fA(2.8*M,2.9*R)*.022,x=fA(M*.12,R*.15);G.copy(k).lerp(J,L*(.74+.21*x)),G.multiplyScalar(w*(.95+.09*x+O-(.08+.107*V)*L)).toArray(a,l*3)}B.setAttribute("color",new $A(a,3)),B.setAttribute("trail",new $A(r,1)),B.computeVertexNormals();const h=new uA(3753557),Y=B.attributes.normal;for(let l=0;l<e.count;l++){const m=e.getX(l),p=e.getY(l),M=e.getZ(l);if(M>-66)continue;const R=fA(m*.46,M*.51)*.14+fA(p*2.4,M*.24)*.11,o=1-lA.smoothstep(Y.getY(l)+R,.48,.91);G.fromArray(a,l*3).lerp(h,o*.91).toArray(a,l*3)}const n=new PA(B,new Xt({vertexColors:!0,roughness:1,metalness:0}));return uM(n.material,C.lanterns,s),n.receiveShadow=!0,E.add(n),C.ground=n,C.crossing=pw(E,C),C.starPatch=new mt,C.wishBounce=new CE(16760440,0,3.6,2),E.add(C.wishBounce),C.starPatch.visible=!1,E.add(C.starPatch),KM(E,C,I),_w(E,C,A,S,s),Ap(E,C,S),RM(E,S),C.belfry=Vw(E,S),C.snow=NM(E,A),C.sparkle=tp(E,A,S),C.shootingStar=zw(E),C}function zw(E){const A=new vA,t=new Float32Array(6);A.setAttribute("position",new $A(t,3));const I=new qs({color:16774358,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),C=new fa(A,I);C.frustumCulled=!1,E.add(C);const s=new ni(new _g({map:iQ("#ffffff","#ffd98a00"),transparent:!0,opacity:0,depthWrite:!1,fog:!1,blending:AC}));s.scale.setScalar(2.4),s.frustumCulled=!1,E.add(s);let g=!1,Q=0;const S=new v,i=new v;return{reset(){g=!1,Q=0,I.opacity=0,s.material.opacity=0},trigger(B,e=.5){g=!0,Q=0;const a=B.x+(e-.5)*24-10;S.set(a,21+e*7%8,B.z-62),i.set(18+e*6,-6.5-e*2.5,2).normalize()},update(B){if(!g)return;Q+=B;const e=.95;if(Q>=e){g=!1,I.opacity=0,s.material.opacity=0;return}const a=Q/e,k=a*38,J=7.5*Math.sin(a*Math.PI),r=S.clone().addScaledVector(i,k),G=S.clone().addScaledVector(i,Math.max(0,k-J)),h=A.attributes.position.array;h[0]=G.x,h[1]=G.y,h[2]=G.z,h[3]=r.x,h[4]=r.y,h[5]=r.z,A.attributes.position.needsUpdate=!0;const Y=Math.sin(a*Math.PI);I.opacity=Y*.92,s.position.copy(r),s.material.opacity=Y*.95}}}function iQ(E,A){const t=document.createElement("canvas");t.width=t.height=128;const I=t.getContext("2d"),C=I.createRadialGradient(64,64,4,64,64,64);C.addColorStop(0,E),C.addColorStop(1,A),I.fillStyle=C,I.fillRect(0,0,128,128);const s=new jI(t);return s.colorSpace=_t,s}const Ps=.2,_s=-28.2,Ds=[[8.52,-14,-.45,1.046,.25],[-21.48,-23,.56,.942,.55],[-3.82,-46,.43,.86,.72]],Ks={x:-4.52,z:-1.11};function ph(E,A){if(E<2.1||E>10||A>-32||A<-39.6)return 6;const[t,I,C]=Ds[0],s=Math.cos(C),g=Math.sin(C),Q=E-Ps-t,S=A-_s-I,i=Q*g+S*s,B=Q*s-S*g,e=lA.smoothstep(i,4,10);return Math.abs(B+.94*e*e+.054*Math.sin(i*1.42))+Math.max(0,3.38-i,i-8.41)*.87}const Xw=[[0,.76,3.55,2.74,.59],[-1.24,2.28,1.31,.431,.53],[0,2.28,1.31,.391,.59],[1.24,2.28,1.31,.431,.55],[-3.98,.83,.68,.52,.68],[-4.52,.88,.988,.791,.72],[3.52,.37,1.05,1.88,.61],[3.52,.54,.667,1.38,.51]];function Hw(E,A){const t=E-Ps,I=A-_s;if(Math.abs(t)>5.88||Math.abs(I)>3.61)return 1;let C=1;for(const[s,g,Q,S,i]of Xw){const B=((t-s)/Q)**2+((I-g)/S)**2;B<1&&(C*=1-i*(1-B)**2)}return C}function Pw({x:E,z:A,s:t}){return YM(E,A,.35+.23*t)||Math.hypot(E+4.32,A+29.31)<3.47?!1:Ds.every(([I,C,s,g],Q)=>{const S=E-I-Ps,i=A-C-_s,B=S*Math.cos(s)-i*Math.sin(s),e=i*Math.cos(s)+S*Math.sin(s),a=t*.94;return Math.abs(B)>3.32*g+a||Math.abs(e-.47)>(Q%2*.65+3.25)*g+a})}function _w(E,A,t,I,C){const s=[{x:-10.8,z:8,s:1.8,rot:.3},{x:6.5,z:6,s:2,rot:1.2},{x:-9,z:0,s:3.1,rot:.4},{x:3.6,z:-1,s:2,rot:.6},{x:-7,z:-12,s:2.8,rot:.9},{x:7.5,z:-12,s:3.3,rot:.2},{x:-4.5,z:-22,s:2.8,rot:.5},{x:8,z:-25,s:3.5,rot:.8},{x:-4,z:-34,s:2.15,rot:.4},{x:1,z:-38,s:1.85,rot:.75},{x:5,z:-35,s:2.35,rot:1.9},{x:-8,z:-33,s:2.45,rot:2.6},{x:8,z:-39,s:3,rot:1.2}],g=C.curve.getPointAt(.21),Q=C.curve.getTangentAt(.21);g.addScaledVector(new v(-Q.z,0,Q.x),1.58),s.push({x:g.x,z:g.z,s:1.19,rot:.38,bendScreen:!0});for(const[i,B,e,a]of[[.19,-1,1.22,.12],[.29,1,1.8,-.08],[.48,-1,1.55,.16],[.66,1,1.75,-.12],[.82,-1,1.9,.08]]){const k=C.curve.getPointAt(i),J=C.curve.getTangentAt(i);s.push({x:k.x-J.z*4.25*B,z:k.z+J.x*4.25*B,s:e,rot:i*9+a,hero:!0})}for(let i=0;i<240&&s.length<76;i++){const B=t()*Math.PI*2,e=7+t()*55,a=Math.cos(B)*e,k=Math.sin(B)*e-4;let J=1/0;for(const r of C.samples){const G=(r.x-a)**2+(r.z-k)**2;G<J&&(J=G)}Math.sqrt(J)<(k>0?5:3.4)||Math.abs(a)<5&&k<-9&&k>-32||s.push({x:a,z:k,s:.8+t()*1.6,rot:t()*Math.PI*2})}s.forEach(i=>{let B=C.samples[0],e=1/0;for(const k of C.samples){const J=Math.hypot(i.x-k.x,i.z-k.z);J<e&&(e=J,B=k)}const a=i.bendScreen?2.48:i.hero?3.7:4.65+i.s*.16;e<a&&e>.001&&(i.x=B.x+(i.x-B.x)/e*a,i.z=B.z+(i.z-B.z)/e*a),i.z<-6&&i.z>-25&&i.x>-6&&i.x<7&&(i.x+=i.x<0?-6:7),Math.hypot(i.x+4.32,i.z+29.31)<4.74&&(i.x-=5.1),i.z<-30&&Math.abs(i.x+4)<10&&(i.x+=i.x<-4?-8:9)});const S=pk(E,UM(E,A,s,Pw));A.fireflies=(i,B,e)=>{A.updateBoughs(i),S(i,B,e)}}function $w(E,A,t=1,I=.4){const C=new it;C.position.copy(A),C.scale.setScalar(t);const s=nw(C),g=s.material,Q=new ni(new _g({map:iQ("#ffc7759c","#ffb45e00"),transparent:!0,depthWrite:!1}));Q.position.copy(s.position),Q.scale.setScalar(1.3);const S=new CE(16759667,0,3.6,1.8);S.position.copy(s.position),C.add(Q,S),E.add(C);const i={group:C,baseGlow:I,position:A.clone().addScaledVector(s.position,t),setGlow(B){g.emissiveIntensity=.45+B*8.1,Q.material.opacity=B*.38,S.intensity=B*1.1}};return i.setGlow(I),i}function Ap(E,A,t){const I=new it,C=Ps,s=_s,g=C+.88,Q=s+2.74;A.gateFox=new v(g,t(g,Q),Q);const S=t(C,s);A.baseTop=new v(C,S+3,s+.19),A.basePos=new v(C,S,s);const i=[],B=[],e=(m,p,M=!1,R=M?.39:.018,o=M?2.46:2.72)=>{const w=qw(M?5386534:10053955,{flatShading:!1,roughness:.41,emissive:m,emissiveIntensity:o*R});return i.push({material:w,delay:p,peak:o,baseline:R}),w},a=ew(I,A,C,S,s,t),k=hw(a,e);k(0,0);const J=[];Ds.forEach(([m,p,M,R,o],w)=>{const U=new it,b=(2.22+.65*(w%2))*R,Z=t(C+m+b*Math.sin(M),s+p+b*Math.cos(M));U.position.set(C+m,Z-.09*R,s+p),U.rotation.y=M,U.scale.setScalar(R),J.push(rw(U,e,o,w,t));const K=new CE(16759403,0,11,1.5);K.position.set(0,1.5,3.15),U.add(K),B.push({light:K,delay:o,baseline:[.46,.32,.37,.49,.31][w%5]}),I.add(U)}),A.updateLitSnow=cw(E,iQ("#ffffff","#ffffff00")),A.updateSmoke=mw(E,J,iQ("#ffffff","#ffffff00"));const r=new CE(16755297,0,8,1.65);r.position.set(C+Ks.x+.68,S+1.83,s+Ks.z+1.49),I.add(r),A.setChristmasLights=m=>{const p=lA.smoothstep(m,.08,.56);r.intensity=.34+4.87*p;for(const{material:M,delay:R,peak:o,baseline:w}of i){const U=lA.smoothstep(m,R,R+.23);M.emissiveIntensity=o*(w+(1-w)*U)}for(const{light:M,delay:R,baseline:o}of B){const w=o+(1-o)*lA.smoothstep(m,R,R+.25);M.intensity=5.52*w}},A.stepHeight=({x:m,z:p})=>Math.abs(m-C)>1.35||p<s+.4||p>s+2.38?0:.72*lA.clamp((s+2.38-p)/1.3,0,1);const G=new CE(Mh.starAmber,.35,8,1.72);G.position.copy(A.baseTop).add(new v(0,-.4,.75)),I.add(G),A.baseLight=G;const h=C+Ks.x,Y=s+Ks.z;A.crown=new v(h,t(h,Y)+7.36,Y),Nw(I,h,t(h,Y),Y,e);const n=[];I.updateMatrixWorld(!0),I.traverse(m=>{if(!m.isInstancedMesh||!i.some(M=>M.material===m.material))return;const p=new at;for(let M=0;M<m.count;M++){m.getMatrixAt(M,p);const R=new v().setFromMatrixPosition(p).applyMatrix4(m.matrixWorld);n.push([R.x,R.y,R.z+.022,.13+M%5*.037])}});const l=pk(E,n,!0);A.setChristmasLights(0),A.garland=(m,p,M)=>{l(m,p,.049+M*.598),k(m,lA.smoothstep(M,.025,.45))},E.add(I),A.courtyard=I}function tp(E,A,t){const I=[];for(let C=0;C<2;C++){const g=new Float32Array(780);for(let i=0;i<260;i++){const B=A()*Math.PI*2,e=2+A()*26,a=Math.cos(B)*e,k=Math.sin(B)*e-6;g[i*3]=a,g[i*3+1]=t(a,k)+.02,g[i*3+2]=k}const Q=new vA;Q.setAttribute("position",new $A(g,3));const S=new wC(Q,new ik({map:iQ("#fff6e0","#fff6e000"),color:16773839,size:.05,transparent:!0,opacity:.5,depthWrite:!1,blending:AC,sizeAttenuation:!0}));S.frustumCulled=!1,E.add(S),I.push(S)}return{update(C){I[0].material.opacity=.18+.4*Math.max(0,Math.sin(C*1.7)),I[1].material.opacity=.18+.4*Math.max(0,Math.sin(C*1.7+Math.PI))}}}const{PI:Pt,sin:gt,cos:ut,abs:ki}=Math,II=(...E)=>new v(...E),zE=(E,A={})=>new Xt({color:E,...A});function BI(E,A,t,I=0,C=0,s=0){const g=new PA(A,t);return g.position.set(I,C,s),E.add(g),g}function Tt(E,A,t,I,C=!1){return BI(E,new UI(new tC(A,C,"catmullrom",.14),A.length*6,I,7,C),t)}function Rh(E,A,t,I,C,s,g,Q){const S=BI(E,new xt(1,32,24),A,t,I,C);return S.scale.set(s,g,Q),S}function SQ(E,A){const t=new it;A(t);const I=new Map;for(const C of t.children){C.updateMatrix();const s=C.geometry.index?C.geometry:C.geometry.clone();s.index||s.setIndex(Array.from({length:s.attributes.position.count},(g,Q)=>Q)),I.has(C.material)||I.set(C.material,[]),I.get(C.material).push(s.applyMatrix4(C.matrix))}for(const[C,s]of I){BI(E,ts(s),C);for(const g of s)g.dispose()}}let ms;function zI(E,A=4,t=2.3){if(!ms){const C=document.createElement("canvas");C.width=C.height=512;const s=C.getContext("2d"),g=dt(3335);s.fillStyle="#555555",s.fillRect(0,0,512,512),s.lineCap="round";for(let Q=-1;Q<17;Q++)for(let S=-1;S<17;S++)for(const i of[-1,1]){const B=Q*32+16,e=S*32;for(const[a,k]of[[15,"#333"],[13,"#888"],[10,"#c4c4c4"],[6,"#f6f6f6"]])s.strokeStyle=k,s.lineWidth=a,s.beginPath(),s.moveTo(B+i*12,e-2),s.bezierCurveTo(B+i*7,e+17,B+i*4,e+21,B+i*4,e+30),s.stroke();for(let a=0;a<15;a++){const k=g(),J=B+i*(12-8*k),r=e+30*k;s.strokeStyle=g()<.45?"#ffffff78":"#260e063f",s.lineWidth=.6+g()*1.2,s.beginPath(),s.moveTo(J-5,r+1),s.quadraticCurveTo(J,r-2,J+6,r-3),s.stroke()}}for(let Q=0;Q<6300;Q++){const S=512*g(),i=512*g();s.strokeStyle=g()>.5?"#2511112e":"#ffeedb53",s.lineWidth=.6,s.beginPath(),s.moveTo(S,i),s.lineTo(S+10*g()-5,i+8*g()),s.stroke()}ms=new jI(C),ms.wrapS=ms.wrapT=RI,ms.anisotropy=8}const I=ms.clone();return I.repeat.set(A,t),I.needsUpdate=!0,new lC({color:E,map:I,bumpMap:I,bumpScale:.0018,roughness:.91,sheen:.56,sheenRoughness:.78,sheenColor:new uA(E).lerp(new uA(16763542),.22),emissive:E,emissiveIntensity:.056})}let GE;function pE(E=16761179){if(!GE){const A=dt(601),t=document.createElement("canvas");t.width=t.height=256;const I=t.getContext("2d");I.fillStyle="#cccccc",I.fillRect(0,0,256,256);for(let C=0;C<1600;C++){const s=256*A(),g=256*A();I.strokeStyle=A()>.53?"#ffffff4d":"#34190c1a",I.lineWidth=.19+A(),I.beginPath(),I.moveTo(s,g),I.quadraticCurveTo(s+4,g+3*A(),s+A()*15,g+A()*2-1),I.stroke()}GE=new jI(t),GE.wrapS=GE.wrapT=RI,GE.anisotropy=4}return new Xt({color:E,map:GE,bumpMap:GE,bumpScale:23e-5,roughnessMap:GE,roughness:.35,metalness:.73,emissive:10109461,emissiveIntensity:.21})}function Ip(E,A){const t=E.attributes.position.count,I=new Float32Array(t*3);for(let s=0;s<t;s++)I[3*s+s%3]=1;E.setAttribute("barycentric",new $A(I,3));const C=new lC({vertexColors:!0,roughness:.236,metalness:.12,clearcoat:.829,clearcoatRoughness:.144,ior:1.49});return C.onBeforeCompile=s=>{const g={};Object.defineProperty(g,"value",{get:()=>A.emissiveIntensity}),s.uniforms.lampPower=g,s.vertexShader=`attribute vec3 barycentric;varying vec3 vEdge,vAmber;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vEdge=barycentric;vAmber=position;`),s.fragmentShader=`
      varying vec3 vEdge,vAmber;
      uniform float lampPower;
      float splinter(vec2 p){
        vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      `+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 V0=normalize(vViewPosition);
      vec3 refractWorld=inverseTransformDirection(refract(-V0,normal,.668),viewMatrix);
      vec3 wall=vec3(.23,.09,.061)*vEdge;
      float span=min(min(wall.x,wall.y),wall.z);
      float rim=smoothstep(.0008,.0068,span);
      float dist=length(vAmber.xy);
      float radial=atan(vAmber.y,vAmber.x);
      float thickness=.22+.7*vEdge.x;
      vec2 p=vAmber.xy+refractWorld.xy*.007;
      float swirls=sin(dot(p,vec2(42.,28.))+1.8*sin(p.x*95.+sin(97.*p.y)));
      float grain=splinter(floor(p*1534.))-.5;
      float comb=.053*sin(238.*radial+13.*dist+swirls);
      float hot=.75*exp(-16.*dist)+.221*exp(-147.*abs(span-.0081));
      float spark=smoothstep(.964,1.,splinter(floor(p*246.)));
      vec2 gem=fract(p*246.)-.5;
      float dotLight=exp(-dot(gem,gem)*32.);
      float frost=(1.+.085*swirls+.11*grain+comb);
      vec3 filament=mix(vec3(.583,.143,.016),vec3(1.47,.693,.111),thickness);
      vec3 transmission=(filament*frost*(.556+.232*hot)+vec3(2.7,1.44,.42)*hot
        +spark*dotLight*vec3(3.5,2.71,1.33))*lampPower;
      float low=mix(.121,1.,rim);
      outgoingLight=low*(outgoingLight*.63+transmission)+.66*totalSpecular;
      outgoingLight+=vec3(.122,.036,.009)*pow(1.-abs(dot(normal,V0)),2.)*rim;
      #include <opaque_fragment>`)},C}function Cp(){const E=[[0,-.0057],[.031,-.0058],[.036,-.0054],[.0388,-.0041],[.0394,-.0027],[.0393,-.0015],[.0388,.0017],[.0373,.0041],[.0352,.0065],[.0336,.0073],[.032,.0076],[.0303,.0073],[.0291,.0064],[.0284,.0059],[.0268,.0057],[.023,.0059],[.0201,.0054],[.0183,.0056],[.013,.0059],[1e-5,.0059]],A=new IC(E.map(g=>new pA(...g)),144),t=A.attributes.position,I=[];for(let g=0;g<t.count;g++){const Q=t.getX(g),S=t.getZ(g),i=Math.atan2(S,Q),B=Math.hypot(Q,S),e=lA.smoothstep(B,.0283,.039),k=1+(.083*ut(3*i+.22)+.065*gt(5*i)+.031*gt(9*i+.31)+.018*ut(17*i))*e,J=e*(74e-5*gt(7*i)+48e-5*gt(5*i)+18e-5*ut(11*i));t.setXYZ(g,Q*k,t.getY(g)+J,S*k);const r=.853+.14*ut(B*1060)+.06*ut(12*i)*e;I.push(1.15*r,r,r)}A.computeVertexNormals(),A.setAttribute("color",new LA(I,3));const C=new lC({color:12391977,vertexColors:!0,roughness:.38,clearcoat:.49,clearcoatRoughness:.252,emissive:7475749,emissiveIntensity:.461,sheen:.235,sheenColor:16752243,sheenRoughness:.43,ior:1.472});C.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 v=reflect(-normalize(vViewPosition),normal);
      float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      float streak=pow(max(dot(v,normalize(vec3(-.4,.73,.562))),0.),27.);
      outgoingLight+=vec3(.716,.424,.294)*streak+.21*vec3(.99,.233,.11)*edge;
      #include <opaque_fragment>`)};const s=new PA(A,C);return s.rotation.x=Pt/2,s.position.set(0,-.004,.016),s}function vC(E,A,t,I){const C=BI(E,new xt(I,8,5),A,t.x,t.y,t.z);C.scale.z=.86}function mh(E,A=!1){const t=pE(),I=pE(11886881),C=pE(16768394),s=(i,B)=>Array.from({length:10},(e,a)=>{const k=Pt/2+a*Pt/5,J=i*(a%2?.1:.23);return II(J*ut(k),J*gt(k),B)});if(A){const i=new cE(s(.076,.024).map(k=>new pA(k.x,k.y))),B=new QE(i,{depth:.0012,bevelThickness:7e-4,bevelSize:7e-4,bevelSegments:2});BI(E,B,C,0,-.004,.024),C.emissive.setHex(15838291),C.emissiveIntensity=.26,t.emissive.setHex(16760951),t.emissiveIntensity=.152;const e=zE(11813160,{roughness:.67,emissive:7280397,emissiveIntensity:.14}),a=zE(10955805,{roughness:.42});SQ(E,k=>{BI(k,new Mt(.028,.0011,8,56),t,0,-.004,.0235),BI(k,new Mt(.032,.0024,8,56),a,0,-.004,.022);for(let J=0;J<5;J++){const r=Pt/2+J*Pt*.4,G=(h,Y)=>II(h*ut(r)-Y*gt(r),h*gt(r)+Y*ut(r)-.004,.02595);Tt(k,[G(.002,0),G(.0122,0)],I,33e-5);for(const h of[-1,1])Tt(k,[G(.006,0),G(.0076,h*.00183)],I,29e-5),Tt(k,[G(.009,0),G(.0104,h*.00137)],I,26e-5);vC(k,C,G(.0199,0),.001)}BI(k,new Mt(.0037,69e-5,9,37),t,0,-.004,.0263);for(let J=0;J<31;J++){const r=2*Pt*J/31;vC(k,C,II(.024*ut(r),.024*gt(r)-.004,.0238),68e-5)}for(const J of[-1,1]){for(const G of[-1,1]){const h=[];for(let Y=0;Y<=46;Y++){const n=Y/46,l=n*Pt*31;h.push(II(J*(.157-.126*n)+G*59e-5*gt(l),.096-.11*n+.0021*gt(Pt*n),.01317+G*72e-5*ut(l)))}Tt(k,h,G===1?e:t,92e-5)}const r=[II(J*.155,.096,.0124),II(J*.104,.061,.0131),II(J*.026,.007,.0138)];Tt(k,r,C,68e-5),Tt(k,[II(J*.157,-.101,.0096),II(J*.111,-.068,.0096),II(J*.019,-.014,.00962)],I,37e-5)}});return}for(const i of[t,I,C])i.emissive.setHex(14252334),i.emissiveIntensity=i===I?.038:i===C?.264:.14,i.roughness=i===t?.427:.371;const g=new lC({color:1205589,metalness:.23,roughness:.24,clearcoat:1,emissive:20033,emissiveIntensity:.48});SQ(E,i=>{BI(i,new Mt(.019,.0029,8,42),t,0,0,-.041),Tt(i,s(1,.041),I,.005,!0),Tt(i,s(.975,.045),C,.00152,!0),Tt(i,s(.89,.049),t,.00265,!0),Tt(i,s(.99,-.041),t,.0049,!0),Tt(i,s(.85,-.041),C,.003,!0);for(let B=0;B<10;B++){const e=Pt/2+B*Pt/5,a=(J,r,G)=>II(J*ut(e)-r*gt(e),J*gt(e)+r*ut(e),G),k=B%2?.1:.23;if(Tt(i,[a(k*.97,0,.044),a(k*.56,0,.071),a(.006,0,.106)],t,B%2?.0021:.0028),B%2===0&&Tt(i,[a(k*.94,0,-.041),a(k*.58,0,-.041),a(.011,0,-.041)],I,.00285),vC(i,C,a(k*.94,0,.045),.005),!(B%2)){for(const J of[-1,1]){const r=[[.055,.008,.084],[.079,.021,.07],[.109,.019,.063],[.144,.007,.057],[.136,.006,.061],[.122,.01,.064],[.122,.013,.062]],G=(1/.1-ut(Pt/5)/.23)/gt(Pt/5);Tt(i,r.map(([Y,n])=>a(Y,n*J,.107-.066*(Y/.23+n*G))),C,.00185),Tt(i,[[.091,.007,-.04],[.133,.015,-.04],[.164,.004,-.04],[.171,0,-.04]].map(([Y,n])=>a(Y,J*n,-.041)),t,.00233)}vC(i,g,a(.163,0,.0605),.0063);for(let J=0;J<5;J++)vC(i,C,a(.077+.012*J,0,.087-.00344*J),.0024);for(const J of[-1,1]){const r=[a(.036,0,.104),a(.042,J*.012,.099),a(.056,J*.007,.092),a(.062,0,.089)];Tt(i,r,I,.00184)}}}for(let B=0;B<30;B++){const e=2*Pt*B/30;vC(i,C,II(.037*ut(e),.037*gt(e),.103),.00295)}BI(i,new Mt(.034,.004,9,60),I,0,0,.102),BI(i,new Mt(.029,.0019,8,60),C,0,0,.107)});const Q=new lC({color:16765322,emissive:16756021,emissiveIntensity:1.52,metalness:.14,roughness:.138,clearcoat:1,clearcoatRoughness:.11}),S=BI(E,new xI(.03,1),Q,0,0,.102);S.scale.z=.57,Q.flatShading=!0}function Ba(E,A){const t=dt(772),I=Uint8Array.from({length:256*256},()=>146+t()*109),C=new iI(I,256,256,MC);C.magFilter=Vt,C.minFilter=CI,C.generateMipmaps=!0,C.wrapS=C.wrapT=RI,C.repeat.set(2,1.4),C.needsUpdate=!0;const s=zE(E,{bumpMap:C,bumpScale:62e-5,roughness:.9,emissive:3548437,emissiveIntensity:.52});return s.onBeforeCompile=g=>{g.uniforms.cotton={value:C},g.uniforms.pressure=A,g.vertexShader=`varying vec3 vLetter;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLetter=position;`),g.fragmentShader=`varying vec3 vLetter;uniform sampler2D cotton;uniform vec3 pressure;
`+g.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 p=vLetter.xy;
        float nearWax=length(p+vec2(.002,.006));
        float card=smoothstep(.030,.049,nearWax);
        float crease=abs(p.x)*.694-p.y-.0059;
        float fibre=texture2D(cotton,p*vec2(4.,10.)).r-.79;
        float tooth=texture2D(cotton,p*vec2(.087,.187)).r-.79;
        float groove=smoothstep(.001,.003,crease)*(1.-smoothstep(.003,.008,crease));
        float thumb=mix(pressure.x,pressure.y,step(0.,p.x));
        vec2 pinch=vec2(abs(p.x),p.y+sign(p.x)*.004);
        float tight=length((pinch-vec2(.108,-.079))*vec2(1.,.794));
        float loose=length((pinch-vec2(.145,-.063))*vec2(.927,.887));
        float wool=thumb*min(1.,.86*(1.-smoothstep(.016,.043,tight))
          +.817*(1.-smoothstep(.038,.078,loose)));
        float snout=pressure.z*(1.-smoothstep(.001,.058,length(vec2(p.x,1.69*(p.y-.108)))));
        float depth=(.322+.678*card)*(1.-.32*groove+.426*fibre+.225*tooth);
        outgoingLight+=vec3(.068,.042,.016)*(.672+p.y*4.1);
        outgoingLight*=depth*(1.-.64*snout)*(1.-.75*wool);
        outgoingLight+=vec3(.046,.006,.002)*wool;
        // A fine line of light on the rolled paper edge.
        float creaseLight=(1.-smoothstep(.0006,.0026,abs(crease+.0014)));
        outgoingLight+=vec3(.048,.029,.01)*creaseLight;
        #include <opaque_fragment>`)},s}function Ep(E,A,t){const I=dt(51001),C=E.createLinearGradient(0,0,A,.42*t);for(const[s,g]of[[0,"#ac7849"],[.08,"#ddba87"],[.37,"#ffeac4"],[.56,"#e8c295"],[.8,"#ffebb9"],[1,"#b7855c"]])C.addColorStop(s,g);E.fillStyle=C,E.fillRect(0,0,A,t);for(let s=0;s<25e3;s++){const g=I()*A,Q=I()*t;E.fillStyle=I()>.47?"#67341223":"#ffffe948",E.fillRect(g,Q,.5+I()*2,.6+I()*1.6)}for(let s=0;s<1700;s++){const g=I()*A,Q=I()*t,S=I()*Pt,i=I()*16;E.strokeStyle="#64322123",E.lineWidth=.3+I(),E.beginPath(),E.moveTo(g,Q),E.lineTo(g+i*ut(S),Q+i*gt(S)),E.stroke()}E.strokeStyle="#86603b8f",E.lineWidth=1.6;for(const s of[20,t-20])E.beginPath(),E.moveTo(.055*A,s),E.lineTo(.945*A,s),E.stroke()}function sp(E,A){const t=new qt(.33,.33*A,90,36),I=t.attributes.position,C=dt(1831);for(let g=0;g<I.count;g++){const Q=I.getX(g),S=I.getY(g),i=Q/.165,B=S/.165/A,e=Math.max(ki(i),ki(B)),a=.0055*gt(i*4.2+B*.32)+.0029*gt(i*7.8-.8),k=.014*ki(i)**9+.003*gt(3*B+i),J=.004*e**24;I.setXYZ(g,Q+J*(C()-.5),S+J*(C()-.5),a+k)}t.computeVertexNormals();const s=zE(16247e3,{map:E,roughness:.92,emissive:16777215,emissiveMap:E,emissiveIntensity:.51,side:Bt});return new PA(t,s)}function gp(E,A){const t=zI(12524583,3.3,1.58),I=zI(16439713),C=zI(2052169,4.5,5),s=(k,J)=>{const r=new tC(k.map(([n,l])=>II(n,l,0))),G=new IC(r.getPoints(k.length*4).map(n=>new pA(n.x,n.y)),72),h=G.attributes.position;for(let n=0;n<h.count;n++){const l=h.getX(n),m=h.getY(n),p=h.getZ(n),M=Math.atan2(l,p),R=J===C?.004*gt(9*M+17*m)+.003*gt(4*M-39*m):.001*gt(25*M+2*m);h.setX(n,l+R*gt(M));const o=J===C?Math.max(0,-m-.129):0;h.setZ(n,p+R*ut(M)+o*lA.smoothstep(o,0,.419)*1.431),h.setY(n,m+.004*gt(M*3+m*5))}G.computeVertexNormals();const Y=BI(E,G,J);return Y.castShadow=!0,Y};s([[.131,-1.379],[.115,-.826],[.106,-.56],[.091,-.38],[.09,-.322],[.088,-.28],[.081,-.256],[.095,-.242],[.092,-.225],[.083,-.218],[.095,-.195],[.088,-.174],[.071,-.155],[.078,-.145],[.073,-.135],[.061,-.128],[.048,-.125]],C),s([[.07,-.145],[.084,-.143],[.082,-.135],[.076,-.121],[.071,-.093],[.071,-.076],[.068,-.064],[.06,-.064]],t),SQ(E,k=>{const J=zE(16769454,{roughness:.92});for(let r=0;r<21;r++){const G=2*Pt*r/21,h=(Y,n)=>II(.075*gt(G+Y),n,.075*ut(G+Y));Tt(k,[h(-.117,-.104),h(0,-.116),h(.117,-.104),h(0,-.094)],J,.00124,!0)}for(const r of[-.125,-.091,-.081]){const G=BI(k,new Mt(r<-.1?.078:.072,.0025,6,52),I,0,r,0);G.rotation.x=Pt*.5}});const g=s([[.056,-.088],[.059,-.067],[.067,-.029],[.069,.008],[.068,.046],[.065,.071],[.057,.088],[.042,.1],[.023,.106],[.001,.108]],t);g.scale.z=.79,g.rotation.x=-.27;const Q=Rh(E,t,-A*.052,.019,.001,.031,.058,.03);Q.rotation.z=A*.35,Q.rotation.x=-.17;const S=[];for(let k=-4;k<=4;k++){const J=k*.31;S.push(II(.068*gt(J),-.047+.008*(k%2===0?1:-1),.056*ut(J)+.014))}const i=Tt(E,S,I,.0023);g.updateMatrix(),i.geometry.applyMatrix4(g.matrix.clone().invert()),g.add(i),SQ(g,k=>{const J=zE(16770231,{roughness:.82,emissive:6042646,emissiveIntensity:.1}),r=zE(15901254,{roughness:.48,metalness:.22});for(let G=0;G<6;G++){const h=G*Pt/3+Pt/2,Y=(n,l)=>{const m=n*ut(h)-l*gt(h),p=.017+n*gt(h)+l*ut(h);return II(m,p,Math.sqrt(.0702**2-m*m)-Math.max(0,p-.039)*.107)};Tt(k,[Y(.004,0),Y(.022,0),Y(.038,0)],J,.00166);for(const n of[-1,1])Tt(k,[Y(.017,0),Y(.023,.006*n),Y(.026,.011*n)],J,.00163),Tt(k,[Y(.009,0),Y(.013,.004*n),Y(.015,.007*n)],r,.00132);vC(k,J,Y(.041,0),.0021),vC(k,r,Y(.025,.015),.00193)}vC(k,r,II(0,.017,.07),.005)});const B=[],e=dt(304+A);for(let k=0;k<2100;k++){const J=2*Pt*e(),r=-.041+.12*e(),G=.0685-.005*Math.max(0,r-.045)/.034,h=G*gt(J),Y=G*ut(J);B.push(h,r,Y,h+.0025*gt(J)+.003*(e()-.5),r+.002*e(),Y+.0025*ut(J))}const a=new vA;return a.setAttribute("position",new LA(B,3)),g.add(new li(a,new qs({color:16496288,transparent:!0,opacity:.105,depthWrite:!1}))),(k,J)=>{const r=-.16-.134*k-.088*J;g.rotation.x=r,g.position.set(0,.076*(ut(r)-ut(-.27)),.076*(gt(r)-gt(-.27))),g.scale.z=.81-.034*k;const G=k*k;Q.rotation.z=A*(.53-.24*G),Q.rotation.x=-.34+.24*G-.072*J,Q.position.set(-A*(.061-.009*G),.013+.012*k,-.012+.022*G-.006*J),Q.scale.z=.031-.003*G}}function Qp(E,A,t){const I=new qt(1,1,48,8),C=I.attributes.position;for(let Q=0;Q<C.count;Q++){const S=(C.getX(Q)+.5)*2*Pt,i=C.getY(Q),B=.28+.84*gt(S/2);C.setXYZ(Q,A*(.047-.046*ut(S)),.021*gt(S/2)-.027*gt(S)+.029*i*B,.018*gt(S)+.009*gt(2*S)+.014*(i*i-.125))}I.computeVertexNormals();const s=t.clone();s.side=Bt;const g=pE(16760964);for(const Q of[0,8]){const S=[];for(let i=0;i<=48;i+=2)S.push(II().fromBufferAttribute(C,Q*49+i));Tt(E,S,g,.0011)}return BI(E,I,s)}function ip(E,A,t){const I=new qt(1,1,10,30),C=I.attributes.position;for(let S=0;S<C.count;S++){const i=C.getX(S),B=.5-C.getY(S);C.setXYZ(S,i*(.021+.011*B)+A*.008*gt(B*5),-.109*B+(.5-ki(i))*.033*B**7,.009*gt(7*B)+.004*ut(6*i)+.015*B)}I.computeVertexNormals();const s=t.clone();s.side=Bt;const g=BI(E,I,s,A*.014,-.006,.009);g.rotation.z=A*.31;const Q=pE();for(const S of[0,10]){const i=[];for(let B=0;B<=30;B+=2)i.push(II().fromBufferAttribute(C,11*B+S));Tt(g,i,Q,84e-5)}return g}function Sp(E,A){const t=pE(16760187);SQ(E,I=>{for(let C of[-1,1]){const s=[];for(let g=0;g<24;g++){const Q=g/23,S=5*Pt*Q;s.push(II(C*.0013*gt(S),-.024*Q,.0013*C*ut(S)+.004*gt(Q*Pt)+.004))}Tt(I,s,C===1?A:t,.00122)}for(const C of[-.025,0])BI(I,new Mt(.0044,.00128,7,28),t,0,C,.004),Rh(I,t,0,C,-.002,.0025,.0025,.009)})}function Bp(E){const A=[],t=dt(7793),I=document.createElement("canvas");I.width=I.height=32;const C=I.getContext("2d"),s=C.createRadialGradient(16,16,0,16,16,16);s.addColorStop(0,"#fff"),s.addColorStop(.39,"#eef6ffee"),s.addColorStop(1,"#f2f9ff00"),C.fillStyle=s,C.fillRect(0,0,32,32);const g=new jI(I);for(let Q=0;Q<8;Q++){const S=Q<3?27:102,i=new LA(new Float32Array(3*S),3),B=new vA;B.setAttribute("position",i);const e=new ik({map:g,color:12703735,size:Q<3?.021:.009,transparent:!0,depthWrite:!1}),a=new wC(B,e),k=Q%2?1:-1,J=Array.from({length:S},()=>({delay:t()*.126,x:(t()-.5)*.88-.17,h:1.02+1.85*t(),z:k*(.28+1.39*t()),offsetX:.2*(t()-.5),offsetZ:(t()-.5)*.11}));a.visible=!1,a.frustumCulled=!1,a.userData.update=(r,G)=>{const h=a.userData.age/.56;r?a.userData.released||(a.position.copy(G),a.userData.released=!0):a.position.set(.198,.085,k*.064),e.opacity=(Q<3?.7:.51)*(1-lA.smoothstep(h,.46,1));for(let Y=0;Y<S;Y++){const{delay:n,x:l,h:m,z:p,offsetX:M,offsetZ:R}=J[Y],o=.56*h-n;if(o<0){i.setXYZ(Y,0,-2,0);continue}const w=(1-Math.exp(-2.36*o))*.425,U=M*(r?.264:1)+w*(r?l+.64:l),b=o*((r?.42:1)*m-4.905*o)+.19*U;i.setXYZ(Y,U,b,R*(r?.32:1)+w*p)}i.needsUpdate=!0},A.push(a),E.add(a)}return A}const{sin:St,cos:wt,PI:ei}=Math,iC=ei*2,{smoothstep:rE}=lA,Dt=(...E)=>new v(...E),og=(E,A=.88)=>new Xt({color:E,roughness:A});function kp(E){const A=new it,t=new it,I=new it;A.add(t),t.add(I),I.position.set(0,.88,.061);const C=dt(241224),s=zI(3769196,15,8),g=zI(2513742,12,4),Q=zI(12196145,9,3.5),S=zI(12462386,11,7),i=zI(16768157,10,2),B=zI(15649175,3,2),e=zI(4734792,10,6),a=og(5516059,.51),k=og(3747891,.71),J=pE(15706179);for(const $ of[s,g,Q,S])$.emissiveIntensity=.102,$.sheen=.87,$.sheenRoughness=.61;const r=new xt(1,24,20);function G($,H,QA){const sA=new PA(QA,H);return sA.castShadow=sA.receiveShadow=!0,$.add(sA),sA}function h($,H,QA,sA,nA,wA,AA,JA,cA=0){const RA=G($,H,r);return RA.position.set(QA,sA,nA),RA.scale.set(wA,AA,JA),RA.rotation.x=cA,RA}function Y($,H,QA,sA=.003,nA=!1){const wA=new tC(QA.map(AA=>Dt(...AA)),nA,"catmullrom",.36);return G($,H,new UI(wA,QA.length*5,sA,6,nA))}function n($,H,QA,sA=.015,nA){const AA=QA.length*4,JA=new tC(QA.map(([dA,tA,ZA])=>Dt(tA,dA,ZA)),!1,"catmullrom",.36),cA=new qt(1,1,64,AA),RA=cA.attributes.position;for(let dA=0;dA<=AA;dA++){const tA=dA/AA,ZA=JA.getPoint(tA);for(let UA=0;UA<=64;UA++){const DA=2*ei*(UA/64-.5),yA=1+sA*(.98*St(8*DA+3*tA)+.61*St(15*DA+5*tA)+.29*St(26*DA+8*tA)+.44*St(5*DA-9*tA)),MA=Dt(ZA.x*St(DA)*yA,ZA.y+.079*sA*St(5*DA+3*tA),ZA.z*wt(DA)*yA);nA&&nA(MA,DA,tA),RA.setXYZ(dA*65+UA,MA.x,MA.y,MA.z)}}const mA=cA.index.array;for(let dA=0;dA<mA.length;dA+=3){const tA=mA[dA];mA[dA]=mA[dA+2],mA[dA+2]=tA}return cA.computeVertexNormals(),H.side=Bt,G($,H,cA)}function l($,H,QA,sA,nA,wA=nA){const AA=Dt(...QA),JA=Dt(...sA),cA=AA.clone().lerp(JA,.5),RA=h($,H,...cA.toArray(),nA,AA.distanceTo(JA)*.5+.036,wA);return RA.quaternion.setFromUnitVectors(Dt(0,1,0),JA.sub(AA).normalize()),RA}function m($,H,QA,sA,nA,wA,AA){return Y($,H,Array.from({length:28},(JA,cA)=>{const RA=cA*iC/28;return[QA*St(RA),nA,wA+sA*wt(RA)]}),AA,!0)}function p($){const H=new Map;for(const QA of $.children.slice()){if(!QA.isMesh||QA.children.length||!QA.castShadow)continue;const sA=QA.material;H.has(sA)||H.set(sA,[]),H.get(sA).push(QA)}for(const[QA,sA]of H){if(sA.length<2)continue;const nA=sA.map(AA=>{AA.updateMatrix();const JA=AA.geometry.clone().applyMatrix4(AA.matrix);return JA.index||JA.setIndex(Array.from({length:JA.attributes.position.count},(cA,RA)=>RA)),$.remove(AA),JA}),wA=ts(nA);G($,QA,wA),nA.forEach(AA=>AA.dispose())}}const M=Dt(-.116,.079,.232),R=Dt(-.11,.34,-.033);h(A,e,0,.256,.001,.199,.15,.153),l(A,e,R.toArray(),M.toArray(),.114),l(A,e,M.toArray(),[-.158,.074,-.123],.113),l(A,e,[.106,.31,.023],[.216,.456,.257],.118),l(A,e,[.216,.456,.257],[.198,.111,.24],.098);let o;for(const $ of[-1,1]){const H=new it;A.add(H),$<0?(o=H,H.position.set(-.148,.108,-.199),H.rotation.order="YXZ",H.rotation.set(1.08,.437,.083)):(H.position.set(.213,-.012,.244),H.rotation.y=.34),n(H,a,[[.013,.066,.113],[.044,.069,.118],[.089,.072,.082],[.112,.062,.066],[.166,.069,.072],[.194,.078,.076],[.223,.074,.082]],.028,(QA,sA,nA)=>{QA.z-=(.032+.012*St(nA*2.4))*rE(nA,.07,.56)}),h(H,a,0,.062,.086,.073,.057,.11),h(H,k,0,.017,.036,.079,.021,.156),m(H,a,.07,.143,.022,.036,.007),m(H,i,.071,.076,.219,-.041,.016);for(let QA=0;QA<11;QA++){const sA=-.089+.024*QA,nA=.055+.019*wt((QA-5)*.46);Y(H,k,[[-nA,.009,sA],[0,-.006,sA-.011],[nA,.009,sA]],.0083)}for(let QA=0;QA<4;QA++)for(const sA of[-1,1])Y(H,a,[[sA*.054,.095+.025*QA,.032],[0,.111+.023*QA,.06-.006*QA],[-sA*.052,.121+.024*QA,.019]],.004),h(H,J,sA*.055,.112+.025*QA,.013,.006,.006,.004);p(H)}const w=($,H,QA)=>{const sA=.5-.5*wt(H),nA=Math.max(0,St(H))*Math.max(0,wt(H)),wA=1-rE(QA,.09,.62);$.z+=.097*QA-.035+.077*wA*(1-sA),$.z-=.034*wA*sA,$.y+=wA*((1-sA)*.06+.271*nA+.009*sA+.014*St(4*H)),$.x+=.012*St(2*H-1)*wA,$.z+=sA*(.011*St(QA*21+1.89*St(3*H))+.007*St(QA*13-4*H))},U=s.clone();U.vertexColors=!0;const b=n(t,U,[[.265,.142,.11],[.227,.225,.191],[.232,.237,.197],[.266,.248,.2],[.293,.246,.19],[.32,.253,.198],[.381,.251,.19],[.421,.249,.18],[.438,.242,.181],[.464,.247,.183],[.495,.243,.177],[.55,.241,.177],[.579,.24,.183],[.588,.242,.183],[.59,.247,.189],[.613,.249,.19],[.697,.237,.182],[.772,.22,.158],[.823,.17,.126],[.855,.082,.082]],.026,($,H,QA)=>{w($,H,QA),$.y+=rE(QA,.49,.68)*(1-rE(QA,.77,.92))*.051*St(H)**2}).geometry,{position:Z,uv:K}=b.attributes,F=[],L=$=>Array.from({length:64},(H,QA)=>{const sA=65*$+QA,nA=iC*(QA/64-.5);return[Z.getX(sA)+.0019*St(nA),Z.getY(sA),Z.getZ(sA)+.0019*wt(nA)]});for(let $=0;$<Z.count;$++){const H=1-K.getY($),QA=iC*(K.getX($)-.5),sA=H>.714?.64:H<.156?.51:1,nA=H>.659&&H<.711?.56:1,wA=1-.38*rE(H,.78,.89),AA=sA*nA*wA*(.98+.04*wt(QA*4-3*H));F.push(AA,AA,AA*1.013)}b.setAttribute("color",new LA(F,3));for(const $ of[9,58])Y(t,g,L($),.0048,!0);const V=og(9545864),O=L(60);for(let $=0;$<64;$++){if($>17&&$<47)continue;const H=Dt(...O[$]).lerp(Dt(...O[($+1)%64]),.09),QA=Dt(...O[$]).lerp(Dt(...O[($+1)%64]),.69);Y(t,V,[H.toArray(),H.clone().lerp(QA,.5).toArray(),QA.toArray()],.00142)}for(const $ of[-1,1]){const H=(wA,AA,JA=.0034)=>{const cA=32+$*(21.56+AA-.218*(wA-27)),RA=wA*65+Math.floor(cA),mA=Dt().fromBufferAttribute(Z,RA).lerp(Dt().fromBufferAttribute(Z,RA+1),cA%1);return mA.addScaledVector(Dt(mA.x,0,mA.z-.016).normalize(),JA).toArray()};for(const wA of[-.25,.25])Y(t,g,Array.from({length:16},(AA,JA)=>H(JA+25,wA)),.0062);Y(t,a,[H(37,0,.009),H(35,.02,.012),H(33,.29,.013)],.0068);const QA=H(33,.29,.016);h(t,J,...QA,.0072,.008,.007);const sA=[$*.23,.545,.166],nA=[$*.132,.625,.386];l(t,s,[$*.159,.756,.052],sA,.096,.106),l(t,s,sA,nA,.078,.087),h(t,g,$*.239,.557,.155,.092,.087,.09,.21),h(t,i,$*.156,.61,.339,.066,.069,.052,-.15),h(t,Q,$*.124,.64,.389,.058,.087,.052,.21)}E.position.set(0,.692,.383),E.rotation.x=-.42,E.scale.setScalar(.87),t.add(E),n(t,s,[[.641,.04,.034],[.69,.184,.15],[.731,.227,.189],[.795,.224,.186],[.841,.206,.168],[.87,.153,.128]],.041,($,H)=>{$.z+=.034,$.y+=.048*wt(H)});const x=[];for(let $=0;$<80;$++){const H=iC*$/80;x.push([.212*St(H),.826+.046*wt(H)+.005*St(5*H),.034+.179*wt(H)])}Y(t,B,x,.019,!0);const j=[],W=[];for(let $=0;$<7800;$++){const H=iC*C(),QA=iC*C(),sA=St(H),nA=wt(H),wA=Dt(sA*(.212+.018*wt(QA)),.826+.046*nA+.005*St(5*H)+.018*St(QA),.034+nA*(.179+.018*wt(QA))),AA=wA.clone().addScaledVector(Dt(sA*wt(QA),St(QA)-.42,nA*wt(QA)),.014*C());AA.x+=.007*(C()-.5),AA.z+=.007*(C()-.5),j.push(...wA.toArray(),...AA.toArray());const JA=new uA(C()>.48?16772830:15975825);W.push(JA.r*.61,JA.g*.61,JA.b*.61,JA.r,JA.g,JA.b)}const c=new vA;c.setAttribute("position",new LA(j,3)),c.setAttribute("color",new LA(W,3)),t.add(new li(c,new qs({vertexColors:!0,transparent:!0,opacity:.53,depthWrite:!1})));for(const[$,H,QA,sA]of[[.822,.161,.134,-.19],[.861,.16,.129,.11],[.886,.149,.124,-.13]]){const nA=m(t,Q,H,QA,0,0,.032);nA.position.set(0,$,.053),nA.rotation.z=sA}const u=new it;t.add(u),u.position.set(-.116,.844,-.071);const q=new qt(1,1,14,46),N=q.attributes.position,y=($,H)=>Dt(-.084*H+.061*St(4.8*H)+$*.068,-.462*H+.016*$*H+.01*St(1.6*ei*H),-.185*(1-Math.exp(-11.8*H))+.031*St(H*3.86)+.011*wt(5.91*$+3*H));for(let $=0;$<N.count;$++){const H=y(N.getX($)*2,.5-N.getY($));N.setXYZ($,H.x,H.y,H.z)}q.computeVertexNormals(),S.side=Bt,G(u,S,q);for(const $ of[.832,.865,.938])Y(u,i,Array.from({length:18},(H,QA)=>y(QA/8.5-1,$).add(Dt(0,0,-.002)).toArray()),.0028);for(let $=0;$<19;$++){const H=y($/9-1,1),QA=H.clone().add(Dt(-.021*C(),-.033-C()*.044,-C()*.019));Y(u,Q,[H.toArray(),H.clone().lerp(QA,.49).add(Dt(.008,0,0)).toArray(),QA.toArray()],.00232)}h(I,g,0,.081,.011,.112,.135,.122);const d=zI(9836074,9,1.4),f=($,H,QA)=>{$.x-=.023*QA*QA,$.z-=.028*QA*QA,$.y+=.008*St(2*H)+.025*wt(H)+.003*wt(5*H+1.7*QA);const sA=.0023*St(36*H+.7*QA)+.0021*wt(9*H-.8*QA);$.z+=wt(H)*sA,$.x+=St(H)*sA},P=n(I,Q,[[.019,.092,.09],[.038,.132,.139],[.084,.154,.152],[.128,.157,.158],[.175,.149,.151],[.211,.133,.136],[.243,.103,.107],[.261,.069,.067],[.264,.045,.044],[.261,.002,.002]],.015,f);n(I,d,[[.023,.101,.092],[.014,.159,.156],[.019,.166,.162],[.038,.164,.164],[.078,.169,.171],[.095,.162,.167],[.099,.146,.148]],.008,($,H,QA)=>f($,H,.064+.181*QA));const _=($,H,QA)=>{const sA=H>.1?.314+.23*(H-.1)/.085:.19,nA=Dt(QA*St($),H,QA*wt($));return f(nA,$,sA),nA.z+=.0036*wt($),nA.toArray()};for(const[$,H,QA,sA]of[[.021,.167,S,.0041],[.043,.169,i,.0022],[.052,.17,i,.0028],[.092,.163,S,.0049],[.118,.159,i,.0021],[.181,.149,i,.0022]])Y(I,QA,Array.from({length:84},(nA,wA)=>_(iC*wA/84,$,H)),sA,!0);for(let $=0;$<14;$++){const H=iC*$/14,QA=(sA,nA)=>_(H+sA,.149+nA,.156-nA*.18);Y(I,i,[QA(0,.02),QA(.115,0),QA(0,-.021),QA(-.115,0)],.0034,!0),Y(I,i,[QA(.224,-.008),QA(.224,0),QA(.224,.009)],.0032)}const IA=new it;I.add(IA),IA.position.set(-.043,.27,-.053),h(IA,B,0,.029,-.007,.051,.046,.049);const rA=[],T=[];for(let $=0;$<4200;$++){const H=iC*C(),QA=2*C()-1,sA=Math.sqrt(1-QA*QA),nA=Dt(sA*St(H),QA,sA*wt(H)),wA=nA.clone().multiplyScalar(.043).add(Dt(0,.029,-.007)),AA=wA.clone().addScaledVector(nA,.007+.012*C());AA.y-=.009*C(),AA.x+=.009*(C()-.5);const JA=new uA(C()<.46?16769465:16773084);rA.push(...wA.toArray(),...AA.toArray()),T.push(JA.r*.52,JA.g*.47,JA.b*.4,JA.r,JA.g,JA.b)}const EA=new vA;EA.setAttribute("position",new LA(rA,3)),EA.setAttribute("color",new LA(T,3)),IA.add(new li(EA,new qs({vertexColors:!0,transparent:!0,opacity:.54,depthWrite:!1})));for(const $ of[A,t,I,u])p($);for(const $ of[U,s,g,d,Q,S,e])$.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 outside=inverseTransformDirection(normal,viewMatrix);
        float fuzz=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.23);
        float amber=smoothstep(-.66,.82,dot(outside,normalize(vec3(-.65,.59,-.65))));
        vec3 fibre=mix(vec3(.079,.069,.084),vec3(.53,.29,.13),amber);
        outgoingLight+=fibre*sqrt(max(diffuseColor.rgb,vec3(.009)))*fuzz;
        outgoingLight+=diffuseColor.rgb*(.025+.071*max(0.,outside.y));
        #include <opaque_fragment>`)};const SA=new xI(1,0),iA=og(16775145,.76),gA=new mt;function aA($,H,QA){const sA=H.attributes,nA=sA.position,wA=new YC(SA,iA,QA);for(let AA=0;AA<QA;AA++){let JA;for(let RA=0;RA<62&&(JA=Math.floor(C()*nA.count),!(sA.normal.getY(JA)>.29&&sA.uv.getY(JA)<.65));RA++);const cA=.0012+.0034*C()**2;gA.position.fromBufferAttribute(nA,JA),gA.position.x+=(C()-.5)*.003,gA.position.y+=cA*.37,gA.rotation.set(1.02*C(),2*C(),1.24*C()),gA.scale.set(cA,.49*cA,cA*.93),gA.updateMatrix(),wA.setMatrixAt(AA,gA.matrix)}$.add(wA)}aA(I,P.geometry,118),aA(t,b,96);const hA=dt(12721);function GA($,H,QA){const sA=new YC(SA,og($===o?9800324:14011600,.96),H);for(let nA=0;nA<H;nA++)QA(nA,gA),gA.rotation.set(.21*hA(),iC*hA(),.28*hA()),gA.updateMatrix(),sA.setMatrixAt(nA,gA.matrix);sA.receiveShadow=!0,$.add(sA)}GA(o,122,($,H)=>{const QA=Math.floor(hA()**.61*9),sA=(hA()-.5)*(.08+.038*St(.34*QA)),nA=-.089+(QA+.51)*.024-.01*(1-Math.abs(sA)*16)+.012*(hA()-.5),wA=91e-5+.0031*hA()**2*(1+.37*wt(sA*100-QA));H.position.set(sA,-.0031-.007*(1-Math.abs(sA)*16),nA),H.scale.set(wA*1.58,wA*.83,wA)}),GA(A,354,($,H)=>{const QA=$<187,sA=hA()*iC,nA=hA()**4,wA=.68+hA()*.33+.29*nA,AA=.0022+.0097*hA()**2*(1-.6*nA);H.position.set((QA?-.129:-.141)+wA*(QA?.109:.135)*wt(sA),AA*.125-.003,(QA?-.145:.149)+wA*(QA?.05:.143)*St(sA)),H.scale.set(1.4*AA,.84*AA,AA*1.27)});const bA=document.createElement("canvas");bA.width=bA.height=96;const WA=bA.getContext("2d"),z=WA.createRadialGradient(48,48,0,48,48,47);z.addColorStop(0,"#170e0cfa"),z.addColorStop(.38,"#291e1bc2"),z.addColorStop(.67,"#30272b1d"),z.addColorStop(1,"#28204200"),WA.fillStyle=z,WA.fillRect(0,0,96,96);const D=new jI(bA),CA=[];for(const[$,H,QA,sA,nA]of[[-.02,.004,1.31,1.19,.67],[-.127,-.077,.62,.568,.92],[-.101,-.106,.308,.226,.94],[.21,.232,.472,.58,.94],[-.115,.242,.47,.54,.89]]){const wA=new PA(new qt(QA,sA,8,8).rotateX(-ei/2),new dC({transparent:!0,map:D,opacity:nA,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));wA.position.set($,.0028,H),A.add(wA),CA.push(wA)}const eA=Dt();return A.userData.performance=($,H,QA)=>{for(const RA of CA){RA.updateWorldMatrix(!0,!1);const mA=RA.geometry.attributes.position;for(let dA=0;dA<mA.count;dA++)eA.set(mA.getX(dA),0,mA.getZ(dA)).applyMatrix4(RA.matrixWorld),mA.setY(dA,QA(eA.x,eA.z)-A.position.y);mA.needsUpdate=!0}const sA=H?1.3:Math.max(0,$),nA=rE(sA,.881,2.58),wA=.022*St(3.4*sA+.6*St(sA)),AA=.118*Math.exp(-(((sA-.698)/.156)**2)),JA=A.userData.glance||0,cA=JA*.591*(1-rE(sA,.836,2.274));I.rotation.order="YXZ",I.rotation.set(.311+AA-.559*nA+wA*.64,JA*(1-rE(sA,.671,1.83))-cA+.021*St(1.63*sA),.067*wt(1.42*sA)),t.rotation.order="YXZ",t.rotation.set(.077-.082*nA+wA*.32+AA*.152,cA,.017*St(2.26*sA)),IA.rotation.set(.081*St(2.22*sA)-.46*AA,0,.1*wt(2.01*sA)),u.rotation.set(.061+.084*St(2.5*sA+.17),.101*wt(3.95*sA)+.05,.107*wt(2.92*sA+.35)-.063)},A.visible=!1,A}const{cos:rt,sin:TA,abs:GC,sqrt:Ui,PI:$I,exp:SI}=Math,{smoothstep:Ct,lerp:WC,clamp:nC}=lA,bC=2*$I,tt=(E=0,A=0,t=0)=>new v(E,A,t),Nt=E=>new uA(E),fE=(E,A={})=>new Xt({color:E,roughness:.83,...A});function GI(E,A,t,I=0,C=0,s=0){const g=new PA(A,t);return g.position.set(I,C,s),E.add(g),g}function XE(E,A,t,I,C,s,g,Q){const S=GI(E,new xt(1,24,18),A,t,I,C);return S.scale.set(s,g,Q),S}function Zi(E,A,t,I){return GI(E,new UI(new tC(t),18,I,6),A)}const Ns=[[-.134,.005,.002,.003],[-.114,.012,.082,.086],[-.077,.01,.116,.116],[-.018,.006,.127,.126],[.029,.001,.121,.122],[.065,-.001,.106,.111],[.092,-.007,.09,.091],[.112,-.016,.069,.071],[.14,-.03,.045,.054],[.174,-.039,.037,.046],[.204,-.041,.027,.034],[.224,-.036,.015,.022],[.232,-.031,.002,.002]],ch=[[-.344,.01,.004,.005],[-.307,.006,.087,.069],[-.242,.003,.12,.104],[-.169,-.003,.121,.101],[-.083,-.006,.117,.091],[.013,-.012,.13,.097],[.105,-.017,.145,.108],[.171,-.021,.142,.105],[.227,.01,.133,.092],[.256,.046,.106,.076],[.281,.08,.058,.051],[.29,.086,.003,.003]],Wi=[[-.606,-.079,.0015,.0019,.041],[-.556,-.101,.029,.032,.069],[-.467,-.118,.072,.071,.095],[-.37,-.132,.086,.082,.091],[-.279,-.122,.087,.085,.068],[-.186,-.081,.076,.071,.035],[-.104,-.044,.057,.062,.016],[-.043,-.014,.04,.052,0],[.04,0,.018,.016,0]],jg=Nt(13521441),_C=Nt(16748854),HE=Nt(4465178),Wg=Nt(16773084),ai=Nt(10112809),ep=Nt(16773077),ap=Nt(16167023),hp=Nt(14517611),xg=Nt(4728607);function Jp(E,A,t){const I=nC(A,0,1)*(E.length-1),C=Math.min(E.length-2,Math.floor(I)),s=I-C,g=E[Math.max(0,C-1)],Q=E[C],S=E[C+1],i=E[Math.min(E.length-1,C+2)];for(let B=0;B<5;B++){const e=g[B]||0,a=Q[B]||0,k=S[B]||0,J=i[B]||0;t[B]=.5*(2*a+(k-e)*s+(2*e-5*a+4*k-J)*s*s+(-e+3*a-3*k+J)*s*s*s)}}const ka=new Float32Array(5);function bh(E){const A=nC((E-.119)/.106,0,1);return-.054-.0067*TA(A*$I)+.0021*A}function Us(E,A,t,I){Jp(E,A,ka);const[C,s,g,Q,S]=ka,i=rt(t),B=TA(t);let e=Q*B,a=s+g*i;if(E===Ns){const k=SI(-((C-.008)**2/.0021+(i+.28)**2/.112)),J=SI(-((C-.106)**2/68e-5+(a-.021)**2/52e-5)),r=SI(-((a-bh(C))**2/12e-6))*Ct(C,.113,.156);e*=1+.145*k-.218*J+.091*SI(-((C-.178)**2/8e-4+(i+.15)**2/.11))-.095*r,a+=.011*Ct(C,.094,.155)*(1-Ct(C,.15,.206))*Math.min(0,i),a+=.007*SI(-((C-.092)**2/47e-5+(i-.68)**2/.024))}return I.set(C,a,S+e)}function LS(E,A,t,I){t=Math.round(t*.46);const C=dt(I),s=A===Ns?52:26,g=A===Ns?48:34,Q=((s+1)*(g+1)+t*5)*3,S=new Float32Array(Q),i=new Float32Array(Q),B=new Float32Array(Q),e=new Uint32Array(s*g*6+t*9);let a=0,k=0;const J=tt(),r=tt(),G=tt(),h=tt(),Y=tt(),n=tt(),l=tt(),m=tt(),p=Nt(16777215);function M(U,b){Us(A,U,b,J),r.subVectors(Us(A,U+6e-4,b,r),Us(A,U-6e-4,b,l)),G.subVectors(Us(A,U,b+.002,G),Us(A,U,b-.002,l)),h.crossVectors(G,r).normalize();const Z=rt(b),K=J.x,F=J.y,L=GC(J.z),V=.5+.23*TA(74*K+3*TA(b*7))+.15*TA(41*F+113*L)+.12*rt(81*K-109*F);if(A===Ns){p.copy(jg).lerp(_C,.22+.43*V);const O=SI(-((K-.104)**2/61e-5+(F-.018)**2/53e-5)),x=SI(-((K-.103)**2/75e-5+(F-.063+.19*L)**2/117e-6+(L-.059)**2/55e-5)),j=SI(-((K-.143)**2/.0026+(L-.032)**2/59e-5+(F-.006)**2/82e-5)),W=Ct(-F+.32*L+.013*V+.0025*rt(139*K+9*b)-.19*Math.max(0,-K),.029,.054),c=SI(-((K-.123)**2/9e-4+(F+.006+(K-.122)*.72)**2/5e-5)),u=SI(-((K-.134)**2/.00118+(F+.019)**2/8e-5));p.lerp(ap,.78*j).lerp(Wg,W).lerp(xg,O*.76).lerp(Wg,x*(.59+.23*V)).lerp(xg,.45*c+.29*u);const q=SI(-((F-bh(K)+.001)**2/8e-6))*Ct(K,.108,.144),N=SI(-((K-.051)**2/.0013+(F+.01)**2/23e-5));p.lerp(HE,q*.98).lerp(ai,N*.46),p.lerp(Wg,.24*SI(-((K-.04)**2/.006+(F-.058)**2/9e-5+(L-.08)**2/58e-5))),p.lerp(_C,.29*SI(-((L-.009)**2/18e-5+(K-.096)**2/.005))),p.lerp(HE,.66*Ct(K,.198,.233)),Y.set(-1,.11-.63*(1-Z),J.z*4.7);const y=.015*SI(-((K-.022)**2/.0031+(F+.028)**2/.00265));return(.004+.025*(1-Ct(K,.014,.125))*(1-.48*Z)+.005*W+y)*(1-.87*O)*(1-.9*q)}if(A===ch){const O=Ct(Z,.36,1);p.copy(jg).lerp(_C,.08+.44*V).lerp(ai,O*.51*V);const x=Ct(-F+.67*K+.023*V,.083,.169);return p.lerp(Wg,x),p.lerp(xg,.41*Ct(-K,.21,.344)),Y.set(-1+.93*x,-.29-.67*Ct(K,.05,.25),J.z*.85),.034+.015*Ct(K,.05,.2)+.015*V+.023*x}return p.copy(jg).lerp(_C,.24*V).lerp(ai,.31*(1-V)).lerp(HE,.7*SI(-((K+.104)**2/.0022))*Ct(Z,.1,.88)),p.lerp(ep,Ct(-K+.018*TA(b*6)+.033*V,.374,.445)),Y.set(-1,.04+.12*rt(9*K),-.17),.067+.035*V}function R(U,b){U.toArray(S,a),h.toArray(i,a),B[a++]=p.r*b,B[a++]=p.g*b,B[a++]=p.b*b}for(let U=0;U<=s;U++)for(let b=0;b<=g;b++)if(M(U/s,bC*b/g),R(J,.76),b&&U){const Z=U*(g+1)+b;e[k++]=Z-g-2,e[k++]=Z-g-1,e[k++]=Z,e[k++]=Z-g-2,e[k++]=Z,e[k++]=Z-1}for(let U=0;U<t;U++){const b=.011+.978*C(),Z=bC*C(),K=M(b,Z)*(.75+.37*C()),F=C()<.137;Y.addScaledVector(h,-Y.dot(h)).normalize(),n.crossVectors(Y,h).normalize();const L=TA(21*Z+86*b+1.12*TA(Z*4+b*21))*.61+.39*TA(34*Z-95*b),V=(C()-.5)*.16+.24*L,O=A===Wi?1-Ct(b,.015,.272):0;O&&(Y.lerp(l.set(-1,.17+.073*L,-.401+.21*L).normalize(),O*.98).normalize(),n.crossVectors(Y,h).normalize()),Y.addScaledVector(n,V).normalize();const x=(A===Ns?64e-5:132e-5)*(1+C()*.68)*(F?.53:1),j=.82+C()*.31+.127*L;h.addScaledVector(n,.094*L+.086*(C()-.5)).normalize();const W=a/3,c=(.18+.14*C()+.054*L)*(1-.781*O);F&&p.multiplyScalar(.63+C()*.59),m.copy(J).addScaledVector(h,-27e-5),R(l.copy(m).addScaledVector(n,-x),j*.83),R(l.copy(m).addScaledVector(n,x),j*.84),m.addScaledVector(Y,K*.49).addScaledVector(h,K*c*.78),R(l.copy(m).addScaledVector(n,-.53*x),j),R(l.copy(m).addScaledVector(n,.53*x),j),m.addScaledVector(Y,K*(F?.89:.51)).addScaledVector(h,K*c*.26),m.y-=K*(.068+.056*L),m.x+=O*.018*L,R(m,j*1.08),e[k++]=W,e[k++]=W+1,e[k++]=W+2,e[k++]=W+1,e[k++]=W+3,e[k++]=W+2,e[k++]=W+2,e[k++]=W+3,e[k++]=W+4}const o=new vA;o.setIndex(new $A(e,1));for(const[U,b]of[["position",S],["normal",i],["color",B]])o.setAttribute(U,new $A(b,3));const w=GI(E,o,Uh());const _shGeo=new vA;_shGeo.setIndex(new $A(e.subarray(0,s*g*6),1));_shGeo.setAttribute("position",o.attributes.position);const _shMat=new dC({colorWrite:!1,depthWrite:!1});if(A===Wi){const U={value:0},b={value:0},Z=w.material.onBeforeCompile;w.material.onBeforeCompile=K=>{Z(K),K.uniforms.sway=U,K.uniforms.lift=b,K.vertexShader=`uniform float sway, lift;
`+K.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float h=smoothstep(0.,.65,-position.x);
        transformed.z+=sway*h*h;
        transformed.y+=lift*h*h;
      `)},w.material.customProgramCacheKey=()=>"curved brush",w.userData.flex=(K,F)=>{U.value=K,b.value=F};const _sdMat=new ek({depthPacking:tk});_sdMat.onBeforeCompile=K=>{K.uniforms.sway=U,K.uniforms.lift=b,K.vertexShader=`uniform float sway, lift;
`+K.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float h=smoothstep(0.,.65,-position.x);
        transformed.z+=sway*h*h;
        transformed.y+=lift*h*h;
      `)};const _sh=new PA(_shGeo,_shMat);_sh.castShadow=!0,_sh.userData._keepShadow=!0,_sh.customDepthMaterial=_sdMat,E.add(_sh)}else{const _sh=new PA(_shGeo,_shMat);_sh.castShadow=!0,_sh.userData._keepShadow=!0,E.add(_sh)}return w.castShadow=!1,w.receiveShadow=!0,w}function Uh(){const E=new IE({vertexColors:!0,side:Bt});return E.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`),A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(clamp(1.-abs(dot(normalize(vViewPosition),normal)),0.,1.),2.15);
      vec3 wn=inverseTransformDirection(normal,viewMatrix);
      vec3 sun=normalize(vec3(-.39,.18,-1.));
      float skyWrap=.5+.5*dot(wn,sun);
      float scatter=pow(clamp(.5+.5*dot(inverseTransformDirection(normalize(vViewPosition),viewMatrix),-sun),0.,1.),4.);
      outgoingLight+=diffuseColor.rgb*(vec3(.046,.037,.03)+skyWrap*vec3(.089,.066,.048));
      outgoingLight+=edge*sqrt(diffuseColor.rgb)*mix(vec3(.13,.104,.085),vec3(1.2,.72,.33),skyWrap*scatter);
      outgoingLight+=edge*sqrt(max(outgoingLight,vec3(0.)))*vec3(.165,.13,.11);
      #include <opaque_fragment>`)},E}function Zh(E,A,t){const I=dt(t),C=new YC(new xI(1,0),new Xt({color:16776178,roughness:.36}),A.length),s=new at;return A.forEach(([g,Q,S,i],B)=>{const e=i*(.37+.74*I());s.makeScale(e,.71*e,.84*e).setPosition(g,Q,S),C.setMatrixAt(B,s)}),E.add(C),C}function Gp(E,A){const t=new it;E.add(t),t.position.set(-.022,.041,A*.067);const I=[],C=[],s=[],g=Nt(16777215),Q=dt(8723+A),S=(k,J,r)=>{const G=GC(k),h=.067*(1-.64*J**1.79)*Ui(1-J),Y=r?-.024*(1-k*k)*TA($I*(J+.2)):0,n=r?.027-.058*G**5.8:-.031,l=-J*.029+n*Ui(1-J)+Y+G*.004;return tt(l,.181*J,A*(.04*J+h*k))},i=(k,J)=>{I.push(k.x,k.y,k.z),C.push(g.r*J,g.g*J,g.b*J)},B=24;for(const k of[!1,!0])for(let J=0;J<=B;J++)for(let r=0;r<=B;r++){const G=2*r/B-1,h=J/B,Y=S(G,h,k);g.copy(HE).lerp(xg,.45+.38*(1-h)),k||g.lerp(jg,.39*(1-h)**3+.06*GC(G)),k&&g.lerp(hp,(1-Ct(GC(G),.41,.95))*TA($I*h)).lerp(_C,Ct(GC(G),.64,.92)*(1-h));const n=I.length/3;i(Y,.84+.29*Q()),r&&J&&s.push(n-B-2,n-B-1,n,n-B-2,n,n-1)}for(let k=0;k<4500;k++){const J=.055+Q()*.89,r=(Q()<.5?-1:1)*(.3+.65*Q()),G=S(r,J,!0),h=I.length/3;g.copy(Wg).lerp(HE,Ct(J,.12,.76)).lerp(_C,Q()*.32),i(G,.6),i(G.clone().add(tt(0,.0018,0)),.85),G.z-=A*r*(.021+Q()*.034)*(1-J),G.x+=.003+.012*Q(),G.y+=.007+Q()*.023,i(G,1.04),s.push(h,h+1,h+2)}for(let k=0;k<1100;k++){const J=Q()*.97,r=(Q()-.5)*2,G=S(r,J,!1),h=I.length/3;g.copy(HE).lerp(_C,Q()*(.32-.26*J)),i(G,.68),i(G.clone().add(tt(0,0,.0018)),.8),G.x-=.001+Q()*.006,G.y+=Q()*.012,G.z+=r*.005,i(G,1.24),s.push(h,h+1,h+2)}const e=new vA;e.setIndex(s),e.setAttribute("position",new LA(I,3)),e.setAttribute("color",new LA(C,3)),e.computeVertexNormals(),GI(t,e,new IE({vertexColors:!0,side:Bt,emissive:1182731}));const a=Array.from({length:29},()=>{const k=.49+.47*Q(),J=1-Q()*.068,r=S(J,k,!0);return[r.x+.002,r.y,r.z,34e-5+Q()*.00143]});return Zh(t,a,503),t}function rp(){const A=new Uint8Array(589824),t=Nt(1576460),I=Nt(4662552),C=Nt(14190648),s=Nt(2363917),g=Nt(0);for(let S=0;S<384*384;S++){const i=(S%384+.5)/384*2-1,B=(Math.floor(S/384)+.5)/384*2-1,e=Math.hypot(i,B),a=Math.atan2(B,i),k=TA(13*a-.76*rt(a*7)),J=rt(a*89+TA(18*a)+e*4)*.18+rt(a*53+e*7)*.19+.27*rt(163*a+e*5)+.178*k+.101*TA(349*a+k*3.1+TA(6*e)),r=e+.021*J,G=SI(-((r-.657)**2/.021))*(.56+.63*J-.46*B);g.copy(I).lerp(C,nC(G,0,1)).lerp(s,Ct(r,.724,.89)),g.lerp(t,1-Ct(Math.hypot(i*1.185,B*.932),.574,.613)),g.multiplyScalar(1-.64*Ct(B,.14,.64)),g.convertLinearToSRGB(),A[S*4]=g.r*255,A[S*4+1]=g.g*255,A[S*4+2]=g.b*255,A[S*4+3]=255}const Q=new iI(A,384,384);return Q.colorSpace=_t,Q.magFilter=Vt,Q.minFilter=WJ,Q.generateMipmaps=!0,Q.needsUpdate=!0,Q}function np(E,A,t,I){const C=dt(872+A),s=414,g=new $A(new Float32Array(s*9),3),Q=[],S=[];for(let e=0;e<s;e++){const a=e%2===0,k=1.35+C()*(I-2.7),J=Math.floor(k),r=a?14+Math.floor(C()*4):1+Math.floor(C()*4),G=k/I*2-1,h=a?1:-1,Y=Nt(a?r===14?3413262:r===15?6891789:10375463:r===4?5514267:r===3?9192991:13009219);Y.multiplyScalar((a?.84:.32)*(.59+.66*C()));const n=(.5+.5*(1-G*G))*(.00177+.0028*C()),l=h*n*(.29+.53*C());Q.push([r*(I+1)+J,k-J,74e-6+C()*144e-6,59e-5+.0014*C(),l,n*(A*.56+G*.34+(C()-.5)*.56)]);for(const m of[.62,.73,.99])S.push(Y.r*m,Y.g*m,Y.b*m)}const i=new vA;i.setAttribute("position",g),i.setAttribute("color",new LA(S,3));const B=GI(E,i,new dC({vertexColors:!0,side:Bt}));return B.frustumCulled=!1,()=>{let e=0;for(const[a,k,J,r,G,h]of Q){const Y=WC(t.getX(a),t.getX(a+1),k)+16e-5,n=WC(t.getY(a),t.getY(a+1),k),l=WC(t.getZ(a),t.getZ(a+1),k);g.setXYZ(e++,Y,n-J*.57,l+J),g.setXYZ(e++,Y,n+J*.57,l-J),g.setXYZ(e++,Y+r,n+G,l+h)}g.needsUpdate=!0}}function ea(E,A){return new Wt({transparent:!0,depthWrite:!1,uniforms:{tint:{value:Nt(E)},gain:{value:A}},vertexShader:`varying float facing;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*normal),normalize(-p.xyz));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying float facing;uniform vec3 tint;uniform float gain;
      void main(){
        float halo=smoothstep(.04,.87,facing);
        gl_FragColor=vec4(tint*(.36+1.12*halo*halo),gain*halo);
      }`})}function op(){const t=new Uint8Array(131072),I=dt(2025),C=37,s=18,g=Array.from({length:C*s},()=>[I()*.76+.12,I()*.79+.11,I()]);for(let S=0;S<512*256;S++){const i=S%512*C/512,B=Math.floor(S/512)*s/256;let e=10,a=10,k=1;for(let r=-1;r<=1;r++)for(let G=-1;G<=1;G++){const h=Math.floor(i)+G,Y=Math.floor(B)+r,n=g[(h+C)%C+(Y+s)%s*C],l=(h+n[0]-i)**2+(Y+n[1]-B)**2;l<e?(a=e,e=l,k=n[2]):l<a&&(a=l)}const J=Ct(Math.sqrt(a)-Math.sqrt(e),0,.189);t[S]=Math.round(65+J*(91+46*k)+29*I())}const Q=new iI(t,512,256,MC);return Q.wrapS=Q.wrapT=RI,Q.magFilter=Vt,Q.minFilter=CI,Q.generateMipmaps=Q.needsUpdate=!0,Q}function Yp(E,A,t){const I=new it;E.add(I),I.position.set(.10827,.0199,A*.0575),I.scale.set(.932,.918,.941),I.rotation.set(-A*.22,-A*.632,.026);const C=rp(),s=new lC({map:C,emissiveMap:C,emissive:16777215,emissiveIntensity:.126,roughness:.154,specularIntensity:.39,clearcoat:.42,clearcoatRoughness:.125,side:Bt,envMapIntensity:.64});s.onBeforeCompile=w=>{w.vertexShader=`attribute vec2 lidUV; varying vec2 lidSpace;
`+w.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 lidSpace=lidUV;`),w.fragmentShader=`varying vec2 lidSpace;
`+w.fragmentShader.replace("#include <opaque_fragment>",`
      float corner=smoothstep(.55,.97,abs(lidSpace.x));
      float softTop=smoothstep(.55,.993,lidSpace.y);
      float water=1.-smoothstep(.018,.099,lidSpace.y);
      outgoingLight*=1.-.65*max(corner,max(softTop,.65*water));
      vec3 corneaRay=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float ridges=.28+.132*sin(corneaRay.x*9.)+.041*sin(43.*corneaRay.x)+.029*cos(corneaRay.x*145.);
      float skyInEye=smoothstep(ridges-.028,ridges+.027,corneaRay.y)*(1.-smoothstep(.5,1.,corneaRay.y));
      float snowInEye=1.-smoothstep(-.83,-.5,corneaRay.y);
      outgoingLight+=(1.-.78*softTop)*(1.-.65*corner)*(vec3(.021,.022,.029)*skyInEye + vec3(.008,.005,.004)*snowInEye);
      outgoingLight+=vec3(.065,.049,.034)*water*(1.-corner)*smoothstep(-.78,-.49,corneaRay.y);
      #include <opaque_fragment>`)};const g=[],Q=[],S=[],i=52,B=19,e=[14786673,10705461,7750439,3348496,2166796,...Array(10).fill(2690827),3479052,6565142,9979428,13002020,13920303],a=new vA;for(let w=0;w<=B;w++)for(let U=0;U<=i;U++){const b=w*(i+1)+U;U&&w&&g.push(b-i-2,b-1,b,b-i-2,b,b-i-1);const Z=Nt(e[w]);S.push(2*U/i-1,(w-4)/10),Q.push(Z.r,Z.g,Z.b)}const k=(i+1)*(B+1),J=new $A(new Float32Array(k*3),3),r=new $A(new Float32Array(k*2),2),G=6*i;a.setIndex(g),a.addGroup(0,4*G,0),a.addGroup(4*G,10*G,1),a.addGroup(14*G,5*G,0),a.setAttribute("position",J),a.setAttribute("uv",r),a.setAttribute("lidUV",new LA(S,2)),a.setAttribute("color",new LA(Q,3));const h=new Xt({vertexColors:!0,roughness:.7,side:Bt}),Y=GI(I,a,[h,s]);Y.frustumCulled=!1;const n=(w,U)=>.0102-13.46*w*w-15.83*U*U,l=np(I,A,J,i),m=ea(16774632,A===1?.719:.836),p=ea(16763541,.593),M=XE(I,m,0,0,0,.00137,.00217,.00304),R=XE(I,p,0,0,0,574e-6,955e-6,.00122);M.rotation.x=A*.23+.31,t.push(M,R);let o=-1;return I.userData.look=(w,U,b)=>{const Z=-A*.00435+U,K=b+8e-4;C.offset.set(-Z/.048,-K/.048);const F=.00574+b*.41,L=.0044-A*.0032+.34*U;if(M.position.set(n(L,F)+26e-5,F,L),R.position.set(n(L-.006,F-55e-5)+29e-5,F-55e-5,L-.006),M.visible=R.visible=w>.51,!(Math.abs(w-o)<1e-4)){o=w;for(let V=0;V<=i;V++){const O=V*2/i-1,x=Math.pow(Math.max(0,1-O*O),.678),j=.0018*O*A+.0014*(1-O*O),W=j-.0035*x,c=W-.009*x*w,u=W+.0183*x*w;for(let q=0;q<=B;q++){const N=q<4?(4-q)/4:q>14?(q-14)/5:0,y=O*(.0235+.006*N),d=Ct(GC(O),.77,1),f=Math.sqrt(Math.max(0,1-.58*O*O)),P=q<=4?WC(c,j-.0212*f,N):q>=14?WC(u,j+.0239*f,N):WC(c,u,(q-4)/10),_=q*(i+1)+V,IA=N*(1-N)*.007;J.setXYZ(_,n(y,P)+IA-.016*N*N-.0017*d,P,y),r.setXY(_,.5+y/.048,.5+P/.048)}}J.needsUpdate=r.needsUpdate=!0,a.computeVertexNormals(),l()}},I.userData.look(1,0,0),I}function lp(E,A,t,I){const C=fE(1379853,{roughness:.43}),s=op(),g=new lC({color:3812394,roughness:.495,bumpMap:s,bumpScale:247e-6,clearcoat:.39,clearcoatRoughness:.284}),Q=fE(5648678),S=XE(E,g,.222,-.0254,0,.0187,.0163,.0237);S.geometry.dispose(),S.geometry=new xt(1,52,38);const i=S.geometry.attributes.position;for(let J=0;J<i.count;J++)i.setZ(J,i.getZ(J)*(.9+.33*i.getY(J)));S.geometry.computeVertexNormals(),Zi(E,Q,[tt(.235,-.032,0),tt(.22,-.048,0),tt(.217,-.052,0)],.00117);const B=dt(482),e=[],a=[];for(const J of[-1,1]){t.push(Gp(E,J)),XE(E,C,.2353,-.026,J*.0103,.0031,.0037,.0064).rotation.x=.485*J,Zi(E,g,[tt(.2372,-.024,J*.0046),tt(.236,-.0213,J*.0096),tt(.234,-.021,J*.014),tt(.23,-.0247,J*.0181)],.00143),A.push(Yp(E,J,I));const r=fE(10055764);for(let G=0;G<5;G++){const h=.162+G*.008,Y=-.042+.0042*TA(G*3.7);XE(E,r,h,Y,J*(.054-.313*(h-.163)),.00117,.00107,86e-5)}for(let G=0;G<15;G++){const h=.154+.042*B(),Y=-.052+.023*B(),n=.066+B()*.059,l=tt(h,Y,J*(.052-.29*(h-.16))),p=new $g(l,l.clone().add(tt(.012,.019,J*n*.44)),l.clone().add(tt(-.023-.092*B(),.05*(B()-.66),J*n))).getPoints(7);for(let M=1;M<p.length;M++){e.push(...p[M-1].toArray(),...p[M].toArray());const R=G%3?.66-.073*M:.046+.012*M;a.push(R,R,R,R,R,R)}}}const k=new vA;k.setAttribute("position",new LA(e,3)),k.setAttribute("color",new LA(a,3)),E.add(new li(k,new qs({vertexColors:!0,transparent:!0,opacity:.41,depthWrite:!1})))}function Mp(E,A,t,I,C){const s=dt(220+C),g=1480,Q=new vA,S=[],i=[],B=[],e=[],a=Nt(16777215);for(let l=0;l<g;l++){const m=.22+s()**1.23*13.46,p=Math.floor(m),M=Math.floor(s()*I),R=p*I+M,o=p*I+(M+1)%I,w=s(),U=m-p;e.push([R,o,(1-w)*(1-U),w*(1-U),(1-w)*U,w*U,(71e-5+83e-5*s())*1.38,(.014+.033*s())*(1-.056*m)]),a.fromBufferAttribute(A.attributes.color,R).lerp(_C,(1-Ct(m,1.9,6.6))*(.053+.116*TA(73*w+21*U)**2)).multiplyScalar(.704+.389*s());for(const b of[.83,.92,1.11])i.push(a.r*b,a.g*b,a.b*b),B.push(0,1,0),S.push(0,0,0)}const k=new LA(S,3),J=new LA(B,3);Q.setAttribute("position",k),Q.setAttribute("normal",J),Q.setAttribute("color",new LA(i,3));const r=GI(E,Q,t);r.frustumCulled=!1,r.receiveShadow=!0;const G=tt(),h=tt(),Y=tt();function n(l,m,p,M,R,o,w,U){return m.fromBufferAttribute(l,p).multiplyScalar(R).addScaledVector(Y.fromBufferAttribute(l,M),o).addScaledVector(Y.fromBufferAttribute(l,p+I),w).addScaledVector(Y.fromBufferAttribute(l,M+I),U)}return()=>{const{position:l,normal:m}=A.attributes;let p=0;for(const[M,R,o,w,U,b,Z,K]of e){n(l,G,M,R,o,w,U,b),n(m,h,M,R,o,w,U,b).normalize(),k.setXYZ(p,G.x-h.z*Z,G.y,G.z+h.x*Z),k.setXYZ(p+1,G.x+h.z*Z,G.y,G.z-h.x*Z);const F=1-Ct(M,1.05*I,5.1*I);G.addScaledVector(h,(.42+.083*F)*K),k.setXYZ(p+2,G.x-(.182+F*.63)*K,G.y-(1-.28*F)*K,G.z);for(let L=0;L<3;L++)J.setXYZ(p++,h.x,h.y,h.z)}k.needsUpdate=J.needsUpdate=!0}}function wp(E,A,t){const I=dt(8393+t),C=[],s=[],g=[],Q=[],S=tt(),i=tt(),B=tt(),e=Nt(5846057),a=Nt(9723198);function k(G,h,Y,n,l,m,p,M,R){const o=new CC().setFromEuler(new FI(0,p,M)),w=(b,Z)=>{const K=TA(Z),F=rt(b)*rt(Z),L=TA(b)*rt(Z);S.set(n*F,l*K,m*L).applyQuaternion(o),S.x+=G,S.y+=h,S.z+=Y,i.set(F/n,K/l,L/m).applyQuaternion(o).normalize()},U=C.length/3;for(let b=0;b<=12;b++)for(let Z=0;Z<18;Z++){w(bC*Z/18,$I*(b/12-.5)),C.push(S.x,S.y,S.z),s.push(i.x,i.y,i.z);const K=.52+.46*b/12;if(g.push(e.r*K,e.g*K,e.b*K),!b)continue;const F=U+18*b+Z,L=U+18*b+(Z+1)%18;b<12&&Q.push(F-18,F,L),b>1&&Q.push(F-18,L,L-18)}for(let b=0;b<R;b++){if(w(bC*I(),-.53+1.98*I()),S.y<-.009)continue;const Z=.0026+.0061*I(),K=35e-5+59e-5*I();B.set(-i.z,0,i.x).normalize().multiplyScalar(K);const F=C.length/3;C.push(S.x-B.x,S.y,S.z-B.z,S.x+B.x,S.y,S.z+B.z),S.addScaledVector(i,.42*Z),C.push(S.x+.47*Z,S.y-.83*Z,S.z+(I()-.5)*Z*.49);const L=.47+.61*I();s.push(i.x,i.y,i.z,i.x,i.y,i.z,i.x,i.y,i.z),g.push(e.r,e.g,e.b,e.r,e.g,e.b,a.r*L,a.g*L,a.b*L),Q.push(F,F+1,F+2)}}k(.007,.007,0,.039,.024,.031,0,0,172),k(.006,.024,0,.026,.039,.023,0,.44,91);for(let G=-1.5;G<=1.5;G++){const h=GC(G)>1;k(h?.022:.032,h?.001:-3e-4,G*.014,h?.021:.024,h?.0169:.018,.0118,-G*.137,-.146,116)}const J=new vA;for(const[G,h]of[["position",C],["normal",s],["color",g]])J.setAttribute(G,new LA(h,3));J.setIndex(Q);const r=GI(E,J,A);return r.castShadow=r.receiveShadow=!0,r}function pp(E,A){const t=A<2,I=A%2?1:-1,C=new it;E.add(C);const s=new vA,g=20,Q=15,S=[],i=[],B=new $A(new Float32Array(Q*g*3),3),e=t?[.019,.062,.069,.066,.06,.056,.048,.041,.037,.033,.03,.031,.03,.027,.024]:[.018,.076,.085,.081,.073,.067,.059,.055,.047,.04,.034,.031,.027,.027,.024],a=Nt(16777215);for(let U=0;U<Q;U++)for(let b=0;b<g;b++){const Z=U*g+b,K=U*g+(b+1)%g,F=U/(Q-1),L=.5+.5*rt(bC*b/g),V=Ct(F+.02*TA(7*b+U)-.085*L,t?.37:.39,t?.77:.82);a.copy(jg).lerp(HE,V).lerp(xg,.19*V*L),a.lerp(_C,(.22+.12*TA(b*3+U))*(1-F)).lerp(ai,.132*(1-F)).multiplyScalar(.82+.09*rt(bC*b/g)),i.push(a.r,a.g,a.b),U&&S.push(Z-g,K-g,Z,K-g,K,Z)}s.setAttribute("color",new LA(i,3)),s.setAttribute("position",B),s.setIndex(S);const k=GI(C,s,Uh());k.frustumCulled=!1,k.castShadow=k.receiveShadow=!0;const J=Mp(C,s,k.material,g,A),r=new it;C.add(r),C.userData.paw=r;const G=C.userData.padContact={point:tt(),gap:0,stance:!0};C.userData.sole=wp(r,k.material,A);const h=[tt(),tt(),tt(),tt()],Y=h[2],n=h[3],l=[0,.5,.571,.071][A],m=Array.from({length:Q},()=>tt()),p=tt(),M=tt();let R=!1,o=0,w=!1;return C.userData.step=(U,b,Z,K,F,L,V)=>{const O=(U/bC+l)%1,x=.51,j=Ct(b,.05,.82)*(1-Z),W=nC((O-x)/(1-x),0,1),c=TA($I*W)**1.57,u=(O<=x?x*.5-O:-x*.5+x*Ct(W,0,1))*(bC/(9.1*.94)),q=(t?.349:.363)+K-Z*(t?.045:.208);C.position.set((t?.166:-.218)-.032*Z,q,I*(t?.059:.061)+F),C.rotation.z=0,C.scale.y=1;const N=Ct(b,.05,.49)*(1-Z);n.set((t?.009:.016)+N*u+Z*(t?.058:.16)+I*.018*(1-N),.018-q+j*c*(t?.085:.083),I*(.004-.011*j*c));const y=V+l*bC,d=L*Math.max(0,TA(y))**1.5;if(n.y+=d*(t?.043:.029),n.z+=I*.027*d,n.x+=.021*L*rt(y),O>.74||N<.03||Z>.35?(R=!1,o=0):!R&&O<=x&&(M.copy(n).add(C.position),M.x+=.012,p.copy(M).multiply(E.scale).applyQuaternion(E.quaternion).add(E.position),R=!0),R){const iA=E.rotation.y,gA=rt(iA),aA=TA(iA),hA=p.x-E.position.x,GA=p.z-E.position.z,bA=(gA*hA-aA*GA)/E.scale.x-C.position.x-.012,WA=I*((aA*hA+gA*GA)/E.scale.z-C.position.z);if(O<=x){const CA=Math.max(GC(bA)/.21,-WA/.058,WA/.136);o=Math.max(o,Ct(CA,.82,1.55))}const z=Ct(N,.03,.53)*(1-Ct(O,x,.74)),D=z*(1-Ct(o,.15,1));n.x=WC(n.x,nC(bA,-.211,.221),D),n.z=WC(n.z,I*nC(WA,-.053,.135),D),n.y+=z*o*.048}G.stance=O<=x&&o<.17||N<.03,G.rest=1-Ct(b,.065,.44),Y.copy(n),Y.y+=t?.078:.12-.071*Z,Y.x+=t?.002+.033*c*j:-.063-.044*Z;const f=(t?.27:.12)*u*N;h[0].set(f,.061,-.013*I);const P=Y.x-f,_=Y.y-.061,IA=Math.hypot(P,_),rA=t?.174:.18,T=rA*rA-.25*IA*IA,EA=Ui(.5*(T+Ui(T*T+27e-6))),SA=t?-.018-.69*EA:.015+.84*EA;h[1].set(f+P*.48-_/IA*SA,.061+_*.48+P/IA*SA,I*.005+.41*n.z),r.position.copy(n),r.rotation.z=-.63*TA(2*$I*W)*j-.21*c*j,w=!0},C.userData.groom=()=>{if(w){w=!1;for(let U=0;U<Q;U++){const b=U<6?0:U<11?1:2,Z=b===0?U/6:b===1?(U-6)/5:(U-11)/3,K=h[Math.max(0,b-1)],F=h[b],L=h[b+1],V=h[Math.min(3,b+2)],O=Z*Z*(3-2*Z),x=.49*Z*(1-Z)**2,j=.49*Z*Z*(Z-1);m[U].set(0,0,0).addScaledVector(K,-x).addScaledVector(F,1-O-j).addScaledVector(L,O+x).addScaledVector(V,j)}for(const U of[6,11])m[U].multiplyScalar(.58).addScaledVector(m[U-1],.21).addScaledVector(m[U+1],.21);for(let U=0;U<Q;U++){const b=m[U],Z=m[Math.max(0,U-1)],K=m[Math.min(Q-1,U+1)],F=Math.atan2(K.x-Z.x,Z.y-K.y),L=e[U],V=WC(t?.53:.565,.82,Ct(U,1,5.93));for(let O=0;O<g;O++){const x=bC*O/g;B.setXYZ(U*g+O,b.x+L*rt(x)*rt(F),b.y+L*rt(x)*TA(F),b.z+L*TA(x)*V)}}B.needsUpdate=!0,s.computeVertexNormals(),J()}},C}function Rp(E,A){const t=document.createElement("canvas");t.width=t.height=64;const I=t.getContext("2d"),C=I.createRadialGradient(32,32,0,32,32,32);C.addColorStop(0,"#100c16f0"),C.addColorStop(.37,"#15101ecc"),C.addColorStop(.67,"#201d304e"),C.addColorStop(1,"#17132400"),I.fillStyle=C,I.fillRect(0,0,64,64);for(let a=0;a<4;a++){const k=a===1||a===2?44:39,J=17+10*a,r=I.createRadialGradient(k,J,2,k,J,10);r.addColorStop(0,"#160f1cc0"),r.addColorStop(1,"#17132400"),I.fillStyle=r,I.fillRect(k-10,J-10,20,20)}const s=new jI(t),g=new qt(.15,.119).rotateX(-$I/2),Q=A.map(()=>GI(E,g,new dC({map:s,transparent:!0,depthWrite:!1}))),S=tt(0,1,0),i=tt(),B=tt(),e=new CC;return a=>{E.updateWorldMatrix(!0,!1);const k=E.position.x,J=E.position.z,r=Math.min(E.position.y,a(k,J));e.copy(E.quaternion).invert();for(let G=0;G<A.length;G++){const h=A[G],Y=Q[G],n=h.userData.paw;n.getWorldPosition(B);let l=a(B.x,B.z);const m=TA(E.rotation.z)*h.position.x,p=nC((l-r)/E.scale.y-m,-.105,.105);h.position.y+=p*.25,h.scale.y=nC(1-.75*p/Math.max(.17,h.position.y),.69,1.26);const M=h.userData.padContact;B.set(.012,0,0),n.localToWorld(B),l=a(B.x,B.z);const R=M.gap=B.y-l;M.point.set(B.x,l,B.z);const o=M.rest*(1-Ct(GC(E.rotation.z),.008,.07))*(1-Ct(R,.024,.042));if(h.userData.sole.position.y=-o*nC(R-.01,0,.008)/(E.scale.y*h.scale.y),Y.material.opacity=1-Ct(R,.025,.108),Y.visible=Y.material.opacity>.01,!Y.visible)continue;const w=B.x,U=B.z,b=.039;i.set(a(w-b,U)-a(w+b,U),2*b,a(w,U-b)-a(w,U+b)),i.normalize().applyQuaternion(e),Y.quaternion.setFromUnitVectors(S,i),B.y=l+.0028+.0018*o,Y.position.copy(E.worldToLocal(B))}}}function mp(E,A,t,I){const C=LS(E,ch,25e3,4418);LS(A,Ns,49800,3198);const s=LS(t,Wi,24500,14),g=dt(712),Q=Zh(t,Array.from({length:58},()=>{const c=.06+.17*g(),u=(g()-.5)*1.72,q=Us(Wi,c,u,tt());return[q.x-.026,q.y+.014,q.z,76e-5+g()*.00184]}),593),S=[],i=[],B=[];lp(A,S,i,B);const e=new it;E.add(e);const a=I(12195363,6,1.05),k=new IC([[.108,-.034],[.12,-.03],[.125,-.019],[.121,-.008],[.125,.004],[.12,.016],[.115,.03],[.108,.033]].map(([c,u])=>new pA(c,u)),56),J=GI(e,k,a);J.scale.set(1.09,1.25,1.09),J.rotation.z=-.72;const r=I(15183983,5,.33);for(const c of[-.023,.021]){const u=GI(J,new Mt(.122,.0018,6,64),r,0,c,0);u.rotation.x=$I*.5}const G=new vA,h=[],Y=[],n=[],l=[],m=[-1,-.966,-.895,-.84,-.7,-.45,-.12,.23,.48,.69,.88,.95,1],p=Nt(13243936),M=Nt(16762230),R=Nt(12340523);for(let c=0;c<=54;c++){const u=c/54,q=.027*TA(5*u)-.135*u+.017*u*u,N=.0285*(.63+.43*Ct(u,.03,.23)),y=.4*TA(5*u-.94)+.153*rt(12.7*u);for(let d=0;d<m.length;d++){const f=m[d],P=N*f,_=-.249*u+.017*f*TA(3.2*u)+.009*f*f*u**5,IA=q+P*rt(y),rA=.112+.041*Ct(u,0,.233)+.012*TA(11*u-.52)+P*TA(y)+.004*rt(3.13*f+2*u)+.033*u*u,T=c===45||c===48||c===49?M:GC(f)>.91?R:p,EA=(.84+.11*TA(f*3+u*2))*(c<2?.58:1);if(h.push(_,IA,rA),l.push(u,.5+.5*f),Y.push(T.r*EA,T.g*EA,T.b*EA),c&&d){const SA=c*m.length+d,iA=SA-m.length;n.push(iA-1,iA,SA,iA-1,SA,SA-1)}}}G.setAttribute("position",new LA(h,3)),G.setAttribute("uv",new LA(l,2)),G.setAttribute("color",new LA(Y,3)),G.setIndex(n),G.computeVertexNormals(),a.side=Bt;const o=I(16777215,2.64,.69);o.vertexColors=!0,o.side=Bt,o.emissive.setHex(10163474),o.sheenColor.setHex(16545893);const w=GI(e,G,o),U={value:0},b={value:0};o.onBeforeCompile=c=>{c.uniforms.wave=U,c.uniforms.raise=b,c.vertexShader=`uniform float wave,raise;
`+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float fall=uv.x*uv.x;
      transformed.y+=fall*(.016*sin(wave-4.*uv.x)+.117*raise);
      transformed.z+=fall*(.019*cos(wave+uv.y-4.*uv.x)+.018*raise);
    `)};const Z=new it;E.add(Z);const K=fE(14982200,{metalness:.75,roughness:.24,emissive:7876623,emissiveIntensity:.17}),F=fE(16765304,{metalness:.72,roughness:.33}),L=fE(5511439);Zi(Z,L,[tt(-.031,.056,0),tt(-.009,.041,.004),tt(0,.037,0)],.0056),GI(Z,new Mt(.013,.003,8,20),K,0,.03,0);const V=XE(Z,K,0,0,0,.028,.027,.028);for(const c of[-.003,.003])GI(Z,new Mt(.0278,.00121,8,32),F,0,c,0).rotation.x=$I/2;const O=fE(2299151);for(let c=0;c<4;c++){const u=c*$I*.5,q=XE(Z,O,.026*rt(u),-.01,.026*TA(u),.0023,.0036,.0036);q.rotation.y=-u,Zi(Z,O,[tt(.026*rt(u),-.012,.026*TA(u)),tt(.018*rt(u),-.021,.018*TA(u)),tt(0,-.027,0)],93e-5)}GI(Z,new Mt(.028,.0025,8,32),K).rotation.x=$I/2;const x=[0,1,2,3].map(c=>pp(E,c));function j(c,u,q,N,y=0,d=0){const f=.017*rt(c*2+.08)*u,P=.007*TA(c)*u,_=TA(2.23*N+.31*TA(N*.7)),IA=(1-u)*TA(N*2.08+.28*TA(N*4.1));C.position.set(-.025*q,.366-.113*q+f,0),C.rotation.z=.456*q+.021*rt(c*2)*u,C.rotation.y=.031*TA(c)*u,C.scale.set(1+.013*rt(c*2)*u,1+.021*_,1+.016*_);for(let bA=0;bA<4;bA++)x[bA].userData.step(c,u,q,f,P*(bA<2?1:-1),y,d);e.position.set(.229-.05*q,.423+f-.018*q,.004*TA(c)*u),e.rotation.z=.29*q+.016*_,U.value=N*5.4+.47*TA(N*1.51),b.value=u*(.79+.19*rt(2*c-.21)),w.rotation.y=.039*u*TA(c-.8)+.033*TA(N*1.3),Z.position.set(.347-.077*q,.294+f-.029*q,0),Z.rotation.x=.35*TA(c)*u,Z.rotation.z=.25*rt(c*2)*u,A.position.set(.307-.063*q+.006*rt(c*2)*u,.495-.012*q-.039*u+.53*f+.004*_,.005*TA(N*1.31)+IA*.008),A.rotation.set(.059*TA(N*1.31)*(1-u)+.043*IA,0,.092*q+.037*TA(N*1.8)+.051*IA+u*.026*TA(2*c-.74)),t.position.set(-.291-.012*q,.369-.202*q+f,-P),t.rotation.z=.026+.07*rt(N*1.6)-.16*u-.124*q-.036*IA,t.rotation.x=.098*TA(N*1.42),t.rotation.y=q*1.29+.193*TA(N*1.86)*(1-u)+.146*TA(c-.68)*u;const rA=.092*TA(N*2.2-.52)+.071*u*TA(c-1.25),T=.024*rt(N*1.82-.39)+.026*u*TA(c*2-.72);s.userData.flex(rA,T),Q.position.set(0,.82*T,.82*rA);const SA=(N+.27*TA(N*.76)+.094*TA(N*1.86)+1.91)%4.46,iA=Ct(SA,0,.064)*(1-Ct(SA,.087,.219)),aA=.0014*Math.tanh(5.3*TA(.97*N+.47*TA(1.6*N)))+4e-4*TA(.64*N),hA=.0016*q+87e-5*TA(1.1*N),GA=nC((1-iA)*(.968-.038*u+.032*TA(N*1.71)),.002,1);for(const bA of S)bA.userData.look(GA,aA,hA);for(let bA=0;bA<2;bA++){const WA=Ct(TA(N*1.91+bA*2.55+.78*TA(.93*N)),.917,.999);i[bA].rotation.set((bA?1:-1)*(.052+.36*WA+.14*u),(bA?1:-1)*(-.14+.16*TA(N*1.72+bA*1.9)+.32*WA),.14*u+.063*TA(c*2-.38)*u+.054*TA(N*2+bA))}}function W(){const c=nC(-E.rotation.z/.22,0,1);if(c<=0)return;const u=x[0].rotation.z,q=GC(u);C.rotation.z-=.107*c,C.position.y-=.017*c,e.position.y-=.083*c,e.rotation.z-=.53*c,A.position.x+=.037*c,A.position.y-=.092*c-.014*q,A.position.z+=.021*u,A.rotation.y=WC(A.rotation.y,.12*u,c),A.rotation.z-=.176*c,Z.position.y-=.051*c,Z.position.z+=.048*u,t.rotation.y+=.33*c,t.rotation.z-=.16*c;for(let N=0;N<2;N++)i[N].rotation.z+=.31*c,x[N].position.y-=.032*c}j(0,0,1,0);for(const c of x)c.userData.groom();return{body:C,collar:e,bell:V,pendant:Z,legs:x,eyes:S,ears:i,shines:B,pose:j,searchSnow:W,ground:Rp(E,x)}}function cp(E,A={}){return new Xt({color:E,roughness:.9,metalness:0,flatShading:!0,...A})}function bp(E){const A=new it,t=new cE,I=.23,C=.1;for(let x=0;x<10;x++){const j=x/10*Math.PI*2+Math.PI/2,W=x%2===0?I:C,c=Math.cos(j)*W,u=Math.sin(j)*W;x===0?t.moveTo(c,u):t.lineTo(c,u)}t.closePath();const s=new QE(t,{depth:.05,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:4});s.translate(0,0,-.025);const g=new Xt({color:11101739,roughness:.325,metalness:.672,emissive:9059601,emissiveIntensity:.25}),Q=new PA(s,g),S=[];for(let x=0;x<10;x++){const j=W=>{const c=W*Math.PI/5+Math.PI/2,u=W%2===0?I:.1;return[Math.cos(c)*u,Math.sin(c)*u,.039]};S.push(0,0,.105,...j(x),...j(x+1))}const i=new vA;i.setAttribute("position",new LA(S,3)),i.computeVertexNormals();const B=[16763760,12145174,16768903,14646311,16756784],e=new Float32Array(90);for(let x=0;x<10;x++){const j=new uA(B[x%B.length]);for(let W=0;W<3;W++)j.toArray(e,(x*3+W)*3)}i.setAttribute("color",new $A(e,3)),A.add(new PA(i,Ip(i,g))),Q.castShadow=!0,A.add(Q),mh(A);const a=new lC({color:11342884,roughness:.53,sheen:.84,sheenColor:16739936,sheenRoughness:.62}),k=pE(),J=new it;for(const x of[-1,1])Qp(J,x,a);const r=new PA(new xt(.023,32,22),a);r.scale.set(1,.85,.8),J.add(r);const G=new PA(new Mt(.012,.0023,8,28),k);G.position.z=.016,J.add(G);const h=new PA(new xI(.011,1),new lC({color:28747,roughness:.16,clearcoat:.93,flatShading:!0}));h.position.z=.017,J.add(h);const Y=[-1,1].map(x=>ip(J,x,a));J.position.set(0,I+.015,.03),A.add(J);const n=new it;n.position.set(0,-.034,-.067),n.rotation.y=Math.PI,A.add(n);const l=new it;Sp(l,a);const m=aa(`给 ${E.toName}`,256,96);m.scale.set(.435,.417,.42),m.position.y=-.048,m.material.side=uC,l.add(m),n.add(l);const p=aa(E.starText,320,128);p.material.side=uC,p.position.set(0,.025,-.055),p.rotation.y=Math.PI,p.rotation.z=-.055,p.scale.setScalar(1.02);for(const x of[-1,1]){const j=new PA(new xt(.0041,14,8),k);j.position.set(x*.149,.044,.012+x*.003),p.add(j)}A.add(p);const M=new CE(Mh.starAmber,1.1,7,1.7);A.add(M);const R=document.createElement("canvas");R.width=R.height=128;const o=R.getContext("2d"),w=o.createRadialGradient(64,64,2,64,64,64);w.addColorStop(0,"#fff0c2aa"),w.addColorStop(.25,"#ffcb6633"),w.addColorStop(1,"#ffcb6600"),o.fillStyle=w,o.fillRect(0,0,128,128);const U=new ni(new _g({map:new jI(R),transparent:!0,depthWrite:!1,opacity:.15,blending:AC}));U.scale.setScalar(1.6),A.add(U);const b=document.createElement("canvas");b.width=b.height=256;const Z=b.getContext("2d"),K=Z.createConicGradient?.(0,128,128)??Z.createLinearGradient(20,20,236,236);for(const[x,j]of[[0,"#ffd98a"],[.27,"#ffe1b3"],[.54,"#ffedd1"],[.8,"#ffbf85"],[1,"#ffd98a"]])K.addColorStop(x,j);Z.strokeStyle=K,Z.beginPath(),Z.arc(128,128,108,0,Math.PI*2),Z.globalAlpha=.18,Z.lineWidth=11,Z.stroke(),Z.globalAlpha=.82,Z.lineWidth=3,Z.stroke();const F=new jI(b);F.colorSpace=_t;const L=new ni(new _g({map:F,transparent:!0,opacity:0,depthWrite:!1}));L.visible=!1,A.add(L);const V=new xI(.022,0),O=Array.from({length:10},(x,j)=>{const W=new PA(V,new dC({color:[16767370,16758384,16771795,16764550][j%4],transparent:!0,opacity:0,depthWrite:!1}));return W.visible=!1,A.add(W),W});return A.userData={halo:U,star:Q,light:M,bow:J,bowTails:Y,note:n,tagPivot:l,hang:m,tag:p,ring:L,sparks:O},A}function Wh(){const E=new it,A={value:new v(0,0,1)},t=Ba(16771274,A),I=Ba(15913640,A),C=new PA(new oC(.32,.21,.0102,40,24,1).translate(0,0,.0039),t);C.castShadow=!0,E.add(C);const s=new oC(1,1,1,40,16,1),g=s.attributes.position,Q=s.attributes.uv;for(let i=0;i<g.count;i++){const B=.5+g.getY(i),e=g.getX(i)*(.315*B+.0018),a=-.006+.1104*B,k=.00885+(.5+g.getZ(i))*(.0044-.0023*B+96e-5*Math.sin(3.14*B));g.setXYZ(i,e,a,k),Q.setXY(i,.5+e/.32,.5+a/.21)}const S=new PA(s,I);E.add(S),E.add(Cp()),mh(E,!0);for(const i of E.children){if(!i.isMesh||i.rotation.x!==0)continue;const B=i.geometry,e=B.attributes.position;let a=!1;for(let k=0;k<e.count;k++){const J=e.getX(k),r=e.getY(k),G=Math.max(0,(Math.abs(J)-.039)/.121);if(G===0)continue;const h=(.0069-.0048*Math.cos(r*25)+.0023*Math.sin(J*20+r*18))*G*G;e.setXYZ(k,J-.0018*G*G*Math.sign(J),r+.00149*Math.sin(23*J)*G,h+e.getZ(k)),a=!0}(a||i===S)&&B.computeVertexNormals()}return E.userData.press=(i,B)=>{const e=lA.smoothstep;A.value.set(e(i-.097,1.83,2.092),e(i,1.83,2.092),1-e(B,.013,.221))},E}function aa(E,A,t){const I=document.createElement("canvas");A*=3,t*=3,I.width=A,I.height=t;const C=I.getContext("2d");Ep(C,A,t),C.fillStyle="#3a1c11";const s=Array.from(String(E??""));let g=Math.floor(t*(s.length<8?.28:.216));g=Math.max(1,Math.min(g,Math.floor((A-80)/Math.max(1,Math.ceil(s.length/3)))));const Q=Math.floor((A-80)/g),S=[];for(;s.length>Q;){const a=Math.ceil(s.length/Q),k=Math.ceil(s.length/a);let J=k;for(let r=Math.max(1,k-2,s.length-Q*(a-1));r<=Math.min(Q,k+2);r++)if(/[，。！？、；,!? ]/.test(s[r-1])){J=r;break}S.push(s.splice(0,J).join(""))}S.push(s.join("")),C.font=`600 ${g}px "Kaiti SC", "Songti SC", "Noto Serif SC", serif`,C.textAlign="center",C.textBaseline="middle";const i=g*1.35,B=t/2-(S.length-1)*i/2;S.forEach((a,k)=>C.fillText(a,A/2,B+k*i));const e=new jI(I);return e.colorSpace=_t,e.anisotropy=4,sp(e,t/A)}function Up(){return kp(Wh())}function Zp(){const E=new it,A=[];for(const i of[-1,1]){const B=new it;A.push({side:i,wrist:B,flex:gp(B,i)}),E.add(B)}const{smoothstep:t,clamp:I}=lA,C=new CC,s=new v,g=new v,Q=new v,S=new v;return E.userData.hold=(i,B,e,a,k)=>{const J=e==="letter",r=e==="pickup",G=e==="inspect";E.position.copy(B.position),E.quaternion.copy(i.quaternion),E.scale.setScalar(J?.87:.74),E.visible=!1,C.copy(E.quaternion).invert().multiply(B.quaternion),Q.set(1,0,0).applyQuaternion(C),S.set(0,0,1).applyQuaternion(C);const h=J?1:I(Q.x*2.1,-1,1),Y=G?t(Math.abs(S.x),.08,.67)*(1-t(Math.abs(S.y),.14,.29)):0;if(G||r){const n=B.userData.hang;n.rotation.x=.04*Math.sin(2.51*k)+.12*Y,n.rotation.y=.059*Math.sin(1.87*k+.42)}for(const{side:n,wrist:l,flex:m}of A){const p=J?n<0:n>0,R=a-(p?.097:0),o=J?t(R,1.38,1.98):r?t(R,.17,.65):1;o>0&&(E.visible=!0);const w=J?t(R,1.82,2.07):r?t(R,.52,.78):1,U=J?1-t(R,1.62,2.45):r?1-t(R,.49,1.62):0,b=n*(p?.97:1.04),Z=Math.sin(2.09*k+.51*n),K=w*(1-(n>0?.51:.24)*Y),F=Math.sin(Math.PI*o);if(s.set(n*h*(J?.133:.111),J?-.065:-.137,J?.011:.035*h).applyQuaternion(C).multiplyScalar(B.scale.x/E.scale.x),!J){s.x=n*Math.max(.079,n*s.x);const O=t(Math.abs(S.x),.819,.993),x=.023*t(-n*S.x*h,.03,.44)*(1-.91*O);s.x+=(n*(.102+x-O*(n>0?.0183:.0144))-s.x)*Y,s.y+=(-.145-s.y)*Y,s.z+=(.021-.009*n-s.z)*Y}l.rotation.set(-.151*U+.021*Z+.024*n-.19*S.y*h*K,-.069*b*(1-K)+.114*S.x*h*K+.035*n,b*(.235+.116*K+.034*F)+.021*Z+.056*Q.y),m(K,U);const L=.014*Math.abs(S.y)+.032*Math.max(0,-n*S.x*h)*(1-Y),V=J?.071+.016*Math.abs(S.y):.066+L;g.set(-n*(J?.012:.029),J?.042:.056,-V),l.position.copy(s).sub(g.applyQuaternion(l.quaternion)),l.position.x+=n*(.036*(1-K)+.014*F),l.position.y-=(J?.51:.49)*(1-o)+.004*n,l.position.z+=(J?.63:.5)*(1-o)+.017*F}},E.userData.carry=(i=0)=>{for(const{side:B,wrist:e,flex:a}of A)e.position.set(B*(.142+.028*i),-.118+.004*B,.046),e.rotation.set(.019*B,0,B*(.337-.084*i)),a(1-i,0)},E.userData.carry(),E.visible=!1,E}function Wp(){const E=new it,A=new it,t=new it;A.position.set(.3,.42,0),A.scale.setScalar(1.04),t.position.set(-.235,.31,0),E.add(A,t);const{body:I,bell:C,pendant:s,legs:g,eyes:Q,ears:S,shines:i,pose:B,searchSnow:e,ground:a}=mp(E,A,t,zI),k=new PA(new xt(.032,16,12),cp(15333887));k.scale.set(.6,.36,.5),k.position.set(.215,-.01,.009);const J=new xt(.009,8,6);for(let Y=0;Y<15;Y++){const n=new PA(J,k.material),l=Y*2.4;n.position.set(-.026+.033*Math.cos(l),.016+.008*Math.sin(3*l),.043*Math.sin(l)),n.scale.setScalar(.53+.52*Math.cos(Y*5)**2),k.add(n)}k.visible=!1,A.add(k);const r=Bp(E),G=new v;function h(Y){e(),a(Y),(k.visible||r[0].userData.snout)&&(k.getWorldPosition(G),E.worldToLocal(G));for(const n of r)n.visible&&n.userData.update(n.userData.snout,G)}return{group:E,parts:{body:I,headPivot:A,tailPivot:t,legs:g,snowPuffs:r,noseSnow:k,eyes:Q,shines:i,ears:S,bell:C,pendant:s},pose:B,ground:h}}const DS=4.4,yp=.5;class up{constructor({scene:A,world:t,hands:I,fox:C,star:s,envelope:g,config:Q,audio:S,ui:i,auto:B}){Object.assign(this,{scene:A,world:t,hands:I,fox:C,star:s,envelope:g,config:Q,audio:S,ui:i,auto:B}),this.recipient=Up(),A.add(this.recipient),this.prints=new Aa(A,t,{paw:!1,goldRgb:[1.85,1.32,.46],max:500}),this.paws=new Aa(A,t,{paw:!0,goldRgb:[1.95,1.42,.54],max:500}),this.reset()}reset(){const A=this.world;this.time=0,this.state="cover",this.intro=0,this.look={yaw:0,pitch:0},this.portrait=0,this.sideNote=0,this.letterFraming=0,this.route=[],this.world.starPatch.visible=!1,this.world.starPatch.position.copy(A.path.curve.getPointAt(.12)),this.world.setChristmasLights(0),this.world.socketMat&&(this.world.socketMat.emissiveIntensity=0),this.world.shootingStar&&this.world.shootingStar.reset(),this.wantPickup=!1,this.wishReady=!1,this.gateCueT=0,this.playedInSnow=!1,this.pendingStep=!1,this.hasMovedOnce=!1,this.hasFollowedGuide=!1,this.snowSeenFor=0,this.wishPulse=0,this.gateStop=A.path.samples[A.path.samples.length-1].clone(),this.gateStop.y=A.heightAt(this.gateStop.x,this.gateStop.z),this.firstBend=A.path.curve.getPointAt(.296);const t=A.path.curve.getTangentAt(.296);this.firstBend.addScaledVector(new v(-t.z,0,t.x),.84),this.scoutRoute=[.105,.15,.195,.236,.269].map(g=>A.path.curve.getPointAt(g)),this.scoutRoute.push(this.firstBend),this.reducedMotion=!this.auto&&matchMedia("(prefers-reduced-motion: reduce)").matches,this.starState="ground",this.prints.clear(),this.paws.clear(),this.pawDown=this.fox.parts.legs.map(()=>!0),A.wake?.reset();const I=A.path.curve.getPointAt(0);this.p={pos:new v(I.x,0,I.z+.7),yaw:Math.PI,target:null,stride:0,side:1,phase:0,moving:0,idleTime:0},this.p.pos.y=A.heightAt(this.p.pos.x,this.p.pos.z);const C=A.path.curve.getPointAt(.06);this.starGroundPos=new v(C.x-.55,0,C.z+.4),this.starGroundPos.y=A.heightAt(this.starGroundPos.x,this.starGroundPos.z)+.22;const s=A.path.curve.getPointAt(.075);this.f={pos:new v(this.starGroundPos.x+.65,0,s.z-.15),yaw:0,rigYaw:0,turnSpeed:0,neckYaw:0,settle:1,turnPhase:0,nod:0,mode:"guard",stride:0,phase:0,moving:0,sitting:1,gagT:-1,recoveryT:0,scoutIndex:0,offerT:-1,offered:!1,deliverT:0},this.f.pos.y=A.heightAt(this.f.pos.x,this.f.pos.z),this.star.visible=!0,this.star.userData.light.intensity=.72,this.star.userData.star.material.emissiveIntensity=.68,this.star.userData.halo.material.opacity=.12,this.star.position.copy(this.starGroundPos),this.star.rotation.set(.15,.3,0),this.star.scale.setScalar(1),this.recipient.visible=!1,this.envelope.visible=!1,this.envelope.scale.setScalar(.001),this.fox.group.position.copy(this.f.pos),this.fox.group.rotation.set(0,this.f.yaw-Math.PI/2,0),this.pickupT=-1,this.awakenT=-1,this.litSince=-1,this.awakenMeteorFired=!1,this.bellStrike=-1,this.deliverT=-1,this.deliverTarget=this.gateStop.clone().add(new v(.32,0,-1.65)),this.deliverTarget.y=A.heightAt(this.deliverTarget.x,this.deliverTarget.z),this.shimmerT=-1,this.shimmerChimed=!1,this._envChimed=!1,this.audio.setLayer(0),this.inspect={yaw:.3,pitch:.15,pending:0,turnAge:1,anchor:new v},this.camPos=new v,this.camLook=new v,this.carryForward=new v(0,0,-1),this.camInit=!1,this.pullbackT=-1,this.placeT=-1,this.placeSpot=this.world.basePos.clone().add(new v(0,0,1.05)),this.letterT=-1,this.toastUntil=-1,this.flippedOnce=!1,this.holdWalk=!1,this._wasHoldingWalk=!1,this.wishing=!1,this.wishGlow=0,this.lookActive=!1,this.look.yaw=this.look.pitch=0,this.foxReactT=-1,this.replyT=-1,this.replyKind=null,this.intents=[],this.autoScript=this.auto?Kp():[];for(const g of this.world.lanterns)g.setGlow(g.baseGlow);this.world.baseLight.intensity=.35,this.hands.visible=!1,this.fox.parts.noseSnow.visible=!1,this.fox.pose(0,0,1,0),this.fox.ground?.(this.world.heightAt),this._updateStar(0),this.star.rotation.set(.15,.3,0);for(const g of this.fox.parts.snowPuffs)g.visible=!1;this.ui&&this.ui.resetTransient&&this.ui.resetTransient(),this._syncUi()}queueIntent(A){if(A.type==="reply"&&this.state==="letter"){this._handleIntent(A);return}this.intents.push(A)}_progress(A){const t=this.world.path.samples;let I=0,C=1/0;for(let s=0;s<t.length;s++){const g=(t[s].x-A.x)**2+(t[s].z-A.z)**2;g<C&&(C=g,I=s)}return I/(t.length-1)}update(A){if(this.time+=A,this.auto)for(const t of this.autoScript)!t.fired&&this.time>=t.t&&(t.fired=!0,this.intents.push(t.intent));for(;this.intents.length;)this._handleIntent(this.intents.shift());if(this.holdWalk&&this.state==="walk"){if(this.pendingStep=!1,this.starState==="ground")this.p.pos.distanceTo(this.starGroundPos)>=2.15&&!this.p.target&&(this.hasMovedOnce=!0,this.p.target=this.starGroundPos.clone().add(new v(.2,0,1.28)));else if(this.starState==="carried"&&!this._atGate()){const t=this._progress(this.p.pos),I=this.playedInSnow?1:.25;if(t<I-.004){this.hasMovedOnce=!0,this.playedInSnow&&(this.hasFollowedGuide=!0),this.route.length=0;const C=Math.min(I,t+.036);this.p.target=this.world.path.curve.getPointAt(C)}}}else!this.holdWalk&&this._wasHoldingWalk&&this.state==="walk"&&(this.route.length=0,this.p.target=null);this._wasHoldingWalk=this.holdWalk,this.state==="intro"&&((this.intro+=A)>=1.45||this.reducedMotion)&&(this.state="walk"),!this.lookActive&&(this.state!=="walk"||this.p.idleTime>2.2)&&(this.look.yaw*=Math.exp(-3*A),this.look.pitch*=Math.exp(-3*A)),this._updatePlayer(A),!this.playedInSnow&&this.state==="walk"&&this.starState==="carried"&&this._progress(this.p.pos)>=.245&&(this.playedInSnow=!0,this.state="gag",this.holdWalk=!1,this.p.target=null,this.route.length=0),this._updateFox(A),this.pendingStep&&this.state==="walk"&&!this.p.target&&!this.holdWalk&&(this.pendingStep=!1,this._handleIntent({type:"advance"})),this._atGate()&&this.f.mode==="arrive-sit"&&(this.gateCueT+=A),this.wantPickup&&this.f.offered&&!this.p.target&&this.state==="walk"&&this._handleIntent({type:"pickup"}),this._updateStar(A),this._updateBeats(A),this.world.shootingStar&&this.world.shootingStar.update(A),this._fastSeek||this._syncUi()}_beginPlaceStar(){this.wishing=!1,this.wishReady=!0,this.wishPulse=1.15,this.route.length=0,this.p.target=null,this.state="placing",this.starState="placing",this.placeT=0,this.placeFrom=this.star.position.clone(),this.releaseYaw=this.star.rotation.y,this.audio.placeStar(),this._haptic(16)}_handleIntent(A){switch(A.type){case"holdWalk":this.state==="walk"&&(this.holdWalk=!!A.active,A.active?this.hasMovedOnce=!0:this._wasHoldingWalk&&(this.route.length=0,this.p.target=null,this._wasHoldingWalk=!1));break;case"start":this.state==="cover"&&(this.state="intro");break;case"advance":{if(this.state!=="walk"||this.p.target){!this.auto&&this.starState==="carried"&&["walk","gag"].includes(this.state)&&(this.pendingStep=!0);break}if(this.hasMovedOnce=!0,this.starState==="ground")this.p.pos.distanceTo(this.starGroundPos)>=2.15&&(this.p.target=this.starGroundPos.clone().add(new v(.2,0,1.28)));else if(this.starState==="carried"&&!this._atGate()){const t=this._progress(this.p.pos);this.playedInSnow&&(this.hasFollowedGuide=!0);const I=this.playedInSnow?1:.25;this._followRoute(t+.14>=I?I:t+.12)}break}case"route":this.state==="walk"&&this.starState==="carried"&&(this.hasMovedOnce=!0,this.playedInSnow&&(this.hasFollowedGuide=!0),this._followRoute(A.progress));break;case"pickup":if(this.state!=="walk"||this.starState!=="ground")break;if(this.wantPickup=!0,!this.p.target&&this.p.pos.distanceTo(this.starGroundPos)>=2.15){this._handleIntent({type:"advance"});break}this.state==="walk"&&!this.p.target&&this.f.offered&&this.starState==="ground"&&this.p.pos.distanceTo(this.starGroundPos)<2.15&&(this.wantPickup=!1,this.state="pickup",this.starState="pickup",this.pickupT=0,this.p.target=null,this.p.yaw=Math.atan2(this.starGroundPos.x-this.p.pos.x,this.starGroundPos.z-this.p.pos.z),this.pickupFrom=this.star.position.clone(),this.inspect.yaw=0,this.inspect.pitch=0,this._haptic(12),this.audio.chime());break;case"flip":this.state==="inspect"&&(this.inspect.pending=this.reducedMotion?0:Math.PI+this.inspect.pending*(1-lA.smoothstep(this.inspect.turnAge,0,.554)),this.inspect.turnAge=0,this.inspect.yaw+=Math.PI,this.flippedOnce=!0,this.audio.chime(),this._haptic(8));break;case"continue":this.state==="inspect"&&(this.state="walk",this.starState="carried",this.f.mode="scoutFirstBend",this.audio.setLayer(1));break;case"wish":this.wishing=A.active&&this.canWish();break;case"finish-wish":this.wishing&&this.canWish()&&this.wishGlow>=.72?this._beginPlaceStar():this.wishing=!1;break;case"ringBell":this.pullbackT>=0&&(this.bellStrike=this.time,this.audio.chime());break;case"foxTap":this.foxReactT<0&&(this.foxReactT=0,this.audio.foxBell(),this._haptic(8));break;case"skyTap":this.world.shootingStar&&!["cover","letter"].includes(this.state)&&(this.world.shootingStar.trigger(this.p.pos,this.time*.618%1),this.audio.shootingStar());break;case"reply":this.replyKind=A.kind,this.replyT=0,this._haptic(A.kind==="yes"?18:8),this.ui&&this.ui.showReply(A.kind,this.config);break}}_atGate(){return this.state==="walk"&&!this.p.target&&this.starState==="carried"&&this.p.pos.distanceTo(this.gateStop)<.26}canWish(){return this._atGate()&&!this.wishReady}_haptic(A){!this.auto&&typeof navigator<"u"&&navigator.vibrate&&navigator.vibrate(A)}_followRoute(A){const t=Math.round(this._progress(this.p.pos)*120),I=Math.round(A*120);if(!(I<=t)){this.route=[];for(let C=t+4;C<I;C+=4)this.route.push(this.world.path.samples[C]);this.route.push(this.world.path.samples[I]),this.p.target=this.route.shift()}}_updatePlayer(A){const t=this.p,I=1.52,C=.52;if(t.target&&(this.state==="walk"||this.state==="approach-base")){const s=t.target.x-t.pos.x,g=t.target.z-t.pos.z,Q=Math.hypot(s,g);if(Q<.08)t.target=this.route.shift()??null;else{const S=Math.atan2(s,g);t.yaw=SC(t.yaw,S,8,A);const i=Math.min(I*A,Q);if(t.pos.x+=s/Q*i,t.pos.z+=g/Q*i,t.moving=Math.min(1,t.moving+A*6),t.idleTime=0,t.phase+=i*3.4,t.stride+=i,t.stride>=C){t.stride-=C,t.side*=-1;const B=-Math.cos(t.yaw)*.11*t.side,e=Math.sin(t.yaw)*.11*t.side;this.prints.spawn(t.pos.x+B,t.pos.z+e,t.yaw,this._progress(t.pos)),this.audio.footstep("player",0)}}}else t.moving=Math.max(0,t.moving-A*5),t.idleTime+=A;t.pos.y=this.world.heightAt(t.pos.x,t.pos.z)}_updateFox(A){const t=this.f,I=this.world.path,C=2.7;let s=null,g=C,Q=0;if(t.mode==="guard")t.sitting=Math.min(1,t.sitting+A*4),this.state==="walk"&&!this.p.target&&this.starState==="ground"&&this.p.pos.distanceTo(this.starGroundPos)<2.15&&!t.offered?(t.mode="offer",t.offerT=0,t.sitting=.2):t.yaw=SC(t.yaw,Math.atan2(this.p.pos.x-t.pos.x,this.p.pos.z-t.pos.z),5,A),t.moving=Math.max(0,t.moving-A*5);else if(t.mode==="offer"){t.offerT+=A,t.sitting=Math.max(0,t.sitting-A*5),t.moving=0;const p=Math.atan2(this.starGroundPos.x-t.pos.x,this.starGroundPos.z-t.pos.z);t.yaw=SC(t.yaw,t.offerT<.45?p:Math.atan2(this.p.pos.x-t.pos.x,this.p.pos.z-t.pos.z),7,A),(t.offerT>.72||this.starState!=="ground")&&(t.mode="guard",t.offered=!0)}else if(t.mode==="scoutFirstBend")s=this.scoutRoute[t.scoutIndex],g=3.15,t.sitting=Math.max(0,t.sitting-A*7),Math.hypot(t.pos.x-s.x,t.pos.z-s.z)<.14&&(t.scoutIndex++,s=this.scoutRoute[t.scoutIndex],s||(this.snowPlayFrom=t.pos.clone(),t.mode="snowPlay",t.gagT=0));else if(t.mode==="snowPlay"){t.gagT+=A;const p=t.gagT%1.55/1.55,M=lA.smoothstep(p,.12,.39)*(1-lA.smoothstep(p,.61,.93));t.pos.lerpVectors(this.snowPlayFrom,this.world.playSnow,.79*lA.smoothstep(t.gagT,.11,.57)+.05*M),t.yaw=SC(t.yaw,Math.atan2(this.world.playSnow.x-this.snowPlayFrom.x,this.world.playSnow.z-this.snowPlayFrom.z),8,A),this.state==="gag"&&(this.snowSeenFor+=A,this.snowSeenFor>=1.25&&t.gagT%1.55>1.43&&(t.mode="peek",t.gagT=0))}else if(t.mode==="lead"||t.mode==="waitAhead"){const p=this._progress(this.p.pos),M=t.pos.distanceTo(this.p.pos);if(p>.91)t.mode="arrive",s=this.world.gateFox;else if(t.mode==="waitAhead"&&M>2.15&&!this.p.target)t.sitting=Math.min(1,t.sitting+A*3),t.yaw=SC(t.yaw,Math.atan2(this.p.pos.x-t.pos.x,this.p.pos.z-t.pos.z),4,A);else{const R=Math.min(.965,p+.092);s=I.curve.getPointAt(R);const o=I.curve.getTangentAt(R);s.addScaledVector(new v(-o.z,0,o.x),.64),g=M>4.3?1.15:2.02,t.sitting=Math.max(0,t.sitting-A*5),t.mode=!this.p.target&&M>2.65&&t.pos.distanceTo(s)<.58?"waitAhead":"lead"}}else if(t.mode==="peek")t.gagT+=A,t.moving=0,t.yaw=SC(t.yaw,Math.atan2(this.p.pos.x-t.pos.x,this.p.pos.z-t.pos.z),6,A),t.gagT>=1.1&&(t.mode="comeback",t.recoveryT=0);else if(t.mode==="comeback"){t.recoveryT+=A;const p=Math.min(.98,this._progress(this.p.pos)+.084);s=I.curve.getPointAt(p);const M=I.curve.getTangentAt(p);if(s.addScaledVector(new v(-M.z,0,M.x),.83),g=lA.lerp(.9,2.05,lA.smoothstep(t.recoveryT,0,.75)),t.sitting=Math.max(0,t.sitting-A*6),t.pos.distanceTo(s)<.25&&t.recoveryT>1.05){t.mode="lead",this.state="walk";const R=Math.max(2.8,Math.min(4.8,this.config.walkLine.length*.16));this.toastUntil=this.time+R}}else if(t.mode==="arrive")s=this.world.gateFox,g=C,t.pos.distanceTo(s)<.23&&(t.mode="arrive-sit");else if(t.mode==="arrive-sit")t.sitting=Math.min(1,t.sitting+A*4),t.moving=Math.max(0,t.moving-A*5),t.yaw=SC(t.yaw,Math.atan2(this.p.pos.x-t.pos.x,this.p.pos.z-t.pos.z),4,A);else if(t.mode==="deliver-run")s=this.deliverTarget,g=2.4,t.sitting=Math.max(0,t.sitting-A*6),t.pos.distanceTo(s)<.18&&(t.mode="deliver-present",t.deliverT=0,this.audio.foxBell());else if(t.mode==="deliver-present"){t.deliverT+=A,t.sitting=Math.min(1,t.sitting+A*4.5),t.moving=Math.max(0,t.moving-A*6);const p=this.pullbackT>=0?this.world.baseTop:this.p.pos;t.yaw=SC(t.yaw,Math.atan2(p.x-t.pos.x,p.z-t.pos.z),4,A)}if(s&&t.mode!=="peek"){const p=s.x-t.pos.x,M=s.z-t.pos.z,R=Math.hypot(p,M);if(R>.06){const o=Math.atan2(p,M);t.yaw=SC(t.yaw,o,9,A);const w=Math.max(.18,Math.cos(o-t.yaw)),U=Math.min(g*w,R*5)*A;t.pos.x+=p/R*U,t.pos.z+=M/R*U,t.moving=lA.damp(t.moving,Math.min(1,U/A/2),10,A),t.phase+=U*9.1,Q=U/A,t.stride+=U;const b=Math.PI/9.1;t.stride>=b&&(t.stride-=b,this.audio.footstep("fox",t.pos.distanceTo(this.p.pos)))}else t.moving=Math.max(0,t.moving-A*6)}else t.mode!=="peek"&&(t.moving=Math.max(0,t.moving-A*6));t.pos.y=this.world.heightAt(t.pos.x,t.pos.z);const S=this.fox.group;S.position.copy(t.pos);const i=lA.smoothstep,B=lA.damp,e=lA.clamp(FS(t.yaw-t.rigYaw)*24,-6.98,6.98);t.turnSpeed=B(t.turnSpeed,e,41,A),t.rigYaw+=t.turnSpeed*A;const a=i(Math.abs(t.turnSpeed),1.73,5.42)*(1-i(t.moving,.13,.46));t.turnPhase+=Math.abs(t.turnSpeed)*2.31*A,t.settle=B(t.settle,t.sitting*(1-.54*a),22,A),S.rotation.y=t.rigYaw-Math.PI/2,S.rotation.z=0,this.fox.pose(t.phase,t.moving,t.settle,this.time,a,t.turnPhase);const k=this.fox.parts.headPivot,J=Math.atan2(this.p.pos.x-t.pos.x,this.p.pos.z-t.pos.z),r=FS(J-t.yaw),G=1-i(Math.abs(r),1.63,Math.PI),h=lA.clamp(r,-.85,.85)*G*(1-.75*t.moving);if(k.rotation.y=lA.clamp(h+FS(t.yaw-t.rigYaw)*.55,-1,1),this.foxReactT>=0&&(S.position.y+=Math.sin(Math.PI*this.foxReactT/.85)*.19,this.fox.parts.tailPivot.rotation.y=Math.sin(this.foxReactT*30)*.42,this.fox.parts.pendant.rotation.x=Math.sin(this.foxReactT*34)*.5),t.mode==="arrive-sit"){const p=this.wishing||["approach-base","placing","awakening"].includes(this.state)?1:lA.smoothstep(this.gateCueT,.12,.55)*(1-lA.smoothstep(this.gateCueT,1.2,2)),M=this.world.baseTop,R=Math.atan2(M.x-t.pos.x,M.z-t.pos.z);k.rotation.y=SC(k.rotation.y,R-t.yaw,4,p*.22),t.nod=B(t.nod,p,17,A),k.rotation.z+=t.nod*.42}else if(t.mode==="offer"){const p=Math.sin(Math.PI*t.offerT/.72);k.position.y-=p*.11,k.rotation.z-=p*.25}else if(t.mode==="deliver-present"){const p=Math.sin(Math.PI*lA.clamp(t.deliverT/.75,0,1));k.position.y-=p*.13,k.rotation.z-=p*.34,this.fox.parts.tailPivot.rotation.y=Math.sin(this.time*6.5)*.32}else if(t.mode==="snowPlay"){const p=t.gagT%1.55/1.55,M=Math.sin(Math.PI*lA.smoothstep(p,.08,.37)),R=lA.smoothstep(p,.28,.43)*(1-lA.smoothstep(p,.7,.94));S.position.y+=M*(t.gagT<1.55?.19:.034),S.rotation.z=-.22*R,k.position.y-=.1*R,k.rotation.z-=.29*R;for(let o=0;o<2;o++)this.fox.parts.legs[o].rotation.z+=Math.sin(t.gagT*28+o*Math.PI)*.72*R}else if(t.mode==="peek"){const p=lA.smoothstep(t.gagT,.42,.57)*(1-lA.smoothstep(t.gagT,.91,1.1));k.rotation.y+=Math.sin(t.gagT*27)*.42*p,k.rotation.z+=Math.cos(t.gagT*27)*.17*p,S.position.y-=.09*Math.sin(Math.PI*lA.smoothstep(t.gagT,0,.66)),this.fox.parts.tailPivot.rotation.y=Math.sin(t.gagT*12)*.28}if(t.mode==="peek"||t.mode==="snowPlay")t.neckYaw=k.rotation.y;else{const p=lA.clamp(k.rotation.y,-1.428,1.428),M=lA.clamp((p-t.neckYaw)*18,-7.2-t.turnSpeed,7.2-t.turnSpeed);t.neckYaw+=M*A,k.rotation.y=t.neckYaw}t.mode!=="arrive-sit"&&(t.nod=B(t.nod,0,17,A),k.rotation.z+=t.nod*.42);const Y=this.fox.parts.noseSnow,n=1-lA.smoothstep(t.gagT,.574,.837);Y.visible=t.mode==="peek"&&n>.002,Y.scale.set(.67*n,.394*n,.608*n);const l=t.mode==="peek",m=t.mode==="snowPlay"?t.gagT%1.55-.48:l?t.gagT-.557:this.foxReactT;for(const p of this.fox.parts.snowPuffs){if(p.visible=m>=0&&m<.56,p.userData.snout=l,!p.visible){p.userData.released=!1;continue}p.userData.age=m}this.fox.ground?.(this.world.heightAt),this._pawContacts(A,Q),this.world.wake?.exhale(this)}_pawContacts(A,t){const I=this.f,C=I.mode==="snowPlay",s=this.fox.parts.legs;for(let g=0;g<s.length;g++){const Q=s[g].userData.padContact;if(!Q)continue;const S=this.pawDown[g],i=(C||Q.stance)&&Q.gap<(S?.035:.023);if(this.pawDown[g]=i,!i||S||Q.gap<-.045||!C&&t<=0)continue;const B=Q.point;this.paws.spawn(B.x,B.z,I.rigYaw,this._progress(B)),this.world.wake?.step(B.x,B.z,I.rigYaw,this.time,C?1.85:t)}this.paws.follow(this.world.heightAt,I.pos,I.rigYaw,A)}_updateStar(A){const t=this.star;t.visible=!0;const I=t.userData,C=this.time;if(I.bowTails)for(let h=0;h<I.bowTails.length;h++)I.bowTails[h].rotation.x=Math.sin(C*2.2+h*1.7)*.22;I.tagPivot&&(I.tagPivot.rotation.z=Math.sin(C*1.3)*.14);const s=this.starState==="carried"?.52:["pickup","inspect"].includes(this.starState)?.7:this.starState==="ground"?.94:1.16,g=t.scale.x+(s-t.scale.x)*Math.min(1,6*A);t.scale.setScalar(g);const Q=I.light;if(this.wishing&&this.canWish()){const h=Math.floor(this.wishGlow*5);this.wishGlow=Math.min(1,this.wishGlow+A/1.35);const Y=Math.floor(this.wishGlow*5);Y>h&&(this.audio.wishTick(Y),this._haptic(6)),this.wishGlow>=1&&this._beginPlaceStar()}else this.state==="walk"&&!this.wishReady&&(this.wishGlow=Math.max(0,this.wishGlow-A*2.2));if(this.world.socketMat){const h=this.canWish()?.28+.22*Math.sin(C*3.2)+this.wishGlow*.9:this.starState==="placed"?.18:0;this.world.socketMat.emissiveIntensity=h}const S=lA.smoothstep(this.wishGlow,0,1);this.wishPulse=Math.max(0,this.wishPulse-A);const i=this.wishPulse/1.15,B=this.wishing||i>0;if(I.ring.visible=B,B){const h=.94+.06*Math.sin(C*5);I.ring.scale.setScalar(this.wishing?.87+.29*S:1.08+(1-i)*1.12),I.ring.material.opacity=this.wishing?(.18+.6*S)*h:i*i*.72,I.ring.material.rotation=C*.42}for(let h=0;h<I.sparks.length;h++){const Y=I.sparks[h];if(Y.visible=B&&(i>0||this.wishGlow>h/13),!Y.visible)continue;const n=h*Math.PI*2/I.sparks.length+C*(this.wishing?1.9:.65),l=this.wishing?.55-S*.12:.46+(1-i)*.63;Y.position.set(l*Math.cos(n),l*Math.sin(n),.13+.12*Math.sin(n*2)),Y.material.opacity=this.wishing?.86:i,Y.scale.setScalar(.65+.35*Math.sin(C*9+h))}const e=this.f.pos.clone();this.state==="gag"&&e.lerp(this.world.starPatch.position,.42);const a=e.sub(this.p.pos).setY(0).normalize(),k=new v(-a.z,0,a.x),J=this.starState==="carried";if(J&&this.camInit){const h=new v(-this.carryForward.z,0,this.carryForward.x).normalize();this.inspect.anchor.copy(this.camPos).addScaledVector(this.carryForward,1.04).addScaledVector(h,(-.23+.144*(this.portrait||0))*(1-.62*S)),this.inspect.anchor.y-=.36-.21*S-.038*this.portrait}else this.inspect.anchor.copy(this.p.pos).addScaledVector(a,.96).addScaledVector(k,-.15+.14*(this.portrait||0)).add(new v(0,.92,0)),!this.auto&&["pickup","inspect"].includes(this.state)&&(this.inspect.anchor.addScaledVector(k,-.218*this.sideNote-.063*this.portrait),this.inspect.anchor.y+=.092);const r=this.world.starPatch;if(r.visible=this.starState==="carried"&&this.state!=="approach-base",this.world.wishBounce.intensity=r.visible?.34+S*.57:0,r.visible){const h=Math.min(.96,this._progress(this.p.pos)+.06),Y=this.world.path.curve.getPointAt(h);this.state==="gag"&&this.f.mode!=="comeback"&&Y.copy(this.world.playSnow),r.position.lerp(Y,1-Math.exp(-5*A));const n=Math.hypot(r.position.x-this.world.playSnow.x,r.position.z-this.world.playSnow.z);r.position.y=this.world.heightAt(r.position.x,r.position.z)+.06+.035*(1-lA.smoothstep(n,.12,1.1)),this.world.wishBounce.position.copy(r.position).lerp(this.p.pos,.38),this.world.wishBounce.position.y=r.position.y+1.01}const G=["awakening","placed"].includes(this.starState);if(I.tag.visible=this.starState==="inspect",I.bow.visible=!G,I.note.visible=I.tagPivot.visible=["inspect","pickup","ground"].includes(this.starState),I.halo.material.opacity=this.starState==="placed"?.65:J?.19+S*.28:.12,I.star.material.emissiveIntensity=this.starState==="placed"?1.16:this.starState==="carried"?.85+S*.72:.8,this.starState==="ground")Q.intensity=.72,t.position.y=this.starGroundPos.y+Math.sin(this.time*1.8)*.04,t.rotation.y=Math.atan2(this.camPos.x-t.position.x,this.camPos.z-t.position.z);else if(this.starState==="inspect"){Q.intensity=.16,this.inspect.turnAge+=A;const h=lA.smoothstep(this.inspect.turnAge,0,.554),Y=this.inspect.pending*(1-h);Math.abs(Math.sin((this.inspect.yaw-Y)/2))>.7&&!this.flippedOnce&&(this.flippedOnce=!0,this.audio.chime(),this._haptic(8)),t.position.lerp(this.inspect.anchor,1-Math.exp(-8*A)),t.rotation.y=SC(t.rotation.y,Math.atan2(this.camPos.x-t.position.x,this.camPos.z-t.position.z)+this.inspect.yaw-Y+Math.sin(C*.9)*.12,this.inspect.turnAge<.712?21:10,A),t.rotation.x+=(this.inspect.pitch-t.rotation.x)*Math.min(1,10*A),t.rotation.z*=1-Math.min(1,8*A)}else this.starState==="carried"?(Q.intensity+=(.65+S*1.25-Q.intensity)*Math.min(1,4*A),t.position.lerp(this.inspect.anchor,1-Math.exp(-(6+13*this.portrait)*A)),t.rotation.y=Math.atan2(this.camPos.x-t.position.x,this.camPos.z-t.position.z)-.5,t.rotation.x=.18):this.starState==="placed"&&(Q.intensity+=(1.9-Q.intensity)*Math.min(1,3*A),t.position.copy(this.world.baseTop),t.rotation.set(0,0,0))}_updateBeats(A){this.foxReactT>=0&&(this.foxReactT+=A,this.foxReactT>.85&&(this.foxReactT=-1)),this.replyT>=0&&(this.replyT+=A);for(const t of this.world.lanterns){const I=this.p.pos.distanceTo(t.position),C=this.starState==="carried"?1-lA.smoothstep(I,1.5,5.2):0;t.setGlow(t.baseGlow+C*.35+Math.sin(this.time*2.1+t.position.x)*.04)}if(this.state==="pickup"){this.pickupT+=A;const t=lA.smoothstep(this.pickupT,.55,2);this.star.position.copy(this.pickupFrom).lerp(this.inspect.anchor,t),this.star.rotation.y=.62,this.pickupT>=2&&(this.state="inspect",this.starState="inspect");return}if(this.state==="placing"){this.placeT+=A;const t=lA.smoothstep(this.placeT,.2,2.9),I=this.world.baseTop;this.star.rotation.set(.18*(1-t),(1-t)*this.releaseYaw+Math.PI*2*t,0);const C=this.placeFrom.clone().lerp(I,t);C.y+=Math.sin(t*Math.PI)*1.25,C.x+=Math.sin(t*Math.PI)*.45,this.star.position.copy(C),this.star.userData.light.intensity=lA.lerp(1.3+this.wishGlow*2.4,3.6,t),this.placeT>=2.95&&(this.starState="placed",this.state="awakening",this.awakenT=0,this.litSince=this.time,this.audio.setLayer(2));return}if(this.state==="awakening"){this.awakenT+=A,this.world.setChristmasLights(this.awakenT/2.2);const t=lA.smoothstep(this.awakenT,.2,2.2);this.star.userData.star.material.emissiveIntensity=.8+t*.9,this.star.userData.light.intensity=1.6+t*.6,this.star.userData.halo.material.opacity=.25+t*.45,this.world.baseLight.intensity=.35+t*1.2,!this.awakenMeteorFired&&this.awakenT>=.75&&(this.awakenMeteorFired=!0,this.bellStrike=this.time,this.audio.chime(),this.world.shootingStar&&this.world.shootingStar.trigger(this.world.basePos,.42),this.audio.shootingStar()),this.awakenT>=2.65&&(this.state="deliver",this.deliverT=0,this.f.mode="deliver-run");return}if(this.state==="deliver"){this.deliverT+=A;const I=this.f.mode==="deliver-present"?this.f.deliverT:0,C=lA.smoothstep(I,2.1,3.1),s=lA.smoothstep(I,3.55,4.35),g=this.fox.parts.headPivot.localToWorld(new v(.214,-.06,0));this.envelope.visible=s<1,this.envelope.userData.press(I,C),this.envelope.scale.setScalar(.87),this.envelope.position.copy(g),this.envelope.position.y-=.088;const Q=this.camPos.clone().addScaledVector(this.carryForward,.63);if(Q.addScaledVector(new v(-this.carryForward.z,0,this.carryForward.x).normalize(),.045),Q.y-=.205+.54*s,this.envelope.position.lerp(Q,C),this.envelope.rotation.set(-.1+C*.24,Math.atan2(this.camPos.x-g.x,this.camPos.z-g.z),.09*(1-C)),I>=2.1&&!this._envChimed&&(this._envChimed=!0,this.audio.chime()),I>=4.55){this.departurePos=this.camPos.clone(),this.departureLook=this.camLook.clone(),this.recipient.position.copy(this.departurePos),this.recipient.position.x-=.68,this.recipient.position.y=this.world.heightAt(this.recipient.position.x,this.recipient.position.z);const S=this.recipient.position,i=this.world.baseTop;this.recipient.rotation.y=Math.atan2(i.x-S.x,i.z-S.z),this.state="finale",this.pullbackT=0,this.shimmerT=0}return}if(this.state==="finale"||this.state==="letter"){this.pullbackT+=A;const t=this.recipient.position,I=Math.atan2(this.f.pos.x-t.x,this.f.pos.z-t.z)-this.recipient.rotation.y;if(this.recipient.userData.glance=Math.atan2(Math.sin(I),Math.cos(I)),this.shimmerT>=0){this.shimmerT+=A,!this.shimmerChimed&&this.shimmerT>.45&&(this.shimmerChimed=!0,this.audio.trailShimmer());const C=lA.smoothstep(this.shimmerT,.35,4.4);this.prints.applyShimmer(C,this.time,this.shimmerT),this.paws.applyShimmer(C,this.time,this.shimmerT)}this.state==="finale"&&this.pullbackT>=DS+yp&&this.letterT<0&&(this.letterT=0,this.state="letter",this.audio.setLayer(3),this.ui&&this.ui.showLetter(this.config))}}applyCamera(A,t){this.portrait=1-lA.smoothstep(A.aspect,.48,.98),this.letterFraming=1-lA.smoothstep(A.aspect,.78,1.42),this.sideNote=this.auto?0:lA.smoothstep(A.aspect,1.03,1.56);const I=this.p.pos,C=I.clone().add(new v(0,1.48+this.world.stepHeight(I)+(this.reducedMotion?0:Math.sin(this.p.phase*2)*.012*this.p.moving),0));this.state==="pickup"&&(C.y-=.26*Math.sin(Math.PI*this.pickupT/2));const s=C.clone();let g;const Q=Math.round(this._progress(I)*120),S=this.world.path.samples,i=Math.max(0,Q-1),B=Math.min(120,Q+1),e=S[B].clone().sub(S[i]),a=lA.clamp(I.clone().sub(S[i]).dot(e)/e.lengthSq(),0,1),k=(i+a*(B-i))/120;if(this.state==="deliver"){const r=this.f.mode==="deliver-present"?this.f.deliverT:0,G=lA.smoothstep(r,.35,1.8),h=this.p.pos.clone().sub(this.f.pos).setY(0).normalize(),Y=this.f.pos.clone().addScaledVector(h,1.52);Y.y+=.82,s.lerp(Y,G),g=this.f.pos.clone().add(new v(0,.4,0))}else if(["approach-base","placing","awakening","finale","letter"].includes(this.state)){if(g=this.world.baseTop.clone().add(new v(0,-.32,0)),this.state==="placing"&&g.lerp(this.star.position,.72),["awakening","finale","letter"].includes(this.state)){const r=lA.smoothstep(this.awakenT,.4,2.2);g.lerp(this.world.basePos.clone().add(new v(0,1.45,-7)),r)}}else if(["pickup","inspect"].includes(this.state)){g=this.f.pos.clone().add(new v(0,.53,0)),this.world.starPatch.visible&&g.lerp(this.world.starPatch.position,.12);const r=this.state==="pickup"?1-lA.smoothstep(this.pickupT,.27,1.78):0;if(g.lerp(this.star.position,r*(.32+.43*this.portrait)),!this.auto){const G=this.state==="inspect"?1:lA.smootherstep(this.pickupT,.41,1.82),h=this.star.position.clone().sub(C),Y=g.clone().sub(C).setY(0),n=Y.length(),l=Math.max(.46,h.clone().setY(0).length()),m=C.y+h.y*n/l;g.y=lA.lerp(g.y,m-n*(.017+.066*this.portrait),G*.987);const p=new v(-Y.z,0,Y.x).normalize();g.addScaledVector(p,-.067*this.sideNote*G*n)}}else if(this.starState==="ground")g=this.starGroundPos.clone().lerp(this.f.pos,.36).add(new v(0,.2,0));else{if(g=this.world.path.curve.getPointAt(Math.min(1,k+.085)).add(new v(0,.69,0)),this.f.mode==="snowPlay"&&this.state==="walk"&&g.lerp(this.f.pos.clone().add(new v(0,.4,0)),.62*this.portrait),this._atGate()){const r=lA.smoothstep(this.gateCueT,.35,1.35);g.copy(this.world.gateFox).lerp(this.world.basePos,.38),g.y=1.05+this.gateStop.y,g.lerp(this.world.baseTop,.52*r)}else if(this.state==="walk"&&this.playedInSnow&&["lead","waitAhead","arrive","arrive-sit"].includes(this.f.mode)){const r=this.f.pos.clone().add(new v(0,.43,0)),G=this.f.pos.distanceTo(I);g.lerp(r,.65*lA.smoothstep(G,1,2.3))}if(this.state==="gag"){const r=this.f.pos.clone().lerp(this.world.playSnow,.4);r.y=this.world.heightAt(r.x,r.z)+.47;const G=this.f.mode==="comeback"?lA.smoothstep(this.f.recoveryT,.1,1.05):0;g.lerp(r,1-G)}}if(this.state==="cover"||this.state==="intro"){const r=this.reducedMotion?0:Math.sin(.212*this.time),G=this.world.path.samples[0].clone().add(new v(-1.13+.173*r,.516+.104*this.portrait+.027*r,.115+.55*this.portrait+.086*r)),h=this.state==="cover"?0:lA.smoothstep(this.intro,0,1.45);s.lerp(G,1-h);const Y=this.starGroundPos.clone().lerp(this.f.pos,.389);Y.add(new v(-.722*(1-this.portrait)+.085*r,.665+.325*this.portrait,0)),g.lerp(Y,1-h)}if(this.pullbackT>=0){const r=lA.smootherstep(this.pullbackT,0,DS);s.copy(this.departurePos),g.copy(this.departureLook);const G=this.world.basePos,h=this.letterFraming,Y=r*.8+.2*lA.smoothstep(this.pullbackT,0,2.64);s.lerp(new v(G.x+4.25-h*3.59,4.49-h*.44,G.z+14.85+h*3.413),Y);const n=lA.smootherstep(this.pullbackT,.43,DS+.31);g.lerp(new v(G.x-1.033-h*1.568,3.29-h*2.97,G.z-2.64),n*n)}if(!this.auto&&!this.reducedMotion&&this.state==="gag"){const r=this.f.mode==="comeback"?1-lA.smoothstep(this.f.recoveryT,0,.93):1,G=lA.smoothstep(this.snowSeenFor,0,.77)*r,h=this.f.pos.clone().sub(C).setY(0).normalize();s.addScaledVector(h,.31*G),s.y-=.676*G,g.lerp(this.f.pos.clone().add(new v(0,.349,0)),.69*G)}this.portrait>0&&this.pullbackT<0&&["placing","awakening"].includes(this.state)&&(s.z+=1.12*this.portrait);const J=this.camInit&&t&&!this.reducedMotion?1-Math.exp(-7*t):1;if(this.camPos.lerp(s,J),this.camLook.lerp(g,this.camInit&&t&&!this.reducedMotion&&["walk","gag","deliver"].includes(this.state)?1-Math.exp(-3.8*t):J),this.camInit=!0,this.pullbackT>=0&&(this.recipient.visible=this.camPos.distanceTo(this.departurePos)>.36),A.position.copy(this.camPos),A.lookAt(this.camLook),A.rotateY(this.look.yaw),A.rotateX(this.look.pitch),A.getWorldDirection(this.carryForward),this.starState==="ground"&&this.star.userData.hang.rotation.set(0,0,0),this.hands.visible=["pickup","inspect","placing"].includes(this.state)||this.starState==="carried",this.state==="deliver"&&this.f.mode==="deliver-present"&&this.envelope.visible)this.hands.userData.hold(A,this.envelope,"letter",this.f.deliverT,this.time);else if(this.state==="pickup"||this.state==="inspect")this.hands.userData.hold(A,this.star,this.state,this.pickupT,this.time);else if(this.hands.visible){if(this.hands.userData.carry(this.state==="placing"?lA.smoothstep(this.placeT,.07,.54):0),this.state==="placing"){const r=lA.smoothstep(this.placeT,.2,1.15);this.hands.position.copy(this.placeFrom),this.hands.position.y-=r*.75,this.hands.visible=r<1}else this.hands.position.copy(this.star.position);this.hands.scale.setScalar(.74),this.hands.quaternion.copy(A.quaternion)}}_syncUi(){if(!this.ui)return;const A=this.starState==="ground"&&this.p.pos.distanceTo(this.starGroundPos)<2.15,t=this.canWish();this.ui.setPrompt(this.state==="walk"&&!this.p.target&&this.f.offered&&A?"拾起星星":t?"按住许愿":null,t?this.wishGlow:0,this.wishing);const I=Math.abs(Math.sin(this.inspect.yaw/2))>.7;this.ui.setInspect(this.state==="inspect",this.config,I,this.flippedOnce);const C=this.state==="walk"&&!this.p.target&&!A&&!this._atGate()&&this.time>=this.toastUntil&&this.p.idleTime>.65,s=this.ui.walkPointer!=null&&this.state==="walk"&&!t&&!(A&&!this.p.target);this.ui.setJourney(C||s,this.starState==="ground"?"轻点雪路前行":"轻点或上拖前行"),this.ui.setToast(this.time<this.toastUntil?this.config.walkLine:null)}}function FS(E){return Math.atan2(Math.sin(E),Math.cos(E))}function SC(E,A,t,I){let C=A-E;for(;C>Math.PI;)C-=Math.PI*2;for(;C<-Math.PI;)C+=Math.PI*2;return E+C*(1-Math.exp(-t*I))}function Kp(){const E=(A,t)=>({t:A,intent:{type:"route",progress:t}});return[{t:.4,intent:{type:"start"}},{t:2,intent:{type:"advance"}},{t:4.8,intent:{type:"pickup"}},{t:8.6,intent:{type:"flip"}},{t:11.5,intent:{type:"continue"}},E(13.2,.25),E(25.2,.45),E(32,.65),E(38.8,.84),E(44.8,1),{t:52.8,intent:{type:"wish",active:!0}},{t:54.4,intent:{type:"finish-wish"}}]}const hi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class $s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Np=new Jk(-1,1,1,-1,0,1);class dp extends vA{constructor(){super(),this.setAttribute("position",new LA([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new LA([0,2,0,0,2,0],2))}}const Lp=new dp;class Rk{constructor(A){this._mesh=new PA(Lp,A)}dispose(){this._mesh.geometry.dispose()}render(A){A.render(this._mesh,Np)}get material(){return this._mesh.material}set material(A){this._mesh.material=A}}class xB extends $s{constructor(A,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,A instanceof Wt?(this.uniforms=A.uniforms,this.material=A):A&&(this.uniforms=Pg.clone(A.uniforms),this.material=new Wt({name:A.name!==void 0?A.name:"unspecified",defines:Object.assign({},A.defines),uniforms:this.uniforms,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader})),this._fsQuad=new Rk(this.material)}render(A,t,I){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=I.texture),this._fsQuad.material=this.material,this.renderToScreen?(A.setRenderTarget(null),this._fsQuad.render(A)):(A.setRenderTarget(t),this.clear&&A.clear(A.autoClearColor,A.autoClearDepth,A.autoClearStencil),this._fsQuad.render(A))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ha extends $s{constructor(A,t){super(),this.scene=A,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(A,t,I){const C=A.getContext(),s=A.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let g,Q;this.inverse?(g=0,Q=1):(g=1,Q=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(C.REPLACE,C.REPLACE,C.REPLACE),s.buffers.stencil.setFunc(C.ALWAYS,g,4294967295),s.buffers.stencil.setClear(Q),s.buffers.stencil.setLocked(!0),A.setRenderTarget(I),this.clear&&A.clear(),A.render(this.scene,this.camera),A.setRenderTarget(t),this.clear&&A.clear(),A.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(C.EQUAL,1,4294967295),s.buffers.stencil.setOp(C.KEEP,C.KEEP,C.KEEP),s.buffers.stencil.setLocked(!0)}}class Dp extends $s{constructor(){super(),this.needsSwap=!1}render(A){A.state.buffers.stencil.setLocked(!1),A.state.buffers.stencil.setTest(!1)}}class Fp{constructor(A,t){if(this.renderer=A,this._pixelRatio=A.getPixelRatio(),t===void 0){const I=A.getSize(new pA);this._width=I.width,this._height=I.height,t=new rC(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:AE}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xB(hi),this.copyPass.material.blending=$C,this.clock=new Ch}swapBuffers(){const A=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=A}addPass(A){this.passes.push(A),A.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(A,t){this.passes.splice(t,0,A),A.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(A){const t=this.passes.indexOf(A);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(A){for(let t=A+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(A){A===void 0&&(A=this.clock.getDelta());const t=this.renderer.getRenderTarget();let I=!1;for(let C=0,s=this.passes.length;C<s;C++){const g=this.passes[C];if(g.enabled!==!1){if(g.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(C),g.render(this.renderer,this.writeBuffer,this.readBuffer,A,I),g.needsSwap){if(I){const Q=this.renderer.getContext(),S=this.renderer.state.buffers.stencil;S.setFunc(Q.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,A),S.setFunc(Q.EQUAL,1,4294967295)}this.swapBuffers()}ha!==void 0&&(g instanceof ha?I=!0:g instanceof Dp&&(I=!1))}}this.renderer.setRenderTarget(t)}reset(A){if(A===void 0){const t=this.renderer.getSize(new pA);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,A=this.renderTarget1.clone(),A.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=A,this.renderTarget2=A.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(A,t){this._width=A,this._height=t;const I=this._width*this._pixelRatio,C=this._height*this._pixelRatio;this.renderTarget1.setSize(I,C),this.renderTarget2.setSize(I,C);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(I,C)}setPixelRatio(A){this._pixelRatio=A,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class jp extends $s{constructor(A,t,I=null,C=null,s=null){super(),this.scene=A,this.camera=t,this.overrideMaterial=I,this.clearColor=C,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new uA}render(A,t,I){const C=A.autoClear;A.autoClear=!1;let s,g;this.overrideMaterial!==null&&(g=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(A.getClearColor(this._oldClearColor),A.setClearColor(this.clearColor,A.getClearAlpha())),this.clearAlpha!==null&&(s=A.getClearAlpha(),A.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&A.clearDepth(),A.setRenderTarget(this.renderToScreen?null:I),this.clear===!0&&A.clear(A.autoClearColor,A.autoClearDepth,A.autoClearStencil),A.render(this.scene,this.camera),this.clearColor!==null&&A.setClearColor(this._oldClearColor),this.clearAlpha!==null&&A.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=g),A.autoClear=C}}const xp={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new uA(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class vs extends $s{constructor(A,t=1,I,C){super(),this.strength=t,this.radius=I,this.threshold=C,this.resolution=A!==void 0?new pA(A.x,A.y):new pA(256,256),this.clearColor=new uA(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),g=Math.round(this.resolution.y/2);this.renderTargetBright=new rC(s,g,{type:AE}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let B=0;B<this.nMips;B++){const e=new rC(s,g,{type:AE});e.texture.name="UnrealBloomPass.h"+B,e.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(e);const a=new rC(s,g,{type:AE});a.texture.name="UnrealBloomPass.v"+B,a.texture.generateMipmaps=!1,this.renderTargetsVertical.push(a),s=Math.round(s/2),g=Math.round(g/2)}const Q=xp;this.highPassUniforms=Pg.clone(Q.uniforms),this.highPassUniforms.luminosityThreshold.value=C,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader}),this.separableBlurMaterials=[];const S=[3,5,7,9,11];s=Math.round(this.resolution.x/2),g=Math.round(this.resolution.y/2);for(let B=0;B<this.nMips;B++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(S[B])),this.separableBlurMaterials[B].uniforms.invSize.value=new pA(1/s,1/g),s=Math.round(s/2),g=Math.round(g/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const i=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=i,this.bloomTintColors=[new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pg.clone(hi.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:hi.vertexShader,fragmentShader:hi.fragmentShader,blending:AC,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new uA,this._oldClearAlpha=1,this._basic=new dC,this._fsQuad=new Rk(null)}dispose(){for(let A=0;A<this.renderTargetsHorizontal.length;A++)this.renderTargetsHorizontal[A].dispose();for(let A=0;A<this.renderTargetsVertical.length;A++)this.renderTargetsVertical[A].dispose();this.renderTargetBright.dispose();for(let A=0;A<this.separableBlurMaterials.length;A++)this.separableBlurMaterials[A].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(A,t){const _sc=Math.min(.5,512/Math.max(A,t,1));let I=Math.max(16,Math.round(A*_sc)),C=Math.max(16,Math.round(t*_sc));this.renderTargetBright.setSize(I,C);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(I,C),this.renderTargetsVertical[s].setSize(I,C),this.separableBlurMaterials[s].uniforms.invSize.value=new pA(1/I,1/C),I=Math.round(I/2),C=Math.round(C/2)}render(A,t,I,C,s){A.getClearColor(this._oldClearColor),this._oldClearAlpha=A.getClearAlpha();const g=A.autoClear;A.autoClear=!1,A.setClearColor(this.clearColor,0),s&&A.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=I.texture,A.setRenderTarget(null),A.clear(),this._fsQuad.render(A)),this.highPassUniforms.tDiffuse.value=I.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,A.setRenderTarget(this.renderTargetBright),A.clear(),this._fsQuad.render(A);let Q=this.renderTargetBright;for(let S=0;S<this.nMips;S++)this._fsQuad.material=this.separableBlurMaterials[S],this.separableBlurMaterials[S].uniforms.colorTexture.value=Q.texture,this.separableBlurMaterials[S].uniforms.direction.value=vs.BlurDirectionX,A.setRenderTarget(this.renderTargetsHorizontal[S]),A.clear(),this._fsQuad.render(A),this.separableBlurMaterials[S].uniforms.colorTexture.value=this.renderTargetsHorizontal[S].texture,this.separableBlurMaterials[S].uniforms.direction.value=vs.BlurDirectionY,A.setRenderTarget(this.renderTargetsVertical[S]),A.clear(),this._fsQuad.render(A),Q=this.renderTargetsVertical[S];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,A.setRenderTarget(this.renderTargetsHorizontal[0]),A.clear(),this._fsQuad.render(A),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&A.state.buffers.stencil.setTest(!0),this.renderToScreen?(A.setRenderTarget(null),this._fsQuad.render(A)):(A.setRenderTarget(I),this._fsQuad.render(A)),A.setClearColor(this._oldClearColor,this._oldClearAlpha),A.autoClear=g}_getSeparableBlurMaterial(A){const t=[];for(let I=0;I<A;I++)t.push(.39894*Math.exp(-.5*I*I/(A*A))/A);return new Wt({defines:{KERNEL_RADIUS:A},uniforms:{colorTexture:{value:null},invSize:{value:new pA(.5,.5)},direction:{value:new pA(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(A){return new Wt({defines:{NUM_MIPS:A},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}vs.BlurDirectionX=new pA(1,0);vs.BlurDirectionY=new pA(0,1);const Ai={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Tp extends $s{constructor(){super(),this.uniforms=Pg.clone(Ai.uniforms),this.material=new Sr({name:Ai.name,uniforms:this.uniforms,vertexShader:Ai.vertexShader,fragmentShader:Ai.fragmentShader}),this._fsQuad=new Rk(this.material),this._outputColorSpace=null,this._toneMapping=null}render(A,t,I){this.uniforms.tDiffuse.value=I.texture,this.uniforms.toneMappingExposure.value=A.toneMappingExposure,(this._outputColorSpace!==A.outputColorSpace||this._toneMapping!==A.toneMapping)&&(this._outputColorSpace=A.outputColorSpace,this._toneMapping=A.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===la?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ma?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zB?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(A.setRenderTarget(null),this._fsQuad.render(A)):(A.setRenderTarget(t),this.clear&&A.clear(A.autoClearColor,A.autoClearDepth,A.autoClearStencil),this._fsQuad.render(A))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}window.__SCENE_READY__=!1;window.__SCENE_ERROR__=null;const yC=new URLSearchParams(location.search),Kt=yC.get("capture")==="1";window.__CAPTURE_MODE__=Kt;const TB=yC.get("t"),kC=Kt||yC.get("auto")==="1",yh=Kt&&Number(yC.get("vw"))||0,uh=Kt&&Number(yC.get("vh"))||0,Tg=yh>0&&uh>0,cI=Tg?yh:innerWidth,OI=Tg?uh:innerHeight,Vp=20261225;function qp(E){return function(){E=E+1831565813|0;let A=Math.imul(E^E>>>15,1|E);return A=A+Math.imul(A^A>>>7,61|A)^A,((A^A>>>14)>>>0)/4294967296}}const fp=qp(Vp),jS=92,{config:aC,raw:Fi,source:ji}=zh(),Yg=wh(aC.theme),Zs=aC.theme==="aurora-pine",yg=aC.theme==="rose-dusk",xS=new uA(Zs?9353660:yg?15380651:14265777),Ja=!Kt&&(Math.min(cI,OI)<650||matchMedia("(pointer: coarse)").matches),mk=!kC&&yC.get("album")==="1",kI=window.__snowArrival,RE=kI?.front||(!kI&&!kC&&TB===null&&!mk?tJ({config:aC,raw:Fi,source:ji}):null);let YE,vI=!1;function TS(E){if(!(vI||kI?.stopped)){if(vI=!0,window.__SCENE_READY__=!1,window.__SCENE_ERROR__=String(E?.stack||E),Kt){document.querySelector(".prelude span").textContent="无法渲染 3D 雪景";return}kI?kI.fallback():(Kh(),RE?.dismiss(),na({config:aC,raw:Fi,source:ji},mk,RE?.audio))}}function Kh(){if(vI=!0,!!YE){YE.domElement.remove();try{YE.setAnimationLoop(null),YE.dispose()}catch{}}}RE?.ui.edition&&RE.ui.studioMask?.open?RE.ui.studioMask.addEventListener("close",Ga,{once:!0}):kI?.stopped||Ga();function Ga(){if(kI&&(kI.cleanup=Kh,kI.phase("正在准备雪景")),mk)na({config:aC,raw:Fi,source:ji},!0);else try{if(YE=Op(),!YE)throw Error("WebGL 2 or HDR is unavailable");YE.domElement.addEventListener("webglcontextlost",()=>TS(Error("WebGL context lost")),{once:!0}),vp(YE).catch(TS)}catch(E){TS(E)}}function Op(){let E;try{if(E=new EM({antialias:Kt,depth:Kt,preserveDrawingBuffer:Kt,powerPreference:"high-performance"}),E.debug.checkShaderErrors=Kt||yC.has("debug"),!E.extensions.has("EXT_color_buffer_float")&&!E.extensions.has("EXT_color_buffer_half_float"))throw new Error("The HDR pass requires half-float colour attachments");if(E.capabilities.maxTextureSize<4096)throw Error("Not enough texture capacity");return E}catch(A){return E?.dispose(),window.__SCENE_ERROR__=String(A),null}}async function vp(E){const A=AA=>(kI?.phase(AA),new Promise(JA=>setTimeout(JA,0))),t=new hr().loadAsync(Kt?Iw:Cw).catch(AA=>{if(Kt)throw AA;return null});if(kI&&!Kt&&await A("正在铺开雪路"),vI)return;const _gl=E.getContext(),_dbg=_gl.getExtension("WEBGL_debug_renderer_info"),_gpuStr=(_dbg?_gl.getParameter(_dbg.UNMASKED_RENDERER_WEBGL):"").toLowerCase(),_isDiscrete=/nvidia|geforce|rtx|gtx|radeon rx|arc a\d|apple m\d.*(pro|max|ultra)/.test(_gpuStr);function I(AA,JA){const _mob=Math.min(AA,JA)<650||matchMedia("(pointer: coarse)").matches,RA=_mob?90e4:_isDiscrete?38e5:155e4;return Math.min(devicePixelRatio,_isDiscrete?2:1.4,Math.sqrt(RA/(AA*JA)))}if(E.setPixelRatio(Tg?1:I(cI,OI)),E.setSize(cI,OI),E.shadowMap.enabled=!0,E.shadowMap.autoUpdate=Kt,E.shadowMap.needsUpdate=!0,E.shadowMap.type=_isDiscrete||Kt?Ya:oa,E.toneMapping=zB,E.toneMappingExposure=1.05,document.body.appendChild(E.domElement),Tg){document.documentElement.style.width=`${cI}px`,document.documentElement.style.height=`${OI}px`,document.body.style.width=`${cI}px`,document.body.style.height=`${OI}px`,E.domElement.style.position="absolute";const AA=document.getElementById("ui");AA.style.position="absolute",AA.style.width=`${cI}px`,AA.style.height=`${OI}px`}if(Kt){const AA=document.createElement("style");AA.textContent="*{animation:none!important;transition:none!important}",document.head.appendChild(AA)}const C=new bG;Ew(C),C.background=new uA(Yg.nightTop),C.fog=new Qk(xS,64,290);function s(AA){return 63+-14*lA.clamp((AA-.45)/.55,0,1)}const g=new bI(s(cI/OI),cI/OI,.07,420),Q=new Jr(Yg.hemiSky,Yg.hemiGround,.66);C.add(Q);const S=new pS(Yg.moonTint,1.08);S.position.set(-15.6,8.64,-50),S.target.position.set(0,0,-10),C.add(S.target),S.castShadow=!0;const i=Kt&&cI>=1920?4096:Ja||cI<650?1024:_isDiscrete?2048:1536;S.shadow.mapSize.set(i,i),S.shadow.camera.left=-28,S.shadow.camera.right=28,S.shadow.camera.top=28,S.shadow.camera.bottom=-28,S.shadow.camera.far=103,S.shadow.radius=4,S.shadow.normalBias=.012,S.shadow.bias=-18e-5,C.add(S);const B=new pS(Yg.hemiSky,.32);B.position.set(12,8,-16),C.add(B);const e=Kt&&yC.get("cinema")==="1";if(!Kt){const AA=It.lights_fragment_begin,JA=AA.indexOf("#pragma unroll_loop_start"),cA=AA.indexOf("#pragma unroll_loop_end",JA),RA=AA.slice(JA,cA);JA>=0&&cA>JA&&RA.includes("NUM_POINT_LIGHTS")&&RA.includes("getPointLightInfo")&&(It.lights_fragment_begin=AA.slice(0,JA)+RA.replace("#pragma unroll_loop_start","").replace("UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS","NUM_POINT_LIGHT_SHADOWS > 0").replace("RE_Direct( directLight,","if ( directLight.visible ) RE_Direct( directLight,")+AA.slice(cA+23))}const a=gw(e,Ja||!_isDiscrete),k=new Fp(E);k.setPixelRatio(E.getPixelRatio()),k.setSize(cI,OI),k.addPass(new jp(C,g));const J=new vs(new pA(cI,OI),.4,.58,.71);if(!Kt)for(const AA of[J.renderTargetBright,...J.renderTargetsHorizontal,...J.renderTargetsVertical])AA.depthBuffer=!1;k.addPass(J);const r=new xB(a);for(const AA of[k.readBuffer,k.writeBuffer])AA.depthTexture=new Sk(AA.width,AA.height);r.material.onBeforeRender=()=>{r.uniforms.keyMap.value=S.shadow.map.texture,r.uniforms.keyView.value.copy(S.shadow.matrix)},k.addPass(r);const G=new xB(Qw);G.uniforms.resolution.value.set(1/E.domElement.width,1/E.domElement.height),k.addPass(G),E.info.autoReset=!1;const h=new pS(16770250,.32);h.position.set(-12,6,18),C.add(h);const Y=new CE(16756072,0,6,1.95);Y.position.set(-1.913,1.94,-22.45),C.add(Y);const n=vw(C,fp,aC.theme);if(kI&&!Kt&&await A("正在点亮木屋"),vI||($M(C,n),kI&&!Kt&&await A("小狐狸正在赶来"),vI))return;const l=e?null:kM(C),m=Zp(),p=Wp();p.group.scale.setScalar(.94);const M=bp(aC);n.wake=DM(C,n,p);const R=LM(C,n,p),o=qM(C,n),w=Wh();C.add(m,p.group,M,w);const U=RE?.audio||new fB,b=new up({scene:C,world:n,hands:m,fox:p,star:M,envelope:w,config:aC,audio:U,auto:kC,ui:null}),Z=RE?.ui||new qB({config:aC,rawConfig:Fi,source:ji,auto:kC,audio:U,onIntent:AA=>b.queueIntent(AA)});b.ui=Z,b.reset();const K=E.domElement;K.style.touchAction="none";for(const _ev of["contextmenu","selectstart","dragstart"])K.addEventListener(_ev,AA=>AA.preventDefault());const F=Z.scenery=kC?null:iM(Z,b,K),L=new or,V=new pA,O=new bI,x=new v,j=new v;function W(AA,JA){const cA=K.getBoundingClientRect();if(V.set((AA-cA.left)/cA.width*2-1,-((JA-cA.top)/cA.height)*2+1),L.setFromCamera(V,O),b.starState==="ground"||b.canWish()){x.copy(M.position).project(O);const RA=(x.x-V.x)*cA.width/2,mA=(x.y-V.y)*cA.height/2;if(L.intersectObject(M.userData.star).length||x.z>-1&&x.z<1&&Math.hypot(RA,mA)<=44)return"star"}if(b.pullbackT>=0){if(L.intersectObjects([...n.belfry.targets,M],!0).length)return"bell";n.belfry.bell.getWorldPosition(j).project(O);const RA=(j.x-V.x)*cA.width/2,mA=(j.y-V.y)*cA.height/2;if(j.z>-1&&j.z<1&&Math.hypot(RA,mA)<=22)return"bell"}return xh(L,p.group)?"fox":V.y>.24&&L.ray.direction.y>.035?"sky":null}const c=Th(K,b,W,()=>kC||H?.active&&(H.paused||b.pullbackT<0)),u=new Set;addEventListener("keydown",AA=>{kC||H?.active||Z.studioMask?.open||AA.repeat||b.state!=="walk"||["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)||AA.code==="Space"&&AA.target.closest?.("button,a")||["ArrowUp","KeyW","Space"].includes(AA.code)&&(AA.preventDefault(),u.add(AA.code),b.canWish()?b.queueIntent({type:"wish",active:!0}):b.holdWalk=!0)}),addEventListener("keyup",AA=>{!u.delete(AA.code)||u.size||((b.wishing||b.canWish())&&b.queueIntent({type:"finish-wish"}),b.holdWalk=!1)}),addEventListener("blur",()=>{u.clear(),c.cancel(),b.holdWalk=!1,b.lookActive=!1,b.auto||b.queueIntent({type:"wish",active:!1})});const q=document.getElementById("hud"),N=yC.has("debug"),y=new Ch,d=e?1/240:1/60;let f=0,P=0,_=Kt||TB!==null;function IA(AA){b.reset();const JA=Math.round(AA/d);for(let cA=0;cA<JA;cA++)b.update(d),b.applyCamera(g,d);JA===0&&b.applyCamera(g,d),n.snow.update(AA,g.position.x,g.position.z),n.sparkle.update(AA)}let _shTick=0;window.__forceRender=()=>{E.shadowMap.needsUpdate=!0,GA()};C.updateMatrixWorld(!0);const _tmpBox=new mE,_tmpSz=new v;C.traverse(_o=>{if(_o.isMesh&&_o.castShadow&&!_o.userData._keepShadow&&!_o.isInstancedMesh){_o.geometry.boundingBox||_o.geometry.computeBoundingBox();if(_o.geometry.boundingBox){_tmpBox.copy(_o.geometry.boundingBox).applyMatrix4(_o.matrixWorld).getSize(_tmpSz);if(Math.max(_tmpSz.x,_tmpSz.y,_tmpSz.z)<.32)_o.castShadow=!1}}});const rA=new uA(Zs?16768173:yg?16759184:16761986),T=new uA(Zs?9559507:yg?15315407:16752228),EA=new uA(Zs?9488089:yg?10991599:11390196),SA=new uA(Zs?11512225:yg?15578801:15648428),iA=new uA(16767154),gA=new uA(14265765),aA=new uA(10005465),hA=new uA(12751006);function GA(AA){b.recipient.visible&&b.recipient.userData.performance(b.pullbackT,b.reducedMotion,n.heightAt);if(g.position.distanceToSquared(b.f.pos)<64)for(const MA of p.parts.legs)MA.userData.groom?.();n.wake.update(b,E.domElement.height),R(b,E.domElement.height),o(b,E.domElement.height);const JA=b.pullbackT,cA=JA>=0?b.reducedMotion?1:lA.smoothstep(JA,0,4.4):0,RA=lA.smoothstep(b.awakenT,.25,2.4),mA=Math.max(b.wishGlow*.22,RA),dA=.55*lA.smoothstep(-b.p.pos.z,1,23)+.45*RA,tA=b.litSince<0?0:lA.smoothstep(b.time-b.litSince,.15,7.7);n.setHorizonLight(mA,b.reducedMotion?0:b.time,dA,tA),n.fireflies(b.reducedMotion?0:b.time,E.domElement.height,mA),n.crossing(b.reducedMotion?0:b.time,E.domElement.height,mA),n.garland(b.reducedMotion?0:b.time,E.domElement.height,mA);const ZA=b.reducedMotion?0:b.time;n.dressTrail(ZA,g.position,E.domElement.height),n.updateSmoke(ZA,E.domElement.height),n.updateLitSnow(ZA,mA,E.domElement.height),n.snow.expose(E.domElement.height,mA),n.belfry.update(b.time,mA,b.bellStrike<0?-1:b.time-b.bellStrike,b.reducedMotion),S.color.copy(rA).lerp(T,dA),S.intensity=(Zs?2.03:3.5)*(1-.74*dA),B.color.copy(EA).lerp(iA,mA),B.intensity=.28+mA*.09,Q.intensity=.9-.32*dA,Y.intensity=.68+4.25*RA,h.intensity=.49-.19*dA+.09*RA,Q.color.copy(EA).lerp(aA,dA*.74),Q.groundColor.copy(SA).lerp(gA,dA),C.environmentIntensity=.38-.16*dA,C.fog.color.copy(xS).lerp(hA,dA*.63),J.threshold=.881,J.radius=.625,J.strength=.288+.12*RA,E.toneMappingExposure=.94+.03*RA;const UA=r.uniforms;UA.exposure.value=E.toneMappingExposure;g.updateMatrixWorld(),l?.(g),Kt||O.copy(g,!1),UA.veil.value=AA?.veil??0,UA.invView.value.copy(g.matrixWorld),UA.haze.value.copy(xS).lerp(hA,dA*.75),UA.dusk.value=dA,UA.dawn.value=RA,UA.focal.value=g.projectionMatrix.elements[5],UA.aspect.value=g.aspect,UA.clock.value=ZA,UA.depthMap.value=k.readBuffer.depthTexture;const DA=b.state==="inspect"||b.state==="deliver",yA=g.position.distanceTo(b.f.pos);if(UA.focus.value=b.state==="inspect"?g.position.distanceTo(M.position):Math.max(.7,yA-.23),UA.aperture.value=DA?.0036:cA>0?.00085:.00068,cA>0&&(UA.focus.value=lA.lerp(UA.focus.value,g.position.distanceTo(n.baseTop),cA)),AA){UA.focus.value=AA.focus,UA.aperture.value=AA.aperture,M.userData.ring.visible=!1;for(const MA of M.userData.sparks)MA.visible=!1}!AA&&b.state==="placing"&&(UA.aperture.value=.0005),!AA&&b.state==="cover"&&(UA.focus.value=g.position.distanceTo(M.position)+.354,UA.aperture.value=.0013),(!Kt&&(_shTick++%(AA&&g.position.y>3.2?10:5)===0))&&(E.shadowMap.needsUpdate=!0),E.info.reset(),k.render(),!kC&&b.state==="letter"&&Z.holdMoment(E.domElement),document.body.dataset.stage=b.state,document.body.dataset.fox=b.f.mode,document.body.dataset.gag=b.f.gagT.toFixed(2),window.__INFO__={calls:E.info.render.calls,tris:E.info.render.triangles},N&&(q.style.display=_?"none":""),N&&!_&&(q.textContent=`t ${P.toFixed(1)}s · calls ${E.info.render.calls} · tris ${E.info.render.triangles}`)}let bA=0,WA=0,z=3.0,D=1;function CA(AA,JA){const cA=I(AA,JA),_mob=Math.min(AA,JA)<650||matchMedia("(pointer: coarse)").matches,_minPx=_mob?72e4:_isDiscrete?22e5:130e4,RA=Math.min(1,Math.max(.84,Math.sqrt(_minPx/(AA*JA)))/cA);return cA*Math.max(RA,D)}function eA(AA){if(Kt||document.hidden||AA<=0)return;const JA=Math.min(.15,AA);if(z>0){z-=JA;return}if(WA+=JA,bA++,bA<45||WA<2.5)return;const cA=WA/bA;bA=WA=0;const RA=E.getPixelRatio(),mA=D;if(cA>.036){D=Math.max(.84,D*.93)}else if(cA<.021&&D<1){D=Math.min(1,D*1.05)}else return;const dA=CA(innerWidth,innerHeight);if(Math.abs(dA-RA)<.04){D=mA;return}E.setPixelRatio(dA),k.setPixelRatio(dA),G.uniforms.resolution.value.set(1/E.domElement.width,1/E.domElement.height),z=3.5}let $=0;const H=kC?null:kw(Z,b,U,()=>{c.cancel(),$=0,P=f=0,y.getDelta()},()=>{c.cancel(),$=0,P=f=0,y.getDelta(),g.fov=s(g.aspect),g.updateProjectionMatrix(),b.applyCamera(g,0)});function QA(){if(vI)return;c.update(performance.now());const AA=y.getDelta();if((document.hidden||Z.studioMask?.open)&&!Kt){f=0;return}if(H?.active){if(H.paused){F?.dirty&&sA(H.frame(0));return}eA(AA);const mA=H.frame(Math.min(AA,.125));sA(mA);return}eA(AA);const JA=Math.min(AA,.05);let _steps=0;for(f+=JA;f>=d&&_steps<3;)f-=d,P+=d,_steps++,kC&&P>=jS&&(P-=jS,b.reset()),b.update(d);if(_steps>0)b.applyCamera(g,d*_steps);const cA=F?.active?{pos:g.position.clone(),rot:g.quaternion.clone(),fov:g.fov}:null,RA=F?.paint(g);n.snow.update(b.reducedMotion?0:P,g.position.x,g.position.z),n.sparkle.update(P),GA(RA),cA&&(g.position.copy(cA.pos),g.quaternion.copy(cA.rot),g.fov=cA.fov,g.updateProjectionMatrix())}window.__seek=AA=>{window.__SCENE_READY__=!1;const JA=Number(AA);E.setAnimationLoop(null),_=!0,f=0,P=Number.isFinite(JA)&&JA>0?JA%jS:0,IA(P),GA(),window.__SCENE_READY__=!0};function sA(AA,JA=0,cA=0){const RA=Math.min(AA,bg-.004166666666666667),mA=Sw(RA),dA=mA.clock+(AA-RA),tA=e?d:1/120,ZA=Math.round(dA/tA);if($>ZA){b.reset(),$=0}g.fov=s(g.aspect);if($<ZA){const _oldSeek=b._fastSeek;for(;$<ZA;){b._fastSeek=$<ZA-1;b.update(tA);b.applyCamera(g,tA);$++}b._fastSeek=_oldSeek}else if(ZA===0){b.applyCamera(g,tA)}const UA=M.position.clone(),DA=g.position.clone(),yA=g.quaternion.clone(),MA=m.position.clone(),qA=m.quaternion.clone(),At=M.visible,ct=m.visible;let kt=Bw(g,b,mA);if(e){const rI=(gI,Ag)=>lA.smoothstep(RA,gI,gI+.78)*(1-lA.smoothstep(RA,Ag-.78,Ag));kt.veil=rI(75.89,85)+.67*rI(85,95)-.79*rI(95,106.91)}else if(AA>70.5){const rI=lA.smootherstep(AA,101.4,108),gI=lA.lerp(rI,lA.smootherstep(AA,74.18,76),b.letterFraming);g.rotateY(b.look.yaw),g.rotateX(b.look.pitch),g.position.lerp(DA,gI),g.quaternion.slerp(yA,gI),g.fov=lA.lerp(g.fov,s(g.aspect),gI),kt.focus=lA.lerp(kt.focus,g.position.distanceTo(n.baseTop),gI),g.updateProjectionMatrix()}return F&&(kt=F.paint(g)||kt),(JA||cA)&&g.setViewOffset(cI,OI,JA,cA,cI,OI),n.snow.update(dA,g.position.x,g.position.z),n.sparkle.update(dA),GA(kt),(JA||cA)&&g.clearViewOffset(),M.position.copy(UA),M.visible=At,g.position.copy(DA),g.quaternion.copy(yA),m.position.copy(MA),m.quaternion.copy(qA),m.visible=ct,{config:aC,stage:b.state,fox:b.f.mode,time:b.time,shot:mA.i}}e&&(window.__film=sA),window.__play=()=>{Kt||(_=!1,y.getDelta(),E.setAnimationLoop(QA))};let nA=null;window.__capture=(AA=P)=>{if(nA)throw new Error("Capture already active");nA={storyClock:P,paused:_},window.__seek(AA)},window.__restore=()=>{if(!nA)return;const AA=nA;nA=null,_=AA.paused,P=AA.storyClock,IA(P),GA(),y.getDelta(),E.setAnimationLoop(_?null:QA)},addEventListener("resize",()=>{if(Tg||vI)return;g.aspect=innerWidth/innerHeight,g.fov=s(g.aspect),g.updateProjectionMatrix(),WA=bA=0,z=.46;const AA=CA(innerWidth,innerHeight);E.setPixelRatio(AA),k.setPixelRatio(AA),E.setSize(innerWidth,innerHeight),k.setSize(innerWidth,innerHeight),G.uniforms.resolution.value.set(1/E.domElement.width,1/E.domElement.height),r.uniforms.aspect.value=g.aspect,H?.active&&H.paused?(b.applyCamera(g,0),sA(H.frame(0))):_&&(window.__SCENE_READY__=!1,GA(),window.__SCENE_READY__=!0)});async function wA(){function AA(JA){!JA||vI||(JA.colorSpace=_t,n.useSkyTexture(JA))}if(Kt)AA(await t);else if(t.then(AA),kI&&await A("雪谷即将亮起"),vI)return;if(_)window.__seek(TB??0),kC&&!Kt&&yC.get("play")==="1"&&window.__play();else{b.applyCamera(g,0),n.snow.update(0,g.position.x,g.position.z),n.sparkle.update(0);let JA=!1;if(E.debug.onShaderError=()=>{JA=!0},E.extensions.has("KHR_parallel_shader_compile")){g.updateMatrixWorld(),C.updateMatrixWorld();const dA=E.getRenderTarget();E.setRenderTarget(k.readBuffer);if(E.compileAsync)await E.compileAsync(C,g);else E.compile(C,g);E.setRenderTarget(dA);if(kI&&await A("正在点亮星灯"),vI)return}if(!kC){const _wp=g.position.clone(),_wq=g.quaternion.clone(),_wf=g.fov;g.position.set(3.1,8.41,13.4),g.lookAt(-6.3,7.68,-11.3),g.fov=43,g.updateProjectionMatrix(),E.shadowMap.needsUpdate=!0,GA(),g.position.copy(_wp),g.quaternion.copy(_wq),g.fov=_wf,g.updateProjectionMatrix(),E.shadowMap.needsUpdate=!0}GA(),E.debug.onShaderError=null;const cA=E.getContext();if(JA||cA.isContextLost()||cA.getError()!==cA.NO_ERROR)throw Error("First frame failed");if(vI)return;window.__SCENE_READY__=!0,E.setAnimationLoop(QA)}RE?.connect(b),kI?kI.ready():document.documentElement.classList.add("ready")}await wA()}

