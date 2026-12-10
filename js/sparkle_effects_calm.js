/**
 * 차분한 별빛 효과 20가지입니다. 물결, 호흡, 새벽빛, 느린 바람처럼 천천히 움직이며 드러납니다.
 * 모든 효과는 약 2초 안에 끝나도록 속도를 낮췄습니다.
 * 공통 도구는 js/sparkle_effects_common.js의 SPARKLE_HELPERS를 씁니다.
 */
(function init_sparkle_effects_calm() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});
  const h = root.SPARKLE_HELPERS;
  if (!h) {
    console.error("효과 공통 도구를 찾지 못해 차분한 효과를 등록하지 못했습니다.");
    return;
  }
  const u = root.SPARKLE_UTILS;
  const C = h.COLORS;
  const register = root.register_sparkle_plan;

  /**
   * 1. 고요한 물: 가운데에서 타원 물결이 세 번 천천히 번집니다.
   */
  register("still_water", function plan_still_water(stage) {
    const waves = [0, 420, 840];
    const wave_ms = 1200;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_still_water(ctx, elapsed) {
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        waves.forEach(function draw_wave(start) {
          const age = elapsed - start;
          if (age < 0 || age > wave_ms) {
            return;
          }
          const progress = u.ease_out_cubic(age / wave_ms);
          ctx.strokeStyle = u.rgba(C.CYAN, 0.28 * (1 - progress));
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(cx, cy, (box.width * 0.55 + 20) * progress, (box.height * 0.6 + 14) * progress, 0, 0, Math.PI * 2);
          ctx.stroke();
        });
      },
    });
  });

  /**
   * 2. 느린 물결: 문장 위아래 가장자리에서 얇은 물결선이 천천히 흔들립니다.
   */
  register("slow_ripple", function plan_slow_ripple(stage) {
    const total_ms = 1800;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_slow_ripple(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 500);
        for (let index = 0; index < 2; index += 1) {
          const base_y = index === 0 ? box.y - 12 : box.y + box.height + 12;
          ctx.strokeStyle = u.rgba(C.SKY, 0.2 * fade);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          for (let step = 0; step <= 16; step += 1) {
            const x = box.x - 10 + ((box.width + 20) * step) / 16;
            const y = base_y + Math.sin(x / 48 + elapsed / 520 + index * Math.PI) * 4;
            if (step === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }
      },
    });
  });

  /**
   * 3. 호흡 원: 원이 한 번 천천히 커졌다가 작아지며 숨을 고르듯 움직입니다.
   */
  register("breathing_circle", function plan_breathing_circle(stage) {
    const total_ms = 2000;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_breathing_circle(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const breath = Math.sin((elapsed / total_ms) * Math.PI);
        const base_radius = box.width * 0.5 + 30;
        h.ring_at(
          ctx,
          box.x + box.width / 2,
          box.y + box.height / 2,
          base_radius * (0.8 + 0.2 * breath),
          C.GOLD,
          0.3 * breath,
          1.4
        );
      },
    });
  });

  /**
   * 4. 새벽빛: 아래에서 따뜻한 빛이 천천히 차올라 문장을 감쌉니다.
   */
  register("pale_dawn", function plan_pale_dawn(stage) {
    const total_ms = 2000;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_pale_dawn(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const grow = u.ease_out_cubic(u.clamp(elapsed / 1400, 0, 1));
        const fade = h.envelope(elapsed, total_ms, 500);
        const band_height = box.height * grow;
        const top = box.y + box.height - band_height;
        const grad = ctx.createLinearGradient(0, top + band_height, 0, top);
        grad.addColorStop(0, u.rgba(C.WARM, 0.2 * fade));
        grad.addColorStop(1, u.rgba(C.WARM, 0));
        ctx.fillStyle = grad;
        ctx.fillRect(box.x - 20, top, box.width + 40, band_height);
      },
    });
  });

  /**
   * 5. 저녁 안개: 보랏빛과 하늘빛 안개가 문장 뒤에서 천천히 오갑니다.
   */
  register("evening_haze", function plan_evening_haze(stage) {
    const total_ms = 2200;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "mist",
      camera_delay: 140,
      draw: function draw_evening_haze(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const progress = elapsed / total_ms;
        const fade = h.envelope(elapsed, total_ms, 600);
        const cy = box.y + box.height / 2;
        h.glow_at(ctx, box.x + box.width * (0.3 + 0.4 * progress), cy, box.width * 0.5 + 30, C.LILAC, 0.12 * fade);
        h.glow_at(ctx, box.x + box.width * (0.7 - 0.4 * progress), cy + 10, box.width * 0.45 + 20, C.SKY, 0.1 * fade);
      },
    });
  });

  /**
   * 6. 풀잎 흔들림: 문장 아래에서 가는 풀잎들이 바람에 살랑입니다.
   */
  register("grass_sway", function plan_grass_sway(stage) {
    const total_ms = 1900;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_grass_sway(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 500);
        const bottom = box.y + box.height + 16;
        for (let index = 0; index < 7; index += 1) {
          const x = box.x + box.width * (0.06 + index * 0.15);
          const sway = Math.sin(elapsed / 520 + index * 0.9) * 6;
          h.line_at(ctx, x, bottom, x + sway, bottom - 22, C.MOSS, 0.3 * fade, 1.2);
        }
      },
    });
  });

  /**
   * 7. 호수 비침: 문장 아래에 물에 비친 것처럼 납작한 빛이 생깁니다.
   */
  register("lake_reflection", function plan_lake_reflection(stage) {
    const total_ms = 1800;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_lake_reflection(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const grow = u.ease_out_cubic(u.clamp(elapsed / 1000, 0, 1));
        const fade = h.envelope(elapsed, total_ms, 600);
        ctx.save();
        ctx.translate(box.x + box.width / 2, box.y + box.height + 26);
        // 가로로 납작하게 눌러 물 위에 비친 모양을 만듭니다.
        ctx.scale(1, 0.3);
        h.glow_at(ctx, 0, 0, (box.width * 0.45 + 20) * grow, C.WARM, 0.2 * fade);
        ctx.restore();
      },
    });
  });

  /**
   * 8. 달빛 길: 문장 아래로 달빛이 물에 떨어지듯 짧은 선들이 차례로 놓입니다.
   */
  register("moon_path", function plan_moon_path(stage) {
    const total_ms = 2000;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_moon_path(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const fade = h.envelope(elapsed, total_ms, 700);
        for (let index = 0; index < 6; index += 1) {
          const y = box.y + box.height + 14 + index * 10;
          const width = box.width * 0.35 * (1 - index * 0.13);
          const appear = u.ease_out_cubic(u.clamp((elapsed - index * 120) / 400, 0, 1));
          h.line_at(ctx, cx - width / 2, y, cx + width / 2, y, C.CORE, 0.3 * fade * appear, 1.2);
        }
      },
    });
  });

  /**
   * 9. 찻잔 김: 따뜻한 김이 문장 위로 느리게 피어오릅니다.
   */
  register("tea_steam", function plan_tea_steam(stage) {
    h.drift_particles(stage, 16, {
      kind: "orb",
      colors: [C.CORE, C.WARM],
      x_from: 0.25,
      x_to: 0.75,
      y_from: -0.1,
      y_to: 0.05,
      y_pad: 2,
      vx: [-2, 2],
      vy: [-26, -16],
      life: [1600, 2200],
      size: [1.8, 3],
      born_max: 500,
      sway: 8,
      peak_alpha: 0.22,
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
    });
  });

  /**
   * 10. 모래 결: 정원의 모래를 고르듯 가는 선들이 한쪽에서 다른 쪽으로 그어집니다.
   */
  register("zen_sand", function plan_zen_sand(stage) {
    const total_ms = 1500;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_zen_sand(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const progress = u.ease_out_cubic(u.clamp(elapsed / 1000, 0, 1));
        const fade = h.envelope(elapsed, total_ms, 400);
        const span = box.width + 24;
        for (let y = box.y - 12; y <= box.y + box.height + 12; y += 14) {
          const from_x = stage.is_rtl ? box.x + box.width + 12 : box.x - 12;
          const to_x = stage.is_rtl ? from_x - span * progress : from_x + span * progress;
          h.line_at(ctx, from_x, y, to_x, y, C.CORE, 0.12 * fade, 0.8);
        }
      },
    });
  });

  /**
   * 11. 느린 꽃잎: 연한 꽃잎이 아주 천천히 떨어집니다.
   */
  register("gentle_drift_down", function plan_gentle_drift_down(stage) {
    h.drift_particles(stage, 14, {
      kind: "petal",
      colors: [C.PINK, C.WARM],
      x_from: 0,
      x_to: 1,
      y_from: -0.2,
      y_to: 0,
      y_pad: 0,
      vx: [-4, 4],
      vy: [12, 22],
      life: [1800, 2400],
      size: [2.4, 3.4],
      born_max: 800,
      spin: 0.8,
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
    });
  });

  /**
   * 12. 등불 온기: 가운데가 서서히 따뜻하게 차올랐다가 천천히 식습니다.
   */
  register("lamp_warm_glow", function plan_lamp_warm_glow(stage) {
    const total_ms = 1800;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_lamp_warm_glow(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const grow = u.ease_out_cubic(u.clamp(elapsed / 1400, 0, 1));
        const fade = h.envelope(elapsed, total_ms, 400);
        h.glow_at(ctx, box.x + box.width / 2, box.y + box.height / 2, box.width * 0.6 + 40, C.WARM, 0.2 * grow * fade);
      },
    });
  });

  /**
   * 13. 고요한 눈: 흰 눈송이가 아주 느리게 내려앉습니다.
   */
  register("snow_quiet", function plan_snow_quiet(stage) {
    h.drift_particles(stage, 26, {
      kind: "orb",
      colors: [C.CORE, C.WHITE],
      x_from: 0,
      x_to: 1,
      y_from: -0.2,
      y_to: 0,
      y_pad: 0,
      vx: [-6, 6],
      vy: [18, 30],
      life: [1800, 2400],
      size: [1.2, 2.2],
      born_max: 700,
      sway: 5,
      peak_alpha: 0.55,
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
    });
  });

  /**
   * 14. 수묵 번짐: 단어마다 먹물이 천천히 번지듯 옅은 빛이 퍼집니다.
   */
  register("ink_wash_slow", function plan_ink_wash_slow(stage) {
    const reveal_times = h.linear_times(stage.groups.length, 240);
    const wash_ms = 1100;
    return h.make_plan({
      reveal_times: reveal_times,
      reveal_mode: "bloom",
      camera_delay: 140,
      draw: function draw_ink_wash_slow(ctx, elapsed) {
        stage.groups.forEach(function draw_wash(group, index) {
          const age = elapsed - reveal_times[index];
          if (age < 0 || age > wash_ms) {
            return;
          }
          const progress = u.ease_out_cubic(age / wash_ms);
          const box = stage.box(group);
          const radius = Math.max(box.width, box.height) * (0.3 + 0.6 * progress) + 6;
          h.glow_at(
            ctx,
            box.x + box.width / 2,
            box.y + box.height / 2,
            radius,
            index % 2 === 0 ? C.CORE : C.WARM,
            0.2 * (1 - progress)
          );
        });
      },
    });
  });

  /**
   * 15. 느린 해돋이: 아래에서 따뜻한 띠가 아주 천천히 떠오릅니다.
   */
  register("slow_sunrise", function plan_slow_sunrise(stage) {
    const total_ms = 1800;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_slow_sunrise(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const progress = u.ease_in_out(u.clamp(elapsed / 1500, 0, 1));
        const fade = h.envelope(elapsed, total_ms, 400);
        const bottom = box.y + box.height;
        const band_top = bottom - box.height * 0.7 * progress;
        const grad = ctx.createLinearGradient(0, band_top, 0, bottom);
        grad.addColorStop(0, u.rgba(C.WARM, 0));
        grad.addColorStop(1, u.rgba(C.WARM, 0.16 * fade));
        ctx.fillStyle = grad;
        ctx.fillRect(box.x - 20, band_top, box.width + 40, bottom - band_top);
      },
    });
  });

  /**
   * 16. 이끼 빛: 초록빛이 문장 뒤에서 천천히 스며들었다 가라앉습니다.
   */
  register("moss_glow", function plan_moss_glow(stage) {
    const total_ms = 1800;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_moss_glow(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 600);
        h.glow_at(ctx, box.x + box.width / 2, box.y + box.height / 2, box.width * 0.5 + 30, C.MOSS, 0.14 * fade);
      },
    });
  });

  /**
   * 17. 낮은 종소리: 금빛 테두리가 천천히 넓어지며 사라집니다.
   */
  register("low_bell", function plan_low_bell(stage) {
    const total_ms = 1600;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_low_bell(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const progress = u.ease_out_cubic(elapsed / total_ms);
        h.ring_at(
          ctx,
          box.x + box.width / 2,
          box.y + box.height / 2,
          (box.width * 0.5 + 24) * (0.4 + 0.6 * progress),
          C.GOLD,
          0.22 * (1 - progress),
          1.2
        );
      },
    });
  });

  /**
   * 18. 난롯불: 아래쪽에서 호박빛이 느린 박자로 일렁입니다.
   */
  register("calm_hearth", function plan_calm_hearth(stage) {
    const total_ms = 2200;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_calm_hearth(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 600);
        const breath = 0.6 + 0.4 * Math.sin(elapsed / 380);
        h.glow_at(ctx, box.x + box.width / 2, box.y + box.height * 0.8, box.width * 0.55 + 30, C.EMBER, 0.14 * fade * breath);
      },
    });
  });

  /**
   * 19. 강물 흐름: 두 줄의 점들이 강물처럼 천천히 흘러갑니다.
   */
  register("river_flow", function plan_river_flow(stage) {
    const total_ms = 1800;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_river_flow(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = h.envelope(elapsed, total_ms, 500);
        for (let row = 0; row < 2; row += 1) {
          const base_y = box.y + box.height * (0.2 + row * 0.7);
          for (let step = 0; step < 30; step += 1) {
            // 점의 위치를 시간만큼 옮겨 흐르게 하고, 끝에 닿으면 처음으로 돌아옵니다.
            const ratio = (step / 30 + elapsed / 1400 + row * 0.5) % 1;
            const x = box.x - 10 + (box.width + 20) * ratio;
            const y = base_y + Math.sin(ratio * Math.PI * 4 + elapsed / 400) * 5;
            h.dot_at(ctx, x, y, 1.1, C.SKY, 0.4 * fade);
          }
        }
      },
    });
  });

  /**
   * 20. 솔바람: 초록빛 알갱이들이 왼쪽 위에서 비스듬히 천천히 흘러갑니다.
   */
  register("pine_breeze", function plan_pine_breeze(stage) {
    h.drift_particles(stage, 14, {
      kind: "orb",
      colors: [C.MOSS, C.CORE],
      x_from: 0,
      x_to: 0.6,
      y_from: -0.2,
      y_to: 0.2,
      y_pad: 4,
      vx: [14, 22],
      vy: [4, 8],
      life: [1800, 2300],
      size: [1.2, 2],
      born_max: 600,
      sway: 6,
      peak_alpha: 0.35,
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 140,
    });
  });
})();
