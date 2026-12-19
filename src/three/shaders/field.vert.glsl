uniform float phase;
uniform float stepIndex;
uniform float force;
uniform vec2 pointer;
uniform float size;
uniform float gain;
varying vec3 tint;
varying float strength;
const float tau = 6.2831853;
const vec3 blue = vec3(.13,.36,1.);
const vec3 ice = vec3(.46,.88,1.);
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
  float latitude = r.y;
  // A field of filaments on a corrugated, gently twisting surface.
  if (r.w<.44) latitude = (floor(latitude*135.)+.5+a.y*.16)/135.;
  vec3 p = unitSphere(r.x,latitude);
  float angle = tau*r.x + phase*.08;
  float fold = .023 * sin(3.*angle + p.y*6. + phase*.22);
  p.y += .077 * sin(angle*3. + p.y*5. + phase*.14) * (1.-p.y*p.y);
  p *= .754 + fold + .065 * (a.y-.5) * smoothstep(.3,.91,r.w);
  p.xz = spin(phase*.095)*p.xz;
  p.xy = spin(-.36)*p.xy;
  p.zy = spin(.21)*p.zy;
  if (a.w>.92) {
    // Thin orbital streams on independent tilt planes.
    p = vec3(.956*cos(angle),.23*sin(angle),.875*sin(angle));
    p.xy = spin(a.x>.5 ? .49 : -.81)*p.xy;
    p += .045*vec3(a.y-.5,a.z-.5,r.y-.5);
  }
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
  if (r.w>.964) {
    p = (a.xyz-.5)*1.96;
    p.xy += vec2(sin(phase*.25 + a.z*22.),cos(phase*.19+r.y*19.))*.027;
  }
  vec2 d = p.xy - pointer;
  p.xy += (d + vec2(-d.y,d.x)*.45)*force*3. * exp(-dot(d,d)*18.);
  float depth = .58+.42*p.z;
  float shade = smoothstep(-.14,.93,p.y*.25 + p.x*.15 + .52*sin(3.8*p.x+3.1*p.y+1.) + .23*r.z);
  tint = mix(blue,ice,.24*a.w+.64*shade);
  float flicker = .78+.21*cos(phase*.9+23.*a.y);
  strength = gain * (.19+.34*spark+.31*r.z) * depth * flicker;
  strength *= 1.-smoothstep(.82,.99,max(abs(p.x),abs(p.y)));
  gl_PointSize = max(1.,size * (1.08 + depth + 1.84*spark));
  gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
}
