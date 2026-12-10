/**
 * 별빛 효과 파일들이 함께 쓰는 도구 모음입니다.
 * 색, 등장 시각 계산, 입자 만들기, 빛 원과 선 그리기처럼 여러 효과에서 반복되는 일을 여기에 모읍니다.
 * 화려한, 은은한, 차분한 효과 파일보다 먼저 불러와야 합니다.
 */
(function init_sparkle_effects_common() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});
  if (typeof root.register_sparkle_plan !== "function" || !root.SPARKLE_UTILS) {
    console.error("기본 별빛 엔진을 찾지 못해 효과 도구를 만들지 못했습니다.");
    return;
  }

  const u = root.SPARKLE_UTILS;

  // 기본 색에 더해 효과마다 쓸 색을 넣습니다. "R, G, B" 형태입니다.
  const COLORS = Object.assign({}, u.COLORS, {
    MOSS: "160, 226, 170",
    SKY: "150, 200, 255",
    ROSE: "255, 150, 170",
    LILAC: "210, 180, 255",
    AMBER: "255, 196, 92",
  });

  /**
   * 단어가 순서대로 차례차례 나타나는 시각 목록을 만듭니다. 첫 단어는 lead_ms에 나타납니다.
   */
  function linear_times(count, lead_ms) {
    const stagger = u.stagger_for(count, u.SENTENCE_SPREAD_MS, u.GROUP_STAGGER_MIN_MS, u.GROUP_STAGGER_MAX_MS);
    const times = [];
    for (let index = 0; index < count; index += 1) {
      times.push(lead_ms + index * stagger);
    }
    return times;
  }

  /**
   * 가운데 단어부터 양옆으로 퍼지며 나타나는 시각 목록을 만듭니다.
   */
  function center_times(count, lead_ms, step_ms) {
    const mid = (count - 1) / 2;
    const times = [];
    for (let index = 0; index < count; index += 1) {
      times.push(lead_ms + Math.abs(index - mid) * step_ms);
    }
    return times;
  }

  /**
   * 연출 정보를 같은 모양으로 묶습니다. 빠진 값은 기본값을 씁니다.
   */
  function make_plan(options) {
    return {
      reveal_times: options.reveal_times,
      reveal_mode: options.reveal_mode || "glow",
      camera_delay: options.camera_delay || 120,
      extra_ms: options.extra_ms || 0,
      draw: options.draw || function draw_nothing() {},
    };
  }

  /**
   * 입자를 count개 만듭니다. make_one(index)가 입자 하나의 정보를 돌려줍니다.
   */
  function add_particles(stage, count, make_one) {
    for (let index = 0; index < count; index += 1) {
      stage.particles.push(make_one(index));
    }
  }

  /**
   * 문장 상자의 지금 위치를 돌려줍니다. 카메라가 움직여도 맞게 따라갑니다.
   */
  function box_of(stage) {
    return stage.box(stage.camera);
  }

  /**
   * 처음에 서서히 나타나고 끝에 서서히 사라지는 밝기(0~1)입니다.
   * fade_ms는 나타나고 사라지는 시간입니다.
   */
  function envelope(elapsed, total_ms, fade_ms) {
    const in_part = Math.min(1, Math.max(0, elapsed / fade_ms));
    const out_part = Math.min(1, Math.max(0, (total_ms - elapsed) / fade_ms));
    return Math.min(in_part, out_part);
  }

  /**
   * 한 점에서 사방으로 튀는 불꽃 입자를 만듭니다.
   * options: born(시작 시각), colors, speed_min/max, life_min/max, size_min/max
   */
  function burst_at(stage, cx, cy, count, options) {
    const opts = options || {};
    const colors = opts.colors || [COLORS.WARM, COLORS.CORE];
    add_particles(stage, count, function make_spark(index) {
      const angle = (Math.PI * 2 * index) / count + u.random_between(-0.1, 0.1);
      const speed = u.random_between(opts.speed_min || 140, opts.speed_max || 280);
      return {
        kind: "spark",
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[index % colors.length],
        born: opts.born || 0,
        life: u.random_between(opts.life_min || 420, opts.life_max || 720),
        size: u.random_between(opts.size_min || 1.2, opts.size_max || 2.2),
      };
    });
  }

  /**
   * 문장 상자 안의 정해진 구역에서 입자들이 떠가거나 떨어지게 만듭니다.
   * options:
   *   kind: "orb"(마찰 없이 떠감), "spark"(점점 느려짐), "confetti"(떨어짐), "petal"(좌우로 흔들림)
   *   x_from, x_to, y_from, y_to: 문장 상자 안의 비율 구역입니다(0~1, 위쪽은 음수도 됩니다).
   *   y_pad: 세로로 무작위로 흩어 놓는 폭(px)입니다.
   *   vx, vy, life, size: [최소, 최대] 쌍입니다. born_max: 시작을 늦출 최대 시간입니다.
   *   sway, peak_alpha, spin, colors는 없어도 됩니다.
   */
  function drift_particles(stage, count, options) {
    const box = box_of(stage);
    const colors = options.colors || [COLORS.CORE];
    const kind = options.kind || "orb";
    add_particles(stage, count, function make_drift(index) {
      return {
        kind: kind,
        x: box.x + box.width * u.random_between(options.x_from, options.x_to),
        y: box.y + box.height * u.random_between(options.y_from, options.y_to)
          + u.random_between(-(options.y_pad || 0), options.y_pad || 0),
        vx: u.random_between(options.vx[0], options.vx[1]),
        vy: u.random_between(options.vy[0], options.vy[1]),
        color: colors[index % colors.length],
        born: u.random_between(0, options.born_max || 0),
        life: u.random_between(options.life[0], options.life[1]),
        size: u.random_between(options.size[0], options.size[1]),
        phase: u.random_between(0, Math.PI * 2),
        sway: options.sway || 0,
        peak_alpha: options.peak_alpha || 0.8,
        angle: u.random_between(0, Math.PI * 2),
        spin: u.random_between(-(options.spin || 0), options.spin || 0),
      };
    });
  }

  /**
   * 가장자리가 부드럽게 흐려지는 빛 원을 그립니다.
   */
  function glow_at(ctx, x, y, radius, color, alpha) {
    if (alpha <= 0 || radius <= 0) {
      return;
    }
    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    grad.addColorStop(0, u.rgba(color, alpha));
    grad.addColorStop(1, u.rgba(color, 0));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  /**
   * 점 하나를 가볍게 찍습니다. 점이 많을 때 쓰는, 빠르게 그리는 방법입니다.
   */
  function dot_at(ctx, x, y, radius, color, alpha) {
    if (alpha <= 0) {
      return;
    }
    ctx.fillStyle = u.rgba(color, alpha);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  /**
   * 빛나는 선 하나를 그립니다.
   */
  function line_at(ctx, x1, y1, x2, y2, color, alpha, width) {
    if (alpha <= 0) {
      return;
    }
    ctx.strokeStyle = u.rgba(color, alpha);
    ctx.lineWidth = width || 1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  /**
   * 빛나는 둥근 테두리 한 줄을 그립니다.
   */
  function ring_at(ctx, x, y, radius, color, alpha, width) {
    if (alpha <= 0 || radius <= 0) {
      return;
    }
    ctx.strokeStyle = u.rgba(color, alpha);
    ctx.lineWidth = width || 1.5;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  root.SPARKLE_HELPERS = {
    COLORS: COLORS,
    linear_times: linear_times,
    center_times: center_times,
    make_plan: make_plan,
    add_particles: add_particles,
    box_of: box_of,
    envelope: envelope,
    burst_at: burst_at,
    drift_particles: drift_particles,
    glow_at: glow_at,
    dot_at: dot_at,
    line_at: line_at,
    ring_at: ring_at,
  };
})();
