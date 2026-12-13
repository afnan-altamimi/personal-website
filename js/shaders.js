/* GLSL for the galaxy engine (procedural bakes and planet shading). */
export const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
 const vec2 C=vec2(1./6.,1./3.); const vec4 D=vec4(0.,.5,1.,2.);
 vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
 vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
 vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
 i=mod289(i);
 vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
 float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
 vec4 j=p-49.*floor(p*ns.z*ns.z);
 vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.*x_);
 vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.-abs(x)-abs(y);
 vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
 vec4 s0=floor(b0)*2.+1.; vec4 s1=floor(b1)*2.+1.; vec4 sh=-step(h,vec4(0.));
 vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
 vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
 vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
 p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
 vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.); m=m*m;
 return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p){float f=0.,a=.5;for(int i=0;i<6;i++){f+=a*snoise(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return f;}
float fbm3(vec3 p){float f=0.,a=.5;for(int i=0;i<3;i++){f+=a*snoise(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return f;}
float ridged(vec3 p){float f=0.,a=.5;for(int i=0;i<6;i++){float n=1.-abs(snoise(p));f+=a*n*n;p=p*2.1+vec3(3.1,1.3,7.7);a*=.5;}return f;}
vec3 hash3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
vec2 worley(vec3 p){vec3 i=floor(p),f=fract(p);float d1=8.,d2=8.;
 for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 g=vec3(float(x),float(y),float(z));vec3 r=g+hash3(i+g)-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;}else if(d<d2){d2=d;}}
 return vec2(sqrt(d1),sqrt(d2));}
`;
export const PLANET_FS = `
uniform int type; uniform int mode; uniform float seed; varying vec2 vUv;
void main(){
 float PI=3.14159265;
 float lon=(vUv.x-.5)*2.*PI, lat=(vUv.y-.5)*PI;
 vec3 d=vec3(cos(lat)*cos(lon), sin(lat), -cos(lat)*sin(lon));
 vec3 p=d+vec3(seed, seed*.7, seed*1.3);
 vec3 col=vec3(0.); float h=.5; float e=0.;
 if(type==0){ /* rocky, cratered */
   float r=ridged(p*1.7); float f=fbm(p*4.5);
   vec2 w1=worley(p*3.2); vec2 w2=worley(p*8.5+3.);
   float c1=1.-smoothstep(0.,.42,w1.x); float rim1=smoothstep(.34,.42,w1.x)*(1.-smoothstep(.42,.56,w1.x));
   float c2=1.-smoothstep(0.,.36,w2.x); float rim2=smoothstep(.3,.36,w2.x)*(1.-smoothstep(.36,.48,w2.x));
   float mare=smoothstep(.05,.35,fbm(p*1.1));
   float cm=smoothstep(-.15,.35,fbm3(p*2.3+7.)); float cm2=smoothstep(-.3,.3,fbm3(p*3.1+2.));
   h=.42*r+.12*f+(-.24*c1*c1+.07*rim1)*cm+(-.1*c2*c2+.035*rim2)*cm2+.12;
   vec3 lo=vec3(.20,.19,.22), hi=vec3(.56,.54,.57), dk=vec3(.12,.115,.14);
   col=mix(lo,hi,smoothstep(.25,.75,h));
   col=mix(col,dk,mare*.55);
   col*=.9+.2*fbm(p*22.);
   col=mix(col,col*vec3(.92,.9,1.05),.5);
 } else if(type==1){ /* banded giant */
   float warp=fbm(p*vec3(1.4,5.,1.4));
   float v=d.y*6.+warp*.9+.12*snoise(p*vec3(2.,22.,2.));
   float b=.5+.5*sin(v*2.6); float b2=.5+.5*sin(v*7.1+1.3);
   vec3 c1=vec3(.80,.77,.78), c2=vec3(.60,.55,.62), c3=vec3(.36,.31,.38), c4=vec3(.72,.62,.62);
   col=mix(c3,c1,b); col=mix(col,c2,b2*.5); col=mix(col,c4,smoothstep(.55,.9,snoise(p*vec3(1.,9.,1.)))*.35);
   vec3 sp=vec3(.62,-.34,.71); float sd=length((d-normalize(sp))*vec3(1.,2.4,1.));
   float storm=1.-smoothstep(.05,.16,sd);
   col=mix(col,vec3(.78,.64,.66),storm*.7); col=mix(col,c3,(1.-smoothstep(.0,.04,abs(sd-.12)))*.4);
   col*=.92+.1*fbm(p*18.);
   h=.5+b*.04;
 } else if(type==2){ /* fractured ice */
   vec2 w=worley(p*3.6); vec2 w2=worley(p*10.+5.);
   float cr=1.-smoothstep(0.,.05,w.y-w.x); float cr2=1.-smoothstep(0.,.035,w2.y-w2.x);
   float n=fbm(p*2.6)*.5+.5;
   vec3 base=mix(vec3(.50,.55,.66),vec3(.76,.79,.86),n);
   col=mix(base,vec3(.30,.36,.56),cr*.75+cr2*.35);
   col=mix(col,vec3(.88,.89,.93),smoothstep(.75,.95,abs(d.y))*.6);
   h=.62-cr*.35-cr2*.18+fbm(p*7.)*.08;
 } else if(type==3){ /* obsidian world with luminous network */
   float n=fbm(p*2.2);
   col=vec3(.06,.055,.075)+vec3(.03,.025,.05)*(n*.5+.5)+vec3(.05)*smoothstep(.3,.8,ridged(p*3.));
   vec2 w=worley(p*4.6); vec2 w2=worley(p*12.+7.);
   float ln=1.-smoothstep(0.,.03,w.y-w.x); float ln2=1.-smoothstep(0.,.025,w2.y-w2.x);
   float nd=1.-smoothstep(0.,.07,w.x); float nd2=1.-smoothstep(0.,.05,w2.x);
   float mask=smoothstep(-.15,.35,fbm(p*1.6+2.));
   e=(ln*.55+nd*1.+ln2*.3+nd2*.5)*mask;
   col+=vec3(.42,.36,.55)*e*.18;
   h=.5+n*.12-ln*.05;
 } else if(type==4){ /* ocean world */
   float n=fbm(p*1.7)+.35*fbm(p*5.5);
   float land=smoothstep(.06,.11,n);
   vec3 deep=vec3(.03,.045,.13), shal=vec3(.08,.13,.30);
   vec3 sea=mix(deep,shal,smoothstep(-.25,.08,n));
   vec3 l1=vec3(.30,.27,.31), l2=vec3(.50,.45,.47), l3=vec3(.22,.24,.26);
   vec3 ground=mix(l1,l2,smoothstep(.1,.5,n)); ground=mix(ground,l3,smoothstep(.2,.7,fbm(p*9.))*.4);
   col=mix(sea,ground,land);
   float ice=smoothstep(.78,.9,abs(d.y)+fbm(p*4.)*.08); col=mix(col,vec3(.92,.93,.97),ice);
   h=land>.5 ? .1+n*.6 : 0.;
   if(ice>.5) h=max(h,.2);
   vec3 q=p*vec3(3.6,7.5,3.6); q+=vec3(fbm3(p*2.4),fbm3(p*2.4+4.),fbm3(p*2.4+8.))*.9;
   e=smoothstep(.08,.6,fbm(q)*.85+.2*fbm(p*16.))*(.55+.45*smoothstep(-.3,.4,fbm3(p*1.2+9.)));
 } else { /* rose desert */
   float n=fbm(p*2.4);
   float dune=.5+.5*sin(d.x*34.+d.z*11.+fbm(p*3.)*5.);
   vec3 a=vec3(.33,.22,.25), b=vec3(.66,.49,.48), c=vec3(.50,.34,.40);
   col=mix(a,b,smoothstep(-.4,.5,n)); col=mix(col,c,smoothstep(.2,.8,fbm(p*6.))*.4);
   col*=.92+.12*dune*smoothstep(-.1,.4,n);
   col=mix(col,vec3(.86,.82,.84),smoothstep(.86,.95,abs(d.y))*.7);
   h=.5+n*.35+dune*.04;
 }
 h=clamp(h,0.,1.);
 if(mode==1) gl_FragColor=vec4(vec3(clamp(e,0.,1.)),1.);
 else gl_FragColor=vec4(clamp(col,0.,1.),h);
}`;

export const ANDRO_FS = `
uniform float seed; varying vec2 vUv;
void main(){
 vec2 p=(vUv-.5)*2.;
 float a=.58; vec2 pr=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
 vec2 q=vec2(pr.x, pr.y/.30);
 float r=length(q); float th=atan(q.y,q.x);
 float core=exp(-r*r*1400.)*1.3;
 float bulge=exp(-r*10.)*.85+exp(-r*r*55.)*.45;
 float disk=exp(-r*3.)*smoothstep(1.02,.5,r);
 float arm=.5+.5*cos(2.*(th-4.4*log(r+.03))+fbm3(vec3(q*3.,seed))*1.4);
 float arms=pow(arm,2.2)*disk;
 float lanes=smoothstep(.45,.95,.5+.5*sin(r*24.-fbm3(vec3(q*3.5,2.))*2.8));
 float dust=lanes*smoothstep(.1,.28,r)*smoothstep(.98,.55,r)*(.5+.5*fbm3(vec3(q*8.,5.)));
 dust*=.55+.45*smoothstep(.2,-.4,pr.y/.3);
 float lum=core+bulge+disk*.5+arms*.85;
 lum*=1.-dust*.8;
 float hii=smoothstep(.62,.95,snoise(vec3(q*26.,seed+3.)))*arms*1.6;
 float grain=smoothstep(.55,1.,snoise(vec3(p*160.,1.)))*disk*.9;
 vec3 cCore=vec3(1.,.95,.92), cMid=vec3(.86,.76,.97), cOut=vec3(.62,.64,.92), cRose=vec3(.86,.56,.80);
 vec3 col=mix(cCore,cMid,smoothstep(.02,.22,r)); col=mix(col,cOut,smoothstep(.28,.85,r));
 col*=lum; col+=cRose*hii*.6+vec3(.85,.86,1.)*grain*.35*(1.-dust);
 vec2 m32=pr-vec2(.08,.13); col+=vec3(1.,.96,.92)*exp(-dot(m32,m32)*1800.)*.7;
 vec2 m110=p-vec2(-.30,-.40); col+=vec3(.86,.84,.95)*exp(-(m110.x*m110.x*90.+m110.y*m110.y*260.))*.22;
 col*=smoothstep(1.,.72,length(p));
 gl_FragColor=vec4(sqrt(clamp(col,0.,1.)),1.);
}`;

export const SKY_FS = `
uniform float seed; varying vec2 vUv;
void main(){
 float PI=3.14159265;
 float lon=(vUv.x-.5)*2.*PI, lat=(vUv.y-.5)*PI;
 vec3 d=vec3(cos(lat)*cos(lon), sin(lat), -cos(lat)*sin(lon));
 float n1=fbm(d*1.5+seed); float n2=fbm(d*4.+n1*1.2);
 float dens=smoothstep(-.1,.9,n1*.6+n2*.5);
 float bp=dot(d,normalize(vec3(.35,1.,.25)));
 float band=exp(-bp*bp*10.);
 float dk=smoothstep(.1,.6,fbm(d*6.+3.))*band;
 vec3 col=vec3(.07,.035,.10)*dens + vec3(.10,.06,.12)*band*(.4+dens) + vec3(.05,.03,.07)*pow(n2*.5+.5,3.);
 col+=vec3(.10,.05,.09)*smoothstep(.45,.9,n2)*dens*.6;
 col*=1.-dk*.7;
 gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;

export const NEB_FS = `
uniform float seed; varying vec2 vUv;
void main(){
 vec2 p=(vUv-.5)*2.; float r=length(p);
 float n=fbm(vec3(p*1.6,seed)); float n2=fbm(vec3(p*4.+n,seed+4.));
 float a=smoothstep(1.,.15,r)*smoothstep(-.2,.7,n*.7+n2*.5);
 a*=a;
 gl_FragColor=vec4(vec3(a),1.);
}`;
export const PLANET_VS = `varying vec2 vUv; varying vec3 vN; varying vec3 vT; varying vec3 vW;
void main(){ vUv=uv; vec3 n=normalize(position); vec3 t=normalize(cross(vec3(0.,1.,0.),n)+vec3(1e-4,0.,0.));
 vN=normalize(mat3(modelMatrix)*n); vT=normalize(mat3(modelMatrix)*t);
 vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const PLANET_RFS = `uniform sampler2D map, aux; uniform vec3 L, atm, tint; uniform float atmK, specK, emK, bumpK, cloudK, time; uniform vec2 texel;
varying vec2 vUv; varying vec3 vN; varying vec3 vT; varying vec3 vW;
void main(){
 vec3 t=texture2D(map,vUv).rgb;
 vec2 a=texture2D(aux,vUv).rg;               // r: height, g: emissive network or cloud cover
 float hx=texture2D(aux,vUv+vec2(texel.x,0.)).r-a.x;
 float hy=texture2D(aux,vUv+vec2(0.,texel.y)).r-a.x;
 vec3 N=normalize(vN); vec3 Tg=normalize(vT-N*dot(N,vT)); vec3 B=cross(N,Tg);
 vec3 n=normalize(N-(Tg*hx+B*hy)*bumpK);
 vec3 V=normalize(cameraPosition-vW);
 vec3 alb=pow(t,vec3(2.2))*tint;
 float NL=dot(N,L);
 float macro=smoothstep(-.14,.32,NL);
 float cl=0.;
 if(cloudK>0.){ float o=time*.0035; cl=texture2D(aux,vUv+vec2(o,0.)).g*cloudK;
   float sh=texture2D(aux,vUv+vec2(o-.006,.003)).g*cloudK;
   alb*=1.-sh*.45; alb=mix(alb,vec3(.86,.86,.92),cl); n=normalize(mix(n,N,cl)); }
 float dif=max(dot(n,L),0.)*macro;
 vec3 col=alb*dif*vec3(1.,.97,.95)*1.85 + alb*vec3(.010,.008,.016);
 float water=(1.-step(.02,a.x))*(1.-cl);
 float nh=max(dot(n,normalize(L+V)),0.);
 float nh2=nh*nh, nh4=nh2*nh2, nh12=nh4*nh4*nh4;
 col+=pow(nh,70.)*specK*water*macro*vec3(1.,.95,.92)*1.6;
 col+=nh12*specK*.04*macro;
 if(emK>0.){ col+=vec3(.80,.66,1.)*a.y*emK*(1.-smoothstep(-.25,.12,NL)) + vec3(.6,.5,.85)*a.y*emK*.06; }
 float f1=1.-max(dot(N,V),0.); float fr=pow(f1,2.6);
 col+=atm*fr*atmK*smoothstep(-.35,.7,NL)*1.3;
 col=mix(col,atm*dif*.6,fr*.35*atmK);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
export const ATM_FS = `uniform vec3 atm, L; uniform float k; varying vec3 vNv; varying vec3 vNw;
void main(){ float i=pow(clamp(.66-dot(vNv,vec3(0.,0.,1.)),0.,1.),3.2); float lit=smoothstep(-.2,.85,dot(normalize(vNw),L));
 gl_FragColor=vec4(atm*i*(.015+lit)*k*1.6,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
export const ATM_VS = `varying vec3 vNv; varying vec3 vNw; void main(){ vNv=normalize(normalMatrix*normal); vNw=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const RING_VS = `varying vec3 vW; varying float vR; void main(){ vR=length(position.xy); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const RING_FS = `uniform float r0, r1, R; uniform vec3 pc, L; varying vec3 vW; varying float vR;
void main(){ float t=(vR-r0)/(r1-r0);
 float b=.55+.45*snoise(vec3(t*9.,1.,1.)); b*=.8+.2*snoise(vec3(t*21.,3.,2.));
 float a=smoothstep(0.,.06,t)*smoothstep(1.,.86,t)*b*(1.-.85*(1.-smoothstep(.0,.025,abs(t-.62))));
 a*=mix(.55,1.,smoothstep(.15,.5,t));
 vec3 rel=vW-pc; float along=dot(rel,L); float perp=length(rel-L*along);
 float shadow=along<0. ? smoothstep(R*.92,R*1.04,perp) : 1.;
 vec3 c=mix(vec3(.5,.46,.55),vec3(.8,.76,.82),b)*(.06+.94*shadow)*.95;
 a*=.6; gl_FragColor=vec4(c*a,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
