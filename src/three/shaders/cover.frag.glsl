varying vec2 coord;
uniform sampler2D photo;
uniform vec2 locationUV;
uniform vec2 fit;
uniform float reveal;
uniform float phase;
void main() {
  vec2 uv = (coord - .5) * fit + .5;
  vec2 delta = coord - locationUV;
  float distanceToCursor = length(delta);
  float wave = sin(33. * distanceToCursor - phase * 4.) * exp(-distanceToCursor * 5.);
  float depth = dot(texture2D(photo,uv).rgb,vec3(.3,.59,.11));
  float wet = smoothstep(distanceToCursor-.33, distanceToCursor+.15, reveal*1.45 + .15*depth);
  vec2 flow = delta * (wave * .18 - .045) * wet;
  vec2 shift = vec2(.006,.004) * wave * wet;
  vec2 bend = uv + flow + vec2(.026,-.015) * depth * (1.-wet);
  vec3 color = texture2D(photo, bend).rgb;
  color.r = texture2D(photo,bend+shift).r;
  color.b = texture2D(photo,bend-shift).b;
  gl_FragColor = vec4(color,wet);
}
