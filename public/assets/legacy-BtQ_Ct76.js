import"./modulepreload-polyfill-B5Qt9EMX.js";import*as d from"https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js";class Be{constructor(){const o=new Uint8Array(256);for(let i=0;i<256;i++)o[i]=i;for(let i=255;i>0;i--){const u=Math.floor(Math.random()*(i+1));[o[i],o[u]]=[o[u],o[i]]}this.perm=new Uint8Array(512),this.pm12=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=o[i&255],this.pm12[i]=this.perm[i]%12}noise3D(o,i,u){const h=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],_=(s,v,w,A)=>s[0]*v+s[1]*w+s[2]*A,{perm:C,pm12:Y}=this,P=1/3,c=1/6,p=(o+i+u)*P,x=Math.floor(o+p),R=Math.floor(i+p),k=Math.floor(u+p),B=(x+R+k)*c,S=o-(x-B),y=i-(R-B),b=u-(k-B);let M,T,W,V,z,E;S>=y?y>=b?(M=1,T=0,W=0,V=1,z=1,E=0):S>=b?(M=1,T=0,W=0,V=1,z=0,E=1):(M=0,T=0,W=1,V=1,z=0,E=1):y<b?(M=0,T=0,W=1,V=0,z=1,E=1):S<b?(M=0,T=1,W=0,V=0,z=1,E=1):(M=0,T=1,W=0,V=1,z=1,E=0);const K=S-M+c,H=y-T+c,I=b-W+c,j=S-V+2*c,J=y-z+2*c,ne=b-E+2*c,t=S-1+3*c,f=y-1+3*c,e=b-1+3*c,m=x&255,a=R&255,r=k&255,n=(s,v,w,A)=>{const g=.6-s*s-v*v-w*w;return g<0?0:g*g*g*g*_(h[A],s,v,w)};return 32*(n(S,y,b,Y[m+C[a+C[r]]])+n(K,H,I,Y[m+M+C[a+T+C[r+W]]])+n(j,J,ne,Y[m+V+C[a+z+C[r+E]]])+n(t,f,e,Y[m+1+C[a+1+C[r+1]]]))}}const ce=new Be,Pe=document.getElementById("comet-canvas"),xe=450,Q=new d.WebGLRenderer({canvas:Pe,antialias:!1,alpha:!0});Q.setPixelRatio(Math.min(devicePixelRatio,2));Q.setSize(xe,xe);const ke=new d.Scene,ie=new d.PerspectiveCamera(36,1,.1,100);ie.position.set(0,0,4);const L=document.querySelector(".comet-hero-wrap"),Se=document.querySelector(".works-title"),Te=document.querySelector(".site-footer .footer-logo-cube-wrap");let F=null,we=null;L&&Te&&(F=Te.cloneNode(!0),F.classList.add("works-logo-cube-wrap"),F.style.position="absolute",F.style.left="50%",F.style.top="50%",F.style.right="auto",F.style.width="var(--cube-size)",F.style.height="var(--cube-size)",F.style.setProperty("--cube-size","clamp(132px, 12vw, 180px)"),F.style.transform="translate(-50%, -50%) scale(0.76)",F.style.opacity="0",F.style.filter="blur(10px)",F.style.zIndex="4",L.appendChild(F),we=F.querySelector(".footer-logo-cube"),we&&(we.style.transform="rotateX(-34deg) rotateY(-22deg)"));const O={threadRadius:.008,dotComet:3.5,dotCloud:3.35,heroMorphStart:.08,heroMorphEnd:.78,heroMorphMax:.94,worksMorphEnd:.16,scrubLag:1.5,morphMax:1},U=new d.SphereGeometry(1,64,64),X=U.attributes.position,ue=new Float32Array(X.count*3),_e=new Float32Array(X.count),de=new Float32Array(X.count*3);{let C=function(c,p,x,R,k){const B=(x*2-1)*.74+(Math.random()-.5)*_*.18,S=((1-R)*2-1)*.74+(Math.random()-.5)*_*.18,y=(Math.random()-.5)*O.threadRadius*.9;let b=0,M=0,T=0;p==0?(b=B,M=S,T=.74+y):p==1?(b=-B,M=S,T=-.74-y):p==2?(b=.74+y,M=S,T=-B):p==3?(b=-.74-y,M=S,T=B):p==4?(b=B,M=.74+y,T=-S):(b=B,M=-.74-y,T=S),ue[c*3]=b,ue[c*3+1]=M,ue[c*3+2]=T,de[c*3]=k[0],de[c*3+1]=k[1],de[c*3+2]=k[2],_e[c]=1},Y=function(c,p,x){h.fill(0);for(let R=0;R<X.count;R++){const k=R%6,B=h[k]++,S=B%u,y=Math.floor(B/u),b=(S+.5)/u,M=(y+.5)/u,T=Math.min(p-1,Math.max(0,Math.floor(b*p))),W=Math.min(x-1,Math.max(0,Math.floor(M*x)));C(R,k,b,M,c(T,W,p,x))}};const i=Math.ceil(X.count/6),u=Math.ceil(Math.sqrt(i)),h=new Array(6).fill(0),_=.74*2/u;Y((c,p,x,R)=>{const k=p/R;return k<.29?[1,1,1]:k>.55&&k<.76?[1,1,1]:[0,.22745,1]},200,200);const P=new Image;P.decoding="async",P.onload=()=>{const c=document.createElement("canvas");c.width=P.naturalWidth||200,c.height=P.naturalHeight||200;const p=c.getContext("2d",{willReadFrequently:!0});if(!p)return;p.drawImage(P,0,0,c.width,c.height);const x=p.getImageData(0,0,c.width,c.height).data;Y((R,k,B)=>{const S=(k*B+R)*4,y=x[S]/255,b=x[S+1]/255,M=x[S+2]/255;return y>.985&&b>.985&&M>.985?[1,1,1]:[0,.22745,1]},c.width,c.height),U.attributes.aTargetPos.needsUpdate=!0,U.attributes.aTargetColor.needsUpdate=!0,U.attributes.aThreadT.needsUpdate=!0},P.src="media/whitelogo.svg"}U.setAttribute("aTargetPos",new d.BufferAttribute(ue,3));U.setAttribute("aThreadT",new d.BufferAttribute(_e,1));U.setAttribute("aTargetColor",new d.BufferAttribute(de,3));for(let l=0;l<X.count;l++){const o=X.getX(l),i=X.getY(l),u=X.getZ(l),h=Math.sqrt(o*o+i*i+u*u)||1,C=1+(ce.noise3D(o*.7,i*.7,u*.7)*.1+ce.noise3D(o*2.1,i*2.1,u*2.1)*.06+ce.noise3D(o*5.5,i*5.5,u*5.5)*.03+ce.noise3D(o*12,i*12,u*12)*.012);X.setXYZ(l,o/h*C,i/h*C,u/h*C)}X.needsUpdate=!0;const Ae=[new d.Color(16777215),new d.Color(16777215),new d.Color(16119295),new d.Color(13684991),new d.Color(15103),new d.Color(4482815)],fe=new Float32Array(X.count*3);for(let l=0;l<X.count;l++){const o=Ae[Math.floor(Math.random()*Ae.length)];fe[l*3]=o.r,fe[l*3+1]=o.g,fe[l*3+2]=o.b}U.setAttribute("aColor",new d.BufferAttribute(fe,3));const $=new d.ShaderMaterial({uniforms:{uTime:{value:0},uOpacity:{value:1},uBlue:{value:0},uDisrupt:{value:0},uDotComet:{value:O.dotComet},uDotCloud:{value:O.dotCloud},uTwist:{value:0},uForward:{value:0}},vertexShader:`
        attribute vec3  aColor;
        attribute vec3  aTargetPos;
        attribute vec3  aTargetColor;
        attribute float aThreadT;
        varying vec3    vColor;
        varying float   vDepth;
        varying float   vY;
        varying float   vRand;
        varying float   vThreadT;
        uniform float   uTime;
        uniform float   uDisrupt;
        uniform float   uDotComet;
        uniform float   uDotCloud;
        uniform float   uTwist;
        uniform float   uForward;
        void main() {
          vColor = aColor;
          vY     = position.y;
          vRand  = fract(sin(dot(position.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vThreadT = aThreadT;

          /* Smooth-step morph factor 0 (comet) → 1 (cloud) */
          float bt      = uDisrupt * uDisrupt * (3.0 - 2.0 * uDisrupt);

          vColor = mix(aColor, aTargetColor, bt);

          /* Each particle travels directly to its pre-assigned cloud slot */
          vec3  deformed = mix(position, aTargetPos, bt);
          float twistAngle = -(deformed.y * 2.2 + vRand * 6.283185) * uTwist;
          float cs = cos(twistAngle);
          float sn = sin(twistAngle);
          vec2 twistedXZ = mat2(cs, -sn, sn, cs) * deformed.xz;
          deformed.x = twistedXZ.x;
          deformed.z = twistedXZ.y;
          deformed.y -= uForward * (0.12 + aThreadT * 0.88);

          vec4  mv     = modelViewMatrix * vec4(deformed, 1.0);
          vDepth       = clamp((-mv.z - 2.5) / 2.0, 0.0, 1.0);

          /* Subtle size pulse for liveliness; sizes are driven by cfg uniforms */
          float pulse  = 0.995 + sin(uTime * 2.2 + position.x * 9.0 + position.y * 7.0) * 0.01;
          float tipScale = 1.0;
          gl_PointSize = mix(uDotComet, uDotCloud * tipScale, bt) * pulse;
          gl_Position  = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying vec3  vColor;
        varying float vDepth;
        varying float vY;
        varying float vRand;
        varying float vThreadT;
        uniform float uOpacity;
        uniform float uBlue;
        uniform float uTime;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float tailFade = mix(1.0, mix(0.92, 1.0, pow(vThreadT, 1.8)), step(0.01, vThreadT));
          float blueMask = step(0.95, vColor.b) * (1.0 - step(0.05, vColor.r)) * (1.0 - step(0.35, vColor.g));
          float blueAlpha = mix(1.0, 0.34, blueMask);
          float a = smoothstep(0.5, 0.1, d) * uOpacity * tailFade * (0.42 + vDepth * 0.58) * 0.95 * blueAlpha;

          /* Centre-outward colour spread ─────────────────────────────────
             Particles nearest y=0 turn blue first; edge particles last.
             distCtr: 0 = centre, 1 = edge (normalised by max sphere radius) */
          float distCtr      = abs(vY) / 1.3;
          float particleBlue = smoothstep(distCtr * 0.85, distCtr * 0.85 + 0.30, uBlue);
          /* Sparkle ring travels outward with the colour frontier */
          float frontier     = uBlue / 0.85;
          float distToWave   = abs(distCtr - frontier);
          float blinkStr     = smoothstep(0.18, 0.0, distToWave) * step(0.001, uBlue) * step(uBlue, 0.999);
          float blink        = max(0.0, sin(uTime * 28.0 + vRand * 6.2832));
          float sparkle      = blinkStr * blink;

          /* ── Nebula palette — per-particle shade driven by vRand ──────────
             Dominant colour is exactly rgb(0,58,255).
             Neighbours add depth: deep indigo, cyan-blue, violet, pale blue. */
          vec3 nb1 = vec3(0.0,        0.22745, 1.0);   /* rgb(0,   58, 255) — brand blue    */
          vec3 nb2 = vec3(0.0,        0.47059, 1.0);   /* rgb(0,  120, 255) — cyan-blue      */
          vec3 nb3 = vec3(0.15686,    0.0,     0.8);   /* rgb(40,   0, 204) — violet-indigo  */
          vec3 nb4 = vec3(0.0,        0.07843, 0.722); /* rgb(0,   20, 184) — deep navy      */
          vec3 nb5 = vec3(0.31373,    0.54118, 1.0);   /* rgb(80,  138, 255) — pale electric */

          float rh = fract(vRand * 4.6791);
          vec3 nebulaCol;
          if      (rh < 0.38) nebulaCol = nb1;          /* 38% exact brand blue              */
          else if (rh < 0.56) nebulaCol = nb2;          /* 18% cyan-blue                     */
          else if (rh < 0.70) nebulaCol = nb3;          /* 14% violet-indigo                 */
          else if (rh < 0.84) nebulaCol = nb4;          /* 14% deep navy                     */
          else                nebulaCol = nb5;          /* 16% pale electric                 */

          /* Per-particle brightness pulse — makes the cloud shimmer */
          float nbShimmer = 0.65 + 0.35 * sin(uTime * 2.8 + vRand * 12.566);
          nebulaCol *= nbShimmer;

          vec3 baseCol = vColor;
          vec3 col = baseCol;
               col += vec3(0.0);
               col += sparkle * vec3(0.2, 0.4, 1.0) * 0.002;   /* wavefront spark � pure blue, no green cast */

          col = baseCol;
          gl_FragColor = vec4(col, a);
        }
      `,transparent:!0,blending:d.AdditiveBlending,depthWrite:!1}),ve=new d.Points(U,$);ke.add(ve);let ee=.12,te=0,G=0,N=0,Z=!1,oe=0,re=0;window.addEventListener("mousedown",l=>{const o=Pe.getBoundingClientRect();l.clientX<o.left||l.clientX>o.right||l.clientY<o.top||l.clientY>o.bottom||(Z=!0,oe=l.clientX,re=l.clientY,G=N=0)});window.addEventListener("mousemove",l=>{Z&&(N=(l.clientX-oe)*.007,G=(l.clientY-re)*.007,te+=N,ee+=G,oe=l.clientX,re=l.clientY)});window.addEventListener("mouseup",()=>{Z=!1});window.addEventListener("touchstart",l=>{const o=l.touches[0];o&&(Z=!0,oe=o.clientX,re=o.clientY,G=N=0)},{passive:!0});window.addEventListener("touchmove",l=>{const o=l.touches[0];!o||!Z||(N=(o.clientX-oe)*.007,G=(o.clientY-re)*.007,te+=N,ee+=G,oe=o.clientX,re=o.clientY)},{passive:!0});window.addEventListener("touchend",()=>{Z=!1});window._worksCometLockedTarget=null;function se(){const i=window.innerWidth<=768;if(!Se)return{leftVw:50,topVh:118,widthPx:260,heightPx:260};const u=Se.getBoundingClientRect(),h=u.right+Math.min(window.innerWidth*.11,u.width*.42)+(i?window.innerWidth*.035-100:0),_=u.top+u.height*.34+(i?100:0),C=Math.min(280,Math.max(220,Math.round(u.height*1.35))),Y=Math.min(260,Math.max(180,Math.round(u.height*1.18)));return{leftVw:h/window.innerWidth*100,topVh:_/window.innerHeight*100,widthPx:C,heightPx:Y}}function Me(){return window._worksCometLockedTarget||se()}window._syncWorksCometToCurrentTarget=function(l=!1){const o=se();window._worksCometLockedTarget=o,l&&(window._worksCometVisible=!0),L&&(L.style.left=`${o.leftVw}vw`,L.style.top=`${o.topVh}vh`,L.style.transform="translate(-50%, -50%)",l&&(L.style.opacity="1")),window._updateCometMorphState&&window._updateCometMorphState()};window._setCometScroll=function(l){const o=ye(Number(l)||0),i=Me(),u=ge((o-.06)/.82);if(L){const h=50+(i.leftVw-50)*u,_=50+(i.topVh-50)*u;L.style.left=`${h}vw`,L.style.top=`${_}vh`,L.style.transform="translate(-50%, -50%)"}};window._setCometScroll(0);window._heroScrollProgress=0;window._worksProgress=0;window._worksMorphActive=!1;window._worksCometVisible=!0;function ye(l){return Math.max(0,Math.min(1,l))}function ge(l){const o=ye(l);return o*o*(3-2*o)}function Ee(){const l=window._heroScrollProgress,o=ge((l-O.heroMorphStart)/Math.max(O.heroMorphEnd-O.heroMorphStart,.001)),i=window._worksMorphActive?ge(window._worksProgress/Math.max(O.worksMorphEnd,.001)):0,u=ye(o*O.heroMorphMax+i*(O.morphMax-O.heroMorphMax)),h=Math.max(0,o*.02-i*.02),_=(1-i)*o*.006,C=0;window._heroMorphT=o,window._heroExitT=1-i,window._worksSettleT=i,$.uniforms.uDisrupt.value=u,$.uniforms.uTwist.value=h,$.uniforms.uForward.value=_,$.uniforms.uBlue.value=C,$.uniforms.uOpacity.value=1,F&&(F.style.opacity="0",F.style.filter="blur(10px)",F.style.transform="translate(-50%, -50%) scale(0.76)"),L&&(L.style.opacity=window._worksCometVisible===!1?"0":"1")}window._updateCometMorphState=Ee;Ee();let be=0,pe=0;window.addEventListener("wheel",l=>{window.scrollY<=2&&l.deltaY<0||(be+=l.deltaY*15e-6)},{passive:!0});(function l(){if(requestAnimationFrame(l),window._isMenuOpen)return;$.uniforms.uTime.value=Date.now()*.001;const o=window._heroMorphT||0;Z&&o<.12?(G*=.7,N*=.7,ee+=G,te+=N):(G*=.82,N*=.82,be*=.78),pe+=.0022+Math.min(.0018,Math.abs(be)*.12);const i=.08+o*.18,u=Math.max(o*.72,window._worksSettleT||0),h=d.MathUtils.degToRad(-18)*u+Math.sin(pe*.55)*.035,_=pe+d.MathUtils.degToRad(18)*u;ee+=(h-ee)*i,te+=(_-te)*i,ve.rotation.x=ee,ve.rotation.y=te;const C=$.uniforms.uDisrupt.value,Y=Me(),P=Math.max(o,window._worksMorphActive?1:0);ie.position.z=4+C*.12;const c=Math.round(450+P*(Y.widthPx-450)),p=Math.round(450+P*(Y.heightPx-450));(Q.domElement.width!==c||Q.domElement.height!==p)&&(ie.aspect=c/p,ie.updateProjectionMatrix(),Q.setSize(c,p,!1),L&&(L.style.width=c+"px",L.style.height=p+"px")),Q.render(ke,ie)})();(function(){function o(i){if(!L)return;const u=Me();window._filmDCBlend=0,L.style.left=`${u.leftVw}vw`,L.style.top=`${u.topVh}vh`,L.style.transform="translate(-50%, -50%)",L.style.opacity="1"}window.addEventListener("load",()=>{const i=document.querySelector(".works-wrapper");!i||!window.ScrollTrigger||(gsap.registerPlugin(ScrollTrigger),ScrollTrigger.create({trigger:i,start:"top top",end:"bottom bottom",scrub:O.scrubLag,onEnter(){window._worksCometLockedTarget=se(),window._worksMorphActive=!0,window._worksCometVisible=!0,window._updateCometMorphState&&window._updateCometMorphState()},onEnterBack(){window._worksCometLockedTarget=se(),window._worksMorphActive=!0,window._worksCometVisible=!0,window._updateCometMorphState&&window._updateCometMorphState()},onLeave(){window._worksCometLockedTarget=window._worksCometLockedTarget||se(),window._worksMorphActive=!1,window._worksCometVisible=!1,window._updateCometMorphState&&window._updateCometMorphState()},onLeaveBack(){window._worksCometLockedTarget=null,window._worksMorphActive=!1,window._worksProgress=0,window._worksCometVisible=!0,window._updateCometMorphState&&window._updateCometMorphState()},onUpdate(u){o(u.progress),window._worksProgress=u.progress,window._updateCometMorphState&&window._updateCometMorphState()}}))})})();(function(){const l=document.getElementById("water-bg");if(!l)return;const o=new d.WebGLRenderer({canvas:l,alpha:!0,antialias:!1});o.setClearColor(0,0),o.setPixelRatio(Math.min(window.devicePixelRatio,2));const i=new d.Scene,u=new d.OrthographicCamera(-1,1,1,-1,-10,10);u.position.z=5;const h={uTime:{value:0},uScroll:{value:0},uResolution:{value:new d.Vector2(window.innerWidth,window.innerHeight)},uMouse:{value:new d.Vector2(.5,.5)},uLoaderWhite:{value:1},uExposure:{value:1.22},uTempShift:{value:.45}};window._warpActive=!1,window._warpScrollOffset=0,window._exposurePull=0,window._tempShiftPull=0,window._loaderVisualHold=!1;const _={white:0},C=Date.now(),Y=new d.PlaneGeometry(2,2),P=new d.ShaderMaterial({uniforms:h,vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          uniform float uScroll;
          uniform float uLoaderWhite;
          uniform float uExposure;
          uniform float uTempShift;
          uniform vec2 uResolution;
          uniform vec2 uMouse;
          varying vec2 vUv;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
          }

          void main() {
            vec2 uv = gl_FragCoord.xy / uResolution.xy;
            
            // Subtle zoom effect on scroll
            float zoom = 1.0 + clamp(uScroll, 0.0, 2.0) * 0.2;
            uv = (uv - 0.5) / zoom + 0.5;

            vec2 p = uv;
            float aspect = uResolution.x / uResolution.y;
            p.x *= aspect;

            // Reduced mouse shift for nebulas
            vec2 mOffset = (uMouse - 0.5) * 0.02;
            p += mOffset * vec2(aspect, 1.0);

            float n = hash(gl_FragCoord.xy + uTime * 0.001);
            vec3 darkBase  = vec3(0.035, 0.031, 0.027) + (n * 0.015);
            vec3 lightBase = vec3(0.985, 0.985, 0.985) - (n * 0.012);
            vec3 color = mix(darkBase, lightBase, clamp(uLoaderWhite, 0.0, 1.0));

            float cool = clamp(uTempShift, 0.0, 1.0);
            float warm = clamp(-uTempShift, 0.0, 1.0);
            color *= mix(vec3(1.0), vec3(0.92, 0.97, 1.10), cool);
            color *= mix(vec3(1.0), vec3(1.09, 0.97, 0.88), warm);

            vec2 posA = vec2(0.25 * aspect, 0.58) + vec2(0.22 * sin(uTime * 0.34), -0.18 * cos(uTime * 0.26));
            float distA = distance(p, posA);
            float glowA = smoothstep(0.54, 0.0, distA);
            // color += vec3(0.239, 0.458, 0.588) * glowA * 0.055;

            vec2 posB = vec2(0.72 * aspect, 0.44) + vec2(0.18 * sin(uTime * 0.27 + 2.1), -0.22 * cos(uTime * 0.39 + 2.1));
            float distB = distance(p, posB);
            float glowB = smoothstep(0.50, 0.0, distB);
            // color += vec3(0.360, 0.615, 0.768) * glowB * 0.042;

            vec2 posC = vec2(0.50 * aspect, 0.76) + vec2(0.26 * sin(uTime * 0.21 + 4.3), -0.16 * cos(uTime * 0.31 + 4.3));
            float distC = distance(p, posC);
            float glowC = smoothstep(0.60, 0.0, distC);
            // color += vec3(0.184, 0.352, 0.501) * glowC * 0.032;

            /*
            float gwDriftX = sin(uTime * 0.18) * 0.08 * aspect;
            float gwDriftY = cos(uTime * 0.23) * 0.04;
            float gwScale  = 2.8 + sin(uTime * 0.31) * 0.18;
            
            vec2 gwPos = vec2(0.5 * aspect + gwDriftX, 0.0 - gwDriftY);
            vec2 dp = p - gwPos;
            dp.x /= gwScale;
            float distGw = length(dp);
            float glowW = smoothstep(0.85, 0.0, distGw);
            color += vec3(1.0) * pow(glowW, 2.0) * 0.28;
            */

            color *= uExposure;
            gl_FragColor = vec4(color, 1.0);
          }
        `,depthWrite:!1,transparent:!0}),c=new d.Mesh(Y,P);c.renderOrder=0,i.add(c);let p=0,x=null;const R=[[147/255,201/255,228/255],[134/255,192/255,221/255],[92/255,157/255,196/255],[151/255,205/255,232/255],[61/255,117/255,150/255],[108/255,172/255,206/255]];function k(a,r){x&&i.remove(x),p=Math.floor(a*r*.0015);const n=new d.BufferGeometry,s=new Float32Array(p*3),v=new Float32Array(p*3),w=new Float32Array(p);for(let g=0;g<p;g++){s[g*3]=(Math.random()-.5)*2.5,s[g*3+1]=(Math.random()-.5)*2.5,s[g*3+2]=Math.random();const q=R[Math.floor(Math.random()*R.length)];v[g*3]=q[0],v[g*3+1]=q[1],v[g*3+2]=q[2],w[g]=Math.random()*Math.PI*2}n.setAttribute("position",new d.BufferAttribute(s,3)),n.setAttribute("color",new d.BufferAttribute(v,3)),n.setAttribute("aPhase",new d.BufferAttribute(w,1));const A=new d.ShaderMaterial({uniforms:h,vertexShader:`
            uniform vec2 uMouse;
            uniform float uTime;
            uniform float uScroll;
            uniform float uLoaderWhite;
            uniform float uExposure;
            uniform float uTempShift;
            uniform vec2 uResolution;
            attribute float aPhase;
            attribute vec3 color;
            varying vec3 vColor;
            void main() {
              float cool = clamp(uTempShift, 0.0, 1.0);
              float warm = clamp(-uTempShift, 0.0, 1.0);
              vec3 tempTint = vec3(1.0);
              tempTint *= mix(vec3(1.0), vec3(0.92, 0.97, 1.10), cool);
              tempTint *= mix(vec3(1.0), vec3(1.09, 0.97, 0.88), warm);

              // Keep star style consistent between loading and landing.
              vec3 liveColor = color * (1.35 * uExposure) * tempTint;
              vColor = mix(liveColor, vec3(0.0), clamp(uLoaderWhite, 0.0, 1.0));
              
              // Faster linear forward motion towards camera
              float progress = fract(position.z + (uScroll * 0.32));
              
              // Perspective Projection
              // progress 0.0 = deep space, 1.0 = passing camera
              float depth = 1.0 - progress; 
              
              // p.xy expands as it gets closer
              vec3 p = position;
              float spread = 1.0 + (progress * 15.0); // Expand outward
              p.xy *= spread;
              
              // Parallax Mouse Shift
              vec2 mOffset = (uMouse - 0.5) * (0.05 + progress * 0.2);
              p.xy += mOffset;

              gl_Position = vec4(p.xy, 0.0, 1.0);
              
              // Size Scaling: Compensate for high-DPI screens and increase base size
              float baseSize = 2.5 + sin(uTime * 3.0 + aPhase) * 1.0; 
              float size = baseSize * (1.0 + pow(progress, 3.0) * 15.0) * (uResolution.y / 1000.0) * 1.5;
              gl_PointSize = size + 0.5;
              
              // Alpha Fade: Fade in from distance, fade out when passing camera
              float alpha = smoothstep(0.0, 0.05, progress) * smoothstep(1.0, 0.8, progress);
              vColor *= alpha;
            }
          `,fragmentShader:`
            uniform float uLoaderWhite;
            uniform float uExposure;
            varying vec3 vColor;
            void main() {
              vec2 coord = gl_PointCoord - vec2(0.5);
              if (length(coord) > 0.5) discard;
              // Add subtle glow
              float alpha = 1.0 - length(coord) * 2.0;
              alpha *= clamp(uExposure * 0.95, 0.7, 1.4);
              gl_FragColor = vec4(vColor, alpha);
            }
          `,transparent:!0,blending:d.NormalBlending,depthWrite:!1});x=new d.Points(n,A),x.renderOrder=1,x.frustumCulled=!1,i.add(x)}let B,S=!0,y=0,b=0,M=!1;function T(){const a=window.innerWidth,r=window.innerHeight;if(!(a===0||r===0))if(o.setSize(a,r),h.uResolution.value.set(a,r),S)k(a,r),y=a,b=r,S=!1;else{if(a===y&&r===b)return;if(document.body.classList.contains("page-loading")||document.body.classList.contains("loading")){M=!0;return}clearTimeout(B),B=setTimeout(()=>{k(a,r),y=a,b=r},150)}}window.addEventListener("resize",T),window.addEventListener("load",T),T();function W(){_.white=0}document.readyState==="complete"?W():window.addEventListener("load",W,{once:!0});function V(){const a=document.getElementById("contact");!a||!window.gsap||!window.ScrollTrigger||(gsap.registerPlugin(ScrollTrigger),ScrollTrigger.create({trigger:a,start:"top 85%",end:"bottom top",onEnter:()=>{document.body.classList.add("header-hidden-on-contact")},onEnterBack:()=>{document.body.classList.add("header-hidden-on-contact")},onLeave:()=>{document.body.classList.remove("header-hidden-on-contact")},onLeaveBack:()=>{document.body.classList.remove("header-hidden-on-contact")}}))}document.readyState==="complete"?V():window.addEventListener("load",V,{once:!0});let z=.5,E=.5;window.addEventListener("mousemove",a=>{z=a.clientX/window.innerWidth,E=1-a.clientY/window.innerHeight});let K=0;window.addEventListener("scroll",()=>{K=window.pageYOffset/window.innerHeight},{passive:!0});let H=0,I=!0,j=0,J=0,ne=0;(function a(){requestAnimationFrame(a);const n=document.body.classList.contains("page-loading")||document.body.classList.contains("loading")||!!window._loaderVisualHold,s=!!window._loaderTransitionActive||!!window._warpActive,v=n?0:Math.max(0,Math.min(1,_.white||0)),w=Math.max(n&&!s?1:0,v),A=n&&!s?1.22:.92+v*.18,g=Math.max(0,Number(window._exposurePull)||0),q=n&&!s?.45:v*.15,me=Number(window._tempShiftPull)||0,he=Math.max(-1,Math.min(1,q+me)),D=A+g;if(h.uLoaderWhite.value+=(w-h.uLoaderWhite.value)*.08,h.uExposure.value+=(D-h.uExposure.value)*.045,h.uTempShift.value+=(he-h.uTempShift.value)*.06,h.uMouse.value.x+=(z-h.uMouse.value.x)*.05,h.uMouse.value.y+=(E-h.uMouse.value.y)*.05,h.uTime.value=(Date.now()-C)*(n&&!s?28e-5:.001),window._warpActive)h.uScroll.value=window._warpScrollOffset;else if(n)H+=.0026,h.uScroll.value=H;else{I&&(j=performance.now(),J=j+5e3);const le=Math.max(0,K-.2);if(performance.now()<J){const Le=.0026*(1-Math.min(1,(performance.now()-j)/5e3));H+=Le,h.uScroll.value=H,ne=H-le}else h.uScroll.value=ne+le;M&&(k(window.innerWidth,window.innerHeight),y=window.innerWidth,b=window.innerHeight,M=!1)}I=n,!window._isMenuOpen&&o.render(i,u)})();const t=document.getElementById("cursor-lens"),f=document.querySelector(".hero-heading"),e=document.querySelector(".hero");if(t){let a=0,r=0,n=0,s=0,v=!1;window.addEventListener("mousemove",w=>{n=w.clientX,s=w.clientY,v=!0}),function w(){if(requestAnimationFrame(w),document.body.classList.contains("page-loading")){t.style.opacity=0;return}if(!v)return;let A=!1,g=0,q=0;if(e){const D=e.getBoundingClientRect();n>=D.left&&n<=D.right&&s>=D.top&&s<=D.bottom&&(A=!0)}if(window._orbitalHover&&(A=!1),f&&A){const D=f.getBoundingClientRect(),ae=200;if(n>D.left-ae&&n<D.right+ae&&s>D.top-ae&&s<D.bottom+ae){const le=Math.max(D.left,Math.min(D.right,n)),Ce=Math.max(D.top,Math.min(D.bottom,s));g=(le-n)*.55,q=(Ce-s)*.55}}t.style.opacity=A?1:0;const me=n+g,he=s+q;a+=(me-a)*.14,r+=(he-r)*.14,t.style.transform=`translate(${a}px, ${r}px)`}()}const m=document.querySelectorAll("#liquid-blue-prism-filter feTurbulence");if(m.length){let r=function(){const n=(Date.now()-a)*.001,s=.014+Math.sin(n*.34)*.0019,v=.019+Math.cos(n*.23)*.0026;m.forEach((w,A)=>{if(A===0)w.setAttribute("baseFrequency",`${s} ${v}`);else{const g=.045+Math.sin(n*.58)*.0032,q=.065+Math.cos(n*.41)*.0042;w.setAttribute("baseFrequency",`${g} ${q}`)}})},a=Date.now();setInterval(r,80)}})();(function(){const o=document.getElementById("neural-canvas"),i=document.getElementById("services");if(!o||!i)return;const u=new d.WebGLRenderer({canvas:o,antialias:!0,alpha:!0});u.setPixelRatio(Math.min(window.devicePixelRatio,2)),u.setClearColor(0,0);const h=new d.Scene,_=new d.PerspectiveCamera(46,1,.1,50);_.position.z=5;function C(){const t=o.clientWidth||400,f=o.clientHeight||400;u.setSize(t,f,!1),_.aspect=t/f,_.updateProjectionMatrix()}C(),new ResizeObserver(C).observe(o);const Y=Math.PI*2,P=3e3,c=()=>{const t=1-Math.random(),f=Math.random();return Math.sqrt(-2*Math.log(t))*Math.cos(Y*f)},p=()=>{const t=c(),f=c(),e=c(),m=Math.sqrt(t*t+f*f+e*e)||1;return[t/m,f/m,e/m]};function x(t,f,e,m,a,r,n,s,v){for(let w=0;w<m;w++,e++)t[e*3]=a+c()*s,t[e*3+1]=r+c()*s,t[e*3+2]=n+c()*s,f[e]=v;return e}function R(t,f,e,m,a,r){for(let n=0;n<m;n++,e++){const s=n/m*Y;t[e*3]=a*Math.cos(s),t[e*3+1]=a*Math.sin(s),t[e*3+2]=0,f[e]=r}return e}function k(){const t=new Float32Array(P*3),f=new Float32Array(P);let e=0;const m=32,a=1.18;for(let r=0;r<m;r++)for(let n=0;n<m;n++)t[e*3]=-a+r/(m-1)*2*a,t[e*3+1]=-a+n/(m-1)*2*a,t[e*3+2]=0,f[e++]=1.6;[[.4,80],[.68,100],[.96,130],[1.24,150]].forEach(([r,n])=>{e=R(t,f,e,n,r,2.5)});for(let r=0;r<260;r++,e++)t[e*3]=-1.3+r/259*2.6,t[e*3+1]=(Math.random()-.5)*.01,t[e*3+2]=0,f[e]=1.7;for(let r=0;r<260;r++,e++)t[e*3]=(Math.random()-.5)*.01,t[e*3+1]=-1.3+r/259*2.6,t[e*3+2]=0,f[e]=1.7;for(e=x(t,f,e,100,0,0,0,.055,5.2),[[-1,1],[1,1],[1,-1],[-1,-1]].forEach(([r,n])=>{const s=r*1.15,v=n*1.15;for(let w=0;w<45;w++,e++)t[e*3]=s-r*(w/44)*.22,t[e*3+1]=v+(Math.random()-.5)*.01,t[e*3+2]=0,f[e]=2.4;for(let w=0;w<45;w++,e++)t[e*3]=s+(Math.random()-.5)*.01,t[e*3+1]=v-n*(w/44)*.22,t[e*3+2]=0,f[e]=2.4}),[45,135,225,315].forEach(r=>{const n=r*Math.PI/180;[.68,.96,1.24].forEach(s=>{for(let v=0;v<8;v++,e++){const w=(Math.random()-.5)*.03,A=(Math.random()-.5)*.02;t[e*3]=(s+A)*Math.cos(n+w),t[e*3+1]=(s+A)*Math.sin(n+w),t[e*3+2]=0,f[e]=3.2}})});e<P;){const r=[.4,.68,.96,1.24][Math.floor(Math.random()*4)],n=Math.random()*Y;t[e*3]=r*Math.cos(n),t[e*3+1]=r*Math.sin(n),t[e*3+2]=0,f[e++]=2}return{pos:t,sz:f}}function B(){const t=new Float32Array(P*3),f=new Float32Array(P),e=1.28,m=Math.PI*(3-Math.sqrt(5));for(let a=0;a<P;a++){const r=1-a/(P-1)*2,n=Math.sqrt(Math.max(0,1-r*r)),s=m*a;t[a*3]=e*n*Math.cos(s),t[a*3+1]=e*r,t[a*3+2]=e*n*Math.sin(s),f[a]=2.2}return{pos:t,sz:f}}function S(){const t=new Float32Array(P*3),f=new Float32Array(P);let e=0;e=x(t,f,e,150,0,0,0,.09,5.8),[[.45,.52,.15],[-.52,-.3,-.12],[.18,-.58,.3]].forEach(([m,a,r])=>{e=x(t,f,e,80,m,a,r,.11,4.6)}),[[.7,.78,.08,.38,.52,.18,300,3.1],[-.72,-.52,-.1,.4,.46,.22,300,3],[-.28,.72,.38,.3,.5,.28,250,2.9],[.52,-.65,-.25,.35,.44,.22,250,2.8]].forEach(([m,a,r,n,s,v,w,A])=>{for(let g=0;g<w;g++,e++)t[e*3]=m+c()*n,t[e*3+1]=a+c()*s,t[e*3+2]=(r+c()*v)*.6,f[e]=A});for(let m=0;m<900;m++,e++){const[a,r,n]=p(),s=.25+Math.pow(Math.random(),.38)*1.65;t[e*3]=a*s*(.8+Math.random()*.55),t[e*3+1]=r*s*(.8+Math.random()*.55),t[e*3+2]=n*s*.42,f[e]=Math.max(1,2.4-s*.7)}for(let m=0;m<120;m++,e++){const[a,r,n]=p(),s=.15+Math.random()*1.3;t[e*3]=a*s,t[e*3+1]=r*s,t[e*3+2]=n*s*.55,f[e]=3.4+Math.random()*2}for(;e<P;){const[m,a,r]=p(),n=1.25+Math.random()*.85;t[e*3]=m*n+c()*.18,t[e*3+1]=a*n+c()*.18,t[e*3+2]=r*n*.35,f[e]=1.4,e++}return{pos:t,sz:f}}const{pos:y,sz:b}=k(),{pos:M,sz:T}=B(),{pos:W,sz:V}=S(),z=new d.BufferGeometry;z.setAttribute("position",new d.BufferAttribute(y.slice(),3)),z.setAttribute("aPos1",new d.BufferAttribute(y,3)),z.setAttribute("aPos2",new d.BufferAttribute(M,3)),z.setAttribute("aPos3",new d.BufferAttribute(W,3)),z.setAttribute("aSize1",new d.BufferAttribute(b,1)),z.setAttribute("aSize2",new d.BufferAttribute(T,1)),z.setAttribute("aSize3",new d.BufferAttribute(V,1));const E=new d.ShaderMaterial({uniforms:{uPhase:{value:0},uTime:{value:0},uOpacity:{value:1},uHeat:{value:0},uLiftY:{value:-1.8}},vertexShader:`
        attribute vec3  aPos1, aPos2, aPos3;
        attribute float aSize1, aSize2, aSize3;
        uniform float uPhase, uTime, uOpacity, uLiftY;
        varying float vBright;
        varying float vAlpha;
        varying float vS1;
        void main() {
          float s1=clamp(uPhase,0.,1.);       s1=s1*s1*(3.-2.*s1);
          float s2=clamp(uPhase-1.,0.,1.);    s2=s2*s2*(3.-2.*s2);
          vec3  p =mix(mix(aPos1,aPos2,s1),aPos3,s2);
          p.y += uLiftY;
          float sz=mix(mix(aSize1,aSize2,s1),aSize3,s2);
          float pulse=0.84+0.16*sin(uTime*2.0+aPos1.x*10.+aPos1.y*7.);
          gl_PointSize=sz*pulse;
          vBright=clamp(sz/5.8,0.,1.);
          vAlpha=uOpacity;
          vS1=s1;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }
      `,fragmentShader:`
        uniform float uHeat;
        varying float vBright;
        varying float vAlpha;
        varying float vS1;
        void main() {
          vec2  uv  =gl_PointCoord-0.5;
          float dist=length(uv);
          float a   =smoothstep(0.5,0.0,dist)*vAlpha;
          if(a<0.004) discard;
          float cf=smoothstep(0.45,0.0,dist)*vBright;
          /* Blueprint: blue-violet */
          vec3 bpEdge =vec3(0.16,0.28,0.96);
          vec3 bpCore =vec3(0.62,0.88,1.00);
          /* Sphere (development): bright electric cyan-blue */
          vec3 sphEdge=vec3(0.00,0.72,1.00);
          vec3 sphCore=vec3(0.40,0.96,1.00);
          /* Nebula: deep indigo-violet → bright cyan-white */
          vec3 nebEdge=vec3(0.22,0.04,0.90);
          vec3 nebCore=vec3(0.52,0.90,1.00);
          vec3 edge=mix(mix(bpEdge,sphEdge,vS1),nebEdge,uHeat);
          vec3 core=mix(mix(bpCore,sphCore,vS1),nebCore,uHeat);
          gl_FragColor=vec4(mix(edge,core,cf),a);
        }
      `,transparent:!0,blending:d.AdditiveBlending,depthWrite:!1}),K=new d.Points(z,E);h.add(K);let H=0,I=!1;function j(){if(!I){H=0;return}H=requestAnimationFrame(j),E.uniforms.uTime.value=Date.now()*.001,u.render(h,_)}function J(t){I!==t&&(I=t,I?H||j():H&&(cancelAnimationFrame(H),H=0))}new IntersectionObserver(t=>{const f=t[0];J(!!f&&f.isIntersecting)},{threshold:0}).observe(i);const Q=()=>{if(!window.ScrollTrigger)return;gsap.registerPlugin(ScrollTrigger);const t=i.querySelector(".phases-intro"),f=Array.from(i.querySelectorAll(".expertise-phase"));let e={focusY:0,liftStart:0,liftEnd:1,phaseAnchors:[]};const m=(r,n,s)=>Math.max(n,Math.min(s,r)),a=r=>r*r*(3-2*r),l=r=>{const n=r.getBoundingClientRect();return window.scrollY+n.top},o=()=>{const r=window.innerHeight||1,n=l(i),s=t?l(t)+t.getBoundingClientRect().height:n+r*.24,v=f.map(w=>{const A=w.getBoundingClientRect();return l(w)+Math.min(A.height*.42,r*.28)}),g=v.length?v[0]-r*.14:s+r*.12;e={focusY:r*.52,liftStart:Math.max(n+r*.06,s-r*.42),liftEnd:Math.max(Math.max(n+r*.28,g),1),phaseAnchors:v}},c=()=>{const r=window.scrollY+e.focusY,n=a(m((r-e.liftStart)/Math.max(1,e.liftEnd-e.liftStart),0,1));E.uniforms.uLiftY.value=-1.8*(1-n);const s=e.phaseAnchors;let v=0;if(s.length>=3)r<=s[0]?v=0:r<s[1]?v=a(m((r-s[0])/Math.max(1,s[1]-s[0]),0,1)):r<s[2]?v=1+a(m((r-s[1])/Math.max(1,s[2]-s[1]),0,1)):v=2;else if(s.length===2){const w=a(m((r-s[0])/Math.max(1,s[1]-s[0]),0,1));v=r<=s[0]?0:r<s[1]?w:1}else s.length===1&&(v=r<=s[0]?0:2);E.uniforms.uPhase.value=v,E.uniforms.uHeat.value=m((v-.92)/1.08,0,1)};o(),c(),ScrollTrigger.addEventListener("refreshInit",o),ScrollTrigger.create({trigger:"#services",start:"top top",end:"bottom bottom",scrub:1.8,invalidateOnRefresh:!0,onEnter(){gsap.killTweensOf(E.uniforms.uLiftY),o(),c()},onEnterBack(){gsap.killTweensOf(E.uniforms.uLiftY),o(),c()},onUpdate(){c()},onRefresh(){o(),c()},onLeaveBack(){gsap.killTweensOf(E.uniforms.uLiftY),gsap.to(E.uniforms.uLiftY,{value:-1.8,duration:.9,ease:"power2.out"}),E.uniforms.uPhase.value=0,E.uniforms.uHeat.value=0}})};document.readyState==="complete"?setTimeout(Q,0):window.addEventListener("load",Q,{once:!0})})();
