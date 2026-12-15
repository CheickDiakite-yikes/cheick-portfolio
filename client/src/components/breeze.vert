#version 300 es
precision highp float;

uniform float time;
uniform float aspect;
uniform bool embroidery;
uniform vec4 crestRect;
out vec2 uv;
out vec2 local;
out float sheen;
out float glint;

// In crest.webp the US outline ends at y=450 and the roots start at y=580.
// Taper the breeze along the canopy so both maps and the orbit stay still.
vec2 branch(vec2 point) {
  vec2 arm = point - vec2(325., 580.);
  float edge = abs(arm.x) / 230.;
  float top = 452. + 83. * pow(edge, 1.6);
  float weight = smoothstep(top, top + 15., point.y)
    * (1. - smoothstep(536., 578. - 15. * edge, point.y))
    * (1. - smoothstep(.91, 1., edge));
  if (weight == 0.) return point;

  float phase = time * 1.54 - arm.x * .009;
  float wind = .68 * sin(phase) + .32 * sin(phase * 1.73 - .7);
  float tips = smoothstep(35., 123., length(arm));
  float angle = wind * (.019 + .018 * tips);
  float flutter = sin(3.9 * time - arm.x * .057 + .6 * sin(.11 * arm.y));
  float depth = 8. * sin(phase + 1.1) + 3. * flutter;
  vec2 rotated = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * arm;
  vec2 offset = rotated * (820. / (820. - depth * tips)) - arm;
  offset += tips * vec2(1.25 * wind + .55 * flutter, 1.12 * flutter);
  glint = weight * (.09 * wind + .105 * flutter);
  return point + weight * offset;
}

void main() {
  local = vec2(gl_VertexID % 121, gl_VertexID / 121) / vec2(120., 159.);
  vec2 position = local;
  glint = 0.;
  if (embroidery) {
    vec2 size = vec2(650., 861.);
    uv = local;
    position = crestRect.xy + branch(local * size) / size * crestRect.zw;
  } else {
    // Match the centered CSS cover crop, keeping the pile fixed to the page.
    uv = .5 + (local - .5) * min(vec2(aspect / 1.5, 1.5 / aspect), vec2(1.));
  }

  // A travelling change in pile direction catches a low, warm light. Use
  // screen coordinates so the light continues across the embroidery edges.
  vec2 p = (position - .5) * vec2(aspect, 1.) / min(1.4, max(.68, aspect));
  float wave = 9. * p.x + 4.3 * p.y - 1.16 * time
    + 1.28 * sin(7. * p.y + 2. * p.x + .61 * time)
    + .64 * sin(13. * p.x - 11. * p.y - .87 * time);
  float ripple = sin(2.24 * wave + 6. * p.y + .54 * time);
  float tilt = .62 * sin(wave) + .23 * ripple + .15 * sin(17. * p.y - 3. * p.x + .9 * time);
  sheen = smoothstep(-.85, .98, tilt);
  gl_Position = vec4(position * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}
