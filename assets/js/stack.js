// A lathed three-piece database, drawn locally. The still is also the fallback
// for disabled scripts, reduced motion and unavailable WebGL contexts.
(() => {
  const scene = document.querySelector(".stack");
  if (!scene || !("IntersectionObserver" in window) || !("ResizeObserver" in window)) return;
  const canvas = scene.querySelector("canvas");
  const button = scene.querySelector("button");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let paused = reduce.matches;
  let render;
  let observer;
  let frame;
  let last = 0;
  let elapsed = 0;
  let x = 0,
    y = 0,
    yaw = 0,
    pitch = 0;

  const vertex = `#version 300 es
    layout(location=0) in vec3 point;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec2 part;
    uniform vec3 motion;
    out vec3 p, n, eye;
    flat out float material, layer;
    void main() {
      p = point;
      material = part.x;
      layer = part.y;
      float time = motion.x;
      float angle = 0.36 + motion.y - 0.10 * sin(time * 0.7 + layer);
      float elevation = 0.444 + motion.z + 0.022 * sin(time * 0.8);
      float gap = 0.55 + 0.066 * sin(time * 1.18);
      float offset = layer * gap + 0.023 * sin(time * 1.18 - layer);
      float c = cos(angle), s = sin(angle);
      mat2 spin = mat2(c, s, -s, c);
      n = normal;
      n.xz = spin * n.xz;
      vec2 side = spin * point.xz;
      eye = vec3(0., sin(elevation), cos(elevation));
      vec2 up = vec2(eye.z, -eye.y);
      vec2 yz = vec2(point.y + offset, side.y);
      gl_Position = vec4(vec2(side.x, dot(yz, up)) * 0.81,
                         -dot(yz, eye.yz) * 0.5, 1.);
    }`;

  const fragment = `#version 300 es
    precision highp float;
    in vec3 p, n, eye;
    flat in float material, layer;
    uniform vec3 motion;
    out vec4 pixel;

    float band(float x, float center, float width) {
      float d = (x - center) / width;
      return exp(-d * d);
    }
    float grain(vec2 pos) {
      return fract(52.982 * fract(dot(pos, vec2(.06711, .00584)))) - .5;
    }
    float cut(float d) {
      float w = max(fwidth(d) * .54, .0005);
      return 1. - smoothstep(-w, w, d);
    }
    float segment(vec2 q, vec2 a, vec2 b) {
      vec2 v = b - a;
      return length(q - a - v * clamp(dot(q - a, v) / dot(v, v), 0., 1.));
    }
    float symbol(vec2 q) {
      float slash = segment(q, vec2(-.106,.387),vec2(.106,-.387));
      q = abs(q);
      return min(slash, segment(q, vec2(.349,.263), vec2(.624,0.)));
    }
    void main() {
      float t = motion.x;
      vec3 N = normalize(n);
      vec3 R = reflect(-eye, N);
      float r = length(p.xz);
      float a = atan(p.x, p.z);
      float face = max(0., N.y);
      float edge = 1. - abs(N.y);
      float light = dot(N, normalize(vec3(-.69,.75,.22)));
      float fresnel = pow(1. - clamp(dot(N,eye),0.,1.), 3.);
      // Large diffuse softboxes and narrow reflections on the turned edges.
      float u = atan(R.x, R.z);
      float soft = .8 * band(u,-1.05,.72) + .43 * band(u,2.4,.51)
                 + .31 * band(u,.12,.8) + .24 * band(u,-2.62,.44);
      float strip = band(u,-1.68,.17) + .43 * band(u,-.57,.14) + .6 * band(u,2.02,.105);
      float bevel = band(R.y,.672,.24) + .6 * band(R.y,.982,.12);
      float reflection = (soft + strip * .56) * (1.-.86*face) + .75 * bevel;
      float noise = grain(gl_FragCoord.xy);
      float brush = grain(vec2(floor(p.y * 1250.), floor(a * 2.))) * edge;
      vec3 rgb;
      if (material == 0.) {
        // Red enamel, a machined lip, and the relief shadow of the code mark.
        float sheen = band(p.x * .64 + p.z * .77, -.76, .52);
        vec3 lid = vec3(.885,.066,.055) + vec3(.112,.182,.145) * sheen
                 - vec3(.103,.057,.032) * p.z;
        lid += vec3(.088,.098,.067) * band(p.x * .82 + p.z * .57, -.72,.22);
        lid += vec3(.12,.07,.07) * band(r,.973,.016);
        lid += .014 * grain(vec2(floor(r*790.),0.));
        float slot = band(r,.907,.003);
        lid += vec3(.2,.26,.23) * band(r,.9,.0038) - vec3(.28,.11,.08) * slot;
        float tick = abs(fract(a * 22.91831 + .5)-.5);
        lid += cut(tick-.12) * cut(abs(r-.854)-.018) * vec3(.085,.136,.14);
        float shade = symbol(p.xz - vec2(.012,.036));
        lid *= 1. - .24 * (1. - smoothstep(.042,.10,shade));
        vec3 side = vec3(.49,.009,.006) + vec3(.56,.048,.025) * soft + vec3(.11,.06,.03) * light;
        side += vec3(.27,.2,.17) * strip;
        side += vec3(.21,.089,.056) * band(u,-2.36,.18);
        side += vec3(.27,.127,.106) * band(u,.2,.05) * band(p.y,.018,.1);
        side += vec3(.05,.024,.021) * band(u,-.19,.04);
        side *= .82 + .18 * smoothstep(-.095,-.01,p.y);
        side += vec3(.24,.08,.063) * band(p.y,.091,.029);
        rgb = mix(side,lid,face);
        rgb += vec3(1.,.92,.81) * (bevel * (.21 + .43*soft) + fresnel*.49);
      } else if (material == 1.) {
        float ao = smoothstep(.47,1.11,r - .05 * p.x + .028 * sin(t*1.18));
        vec3 bounce = layer == 0. ? vec3(.27,.067,.054) : vec3(.24,.214,.22);
        vec3 deck = mix(bounce,vec3(.98,.964,.948),ao * (.89+.09*light));
        deck += vec3(.4,.046,.023) * band(r,.763,.076);
        deck -= vec3(.16) * band(r,.906,.005);
        deck += vec3(.083) * band(r,.917,.008);
        vec3 shell = vec3(.625,.615,.602) + .294 * soft + .080 * light + .115 * strip;
        shell += vec3(.047,.056,.073) * (1.-light) + vec3(.13)*band(u,-.295,.32) + .021*brush;
        shell -= .109 * band(p.y,-.087,.052);
        shell += .066 * band(p.y,.095,.03);
        rgb = mix(shell,deck,face);
        rgb += (bevel*.16 + fresnel*.13) * vec3(1.,.99,.98);
        // Recessed ports and status lights follow the curvature of each shell.
        float h = p.y - .012;
        float holes = abs(fract((a-.34)*28. + .5)-.5) / 28.;
        float vents = cut(length(vec2(holes, max(0.,abs(h)-.026)))-.008) * cut(abs(a-.34)-.268);
        rgb = mix(rgb, vec3(.212,.201,.19), vents * edge);
        float pilot = length(vec2(max(0., abs(a+.34)-.081), h));
        rgb = mix(rgb,vec3(.35,.29,.26),cut(pilot-.016) * edge);
        rgb = mix(rgb,vec3(1.,.145,.021),cut(pilot-.011) * edge);
        rgb += vec3(.25,.04,0.) * band(pilot,0.,.04) * edge;
        for(int i=0;i<3;i++) {
          float d = length(vec2(a + .565 - .048*float(i),h));
          rgb = mix(rgb, vec3(.176,.15,.13),cut(d-.014) * edge);
          rgb += vec3(1.,.12,.025) * cut(d-.01) * edge * (.55+.45*sin(t*3.-float(i)+layer));
        }
      } else if (material == 2.) {
        rgb = vec3(.385,.38,.375) + reflection*.56 + .09*light + .09*brush;
      } else if (material == 3.) {
        rgb = vec3(.08,.075,.069) + reflection*.19 + fresnel*.085;
      } else if (material == 4.) {
        rgb = vec3(1.,.085,.024) + vec3(.1,.45,.28) * (.5*strip + bevel);
      } else {
        rgb = vec3(.805,.775,.74) + face*.203 + .095*light + .09*reflection;
      }
      pixel = vec4(rgb + noise*.018, 1.);
    }`;

  function createRenderer(gl) {
    const program = gl.createProgram();
    function attach(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, vertex);
    attach(gl.FRAGMENT_SHADER, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);

    // Sweep each rounded profile about the vertical axis. All pieces share
    // a single indexed mesh. Their layer indices control separation and spin.
    const vertices = [],
      indices = [];
    const segments = 192;
    const ring = Array.from({ length: segments }, (_, i) => {
      const angle = (2 * Math.PI * i) / segments;
      return [Math.sin(angle), Math.cos(angle)];
    });

    function disc(layer, material, radius, bottom, top, bevel) {
      let lastRing;
      function row(r, h, angle) {
        const first = vertices.length / 8;
        ring.forEach(([s, c], i) => {
          vertices.push(
            r * s,
            h,
            r * c,
            s * Math.cos(angle),
            Math.sin(angle),
            c * Math.cos(angle),
            material,
            layer,
          );
          if (lastRing === undefined) return;
          const j = (i + 1) % segments;
          indices.push(lastRing + i, lastRing + j, first + i, first + i, lastRing + j, first + j);
        });
        lastRing = first;
      }
      const halfPi = Math.PI / 2;
      for (const sign of [-1, 1]) {
        for (let i = 0; i <= 5; i++) {
          const angle = halfPi * (sign === -1 ? i / 5 - 1 : i / 5);
          const edge = (sign === -1 ? bottom : top) - sign * bevel;
          row(radius - bevel + bevel * Math.cos(angle), edge + bevel * Math.sin(angle), angle);
        }
      }
      if (radius === 1) row(0, top, halfPi);
    }
    for (const layer of [1, 0, -1]) {
      disc(layer, layer === 1 ? 0 : 1, 1, -0.092, 0.15, 0.034);
      disc(layer, 2, 0.991, -0.114, -0.083, 0.008);
      disc(layer, 3, 0.976, -0.159, -0.108, 0.011);
      disc(layer, 4, 0.978, -0.146, -0.129, 0.003);
      disc(layer, 2, 0.926, -0.178, -0.147, 0.008);
    }
    // Raised code mark. Each stroke is an extruded capsule.
    function stroke(x1, z1, x2, z2) {
      const angle = Math.atan2(z2 - z1, x2 - x1);
      const start = vertices.length / 8;
      const count = 34;
      for (let i = 0; i < count; i++) {
        const end = i >= count / 2;
        const a = angle + Math.PI * ((i % 17) / 16 + (end ? -0.5 : 0.5));
        const dx = Math.cos(a),
          dz = Math.sin(a);
        const x = (end ? x2 : x1) + dx * 0.062,
          z = (end ? z2 : z1) + dz * 0.062;
        vertices.push(x, 0.149, z, dx, 0, dz, 5, 1, x, 0.18, z, dx, 0, dz, 5, 1, x, 0.18, z, 0, 1, 0, 5, 1);
        const j = start + i * 3,
          k = start + ((i + 1) % count) * 3;
        indices.push(j, j + 1, k, k, j + 1, k + 1, start + 2, k + 2, j + 2);
      }
    }
    stroke(-0.106, 0.387, 0.106, -0.387);
    for (const sign of [-1, 1]) {
      stroke(sign * 0.349, -0.263, sign * 0.624, 0);
      stroke(sign * 0.349, 0.263, sign * 0.624, 0);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(indices), gl.STATIC_DRAW);
    for (const [location, size, offset] of [
      [0, 3, 0],
      [1, 3, 12],
      [2, 2, 24],
    ]) {
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset);
    }
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    const motion = gl.getUniformLocation(program, "motion");
    function resize() {
      const size = Math.min(1280, Math.ceil(canvas.clientWidth * Math.max(devicePixelRatio, 1.5)));
      if (size === canvas.width) return;
      canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
    resize();
    observer = new ResizeObserver(() => {
      resize();
      if (paused) render();
    });
    observer.observe(canvas);

    return () => {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform3f(motion, elapsed, yaw, pitch);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0);
      scene.classList.add("is-rendered");
    };
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (now - last < 32) return;
    elapsed += Math.min(0.08, (now - last) / 1000);
    last = now;
    yaw += (x - yaw) * 0.115;
    pitch += (y - pitch) * 0.115;
    render();
  }

  function sync() {
    cancelAnimationFrame(frame);
    const running = visible && !paused && !document.hidden;
    scene.classList.toggle("running", running);
    const label = paused ? button.dataset.play : button.dataset.pause;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.classList.toggle("paused", paused);
    if (!running) return;
    if (!render) {
      const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
      if (!gl) return;
      try {
        render = createRenderer(gl);
      } catch (error) {
        console.warn("APEXREST illustration:", error.message);
        return;
      }
    }
    frame = requestAnimationFrame(tick);
  }

  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    scene.classList.remove("is-rendered");
    observer?.disconnect();
    render = null;
  });
  canvas.addEventListener("webglcontextrestored", sync);
  scene.addEventListener("pointermove", (e) => {
    if (paused || e.pointerType !== "mouse") return;
    const box = scene.getBoundingClientRect();
    x = ((e.clientX - box.left) / box.width - 0.5) * 0.69;
    y = (0.5 - (e.clientY - box.top) / box.height) * 0.16;
  });
  scene.addEventListener("pointerleave", () => {
    x = y = 0;
  });
  button.hidden = false;
  button.addEventListener("click", () => {
    paused = !paused;
    sync();
  });
  reduce.addEventListener("change", () => {
    paused = reduce.matches;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(scene);
})();
