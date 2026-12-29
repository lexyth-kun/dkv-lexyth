// Panggung 3D di belakang halaman: lembah, awan partikel, kepala dari titik, dan hamparan titik biru.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, Points,
  InstancedMesh, IcosahedronGeometry, PlaneGeometry, TextureLoader, Matrix4, Quaternion, Vector3, Euler,
  AdditiveBlending, NormalBlending, RepeatWrapping, LinearMipmapLinearFilter, DoubleSide, Camera, InstancedBufferAttribute as InstancedAttr
} from 'three'
import { clamp, mix, seg, track } from './ui-controllers.js'

const DIR = '/about/assets/scene/'
const VERSI = '?v=20261230b'

// Titik kunci kamera sepanjang bagian pembuka. u dihitung dalam tinggi layar.
const CAM = [
  // u, x, y, z, tx, ty, tz
  [0, 0, 3.2, 17, 0, 4.5, 0],
  [1.2, 0, 3.0, 17.5, 0, 3.7, 0],
  [2.2, 0.6, 4.2, 25, 0, 3.6, 0],
  [3.6, 0, 6.2, 32, 0, 3.7, 0],
  [5.2, -0.8, 8.5, 34, 0, 4.4, 0],
  [6.6, 0, 19, 31, 0, 5.2, 0],
  [8.0, 0, 23, 26, 0, 6.4, 0],
  [8.9, 0, 8.5, 25, 0, 5.4, 0],
  [10.4, 0, 6.4, 22, 0, 5.4, 0],
  [15.2, 0, 6.0, 20.5, 0, 5.4, 0]
]

const NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`
// Cahaya dan kabut dipakai bersama oleh tanah, batu, dan sosok.
const LIGHT = `
uniform float uLit,uPool,uPoolR,uLY,uFade;
vec3 shade(vec3 p,vec3 n,float vis,float alb,float camD){
  vec3 L=vec3(0.,uLY,-.4)-p;float d=length(L);L/=d;
  float dif=max(dot(n,L)*.85+.15,0.);
  float r2=dot(p.xz,p.xz);
  float key=uLit*dif*vis*(5.5/(1.+d*d*.035)*.34+uPool*exp(-r2/(uPoolR*uPoolR))*1.25);
  float sky=.028+.05*max(n.y,0.)+.035*max(dot(n,normalize(vec3(-.5,.35,.6))),0.);
  vec3 c=alb*(vec3(.80,.90,.92)*key+vec3(.62,.72,.92)*sky*(.35+.65*vis));
  float f=1.-exp(-pow(camD*.0165,1.7));
  vec3 fog=mix(vec3(.020,.023,.030),vec3(.10,.115,.13),uLit*exp(-r2*.0012)*.62);
  return mix(c,fog,f)*uFade;
}`

const bin = async (name) => {
  const r = await fetch(DIR + name + VERSI)
  if (!r.ok) throw new Error(name + ' ' + r.status)
  return r.arrayBuffer()
}

export function createStage(canvas, { small = false, still = false, onProgress = () => {} } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' })
  renderer.autoClear = false
  const bg = new Color(0, 0, 0)
  const cam = new PerspectiveCamera(40, 1, 0.1, 160)
  const flat = new Camera()
  const world = new Scene()
  const blue = new Scene()
  const u = {
    uTime: { value: 0 }, uPx: { value: 1 }, uAspect: { value: 1 },
    uLit: { value: 0 }, uPool: { value: 0 }, uPoolR: { value: 6 }, uLY: { value: 9 }, uFade: { value: 0 }, uLines: { value: 0 }
  }
  const own = (extra) => ({ ...u, ...extra })
  const dprMax = Math.min(window.devicePixelRatio || 1, small ? 1.6 : 1.5)
  const low = Math.min(1, dprMax)
  let dpr = dprMax
  let W = 1
  let H = 1

  /* ------------------------------------------------------------- tanah */
  let heightAt = () => 0
  let land

  async function buildLand() {
    const [buf, map] = await Promise.all([bin('lembah.bin'), new TextureLoader().loadAsync(DIR + 'lembah.webp' + VERSI)])
    onProgress()
    const n = new Uint16Array(buf, 0, 1)[0]
    const [lo, hi, size] = new Float32Array(buf.slice(4, 16))
    const q = new Uint16Array(buf, 16)
    const hs = new Float32Array(n * n)
    for (let i = 0; i < hs.length; i++) hs[i] = lo + (q[i] / 65535) * (hi - lo)
    heightAt = (x, z) => {
      const fx = clamp((x / size + 0.5) * (n - 1), 0, n - 1.001)
      const fz = clamp((z / size + 0.5) * (n - 1), 0, n - 1.001)
      const i = fx | 0
      const j = fz | 0
      const a = fx - i
      const b = fz - j
      return (hs[j * n + i] * (1 - a) + hs[j * n + i + 1] * a) * (1 - b) + (hs[(j + 1) * n + i] * (1 - a) + hs[(j + 1) * n + i + 1] * a) * b
    }
    const g = new PlaneGeometry(size, size, n - 1, n - 1).rotateX(-Math.PI / 2)
    const pos = g.attributes.position
    for (let i = 0; i < hs.length; i++) pos.setY(i, hs[i])
    g.deleteAttribute('normal')
    map.wrapS = map.wrapT = RepeatWrapping
    map.flipY = false
    map.minFilter = LinearMipmapLinearFilter
    map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    land = new Mesh(g, new ShaderMaterial({
      uniforms: own({ uMap: { value: map }, uSize: { value: size } }),
      vertexShader: 'varying vec3 vP;varying float vD;void main(){vP=position;vec4 m=modelViewMatrix*vec4(position,1.);vD=-m.z;gl_Position=projectionMatrix*m;}',
      fragmentShader: `
        varying vec3 vP;varying float vD;uniform sampler2D uMap;uniform float uSize,uTime,uLines;${NOISE}${LIGHT}
        void main(){
          vec2 uv=vP.xz/uSize+.5;
          vec3 a=texture2D(uMap,uv).rgb;
          vec2 near=texture2D(uMap,vP.zx*.115+.21).rg-.5, mid=texture2D(uMap,vP.xz*.045+.37).rg-.5;
          float rock=smoothstep(.93,.74,sqrt(max(0.,1.-dot(a.rg*2.-1.,a.rg*2.-1.))));
          vec2 nn=(a.rg*2.-1.)*1.12+near*mix(.34,.75,rock)+mid*mix(.18,.45,rock);
          vec3 n=normalize(vec3(nn.x,sqrt(max(.04,1.-dot(nn,nn))),nn.y));
          float grit=vn(vP.xz*9.)*.5+vn(vP.xz*23.)*.5;
          float alb=mix(.92,.50,rock)*(.80+.34*grit);
          vec3 c=vec3(0.);
          if(uFade>.002) c=shade(vP,n,a.b,alb,vD);
          if(uLines>.002){
            float hh=vP.y*1.55+vn(vP.xz*.55)*.9+vn(vP.xz*1.7)*.28;
            float w=fwidth(hh)+1e-4,k=abs(fract(hh)-.5),id=floor(hh+.5);
            k=.5-k;
            float core=1.-smoothstep(.6,1.9,k/w), halo=exp(-k/w*.24);
            float run=pow(.5+.5*sin(id*2.4+vP.x*.42-vP.z*.31+uTime*.55),3.);
            float side=smoothstep(3.,9.,length(vP.xz))*smoothstep(40.,16.,length(vP.xz));
            float sel=step(.36,h21(vec2(id,3.7)));
            float b=(.08+1.35*run)*side*(.35+.65*sel);
            vec3 tint=mix(vec3(.66,.92,.93),vec3(.86,.78,.98),vn(vP.xz*.16+4.));
            c+=uLines*tint*b*(core*1.05+halo*.34)*exp(-vD*.012);
            c+=uLines*vec3(.02,.035,.04)*side*run;
          }
          gl_FragColor=vec4(c,1.);
        }`
    }))
    world.add(land)

    // Batu kecil di lantai dan batu yang melayang
    const count = small ? 150 : 300
    const fly = small ? 34 : 64
    const ico = new IcosahedronGeometry(1, 1)
    const ip = ico.attributes.position
    for (let i = 0; i < ip.count; i++) {
      const v = new Vector3().fromBufferAttribute(ip, i)
      const s = 0.72 + 0.5 * Math.abs(Math.sin(v.x * 5.1 + v.y * 9.7) * Math.cos(v.z * 7.3 - v.y * 3.1))
      ip.setXYZ(i, v.x * s, v.y * s * 0.8, v.z * s)
    }
    ico.computeVertexNormals()
    const info = new Float32Array((count + fly) * 2)
    const stones = new InstancedMesh(ico, new ShaderMaterial({
      uniforms: own({}),
      vertexShader: `attribute vec2 aFly;uniform float uTime;varying vec3 vP,vN;varying float vD;
        void main(){float t=uTime*.22*aFly.x+aFly.y*6.283;mat3 r=mat3(cos(t),0.,sin(t),0.,1.,0.,-sin(t),0.,cos(t));
        vec3 p=r*position;vec4 w=instanceMatrix*vec4(p,1.);w.y+=sin(uTime*.35+aFly.y*20.)*.35*aFly.x;
        vP=w.xyz;vN=mat3(instanceMatrix)*(r*normal);vec4 m=viewMatrix*w;vD=-m.z;gl_Position=projectionMatrix*m;}`,
      fragmentShader: `varying vec3 vP,vN;varying float vD;${LIGHT}void main(){vec3 n=normalize(vN);gl_FragColor=vec4(shade(vP,n,.9,.5,vD*.8),1.);}`
    }), count + fly)
    const m = new Matrix4()
    const e = new Euler()
    const qn = new Quaternion()
    const rnd = mulberry(7)
    for (let i = 0; i < count + fly; i++) {
      const f = i >= count
      const an = rnd() * Math.PI * 2
      const rr = f ? 3.4 + rnd() * 12 : 1.6 + Math.pow(rnd(), 0.6) * 13
      const x = Math.cos(an) * rr
      const z = Math.sin(an) * rr
      const s = f ? 0.05 + Math.pow(rnd(), 3) * 0.3 : 0.025 + Math.pow(rnd(), 4) * 0.22
      const y = f ? 2 + rnd() * 9.5 : heightAt(x, z) + s * 0.25
      qn.setFromEuler(e.set(rnd() * 6, rnd() * 6, rnd() * 6))
      stones.setMatrixAt(i, m.compose(new Vector3(x, y, z), qn, new Vector3(s, s * (0.7 + rnd() * 0.5), s)))
      info.set([f ? 1 : 0, rnd()], i * 2)
    }
    ico.setAttribute('aFly', new InstancedAttr(info, 2))
    stones.frustumCulled = false
    land.add(stones)
  }

  async function buildPerson() {
    const b = await bin('sosok.bin')
    onProgress()
    const [nv, ni] = new Uint16Array(b, 0, 2)
    const p = Float32Array.from(new Int16Array(b, 4, nv * 3), (v) => v / 16000)
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(p, 3))
    g.setIndex(new BufferAttribute(new Uint16Array(b, 4 + nv * 6, ni), 1))
    g.setAttribute('normal', new BufferAttribute(new Int8Array(b, 4 + nv * 6 + ni * 2, nv * 3), 3, true))
    person = new Mesh(g, new ShaderMaterial({
      uniforms: own({}), side: DoubleSide,
      vertexShader: 'varying vec3 vP,vN;varying float vD,vY,vZ;void main(){vY=position.y;vZ=position.z;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vec4 m=viewMatrix*w;vD=-m.z;gl_Position=projectionMatrix*m;}',
      fragmentShader: `varying vec3 vP,vN;varying float vD,vY,vZ;${LIGHT}
        void main(){vec3 n=normalize(vN);float tas=step(.142,vZ)*step(.9,vY)*step(vY,1.42);
        float alb=vY<.09?.95:vY<.9?.16:mix(.78,.30,tas);
        vec3 V=normalize(cameraPosition-vP);float rim=pow(1.-max(dot(n,V),0.),2.2);
        vec3 c=shade(vP,n,1.,alb,vD*.5)*.85+vec3(.8,.92,.95)*rim*(.35+uPool*.5)*uLit*uFade;gl_FragColor=vec4(c,1.);}`
    }))
    person.position.set(0, heightAt(0, 1.2) - 0.03, 1.2)
    person.scale.setScalar(1.12)
    world.add(person)
    // Bayangan tipis di kaki
    const sh = new Mesh(new PlaneGeometry(1.5, 2.4).rotateX(-Math.PI / 2), sprite('float a=smoothstep(1.,.0,length(vec2(p.x*1.5,p.y)));gl_FragColor=vec4(0.,0.,0.,a*.62*uFade);', {}, NormalBlending))
    sh.position.set(0, 0.05, 0.75)
    person.add(sh)
  }
  let person

  /* ------------------------------------------------------------- cahaya */
  function sprite(body, extra, blending = AdditiveBlending) {
    return new ShaderMaterial({
      uniforms: own(extra), transparent: true, depthWrite: false, blending,
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 vUv;uniform float uTime,uFade,uLit;${Object.keys(extra).map((k) => `uniform float ${k};`).join('')}${NOISE}void main(){vec2 p=vUv*2.-1.;${body}}`
    })
  }
  const beamU = { uBeam: { value: 0 }, uTop: { value: 1 }, uWide: { value: 1 } }
  const beam = new Mesh(new PlaneGeometry(9, 26), sprite(`
    float y=vUv.y;float top=1.-smoothstep(uTop-.03,uTop+.015,y);
    float w=mix(.085,.16,1.-y)*uWide;float g=exp(-p.x*p.x/(w*w))*.55+exp(-abs(p.x)/(w*2.2))*.30;
    float n=.82+.18*vn(vec2(p.x*7.,y*5.-uTime*.06));
    float fade=smoothstep(1.,.25,abs(p.x));
    gl_FragColor=vec4(vec3(.78,.90,.93)*g*n*top*uBeam*uFade*fade*(.35+.75*y),1.);`, beamU))
  beam.position.y = 13
  const ballU = { uBall: { value: 0 } }
  const ball = new Mesh(new PlaneGeometry(9, 9), sprite('float r=length(p);float g=exp(-r*r*260.)*2.2+exp(-r*17.)*1.1+exp(-r*5.5)*.32*(1.-smoothstep(.6,1.,r));gl_FragColor=vec4(vec3(.86,.96,.98)*g*uBall*uFade,1.);', ballU))
  const mistU = { uMist: { value: 1 } }
  const mist = new Mesh(new PlaneGeometry(64, 9), sprite('float n=vn(vec2(p.x*3.+uTime*.02,p.y*1.6+4.))*.6+vn(vec2(p.x*7.-uTime*.03,p.y*3.))*.4;float a=smoothstep(1.,.1,abs(p.x))*smoothstep(1.,.0,abs(p.y))*(.35+.65*n);gl_FragColor=vec4(vec3(.50,.57,.62)*a*.26*uMist*uFade*uLit,1.);', mistU))
  mist.position.set(0, 1.6, -15)
  world.add(mist, beam, ball)

  /* ------------------------------------------------------------- awan partikel */
  let cloud
  const cloudU = { uC: { value: new Vector3() }, uR: { value: 3.4 }, uScat: { value: 0 }, uGrain: { value: 1 }, uAlpha: { value: 1 }, uHot: { value: 1 } }
  {
    const n = small ? 9000 : 21000
    const rnd = mulberry(3)
    const d = new Float32Array(n * 3)
    const s = new Float32Array(n * 4)
    for (let i = 0; i < n; i++) {
      const y = rnd() * 2 - 1
      const a = rnd() * Math.PI * 2
      const r = Math.sqrt(1 - y * y)
      d.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3)
      s.set([Math.pow(rnd(), 0.45), rnd(), rnd(), i > n * 0.9945 ? 1 : rnd() * 0.99], i * 4)
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(d, 3))
    g.setAttribute('aS', new BufferAttribute(s, 4))
    const pts = new Points(g, new ShaderMaterial({
      uniforms: own(cloudU), transparent: true, depthWrite: false,
      vertexShader: `
        attribute vec4 aS;uniform float uTime,uPx,uR,uScat,uGrain,uHot;uniform vec3 uC;
        varying float vB,vAng,vEl,vBall,vA;
        mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
        vec3 flow(float t){
          float r=mix(.34,1.,aS.x);vec3 q=position*r;
          q.xz=rot(t*.20+r*2.6)*q.xz;q.xy=rot(.6+t*.05)*q.xy;
          q+=.34*sin(q.yzx*2.5+vec3(0.,1.7,3.9)+t*.30);
          q+=.20*sin(q.zxy*4.6+vec3(2.1,.4,1.3)-t*.38);
          q+=.07*sin(q.yxz*9.+t*.5);
          float st=step(.955,aS.z);q*=1.+st*aS.y*.65;
          return q;}
        void main(){
          vec3 a=flow(uTime),b=flow(uTime+.3);
          float up=uScat*(.3+aS.y*1.4);
          vec3 off=vec3(sin(aS.y*40.+uTime*.3)*.35*uScat*aS.w,up*9.,cos(aS.w*50.)*.35*uScat*aS.w);
          vec4 m=viewMatrix*vec4(uC+a*uR*(1.-.45*uScat)+off,1.),k=viewMatrix*vec4(uC+b*uR*(1.-.45*uScat)+off,1.);
          vec2 v=k.xy-m.xy;vAng=atan(v.y,v.x);
          vBall=step(.9935,aS.w);
          float sz=mix(.040+.105*aS.y*aS.y,.20+.12*aS.y,vBall)*uGrain;
          vEl=mix(clamp(.62-length(v)/uR*2.2,.20,.62),1.,vBall);
          vec3 hot=vec3(sin(uTime*.23)*.42,cos(uTime*.19)*.36,.35);
          float dh=length(a-hot);
          vB=.22+uHot*1.25/(1.+7.*dh*dh)+.38*smoothstep(-.7,.9,a.z+a.y*.5);
          vB*=.62+.7*aS.z;vB=mix(vB,1.5,vBall);
          vA=1.-smoothstep(.35,1.,uScat*(.55+aS.z*.8));
          gl_Position=projectionMatrix*m;gl_PointSize=max(sz*uPx/-m.z,1.35);
        }`,
      fragmentShader: `
        varying float vB,vAng,vEl,vBall,vA;uniform float uAlpha;
        void main(){vec2 p=gl_PointCoord*2.-1.;p.y=-p.y;float c=cos(vAng),s=sin(vAng);p=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);
          float taper=1.-.35*p.x;float r=length(vec2(p.x,p.y/(vEl*taper)));
          float a=mix(smoothstep(1.,.72,r),exp(-r*r*3.4),vBall);if(a<.02)discard;
          float sh=mix(.62+.55*smoothstep(-.4,.5,p.y/vEl)-.18*smoothstep(.5,1.,r),1.15,vBall);
          vec3 col=mix(vec3(.62,.70,.74),vec3(.95,1.,1.),clamp(vB,0.,1.))*vB*sh;
          gl_FragColor=vec4(col,a*uAlpha*vA*mix(.92,1.,vBall));}`
    }))
    pts.frustumCulled = false
    pts.renderOrder = 3
    cloud = pts
    world.add(pts)
  }

  // Debu halus
  const dust = pointsOf(small ? 220 : 520, (r) => [(r() - 0.5) * 30, r() * 14, (r() - 0.5) * 26 + 4], {
    vs: 'p.y=mod(p.y+uTime*(.05+aR*.1),14.);p.x+=sin(uTime*.2+aR*30.)*.5;float s=.028+.03*aR;vB=.35+.65*fract(aR*17.);',
    fs: 'float a=smoothstep(1.,.2,length(gl_PointCoord*2.-1.));gl_FragColor=vec4(vec3(.8,.9,.95)*vB*uLit*uFade*.75,a);'
  })
  world.add(dust)

  /* ------------------------------------------------------------- kepala dan hujan titik */
  const headU = { uYaw: { value: 0 }, uPitch: { value: 0 }, uDis: { value: 1 }, uSweep: { value: 0 }, uShow: { value: 0 }, uHS: { value: 2.55 }, uHC: { value: new Vector3(0, 6.6, 3) } }
  let head
  async function buildHead() {
    const b = await bin('kepala.bin')
    onProgress()
    const n = new Uint16Array(b, 0, 1)[0]
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(Float32Array.from(new Int16Array(b, 4, n * 3), (v) => v / 12000), 3))
    g.setAttribute('normal', new BufferAttribute(new Int8Array(b, 4 + n * 6, n * 3), 3, true))
    head = new Points(g, new ShaderMaterial({
      uniforms: own(headU), transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `
        uniform float uTime,uPx,uYaw,uPitch,uDis,uSweep,uHS;uniform vec3 uHC;varying float vB,vA;${NOISE}
        void main(){
          float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uPitch),sp=sin(uPitch);
          mat3 R=mat3(cy,0.,-sy,0.,1.,0.,sy,0.,cy)*mat3(1.,0.,0.,0.,cp,sp,0.,-sp,cp);
          vec3 p=R*position,n=R*normalize(normal);
          float rnd=h21(position.xy*91.7+position.z*13.1),pat=vn(position.xy*2.3+position.z*1.7);
          float k=smoothstep(pat*.62,pat*.62+.38,uDis);
          p+=n*k*(.15+rnd*.9)+vec3(sin(rnd*60.)*.3,(rnd-.25)*1.5,0.)*k*k;
          vec3 w=uHC+p*uHS;vec4 m=viewMatrix*vec4(w,1.);
          vec3 V=normalize(cameraPosition-w);float f=dot(n,V);
          vec3 L=normalize(vec3(sin(uSweep)*1.25,.35,.55+.4*cos(uSweep)));
          float d=max(dot(n,L),0.);
          vec3 L2=normalize(vec3(-sin(uSweep)*.9,-.2,.5));
          float br=pow(d,2.3)*.80+max(dot(n,L2),0.)*.12+.05;
          br+=pow(1.-max(f,0.),3.)*.18*step(0.,f);
          br*=.92+.08*sin(position.y*46.+uTime*2.);
          br*=smoothstep(-1.08,-.72,position.y+.12*rnd);
          vB=br*smoothstep(.02,.22,f+k);vA=1.-smoothstep(.55,1.,k);
          float s=(.0135+.0125*clamp(br,0.,1.))*uHS*mix(1.,.7,k);
          gl_Position=projectionMatrix*m;gl_PointSize=max(s*uPx/-m.z*1.55,1.);if(vB<.012)gl_Position.z=3.*gl_Position.w;
        }`,
      fragmentShader: 'varying float vB,vA;uniform float uShow;void main(){float r=length(gl_PointCoord*2.-1.);float a=smoothstep(1.,.55,r);gl_FragColor=vec4(mix(vec3(.55,.78,.80),vec3(.95,1.,1.),clamp(vB,0.,1.))*vB*a*vA*uShow,1.);}'
    }))
    head.frustumCulled = false
    world.add(head)
  }
  const glowU = { uGlow: { value: 0 } }
  const headGlow = new Mesh(new PlaneGeometry(13, 13), sprite('float r=length(p);gl_FragColor=vec4(vec3(.60,.80,.86)*exp(-r*r*7.)*.30*uGlow*(1.-smoothstep(.7,1.,r)),1.);', glowU))
  world.add(headGlow)
  const cols = small ? 34 : 78
  const rainU = { uRain: { value: 0 } }
  const rcol = Array.from({ length: cols }, (_, i) => { const r = mulberry(50 + i); const sx = i % 2 ? 1 : -1; return [sx * (3.6 + Math.pow(r(), 0.8) * 13), -4 + r() * 12, 0.35 + r() * 0.8, r()] })
  const rain = pointsOf(cols * 64, (r, i) => { const c = rcol[i % cols]; return [c[0], (((i / cols) | 0) / 64) * 18 + c[3], c[1]] }, {
    vs: `float c=fract(sin(position.x*12.9)*4375.5);p.y=mod(p.y-uTime*(.35+c*.8),18.);float cell=floor(position.y*3.5);
      float head=fract(position.y/18.+uTime*(.06+c*.05)+c);vB=pow(head,2.5)*1.5+.10;vB*=step(.18,fract(sin(cell*7.1+c*90.+floor(uTime*2.+c*9.))*437.5));
      vB*=smoothstep(18.,12.,p.y)*smoothstep(0.,2.5,p.y);float s=.05+.03*c;`,
    fs: 'vec2 q=abs(gl_PointCoord*2.-1.);float a=smoothstep(1.,.3,max(q.x*1.6,q.y));gl_FragColor=vec4(vec3(.62,.86,.90)*vB*a*uRain,1.);'
  }, rainU, AdditiveBlending)
  world.add(rain)

  function pointsOf(n, at, src, extra = {}, blending = NormalBlending) {
    const r = mulberry(n)
    const p = new Float32Array(n * 3)
    const a = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      p.set(at(r, i), i * 3)
      a[i] = r()
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(p, 3))
    g.setAttribute('aR', new BufferAttribute(a, 1))
    const o = new Points(g, new ShaderMaterial({
      uniforms: own(extra), transparent: true, depthWrite: false, blending,
      vertexShader: `attribute float aR;uniform float uTime,uPx;varying float vB;void main(){vec3 p=position;${src.vs}vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=max(s*uPx/-m.z,1.);}`,
      fragmentShader: `varying float vB;uniform float uLit,uFade;${Object.keys(extra).map((k) => `uniform float ${k};`).join('')}void main(){${src.fs}}`
    }))
    o.frustumCulled = false
    return o
  }

  /* ------------------------------------------------------------- hamparan titik di bagian ajakan */
  const dotU = { uRise: { value: 0 }, uUp: { value: 0 }, uRes: { value: [1, 1] }, uCell: { value: 20 } }
  let dots
  function buildDots() {
    if (dots) {
      blue.remove(dots)
      dots.geometry.dispose()
    }
    const cell = W < 700 ? 15 : Math.max(17, W / 76)
    dotU.uCell.value = cell
    const nx = Math.ceil(W / cell) + 2
    const ny = Math.ceil((H * 0.86) / (cell * 0.88))
    const r = mulberry(9)
    const p = new Float32Array(nx * ny * 3)
    let k = 0
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) p.set([(i + (j % 2) * 0.5 - 0.5 + (r() - 0.5) * 0.42) * cell, (j + (r() - 0.5) * 0.42) * cell * 0.88, r()], 3 * k++)
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(p, 3))
    dots ||= new Points(g, new ShaderMaterial({
      uniforms: own(dotU), transparent: true, depthTest: false,
      vertexShader: `uniform float uRise,uTime,uCell,uDpr,uUp;uniform vec2 uRes;varying float vK,vS,vR;${NOISE}
        void main(){float x=position.x/uRes.x,y=position.y/uRes.y;
        float hill=.245+.045*sin(x*5.2+uTime*.35+1.)+.022*sin(x*11.-uTime*.5)+.03*vn(vec2(x*9.,uTime*.2));
        hill+=.34*exp(-pow((x-mix(1.08,.86,smoothstep(0.,.6,uRise)))*3.4,2.))*(1.-smoothstep(.30,.62,uRise));
        hill*=smoothstep(0.,.42,uRise)*1.02;
        float d=(hill-y)*uRes.y/uCell;
        vK=clamp(d*.42,0.,1.);vS=position.z;vR=floor(vn(vec2(x*6.+uTime*.05,y*7.-uTime*.12)+position.z*.8)*4.);
        float wob=vn(position.xy*.012+uTime*.18);
        gl_Position=vec4(x*2.-1.,(y+uUp)*2.-1.,d<0.?3.:0.,1.);gl_PointSize=uDpr*uCell*mix(.42,.56+.22*wob,vK);}`,
      fragmentShader: `varying float vK,vS,vR;void main(){vec2 p=gl_PointCoord*2.-1.;float an=(vS-.5)*(vK<.99?1.6:.7);p=mat2(cos(an),-sin(an),sin(an),cos(an))*p;
        vec2 q=abs(p);float plus=min(max(q.x-.16,q.y-.8),max(q.y-.16,q.x-.8));
        float sq=max(q.x,q.y)-.62,ci=length(p)-.70,tr=max(q.x*.95+p.y*.5,-p.y)-.42,di=q.x+q.y-.86;
        float s=vK<.75?plus:(vR<1.?sq:vR<2.?ci:vR<3.?tr:di);
        float a=1.-smoothstep(-.04,.07,s);if(a<.02)discard;gl_FragColor=vec4(1.,1.,1.,a);}`
    }))
    dots.material.uniforms.uDpr = { value: dpr }
    dots.geometry = g
    dots.frustumCulled = false
    blue.add(dots)
  }

  function resize() {
    const w = canvas.clientWidth || innerWidth
    const h = canvas.clientHeight || innerHeight
    const rebuilt = Math.abs(w - W) > 1 || h > H * 1.15 || H > h * 1.3
    W = w
    H = h
    renderer.setPixelRatio(dpr)
    renderer.setSize(W, H, false)
    cam.aspect = W / H
    // Layar tegak: buka sudut pandang supaya lembah tetap terlihat
    cam.fov = W / H < 1 ? 52 : 40
    cam.updateProjectionMatrix()
    u.uPx.value = (H * dpr) / (2 * Math.tan((cam.fov * Math.PI) / 360))
    dotU.uRes.value = [W, H]
    if (rebuilt || !dots) buildDots()
    dots.material.uniforms.uDpr.value = dpr
  }

  const tgt = new Vector3()
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 }

  function pose(v) {
    const [x, y, z, tx, ty, tz] = track(CAM, v)
    const drift = seg(v, 9, 10)
    cam.position.set(x + ptr.sx * mix(0.7, 0.35, drift), y - ptr.sy * 0.35, z)
    cam.lookAt(tgt.set(tx, ty, tz))
    const upright = W / H < 1

    u.uFade.value = seg(v, 0.35, 1.5) * (1 - seg(v, 6.9, 8.2))
    u.uLit.value = mix(0.3, 1, seg(v, 0.7, 2.2)) * mix(1, 0.75, seg(v, 5, 7))
    u.uPool.value = mix(0.25, 1.15, seg(v, 1.2, 3))
    u.uPoolR.value = track([[0, 9], [1.4, 8.5], [3, 6.4], [5, 5], [7, 3.4]], v)[0]
    u.uLY.value = track([[0, 8], [2.6, 12], [4, 11], [5.4, 9.2], [7, 8]], v)[0]
    beamU.uBeam.value = seg(v, 0.9, 2.6) * (1 - seg(v, 5.8, 7.2)) * 0.95
    beamU.uWide.value = track([[0, 2.2], [2, 1.9], [3.6, 1.05], [5.4, 0.75], [7, 0.5]], v)[0]
    const by = track([[0, 27], [2.6, 27], [3.7, 15.5], [5.2, 12.5], [7, 11]], v)[0]
    beamU.uTop.value = by / 26
    ball.position.set(0, by, 0)
    ball.quaternion.copy(cam.quaternion)
    ballU.uBall.value = seg(v, 2.6, 3.8) * (1 - seg(v, 5.8, 7))
    mistU.uMist.value = 1 - seg(v, 6, 7.4)

    cloudU.uC.value.set(0, track([[0, upright ? 6.1 : 6.35], [0.9, 6.5], [1.5, 6.3], [2.6, 5.6], [4, 4.7], [5.6, 5], [8, 7]], v)[0], 0)
    cloudU.uR.value = track([[0, upright ? 2.3 : 3.1], [0.6, upright ? 2.4 : 3.0], [1.4, 1.75], [2.6, 1.35], [4, 0.95], [6, 1.1]], v)[0]
    cloudU.uGrain.value = track([[0, 1.45], [0.8, 1.3], [1.5, 0.72], [2.6, 0.5], [4, 0.42], [6, 0.42]], v)[0] * (small ? 1.2 : 1)
    cloudU.uScat.value = seg(v, 5.3, 8.2)
    cloudU.uHot.value = mix(1.25, 1.7, seg(v, 1, 3))

    u.uLines.value = seg(v, 8.1, 9.3) * (1 - seg(v, 15, 15.6))
    rainU.uRain.value = seg(v, 9, 10.2) * (1 - seg(v, 15, 15.6))
    glowU.uGlow.value = 0
    headU.uShow.value = seg(v, 9.7, 10.4) * (1 - seg(v, 15, 15.6))
    if (land) {
      land.visible = u.uFade.value > 0.002 || u.uLines.value > 0.002
      land.children[0].visible = u.uFade.value > 0.002
    }
    if (person) person.visible = u.uFade.value > 0.002
    mist.visible = beam.visible = dust.visible = u.uFade.value > 0.002
    ball.visible = ballU.uBall.value > 0.002
    cloud.visible = cloudU.uScat.value < 0.999
    rain.visible = rainU.uRain.value > 0.002
    if (head) head.visible = headU.uShow.value > 0.002
    headGlow.visible = headU.uShow.value > 0.002
  }

  const YAW = [-0.62, 0.42, -0.3, 0.66]
  const PIT = [0.04, 0.02, 0.12, -0.02]
  function poseHead(role, t) {
    // role: 0..4, bagian pecahan memuat peralihan antar peran
    const i = clamp(Math.floor(role), 0, 3)
    const f = role - i
    const out = i < 3 ? seg(f, 0.82, 1) : 0
    const inn = i > 0 ? 1 - seg(f, 0, 0.2) : 0
    headU.uDis.value = Math.max(out, inn, 1 - headU.uShow.value)
    headU.uYaw.value = YAW[i] + (f - 0.5) * 0.42 * (i % 2 ? -1 : 1) + ptr.sx * 0.22 + Math.sin(t * 0.3) * 0.03
    headU.uPitch.value = PIT[i] + ptr.sy * 0.14
    headU.uSweep.value = (i % 2 ? -0.9 : 0.9) + Math.sin(t * 0.33 + i) * 0.5
    headU.uHS.value = W / H < 1 ? 2.0 : 2.5
    headU.uHC.value.set(0, W / H < 1 ? 7.3 : 6.55, 3)
    glowU.uGlow.value = headU.uShow.value * (1 - headU.uDis.value * 0.7)
    headGlow.position.set(Math.sin(headU.uSweep.value) * 1.3, headU.uHC.value.y + 0.2, 1.5)
    headGlow.quaternion.copy(cam.quaternion)
  }

  let slow = 0.016
  let frames = 0
  return {
    ready: Promise.all([buildLand(), buildHead()]).then(buildPerson),
    resize,
    pointer(x, y) {
      ptr.x = x
      ptr.y = y
    },
    // mode: 'who' | 'flat' | 'dots'
    render({ mode, v = 0, role = 0, rise = 0, up = 0, color, t, dt }) {
      u.uTime.value = t
      const k = 1 - Math.exp(-dt * 3.2)
      ptr.sx += (ptr.x - ptr.sx) * k
      ptr.sy += (ptr.y - ptr.sy) * k
      bg.setRGB(color[0] / 255, color[1] / 255, color[2] / 255, 'srgb')
      renderer.setClearColor(bg, 1)
      renderer.clear()
      if (mode === 'who') {
        pose(v)
        poseHead(role, t)
        renderer.render(world, cam)
      } else if (mode === 'dots') {
        dotU.uRise.value = rise
        dotU.uUp.value = up
        renderer.render(blue, flat)
      }
      // Turunkan ketajaman bertahap bila perangkat tidak sanggup, paling rendah 1x
      if (still || mode === 'flat' || dt > 0.2) return
      slow += (dt - slow) * 0.06
      if (++frames > 45 && slow > 0.022 && dpr > low) {
        dpr = Math.max(low, dpr - 0.25)
        slow = 0.016
        frames = 0
        resize()
      }
    },
    compile() {
      pose(3)
      renderer.compile(world, cam)
      renderer.compile(blue, flat)
    }
  }
}

function mulberry(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
