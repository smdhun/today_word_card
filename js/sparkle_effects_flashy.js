/**
 * 화려한 별빛 효과 20가지입니다. 폭죽, 번개, 무지개, 나선처럼 밝고 힘 있게 드러납니다.
 * 공통 도구는 js/sparkle_effects_common.js의 SPARKLE_HELPERS를 씁니다.
 */
(function init_sparkle_effects_flashy() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});
  const h = root.SPARKLE_HELPERS;
  if (!h) {
    console.error("효과 공통 도구를 찾지 못해 화려한 효과를 등록하지 못했습니다.");
    return;
  }
  const u = root.SPARKLE_UTILS;
  const C = h.COLORS;
  const register = root.register_sparkle_plan;

  /**
   * 1. 폭죽: 문장 위 세 곳에서 시차를 두고 불꽃이 터졌다가 흩어집니다.
   */
  register("fireworks", function plan_fireworks(stage) {
    const box = h.box_of(stage);
    const shots = [
      { x: box.x + box.width * 0.2, y: box.y - 36, at: 120 },
      { x: box.x + box.width * 0.5, y: box.y - 64, at: 360 },
      { x: box.x + box.width * 0.8, y: box.y - 36, at: 600 },
    ];
    shots.forEach(function fire(shot) {
      h.burst_at(stage, shot.x, shot.y, 34, {
        born: shot.at,
        speed_min: 220,
        speed_max: 420,
        colors: [C.GOLD, C.CYAN, C.PINK, C.CORE],
      });
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 260),
      reveal_mode: "pop",
      camera_delay: 140,
      draw: function draw_fireworks(ctx, elapsed) {
        shots.forEach(function flash(shot) {
          const age = elapsed - shot.at;
          if (age < 0 || age > 300) {
            return;
          }
          const progress = age / 300;
          h.glow_at(ctx, shot.x, shot.y, 46 * u.ease_out_cubic(progress) + 8, C.WARM, 0.55 * (1 - progress));
        });
      },
    });
  });

  /**
   * 2. 색종이 폭풍: 많은 색종이가 위로 솟았다가 가볍게 떨어집니다.
   */
  register("confetti_storm", function plan_confetti_storm(stage) {
    const box = h.box_of(stage);
    const colors = [C.GOLD, C.PINK, C.CYAN, C.WHITE];
    h.add_particles(stage, 46, function make_piece(index) {
      return {
        kind: "confetti",
        x: box.x + u.random_between(0, box.width),
        y: box.y + u.random_between(-20, 10),
        vx: u.random_between(-170, 170),
        vy: u.random_between(-300, -150),
        angle: u.random_between(0, Math.PI * 2),
        spin: u.random_between(-6, 6),
        color: colors[index % colors.length],
        born: u.random_between(0, 260),
        life: u.random_between(1000, 1500),
        size: u.random_between(2.6, 4.4),
      };
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 200),
      reveal_mode: "pop",
      camera_delay: 120,
    });
  });

  /**
   * 3. 무지개 호: 문장 위로 네 색 무지개가 커지며 그려집니다.
   */
  register("rainbow_arc", function plan_rainbow_arc(stage) {
    const bands = [C.ROSE, C.AMBER, C.MOSS, C.SKY];
    const total_ms = 1350;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 220),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_rainbow_arc(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height + 40;
        const grow = u.ease_out_cubic(u.clamp(elapsed / 900, 0, 1));
        const fade = 1 - u.clamp((elapsed - 900) / (total_ms - 900), 0, 1);
        bands.forEach(function draw_band(color, index) {
          const radius = (box.width * 0.62 + 30 + index * 9) * grow;
          ctx.strokeStyle = u.rgba(color, 0.55 * fade);
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, Math.PI * 1.18, Math.PI * 1.82);
          ctx.stroke();
        });
      },
    });
  });

  /**
   * 4. 디스코 조명: 원을 따라 놓인 빛점들이 빠르게 번갈아 깜빡입니다.
   */
  register("disco_strobe", function plan_disco_strobe(stage) {
    const total_ms = 1100;
    const colors = [C.CORE, C.PINK, C.CYAN, C.GOLD];
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 180),
      reveal_mode: "pop",
      camera_delay: 120,
      draw: function draw_disco_strobe(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const rx = box.width * 0.55 + 20;
        const ry = box.height * 0.6 + 18;
        const fade = 1 - elapsed / total_ms;
        for (let index = 0; index < 8; index += 1) {
          const angle = (Math.PI * 2 * index) / 8 + elapsed / 500;
          // 점마다 깜빡이는 순서가 달라서 빛이 섞여 보입니다.
          const flash = Math.sin(elapsed / 55 + index * 1.7) > 0.35 ? 1 : 0.15;
          h.glow_at(ctx, cx + Math.cos(angle) * rx, cy + Math.sin(angle) * ry, 16, colors[index % colors.length], 0.6 * flash * fade);
        }
      },
    });
  });

  /**
   * 5. 혜성 꼬리: 긴 꼬리를 단 혜성 세 개가 비스듬히 지나갑니다.
   */
  register("comet_trail", function plan_comet_trail(stage) {
    const comets = [
      { start: 80, duration: 700, lane: 0.15 },
      { start: 280, duration: 760, lane: 0.55 },
      { start: 480, duration: 720, lane: 0.9 },
    ];
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_comet_trail(ctx, elapsed) {
        const box = h.box_of(stage);
        const dir = stage.is_rtl ? 1 : -1;
        comets.forEach(function draw_comet(comet) {
          const age = elapsed - comet.start;
          if (age < 0 || age > comet.duration) {
            return;
          }
          const progress = u.ease_out_cubic(age / comet.duration);
          const start_x = stage.is_rtl ? box.x - 60 : box.x + box.width + 60;
          const end_x = stage.is_rtl ? box.x + box.width + 60 : box.x - 60;
          const base_y = box.y + box.height * comet.lane;
          const point_at = function point_at(ratio) {
            return { x: start_x + (end_x - start_x) * ratio, y: base_y + 60 - 120 * ratio };
          };
          const head = point_at(progress);
          const tail = point_at(Math.max(0, progress - 0.18));
          const fade = Math.sin(Math.min(1, progress) * Math.PI);
          const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          grad.addColorStop(0, u.rgba(C.GOLD, 0));
          grad.addColorStop(1, u.rgba(C.CORE, 0.95 * fade));
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(tail.x, tail.y);
          ctx.lineTo(head.x, head.y);
          ctx.stroke();
          u.draw_sparkle(ctx, head.x, head.y, 5, fade);
          // 진행 방향 반대쪽으로 작은 빛가루를 흘립니다.
          h.dot_at(ctx, head.x + dir * 8, head.y - 4, 1.6, C.WARM, 0.6 * fade);
        });
      },
    });
  });

  /**
   * 6. 번개: 위에서 두 줄기 번개가 내리치고, 그때마다 문장이 번쩍입니다.
   */
  register("lightning_flash", function plan_lightning_flash(stage) {
    const bolts = [
      { at: 120, x_ratio: 0.3 },
      { at: 420, x_ratio: 0.72 },
    ];
    const bolt_ms = 200;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "pop",
      camera_delay: 120,
      draw: function draw_lightning_flash(ctx, elapsed) {
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        bolts.forEach(function draw_bolt(bolt) {
          const age = elapsed - bolt.at;
          if (age < 0 || age > bolt_ms) {
            return;
          }
          const fade = 1 - age / bolt_ms;
          const x0 = box.x + box.width * bolt.x_ratio;
          const top_y = box.y - 70;
          const bottom_y = box.y + box.height * 0.3;
          ctx.strokeStyle = u.rgba(C.CORE, 0.95 * fade);
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let step = 0; step <= 6; step += 1) {
            const ratio = step / 6;
            // 번개가 흔들리는 모양은 시간에 따라 좌우로 엇갈리게 만듭니다.
            const jitter = Math.sin(elapsed * 0.09 + step * 2.3) * 14 * (step % 2 === 0 ? 1 : -1);
            const x = x0 + jitter;
            const y = top_y + (bottom_y - top_y) * ratio;
            if (step === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
          h.glow_at(ctx, x0, bottom_y, 60, C.WARM, 0.35 * fade);
          h.glow_at(ctx, cx, cy, box.width * 0.6, C.CORE, 0.12 * fade);
        });
      },
    });
  });

  /**
   * 7. 별빛 고리: 문장 가운데에서 세 번 불꽃이 터지고, 그때마다 금빛 고리가 퍼집니다.
   */
  register("starburst_ring", function plan_starburst_ring(stage) {
    const box = h.box_of(stage);
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const bursts = [120, 360, 600];
    const ring_ms = 520;
    bursts.forEach(function fire(at) {
      h.burst_at(stage, cx, cy, 24, {
        born: at,
        speed_min: 160,
        speed_max: 300,
        colors: [C.GOLD, C.WARM, C.WHITE],
      });
    });
    return h.make_plan({
      reveal_times: h.center_times(stage.groups.length, 240, 120),
      reveal_mode: "bloom",
      camera_delay: 140,
      draw: function draw_starburst_ring(ctx, elapsed) {
        const current_box = h.box_of(stage);
        const ring_cx = current_box.x + current_box.width / 2;
        const ring_cy = current_box.y + current_box.height / 2;
        bursts.forEach(function draw_ring(at) {
          const age = elapsed - at;
          if (age < 0 || age > ring_ms) {
            return;
          }
          const progress = u.ease_out_cubic(age / ring_ms);
          h.ring_at(ctx, ring_cx, ring_cy, 20 + progress * current_box.width * 0.6, C.GOLD, 0.6 * (1 - age / ring_ms), 2);
        });
      },
    });
  });

  /**
   * 8. 유성 소나기: 여섯 개의 유성이 오른쪽 위에서 왼쪽 아래로 잇따라 떨어집니다.
   */
  register("meteor_shower", function plan_meteor_shower(stage) {
    const streaks = [];
    for (let index = 0; index < 6; index += 1) {
      streaks.push({ start: 60 + index * 110, duration: 620, lane: index / 5 });
    }
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 240),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_meteor_shower(ctx, elapsed) {
        const box = h.box_of(stage);
        const dir = stage.is_rtl ? 1 : -1;
        streaks.forEach(function draw_streak(streak) {
          const age = elapsed - streak.start;
          if (age < 0 || age > streak.duration) {
            return;
          }
          const progress = u.ease_out_cubic(age / streak.duration);
          const head_x = stage.is_rtl
            ? box.x - 40 + (box.width + 100) * progress
            : box.x + box.width + 40 - (box.width + 100) * progress;
          const head_y = box.y - 40 + (box.height + 80) * streak.lane + 60 * progress;
          const fade = Math.sin(progress * Math.PI);
          h.line_at(ctx, head_x - dir * 46, head_y - 22, head_x, head_y, C.CORE, 0.9 * fade, 2);
          h.dot_at(ctx, head_x, head_y, 2.2, C.WARM, fade);
        });
      },
    });
  });

  /**
   * 9. 프리즘 광선: 가운데에서 여러 색 광선이 방사형으로 뻗었다가 천천히 돕니다.
   */
  register("prism_rays", function plan_prism_rays(stage) {
    const ray_count = 14;
    const total_ms = 1300;
    const colors = [C.ROSE, C.AMBER, C.MOSS, C.SKY, C.LILAC];
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 200),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_prism_rays(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const grow = u.ease_out_cubic(u.clamp(elapsed / 500, 0, 1));
        const fade = 1 - u.clamp((elapsed - 500) / (total_ms - 500), 0, 1);
        const length = (box.width * 0.6 + 40) * grow;
        for (let index = 0; index < ray_count; index += 1) {
          const angle = (Math.PI * 2 * index) / ray_count + elapsed / 1200;
          h.line_at(
            ctx,
            cx + Math.cos(angle) * 30,
            cy + Math.sin(angle) * 30,
            cx + Math.cos(angle) * (30 + length),
            cy + Math.sin(angle) * (30 + length),
            colors[index % colors.length],
            0.5 * fade,
            1.6
          );
        }
      },
    });
  });

  /**
   * 10. 금가루 비: 금빛 조각들이 문장 위에서 쏟아지듯 떨어집니다.
   */
  register("gold_rain", function plan_gold_rain(stage) {
    h.drift_particles(stage, 34, {
      kind: "confetti",
      colors: [C.GOLD, C.AMBER, C.WARM],
      x_from: 0,
      x_to: 1,
      y_from: -0.25,
      y_to: -0.05,
      y_pad: 16,
      vx: [-25, 25],
      vy: [70, 130],
      life: [1000, 1500],
      size: [2.2, 3.6],
      born_max: 500,
      spin: 3,
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 220),
      reveal_mode: "glow",
      camera_delay: 120,
    });
  });

  /**
   * 11. 나선 은하: 두 팔을 가진 나선이 가운데에서 펼쳐지며 천천히 돕니다.
   */
  register("spiral_galaxy", function plan_spiral_galaxy(stage) {
    const total_ms = 1350;
    return h.make_plan({
      reveal_times: h.center_times(stage.groups.length, 260, 100),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_spiral_galaxy(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const max_radius = Math.max(box.width, box.height) * 0.62 + 20;
        const grow = u.ease_out_cubic(u.clamp(elapsed / 900, 0, 1));
        const fade = 1 - u.clamp((elapsed - 900) / (total_ms - 900), 0, 1);
        for (let arm = 0; arm < 2; arm += 1) {
          for (let step = 1; step <= 26; step += 1) {
            const ratio = step / 26;
            const radius = max_radius * ratio * grow;
            const angle = ratio * Math.PI * 3 + arm * Math.PI + elapsed / 600;
            h.dot_at(
              ctx,
              cx + Math.cos(angle) * radius,
              cy + Math.sin(angle) * radius * 0.55,
              1.5,
              arm === 0 ? C.CORE : C.LILAC,
              0.8 * fade
            );
          }
        }
      },
    });
  });

  /**
   * 12. 충격파: 번쩍이는 섬광 뒤로 두 겹의 빛 고리가 빠르게 퍼집니다.
   */
  register("shockwave", function plan_shockwave(stage) {
    const total_ms = 900;
    return h.make_plan({
      reveal_times: h.center_times(stage.groups.length, 300, 90),
      reveal_mode: "bloom",
      camera_delay: 160,
      draw: function draw_shockwave(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const flash = Math.max(0, 1 - elapsed / 220);
        h.glow_at(ctx, cx, cy, box.width * 0.7, C.CORE, 0.5 * flash);
        const progress = u.ease_out_cubic(elapsed / total_ms);
        const max_radius = box.width * 0.9 + 40;
        h.ring_at(ctx, cx, cy, 10 + max_radius * progress, C.CORE, 0.8 * (1 - progress), 8 * (1 - progress) + 1);
        const late = elapsed - 150;
        if (late > 0 && late < total_ms) {
          const late_progress = u.ease_out_cubic(late / total_ms);
          h.ring_at(ctx, cx, cy, 10 + max_radius * late_progress, C.GOLD, 0.5 * (1 - late / total_ms), 1.5);
        }
      },
    });
  });

  /**
   * 13. 만화경: 여섯 색 부채꼴이 천천히 돌며 문장을 감쌉니다.
   */
  register("kaleidoscope", function plan_kaleidoscope(stage) {
    const colors = [C.ROSE, C.LILAC, C.AMBER, C.SKY, C.MOSS, C.PINK];
    const total_ms = 1250;
    return h.make_plan({
      reveal_times: h.center_times(stage.groups.length, 220, 110),
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_kaleidoscope(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const radius = Math.max(box.width, box.height) * 0.7 + 30;
        const fade = Math.sin((elapsed / total_ms) * Math.PI);
        const turn = elapsed / 700;
        for (let index = 0; index < colors.length; index += 1) {
          const start_angle = (Math.PI * 2 * index) / colors.length + turn;
          ctx.fillStyle = u.rgba(colors[index], 0.14 * fade);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, radius, start_angle, start_angle + Math.PI / colors.length);
          ctx.closePath();
          ctx.fill();
        }
      },
    });
  });

  /**
   * 14. 불꽃 고리: 불씨 서른 개가 원을 그리며 빙글빙글 돕니다.
   */
  register("fire_ring", function plan_fire_ring(stage) {
    const box = h.box_of(stage);
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const radius_x = box.width * 0.55 + 20;
    const radius_y = box.height * 0.6 + 18;
    const count = 30;
    h.add_particles(stage, count, function make_ring_spark(index) {
      const angle = (Math.PI * 2 * index) / count;
      return {
        kind: "spark",
        x: cx + Math.cos(angle) * radius_x,
        y: cy + Math.sin(angle) * radius_y,
        vx: -Math.sin(angle) * 150,
        vy: Math.cos(angle) * 110,
        color: index % 2 === 0 ? C.EMBER : C.GOLD,
        born: 80,
        life: u.random_between(700, 1000),
        size: u.random_between(1.4, 2.4),
      };
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 260),
      reveal_mode: "pop",
      camera_delay: 140,
    });
  });

  /**
   * 15. 반짝이 연쇄: 단어가 나타날 때마다 그 자리에서 작은 불꽃이 연달아 터집니다.
   */
  register("sparkle_cascade", function plan_sparkle_cascade(stage) {
    const reveal_times = h.linear_times(stage.groups.length, 160);
    stage.groups.forEach(function cascade(group, index) {
      const box = stage.box(group);
      h.burst_at(stage, box.x + box.width / 2, box.y + box.height / 2, 12, {
        born: reveal_times[index],
        speed_min: 70,
        speed_max: 160,
        life_min: 320,
        life_max: 520,
        size_min: 1,
        size_max: 1.8,
        colors: [C.CORE, C.GOLD, C.WHITE],
      });
    });
    return h.make_plan({
      reveal_times: reveal_times,
      reveal_mode: "pop",
      camera_delay: 120,
    });
  });

  /**
   * 16. 플라스마: 세 색 빛 덩어리가 서로 다른 박자로 부풀었다 줄어듭니다.
   */
  register("plasma_pulse", function plan_plasma_pulse(stage) {
    const orbs = [
      { color: C.ROSE, angle: 0 },
      { color: C.LILAC, angle: 2.1 },
      { color: C.AMBER, angle: 4.2 },
    ];
    const total_ms = 1300;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 220),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_plasma_pulse(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const fade = Math.sin((elapsed / total_ms) * Math.PI);
        orbs.forEach(function draw_plasma(orb, index) {
          const pulse = 0.8 + 0.2 * Math.sin(elapsed / 230 + index * 1.7);
          const x = cx + Math.cos(orb.angle + elapsed / 900) * box.width * 0.22;
          const y = cy + Math.sin(orb.angle + elapsed / 900) * box.height * 0.3;
          h.glow_at(ctx, x, y, (box.width * 0.36 + 26) * pulse, orb.color, 0.3 * fade);
        });
      },
    });
  });

  /**
   * 17. 오로라 폭풍: 네 줄의 오로라 띠가 크게 출렁이며 문장 뒤를 지나갑니다.
   */
  register("aurora_storm", function plan_aurora_storm(stage) {
    const bands = [C.CYAN, C.VIOLET, C.GOLD, C.MOSS];
    const total_ms = 1400;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 200),
      reveal_mode: "mist",
      camera_delay: 140,
      draw: function draw_aurora_storm(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const fade = Math.sin((elapsed / total_ms) * Math.PI) * 0.3;
        ctx.lineCap = "round";
        bands.forEach(function draw_band(color, index) {
          const base_y = box.y - 24 + ((box.height + 48) * index) / (bands.length - 1);
          ctx.strokeStyle = u.rgba(color, fade);
          ctx.lineWidth = 12;
          ctx.beginPath();
          for (let step = 0; step <= 16; step += 1) {
            const x = box.x - 30 + ((box.width + 60) * step) / 16;
            const y = base_y + Math.sin(x / 70 + elapsed / 300 + index) * 20;
            if (step === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        });
        ctx.lineCap = "butt";
      },
    });
  });

  /**
   * 18. 이중 나선: 두 줄의 빛이 서로 엇갈리며 문장 가로지릅니다.
   */
  register("double_helix", function plan_double_helix(stage) {
    const total_ms = 1200;
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 200),
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_double_helix(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const cy = box.y + box.height / 2;
        const amplitude = box.height * 0.42 + 8;
        const fade = Math.sin((elapsed / total_ms) * Math.PI);
        for (let step = 0; step <= 40; step += 1) {
          const x = box.x - 16 + ((box.width + 32) * step) / 40;
          const wave = Math.sin(x / 36 + elapsed / 200);
          h.dot_at(ctx, x, cy + wave * amplitude, 1.6, C.CORE, 0.8 * fade);
          h.dot_at(ctx, x, cy - wave * amplitude, 1.6, C.GOLD, 0.8 * fade);
        }
      },
    });
  });

  /**
   * 19. 다이아 비: 문장 위 곳곳에서 다이아몬드처럼 반짝이는 점들이 번쩍입니다.
   */
  register("diamond_rain", function plan_diamond_rain(stage) {
    const box = h.box_of(stage);
    h.add_particles(stage, 36, function make_glint() {
      return {
        kind: "glint",
        x: box.x + u.random_between(0, box.width),
        y: box.y - 20 + u.random_between(0, box.height + 40),
        born: u.random_between(0, 1100),
        life: u.random_between(420, 700),
        size: u.random_between(2.5, 4.5),
      };
    });
    return h.make_plan({
      reveal_times: h.linear_times(stage.groups.length, 220),
      reveal_mode: "pop",
      camera_delay: 120,
    });
  });

  /**
   * 20. 노바 플레어: 가운데가 강하게 빛난 뒤 가로 세로 빛줄기가 길게 뻗습니다.
   */
  register("nova_flare", function plan_nova_flare(stage) {
    const total_ms = 900;
    return h.make_plan({
      reveal_times: h.center_times(stage.groups.length, 260, 100),
      reveal_mode: "pop",
      camera_delay: 140,
      draw: function draw_nova_flare(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const box = h.box_of(stage);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const progress = u.ease_out_cubic(elapsed / total_ms);
        const fade = 1 - progress;
        h.glow_at(ctx, cx, cy, (box.width * 0.8 + 40) * progress + 20, C.CORE, 0.45 * fade);
        const streak = box.width * 0.7 * progress;
        h.line_at(ctx, cx - streak, cy, cx + streak, cy, C.WARM, 0.6 * fade, 1.4);
        h.line_at(ctx, cx, cy - streak * 0.5, cx, cy + streak * 0.5, C.CORE, 0.5 * fade, 1.2);
      },
    });
  });
})();
