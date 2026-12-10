/**
 * 은은한 별빛 효과 20가지입니다. 옅은 빛, 작은 먼지, 희미한 안개처럼 눈에 살짝만 띄게 드러납니다.
 * 공통 도구는 js/sparkle_effects_common.js의 SPARKLE_HELPERS를 씁니다.
 */
(function init_sparkle_effects_subtle() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});
  const h = root.SPARKLE_HELPERS;
  if (!h) {
    console.error("효과 공통 도구를 찾지 못해 은은한 효과를 등록하지 못했습니다.");
    return;
  }
  const u = root.SPARKLE_UTILS;
  const C = h.COLORS;
  const register = root.register_sparkle_plan;

  /**
   * 1. 먼지 빛: 작은 빛 먼지가 천천히 떠오르며 문장 주변에 머뭅니다.
   */
  register("dust_motes", function plan_dust_motes(stage) {
    h.drift_particles(stage, 20, {
      kind: "orb",
      colors: [C.CORE, C.WARM],
      x_from: 0,
      x_to: 1,
      y_from: 0,
      y_to: 1,
      y_pad: 0,
      vx: [-6, 6],
      vy: [-10, -2],
      life: [1400, 2000],
      size: [0.8, 1.4],
      born_max: 300,
      sway: 6,
      peak_alpha: 0.35,
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
    });
  });

  /**
   * 2. 옅은 후광: 문장 뒤에 흐린 빛이 천천히 나타났다 사라집니다.
   */
  register("faint_halo", function plan_faint_halo(stage) {
    const total_ms = 1300;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 260),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_faint_halo(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = Math.sin((elapsed / total_ms) * Math.PI);
        h.glow_at(ctx, box.x + box.width / 2, box.y + box.height / 2, box.width * 0.6 + 30, C.CORE, 0.16 * fade);
      },
    });
  });

  /**
   * 3. 실크 결: 희미한 빛띠가 천천히 한쪽에서 다른 쪽으로 스쳐 갑니다.
   */
  register("silk_fade", function plan_silk_fade(stage) {
    const total_ms = 1400;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 220),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_silk_fade(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const progress = u.ease_in_out(elapsed / total_ms);
        const fade = Math.sin((elapsed / total_ms) * Math.PI);
        const band_x = stage.is_rtl
          ? box.x + box.width + 40 - (box.width + 80) * progress
          : box.x - 40 + (box.width + 80) * progress;
        const grad = ctx.createLinearGradient(band_x - 60, 0, band_x + 60, 0);
        grad.addColorStop(0, u.rgba(C.CORE, 0));
        grad.addColorStop(0.5, u.rgba(C.CORE, 0.12 * fade));
        grad.addColorStop(1, u.rgba(C.CORE, 0));
        ctx.fillStyle = grad;
        ctx.fillRect(box.x - 20, box.y - 10, box.width + 40, box.height + 20);
      },
    });
  });

  /**
   * 4. 숨쉬는 후광: 흰 후광이 두 번 천천히 부풀었다 가라앉습니다.
   */
  register("soft_halo_breath", function plan_soft_halo_breath(stage) {
    const total_ms = 1600;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_soft_halo_breath(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const breath = 0.5 + 0.5 * Math.sin((elapsed / total_ms) * Math.PI * 4);
        const fade = h.envelope(elapsed, total_ms, 400);
        h.glow_at(ctx, box.x + box.width / 2, box.y + box.height / 2, box.width * 0.5 + 30 + breath * 10, C.WHITE, 0.18 * breath * fade);
      },
    });
  });

  /**
   * 5. 진주 빛: 문장 윗가장자리에 작고 옅은 진주빛 알이 반짝입니다.
   */
  register("pearl_shimmer", function plan_pearl_shimmer(stage) {
    h.drift_particles(stage, 14, {
      kind: "orb",
      colors: [C.CORE, C.LILAC, C.SKY],
      x_from: 0,
      x_to: 1,
      y_from: -0.05,
      y_to: 0.05,
      y_pad: 4,
      vx: [-10, 10],
      vy: [-4, -1],
      life: [900, 1300],
      size: [1.2, 1.8],
      born_max: 300,
      sway: 3,
      peak_alpha: 0.4,
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 220),
      reveal_mode: "glow",
      camera_delay: 120,
    });
  });

  /**
   * 6. 낮은 등불: 문장 왼쪽 아래에서 따뜻한 호박빛이 낮게 번집니다.
   */
  register("lamplight_low", function plan_lamplight_low(stage) {
    const total_ms = 1700;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_lamplight_low(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 500);
        const x = stage.is_rtl ? box.x + box.width * 0.85 : box.x + box.width * 0.15;
        h.glow_at(ctx, x, box.y + box.height, box.width * 0.55, C.AMBER, 0.14 * fade);
      },
    });
  });

  /**
   * 7. 달빛: 문장 오른쪽 위에 흰 달빛이 작게 떠올랐다 가라앉습니다.
   */
  register("moon_glow", function plan_moon_glow(stage) {
    const total_ms = 1800;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 260),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_moon_glow(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 700);
        const x = stage.is_rtl ? box.x + box.width * 0.14 : box.x + box.width * 0.86;
        h.glow_at(ctx, x, box.y - 4, 60, C.WHITE, 0.22 * fade);
      },
    });
  });

  /**
   * 8. 잔불: 아래에서 아주 작은 불씨 몇 개가 느리게 올라갑니다.
   */
  register("ember_fade", function plan_ember_fade(stage) {
    h.drift_particles(stage, 12, {
      kind: "orb",
      colors: [C.EMBER, C.AMBER],
      x_from: 0,
      x_to: 1,
      y_from: 0.7,
      y_to: 1,
      y_pad: 0,
      vx: [-4, 4],
      vy: [-22, -10],
      life: [1500, 2200],
      size: [1.2, 2],
      born_max: 400,
      sway: 4,
      peak_alpha: 0.3,
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
    });
  });

  /**
   * 9. 별가루: 아주 작은 별가루가 문장 곳곳에서 조용히 깜빡입니다.
   */
  register("star_dust", function plan_star_dust(stage) {
    h.drift_particles(stage, 30, {
      kind: "orb",
      colors: [C.CORE, C.WHITE],
      x_from: 0,
      x_to: 1,
      y_from: 0,
      y_to: 1,
      y_pad: 0,
      vx: [-1, 1],
      vy: [-1, 1],
      life: [900, 1200],
      size: [0.6, 1],
      born_max: 600,
      peak_alpha: 0.5,
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
    });
  });

  /**
   * 10. 황혼 물결: 위쪽 보랏빛에서 아래쪽 금빛으로 옅은 색이 번졌다 가라앉습니다.
   */
  register("twilight_wash", function plan_twilight_wash(stage) {
    const total_ms = 1600;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_twilight_wash(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 500);
        const grad = ctx.createLinearGradient(0, box.y - 16, 0, box.y + box.height + 16);
        grad.addColorStop(0, u.rgba(C.VIOLET, 0));
        grad.addColorStop(0.5, u.rgba(C.LILAC, 0.14 * fade));
        grad.addColorStop(1, u.rgba(C.AMBER, 0.12 * fade));
        ctx.fillStyle = grad;
        ctx.fillRect(box.x - 24, box.y - 16, box.width + 48, box.height + 32);
      },
    });
  });

  /**
   * 11. 종이등 빛: 문장 칸 안이 얇은 호박빛 종이등처럼 은은하게 밝아집니다.
   */
  register("paper_lantern", function plan_paper_lantern(stage) {
    const total_ms = 1500;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 220),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_paper_lantern(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 500);
        const grad = ctx.createLinearGradient(box.x, 0, box.x + box.width, 0);
        grad.addColorStop(0, u.rgba(C.AMBER, 0));
        grad.addColorStop(0.5, u.rgba(C.AMBER, 0.16 * fade));
        grad.addColorStop(1, u.rgba(C.AMBER, 0));
        ctx.fillStyle = grad;
        ctx.fillRect(box.x, box.y, box.width, box.height);
      },
    });
  });

  /**
   * 12. 속삭임 선: 문장 아래로 가는 빛선 하나가 조용히 그어집니다.
   */
  register("whisper_line", function plan_whisper_line(stage) {
    const total_ms = 1100;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_whisper_line(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const progress = u.ease_out_cubic(u.clamp(elapsed / 800, 0, 1));
        const fade = h.envelope(elapsed, total_ms, 300);
        const y = box.y + box.height + 12;
        const start_x = stage.is_rtl ? box.x + box.width : box.x;
        const end_x = stage.is_rtl
          ? box.x + box.width * (1 - progress)
          : box.x + box.width * progress;
        h.line_at(ctx, start_x, y, end_x, y, C.WARM, 0.3 * fade, 1);
        h.dot_at(ctx, end_x, y, 1.8, C.CORE, 0.6 * fade);
      },
    });
  });

  /**
   * 13. 옅은 안개: 흰 안개 두 덩이가 문장 뒤를 천천히 오갑니다.
   */
  register("soft_fog", function plan_soft_fog(stage) {
    const total_ms = 1600;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "mist",
      camera_delay: 140,
      draw: function draw_soft_fog(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const progress = elapsed / total_ms;
        const fade = h.envelope(elapsed, total_ms, 500);
        const cy = box.y + box.height / 2;
        const radius = box.width * 0.4 + 30;
        h.glow_at(ctx, box.x + box.width * (0.2 + 0.4 * progress), cy, radius, C.WHITE, 0.1 * fade);
        h.glow_at(ctx, box.x + box.width * (0.8 - 0.4 * progress), cy, radius, C.WHITE, 0.1 * fade);
      },
    });
  });

  /**
   * 14. 꿀 방울: 문장 아래 가장자리에서 금빛 물방울이 가늘게 흘러내립니다.
   */
  register("honey_drip", function plan_honey_drip(stage) {
    const total_ms = 1200;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_honey_drip(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const progress = u.ease_out_cubic(u.clamp(elapsed / 900, 0, 1));
        const fade = h.envelope(elapsed, total_ms, 300);
        const bottom = box.y + box.height;
        for (let index = 0; index < 6; index += 1) {
          const x = box.x + box.width * (0.1 + index * 0.16);
          const length = 18 * progress;
          h.line_at(ctx, x, bottom, x, bottom + length, C.AMBER, 0.25 * fade, 1.4);
          h.dot_at(ctx, x, bottom + length, 1.6, C.AMBER, 0.35 * fade * progress);
        }
      },
    });
  });

  /**
   * 15. 옅은 격자: 문장 칸에 아주 연한 격자선이 나타났다 사라집니다.
   */
  register("faint_grid", function plan_faint_grid(stage) {
    const total_ms = 1400;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_faint_grid(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 500) * 0.8;
        for (let x = box.x; x <= box.x + box.width; x += 22) {
          h.line_at(ctx, x, box.y, x, box.y + box.height, C.SKY, 0.07 * fade, 1);
        }
        for (let y = box.y; y <= box.y + box.height; y += 22) {
          h.line_at(ctx, box.x, y, box.x + box.width, y, C.SKY, 0.07 * fade, 1);
        }
      },
    });
  });

  /**
   * 16. 수줍은 반짝임: 문장 여기저기에서 작은 반짝임이 드문드문 켜집니다.
   */
  register("shy_sparkles", function plan_shy_sparkles(stage) {
    const box = h.box_of(stage);
    h.add_particles(stage, 10, function make_shy() {
      return {
        kind: "glint",
        x: box.x + u.random_between(0, box.width),
        y: box.y + u.random_between(0, box.height),
        born: u.random_between(200, 1200),
        life: u.random_between(500, 800),
        size: u.random_between(1.6, 2.4),
      };
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
    });
  });

  /**
   * 17. 장미빛 안개: 문장 뒤로 연한 분홍빛 안개가 번졌다 가라앉습니다.
   */
  register("rose_mist", function plan_rose_mist(stage) {
    const total_ms = 1500;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_rose_mist(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 500);
        h.glow_at(ctx, box.x + box.width / 2, box.y + box.height / 2, box.width * 0.55 + 30, C.ROSE, 0.13 * fade);
      },
    });
  });

  /**
   * 18. 벨벳 물결: 두 줄의 부드러운 물결이 굵게 출렁이며 옅게 지나갑니다.
   */
  register("velvet_wave", function plan_velvet_wave(stage) {
    const total_ms = 1500;
    const colors = [C.LILAC, C.ROSE];
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_velvet_wave(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 500) * 0.5;
        colors.forEach(function draw_wave(color, index) {
          const base_y = box.y + box.height * (0.3 + index * 0.4);
          ctx.strokeStyle = u.rgba(color, 0.12 * fade);
          ctx.lineWidth = 14;
          ctx.beginPath();
          for (let step = 0; step <= 16; step += 1) {
            const x = box.x - 16 + ((box.width + 32) * step) / 16;
            const y = base_y + Math.sin(x / 60 + elapsed / 400 + index) * 8;
            if (step === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        });
      },
    });
  });

  /**
   * 19. 이슬 안개: 작은 이슬 알들이 제자리에 맺혔다가 조용히 사라집니다.
   */
  register("dew_mist", function plan_dew_mist(stage) {
    h.drift_particles(stage, 18, {
      kind: "orb",
      colors: [C.SKY, C.CORE],
      x_from: 0,
      x_to: 1,
      y_from: 0,
      y_to: 1,
      y_pad: 0,
      vx: [0, 0],
      vy: [0, 0],
      life: [900, 1400],
      size: [1.4, 2.2],
      born_max: 400,
      peak_alpha: 0.45,
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
    });
  });

  /**
   * 20. 조용한 맥박: 문장 주변으로 옅은 빛 고리가 한 번 천천히 퍼집니다.
   */
  register("quiet_pulse", function plan_quiet_pulse(stage) {
    const total_ms = 1100;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_quiet_pulse(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const progress = u.ease_out_cubic(elapsed / total_ms);
        h.ring_at(
          ctx,
          box.x + box.width / 2,
          box.y + box.height / 2,
          10 + box.width * 0.6 * progress,
          C.CORE,
          0.22 * (1 - progress),
          1
        );
      },
    });
  });
})();
