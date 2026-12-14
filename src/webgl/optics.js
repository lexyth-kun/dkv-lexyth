import {
  CanvasTexture,
  Group,
  LatheGeometry,
  Mesh,
  PlaneGeometry,
  RingGeometry,
  ShaderMaterial,
  MeshBasicMaterial,
  DoubleSide,
  Color,
  SRGBColorSpace,
  Vector2,
  SphereGeometry,
} from 'three'

// Surface-of-revolution parts share a procedural studio light rig. Computing
// reflections in view space keeps the highlights moving without an HDR download.
const vertexShader = `
 varying vec3 N,V,P;
 void main(){
   vec4 view=modelViewMatrix*vec4(position,1.);
   P=position; N=normalMatrix*normal; V=-view.xyz;
   gl_Position=projectionMatrix*view;
 }
`
function finish(color, groove = 0, glass = false) {
  return new ShaderMaterial({
    uniforms: { paint: { value: new Color(color) }, flutes: { value: groove }, glass: { value: glass } },
    vertexShader,
    fragmentShader: `
   varying vec3 N,V,P;
   uniform vec3 paint;
   uniform float flutes;
   uniform bool glass;
   float strip(vec3 r,vec3 axis,float width,float power){
     float q=1.-clamp(abs(dot(r,normalize(axis)))/width,0.,1.);
     return pow(q,power);
   }
   void main(){
     vec3 n=normalize(N);
     vec3 v=normalize(V);
     float ridge=sin(atan(P.x,P.z)*flutes);
     if(flutes>0.)n=normalize(n+.12*ridge*cross(n,normalize(mat3(viewMatrix)*vec3(.45,.7,.4))));
     vec3 r=reflect(-v,n);
     float f=pow(1.-max(0.,dot(n,v)),3.);
     float diff=.28+.7*max(0.,dot(n,normalize(vec3(-.5,.7,.52))))+.24*n.y;
     vec3 c=paint*max(.12,diff);
     float soft=strip(r,vec3(.5,.72,.15),.68,2.);
     float rail=strip(r,vec3(.95,.23,-.08),.12,1.5)*smoothstep(-.3,.65,r.y);
     float side=strip(r,vec3(-.16,1.,.2),.34,2.)*smoothstep(.1,.7,r.x);
     float high=pow(max(0.,dot(r,normalize(vec3(-.65,.64,.3)))),10.);
     c+=vec3(.87,.9,1.)*(.085*soft+.54*rail+.21*side+.5*high+.09*f);
     c+=vec3(.1,.21,1.)*pow(max(0.,dot(r,normalize(vec3(.1,-.8,.2)))),8.)*.19;
     c+=paint*2.*f;
     if(flutes>0.)c*=.66+.34*ridge;
     if(glass){
       float d=length(P.xy);
       float ang=atan(P.x,P.y);
       float iris=cos(ang*11.+d*4.);
       c=vec3(.002,.004,.012)+vec3(.012,.035,.24)*smoothstep(.18,.7,d)*(.65+.35*iris);
       c+=vec3(.02,.15,.9)*pow(max(0.,1.-abs(d-.52)),80.);
       c+=vec3(.12,.35,1.)*strip(r,vec3(.6,.65,.55),.2,1.6)*.36;
       c+=vec3(.74,.88,1.)*(.88*high+.82*rail+.2*side)+.4*f;
       c+=vec3(.024,.066,.31)*soft;
       c*=1.-smoothstep(.61,.77,d);
     }
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`,
  })
}
function engrave() {
  const canvas = new OffscreenCanvas(1024, 1024)
  const ctx = canvas.getContext('2d')
  ctx.translate(512, 512)
  ctx.fillStyle = 'white'
  for (let i = 0; i < 144; i++) {
    ctx.fillRect(-1, -495, 2, i % 6 === 0 ? 17 : 6)
    ctx.rotate(Math.PI / 72)
  }
  ctx.font = '600 28px Arial'
  ctx.textAlign = 'center'
  for (const [angle, label] of [
    [0, 'DKV   L E X Y T H'],
    [1.6, '1 : 1.4'],
    [Math.PI, 'C I N E   5 0 m m'],
    [4.71, 'Ø 82'],
  ]) {
    ctx.save()
    ctx.rotate(angle - (label.length - 1) * 0.024)
    for (const ch of label) {
      ctx.fillText(ch, 0, -421)
      ctx.rotate(0.048)
    }
    ctx.restore()
  }
  ctx.fillStyle = '#4865ff'
  ctx.beginPath()
  ctx.arc(335, -302, 13, 0, Math.PI * 2)
  ctx.fill()
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return new Mesh(new RingGeometry(0.81, 1, 128), new MeshBasicMaterial({ map: texture, transparent: true }))
}
export function optics() {
  const root = new Group()
  const parts = []
  const black = finish('#11121a'),
    blue = finish('#1735ff'),
    frost = finish('#f3f5ff'),
    dark = finish('#06060a'),
    steel = finish('#6c7389')
  const ribbed = finish('#171921', 138),
    blueGrip = finish('#1737ff', 140)
  function ring(material, R, r, z, w, b = 0.035) {
    const points = []
    b = Math.min(b, w * 0.48, (R - r) * 0.48)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j <= 5; j++) {
        const angle = ((i + j / 5) * Math.PI) / 2
        points.push(
          new Vector2(
            (i === 0 || i === 3 ? R - b : r + b) + b * Math.cos(angle),
            (i <= 1 ? w / 2 - b : b - w / 2) + b * Math.sin(angle),
          ),
        )
      }
    points.push(points[0])
    const mesh = new Mesh(new LatheGeometry(points, 128), material)
    mesh.rotation.x = Math.PI / 2
    mesh.position.z = z
    parts.push([mesh, z])
    root.add(mesh)
    return mesh
  }
  ring(black, 1.02, 0.67, 1.32, 0.28, 0.07)
  ring(dark, 0.815, 0.73, 1.415, 0.1)
  ring(steel, 0.735, 0.72, 1.435, 0.018)
  ring(ribbed, 1.03, 0.74, 1.12, 0.17)
  ring(steel, 1.01, 0.74, 1.018, 0.02)
  const face = engrave()
  face.position.z = 1.461
  root.add(face)
  parts.push([face, face.position.z])
  const glass = new Mesh(new SphereGeometry(0.79, 80, 48), finish('#000', 0, true))
  glass.scale.z = 0.32
  glass.position.z = 1.31
  root.add(glass)
  parts.push([glass, 1.31])
  ring(blue, 1.09, 0.78, 0.6, 0.44, 0.09)
  ring(blueGrip, 1.098, 0.88, 0.59, 0.23)
  ring(blue, 1.02, 0.68, 0.25, 0.075)
  ring(steel, 0.98, 0.7, 0.08, 0.04)
  ring(black, 1.13, 0.6, -0.3, 0.29, 0.09)
  ring(ribbed, 1.15, 0.69, -0.33, 0.12)
  ring(frost, 1.075, 0.6, -0.81, 0.39, 0.09)
  ring(black, 0.96, 0.56, -1.19, 0.18, 0.04)
  ring(steel, 0.94, 0.64, -1.32, 0.08)
  ring(blue, 0.89, 0.55, -1.56, 0.15, 0.05)
  root.userData.pose = (spread, twist) => {
    for (const [mesh, z] of parts) mesh.position.z = z + Math.sign(z) * spread * (0.45 + 0.55 * Math.abs(z))
    face.position.z = 1.462 + spread * (0.45 + 0.55 * 1.32)
    glass.position.z = 1.31 + spread * (0.45 + 0.55 * 1.32)
    face.rotation.z = twist
  }
  return root
}
export function film(color, turns = 1.15) {
  const geom = new PlaneGeometry(1, 1, 280, 5)
  const pos = geom.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i),
      y = pos.getY(i),
      a = u * Math.PI * 2 * turns
    const r = 1.56 + 0.26 * Math.cos(a * 2) + y * 0.33
    pos.setXYZ(i, Math.sin(a) * r, 3.35 * u + y * 0.65, Math.cos(a) * r)
  }
  geom.computeVertexNormals()
  return new Mesh(
    geom,
    new ShaderMaterial({
      side: DoubleSide,
      uniforms: { paint: { value: new Color(color) } },
      vertexShader: `varying vec2 coord; varying vec3 n;
     void main(){coord=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 coord;varying vec3 n;uniform vec3 paint;
    void main(){
     vec2 p=vec2(fract(coord.x*80.),abs(coord.y-.5));
     if(abs(p.x-.5)<.30&&abs(p.y-.414)<.04) discard;
     float frame=step(.33,p.y)+step(.94,fract(coord.x*16.));
     vec3 norm=normalize(n);
     float d=abs(dot(norm,normalize(vec3(-.5,.9,.15))));
     vec3 c=paint*(.2+.85*d)+vec3(.8,.9,1.)*pow(d,22.)*.48+.03*frame;
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
    }`,
    }),
  )
}
