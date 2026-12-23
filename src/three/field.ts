export const vertex = `#version 300 es
precision highp float;
uniform float samples;
uniform float pointCount;
uniform float phase;
uniform float stepIndex;
uniform float force;
uniform vec2 pointer;
uniform float size;
uniform float gain;
out vec3 tint;
out float strength;
const float tau = 6.2831853;
const vec3 violet = vec3(.29,.098,1.);
const vec3 ice = vec3(.87,.77,1.);
vec4 random4(float i) {
  vec4 p = fract(i*vec4(.1031,.103,.0973,.1099));
  p += dot(p,p.wzxy + 33.33);
  return fract((p.xxyz+p.yzzw)*p.zywx);
}
mat2 spin(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c,s,-s,c);
}

vec3 unitSphere(float ra,float rb) {
  float angle = tau*ra;
  float y = rb*2.-1.;
  float r = sqrt(1.-y*y);
  return vec3(cos(angle)*r,y,sin(angle)*r);
}
vec3 orb(vec4 r, vec4 a) {
  // Interleave strands on a warped sphere. Fewer samples per strand keep the
  // complete silhouette on low tiers without storing any position textures.
  float id = float(gl_VertexID);
  float lo = mod(id, samples);
  float row = floor(id / samples);
  float t = (row + .5) / ceil(pointCount / samples);
  float angle = tau * (lo + .32 * r.x) / samples + .06 * phase;
  float lat = (t - .5) * 3.04;
  float s = sin(lat), c = cos(lat);
  float wave = 2. * angle + 4.3 * s + .18 * phase;
  float fold = .32 * sin(wave) + .13 * cos(angle * 3. - 3.1 * s);
  float warped = lat + fold * c;
  float radius = .75 + .034 * sin(angle * 3. + lat * 4.) * c;
  vec3 p = vec3(cos(angle) * cos(warped), sin(warped), sin(angle) * cos(warped));
  p.xy = spin(.54) * p.xy;
  p.zy = spin(-.11) * p.zy;
  p *= radius;
  // Thin the back face and scatter a little dust around the bright fibers.
  p += (a.xyz - .5) * (.002 + .106 * pow(r.w, 12.));
  return p;
}
vec3 bars(vec4 r, vec4 a) {
  float bar = floor(r.y*5.);
  float h = .41 + bar*.23;
  vec3 p = vec3((bar-2.)*.28 + (r.z-.5)*.185, -.624 + h*r.x, (a.x-.5)*.2);
  if (r.w>.6) p.x = (bar-2.)*.28 + sign(r.z-.5)*.093;
  if (r.w>.88) { p.y = -.624+h; p.x = (bar-2.)*.28 + (r.z-.5)*.185; }
  p.xz = spin(.19 + sin(phase*.15)*.08)*p.xz;
  p.yz = spin(-.08)*p.yz;
  return p;
}
vec3 node(float i) {
  if (i<.5) return vec3(0.,.012,.02);
  float angle = (i-1.)*tau/6. + phase*.032;
  return vec3(.664*cos(angle), .66*sin(angle), .13*cos(angle*2.));
}
vec3 team(vec4 r,vec4 a) {
  float i = floor(7.*r.w);
  vec3 center = node(i);
  if (a.z<.32) {
    vec3 other = node(i<.5 ? floor(a.x*6.)+1. : (a.y>.45 ? mod(i,6.)+1. : 0.));
    return mix(center,other,r.z) + .013*unitSphere(r.x,r.y);
  }
  return center + unitSphere(r.x,r.y)*(i<.5 ? .238 : .126) * (.94+.1*r.z);
}
vec3 dialogue(vec4 r,vec4 a) {
  if (a.z > .74) {
    vec3 p = unitSphere(r.x,r.y)*.09;
    p.x += .31*(floor(r.z*3.)-1.);
    p.y += .064+.038*sin(phase*1.4+p.x*4.);
    return p;
  }
  float angle = r.x*tau;
  angle += .008*(a.x-.5);
  vec2 ray = vec2(cos(angle),sin(angle));
  vec2 p = sign(ray) * pow(abs(ray),vec2(.56))*vec2(.79,.55);
  if (p.y<0.) p.y -= .19*max(0.,1.-abs(p.x+.41)*6.);
  p *= (.95+.05*a.x);
  p.y += .064;
  return vec3(p,.051*(r.y-.5));
}
vec3 shape(float i,vec4 r,vec4 a) {
  if (i < .5) return orb(r,a);
  if (i < 1.5) return bars(r,a);
  if (i < 2.5) return team(r,a);
  if (i < 3.5) return dialogue(r,a);
  return orb(r,a);
}
void main() {
  vec4 r = random4(float(gl_VertexID) + 41.);
  vec4 a = random4(float(gl_VertexID) + 131071.);
  float i = floor(stepIndex);
  float f = smoothstep(.15*r.z,.85+.15*r.z,fract(stepIndex));
  vec3 p = shape(i,r,a);
  if (f>0.) {
    p = mix(p,shape(i+1.,r,a),f);
    p += sin(f*3.14159) * unitSphere(r.x,r.y) * (.31+.39*a.y);
  }
  float spark = pow(a.z,10.);
  if (r.w>.982) {
    p = (a.xyz-.5)*1.96;
    p.xy += vec2(sin(phase*.25 + a.z*22.),cos(phase*.19+r.y*19.))*.027;
  }
  vec2 d = p.xy - pointer;
  p.xy += (d + vec2(-d.y,d.x)*.45)*force*3. * exp(-dot(d,d)*18.);
  float depth = .58+.42*p.z;
  float shade = smoothstep(-.14,.93,p.y*.25 + p.x*.15 + .52*sin(3.8*p.x+3.1*p.y+1.) + .23*r.z);
  tint = mix(violet,ice,.09*a.w+.56*shade);
  float ridge = smoothstep(.12, .38, abs(p.y - .39*sin(p.x*4.2+.36)));
  tint = mix(tint, vec3(.72,.58,1.), (1.-ridge) * .58 * max(0.,1.-stepIndex));
  float flicker = .78+.21*cos(phase*.9+23.*a.y);
  strength = gain * (.19+.34*spark+.31*r.z) * depth * flicker * (1.55 - .55*ridge);
  float sphere = 1. - smoothstep(.0, .76, stepIndex);
  strength *= mix(1., .26 + smoothstep(-.42,.28,p.z) * 1.88, sphere);
  strength *= 1.-smoothstep(.82,.99,max(abs(p.x),abs(p.y)));
  gl_PointSize = max(1.,size * (1.08 + depth + 1.84*spark));
  gl_Position = vec4(p.xy, p.z * .5, 1.);
}
`;

export const fragment = `#version 300 es
precision highp float;
out vec4 pixel;
in vec3 tint;
in float strength;
void main() {
  vec2 uv = gl_PointCoord-.5;
  float coverage = 1.-smoothstep(.03,.24,dot(uv,uv));
  if (coverage<.005) discard;
  pixel = vec4(tint,coverage*strength);
}
`;
