#version 300 es
precision highp float;

uniform sampler2D fabric;
uniform bool embroidery;
uniform bool cover;
in vec2 uv;
in vec2 local;
in float sheen;
in float glint;
out vec4 color;

void main() {
  vec3 thread = texture(fabric, uv).rgb;
  float alpha = 1.;
  float gold = 0.;
  if (embroidery) {
    // Same soft join as the static .crest mask. Gold has a tighter highlight.
    vec2 fade = min(local / vec2(.09, .07), (1. - local) / vec2(.09, .05));
    alpha = clamp(fade.x, 0., 1.) * clamp(fade.y, 0., 1.);
    gold = smoothstep(.11, .37, thread.r);
  }
  float light = (sheen - .36) * (cover ? 1. : .42);
  vec3 velvet = thread + light * (thread * .56 + vec3(.033, .039, .008));
  vec3 silk = thread * (1. + light * .11 + glint);
  vec3 surface = mix(velvet, silk, gold);
  color = vec4(cover ? surface : surface * vec3(.788, .824, .733), alpha);
}
