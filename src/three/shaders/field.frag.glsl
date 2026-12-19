varying vec3 tint;
varying float strength;
void main() {
  vec2 uv = gl_PointCoord-.5;
  float coverage = 1.-smoothstep(.03,.24,dot(uv,uv));
  if (coverage<.005) discard;
  gl_FragColor = vec4(tint,coverage*strength);
}
