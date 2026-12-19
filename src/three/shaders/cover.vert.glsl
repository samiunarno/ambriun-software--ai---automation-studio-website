varying vec2 coord;
void main() {
  coord = uv;
  gl_Position = vec4(position.xy * 2., 0., 1.);
}
