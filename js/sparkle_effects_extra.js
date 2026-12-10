/**
 * 추가 별빛 문장 연출 20가지입니다.
 * js/sparkle_text.js가 제공하는 도구(SPARKLE_UTILS)와 등록 함수(register_sparkle_plan)를 써서
 * 우주·천체(5), 빛·기하학(5), 자연·계절(5), 감성·축하(5) 효과를 등록합니다.
 */
(function init_sparkle_effects_extra() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});
  if (typeof root.register_sparkle_plan !== "function" || !root.SPARKLE_UTILS) {
    console.error("기본 별빛 엔진을 찾지 못해 추가 효과를 등록하지 못했습니다.");
    return;
  }

  const u = root.SPARKLE_UTILS;
  const C = u.COLORS;

  /**
   * 단어 수에 맞춰 순차 등장 시각 배열을 만듭니다.
   */
  function make_linear_times(count, lead_ms) {
    const stagger = u.stagger_for(count, u.SENTENCE_SPREAD_MS, u.GROUP_STAGGER_MIN_MS, u.GROUP_STAGGER_MAX_MS);
    const times = [];
    for (let index = 0; index < count; index += 1) {
      times.push(lead_ms + index * stagger);
    }
    return times;
  }

  /**
   * 가운데 단어부터 바깥쪽으로 퍼지는 등장 시각 배열을 만듭니다.
   */
  function make_center_times(count, lead_ms, step_ms) {
    const mid = (count - 1) / 2;
    const times = [];
    for (let index = 0; index < count; index += 1) {
      times.push(lead_ms + Math.abs(index - mid) * step_ms);
    }
    return times;
  }

  // ==================== 1. 우주·천체 계열 (5개) ====================

  /**
   * 1. 일식 고리: 어두운 원 테두리에 얇은 금빛 링이 둘러지며 문장이 서서히 드러납니다.
   */
  root.register_sparkle_plan("eclipse", function plan_eclipse(stage) {
    const reveal_times = make_center_times(stage.groups.length, 220, 120);
    const total_ms = 1300;
    return {
      reveal_times: reveal_times,
      reveal_mode: "bloom",
      camera_delay: 140,
      draw: function draw_eclipse(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const progress = elapsed / total_ms;
        const fade = Math.sin(progress * Math.PI);
        const box = stage.box(stage.camera);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const radius = Math.max(box.width, box.height) * 0.48 + 14;
        ctx.strokeStyle = u.rgba(C.GOLD, 0.7 * fade);
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * u.ease_out_cubic(progress));
        ctx.stroke();
        const tip_angle = -Math.PI / 2 + Math.PI * 2 * u.ease_out_cubic(progress);
        u.draw_sparkle(ctx, cx + Math.cos(tip_angle) * radius, cy + Math.sin(tip_angle) * radius, 5, fade);
      },
    };
  });

  /**
   * 2. 성운 소용돌이: 보라·청록 빛구름이 문장 중앙을 감싸며 천천히 회전하다 흩어집니다.
   */
  root.register_sparkle_plan("nebula_swirl", function plan_nebula_swirl(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 200);
    const total_ms = 1350;
    return {
      reveal_times: reveal_times,
      reveal_mode: "mist",
      camera_delay: 140,
      draw: function draw_nebula_swirl(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const progress = elapsed / total_ms;
        const fade = Math.sin(progress * Math.PI) * 0.4;
        const box = stage.box(stage.camera);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const colors = [C.VIOLET, C.CYAN, C.PINK];
        for (let index = 0; index < 3; index += 1) {
          const angle = progress * Math.PI * 1.8 + (Math.PI * 2 * index) / 3;
          const dist = 18 + progress * 34;
          const gx = cx + Math.cos(angle) * dist;
          const gy = cy + Math.sin(angle) * (dist * 0.6);
          const radius = Math.max(box.width, box.height) * 0.42 + 24;
          const grad = ctx.createRadialGradient(gx, gy, 2, gx, gy, radius);
          grad.addColorStop(0, u.rgba(colors[index], fade));
          grad.addColorStop(1, u.rgba(colors[index], 0));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(gx, gy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      },
    };
  });

  /**
   * 3. 행성 궤도: 작은 빛점 3개가 타원 궤도를 그리며 돌고, 지나간 자리에 단어가 켜집니다.
   */
  root.register_sparkle_plan("orbit_stars", function plan_orbit_stars(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 180);
    const total_ms = 1350;
    return {
      reveal_times: reveal_times,
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_orbit_stars(ctx, elapsed) {
        if (elapsed > total_ms) {
          return;
        }
        const progress = elapsed / total_ms;
        const fade = Math.sin(progress * Math.PI);
        const box = stage.box(stage.camera);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const rx = box.width * 0.56 + 18;
        const ry = box.height * 0.55 + 16;
        ctx.strokeStyle = u.rgba(C.WARM, 0.22 * fade);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, -0.12, 0, Math.PI * 2);
        ctx.stroke();
        for (let index = 0; index < 3; index += 1) {
          const angle = progress * Math.PI * 2.4 + (Math.PI * 2 * index) / 3;
          const x = cx + Math.cos(angle) * rx;
          const y = cy + Math.sin(angle) * ry;
          u.draw_sparkle(ctx, x, y, 4.5, fade);
        }
      },
    };
  });

  /**
   * 4. 초신성: 중앙의 작은 점이 잠시 응축됐다가 부드럽게 퍼지며 문장이 밝아집니다.
   */
  root.register_sparkle_plan("supernova", function plan_supernova(stage) {
    const charge_ms = 340;
    const reveal_times = make_center_times(stage.groups.length, charge_ms + 80, 110);
    let is_exploded = false;
    return {
      reveal_times: reveal_times,
      reveal_mode: "pop",
      camera_delay: charge_ms,
      draw: function draw_supernova(ctx, elapsed) {
        const box = stage.box(stage.camera);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        if (elapsed < charge_ms) {
          const progress = elapsed / charge_ms;
          u.draw_sparkle(ctx, cx, cy, 3 + progress * 9, 0.6 + progress * 0.4);
          return;
        }
        if (!is_exploded) {
          is_exploded = true;
          for (let index = 0; index < 28; index += 1) {
            const angle = (Math.PI * 2 * index) / 28 + u.random_between(-0.1, 0.1);
            const speed = u.random_between(140, 290);
            stage.particles.push({
              kind: "spark", x: cx, y: cy,
              vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
              color: index % 2 === 0 ? C.WARM : C.CYAN,
              born: charge_ms, life: u.random_between(420, 720), size: u.random_between(1.2, 2.2),
            });
          }
        }
        const age = elapsed - charge_ms;
        if (age < 460) {
          const progress = age / 460;
          const radius = Math.max(4, (box.width * 0.6 + 30) * u.ease_out_cubic(progress));
          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
          grad.addColorStop(0, u.rgba(C.CORE, 0.7 * (1 - progress)));
          grad.addColorStop(0.5, u.rgba(C.WARM, 0.3 * (1 - progress)));
          grad.addColorStop(1, u.rgba(C.GOLD, 0));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      },
    };
  });

  /**
   * 5. 은하수 띠: 미세한 별가루가 대각선 은하수 띠를 이루며 흐르고 글자가 나타납니다.
   */
  root.register_sparkle_plan("milky_way", function plan_milky_way(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 200);
    const box = stage.box(stage.camera);
    const dir = stage.is_rtl ? -1 : 1;
    const colors = [C.CORE, C.CYAN, C.VIOLET, C.WARM];
    for (let index = 0; index < 40; index += 1) {
      const ratio = index / 40;
      const sx = stage.is_rtl ? box.x + box.width + 20 - box.width * ratio * 0.4 : box.x - 20 + box.width * ratio * 0.4;
      const sy = box.y + box.height * ratio + u.random_between(-22, 22);
      stage.particles.push({
        kind: "spark", x: sx, y: sy,
        vx: dir * u.random_between(110, 210), vy: u.random_between(-35, 15),
        color: colors[index % colors.length],
        born: u.random_between(0, 520), life: u.random_between(650, 1050), size: u.random_between(0.8, 1.8),
      });
    }
    return {
      reveal_times: reveal_times,
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_milky_way() {},
    };
  });

  // ==================== 2. 빛·기하학 계열 (5개) ====================

  /**
   * 6. 다이아몬드 섬광: 십자(+) 모양의 맑은 빛줄기가 단어마다 톡톡 반짝이며 켜집니다.
   */
  root.register_sparkle_plan("diamond_glint", function plan_diamond_glint(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 160);
    const glint_ms = 440;
    return {
      reveal_times: reveal_times,
      reveal_mode: "pop",
      camera_delay: 120,
      draw: function draw_diamond_glint(ctx, elapsed) {
        stage.groups.forEach(function draw_cross(group, index) {
          const age = elapsed - reveal_times[index];
          if (age < 0 || age > glint_ms) {
            return;
          }
          const pulse = Math.sin((age / glint_ms) * Math.PI);
          const box = stage.box(group);
          const cx = box.x + box.width / 2;
          const cy = box.y + box.height / 2;
          const len = 18 + pulse * 18;
          ctx.strokeStyle = u.rgba(C.CORE, 0.85 * pulse);
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(cx - len, cy);
          ctx.lineTo(cx + len, cy);
          ctx.moveTo(cx, cy - len * 0.7);
          ctx.lineTo(cx, cy + len * 0.7);
          ctx.stroke();
          u.draw_sparkle(ctx, cx, cy, 5 * pulse, pulse);
        });
      },
    };
  });

  /**
   * 7. 수평 스캔: 얇은 가로 빛선이 위에서 아래로 훑고 내려가며 문장이 선명해집니다.
   */
  root.register_sparkle_plan("laser_scan", function plan_laser_scan(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 180);
    const scan_ms = 1050;
    return {
      reveal_times: reveal_times,
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_laser_scan(ctx, elapsed) {
        if (elapsed > scan_ms) {
          return;
        }
        const progress = u.ease_in_out(elapsed / scan_ms);
        const fade = Math.sin((elapsed / scan_ms) * Math.PI);
        const box = stage.box(stage.camera);
        const y = box.y - 16 + (box.height + 32) * progress;
        const grad = ctx.createLinearGradient(box.x - 20, y, box.x + box.width + 20, y);
        grad.addColorStop(0, u.rgba(C.CYAN, 0));
        grad.addColorStop(0.5, u.rgba(C.CORE, 0.9 * fade));
        grad.addColorStop(1, u.rgba(C.CYAN, 0));
        ctx.fillStyle = grad;
        ctx.fillRect(box.x - 20, y - 1, box.width + 40, 2);
      },
    };
  });

  /**
   * 8. 렌즈 플레어: 동그란 빛망울들이 대각선으로 나란히 스쳐 지나갑니다.
   */
  root.register_sparkle_plan("lens_flare", function plan_lens_flare(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 180);
    const flare_ms = 1150;
    return {
      reveal_times: reveal_times,
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_lens_flare(ctx, elapsed) {
        if (elapsed > flare_ms) {
          return;
        }
        const progress = u.ease_in_out(elapsed / flare_ms);
        const fade = Math.sin((elapsed / flare_ms) * Math.PI);
        const box = stage.box(stage.camera);
        const cx = box.x + box.width * (stage.is_rtl ? 1 - progress : progress);
        const cy = box.y + box.height * 0.5;
        const circles = [
          { offset: -48, r: 16, color: C.CYAN, a: 0.25 },
          { offset: -18, r: 9, color: C.PINK, a: 0.35 },
          { offset: 0, r: 22, color: C.CORE, a: 0.42 },
          { offset: 26, r: 12, color: C.GOLD, a: 0.32 },
        ];
        circles.forEach(function draw_circle(item) {
          const x = cx + item.offset;
          const y = cy + item.offset * 0.25;
          const grad = ctx.createRadialGradient(x, y, 0, x, y, item.r);
          grad.addColorStop(0, u.rgba(item.color, item.a * fade));
          grad.addColorStop(1, u.rgba(item.color, 0));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, item.r, 0, Math.PI * 2);
          ctx.fill();
        });
      },
    };
  });

  /**
   * 9. 금빛 액자: 문장 둘레를 따라 얇은 금빛 테두리가 그려진 뒤 안쪽 문장이 켜집니다.
   */
  root.register_sparkle_plan("golden_frame", function plan_golden_frame(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 240);
    const frame_ms = 1250;
    return {
      reveal_times: reveal_times,
      reveal_mode: "bloom",
      camera_delay: 160,
      draw: function draw_golden_frame(ctx, elapsed) {
        if (elapsed > frame_ms) {
          return;
        }
        const progress = u.ease_out_cubic(u.clamp(elapsed / 800, 0, 1));
        const fade = elapsed < 800 ? 0.8 : 0.8 * (1 - (elapsed - 800) / (frame_ms - 800));
        const box = stage.box(stage.camera);
        const pad = 14;
        const left = box.x - pad;
        const top = box.y - pad;
        const w = box.width + pad * 2;
        const h = box.height + pad * 2;
        ctx.strokeStyle = u.rgba(C.GOLD, fade);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(left, top);
        ctx.lineTo(left + w * progress, top);
        ctx.moveTo(left + w, top + h);
        ctx.lineTo(left + w * (1 - progress), top + h);
        ctx.stroke();
        u.draw_sparkle(ctx, left + w * progress, top, 3.6, fade);
        u.draw_sparkle(ctx, left + w * (1 - progress), top + h, 3.6, fade);
      },
    };
  });

  /**
   * 10. 대칭 파동: 위와 아래에서 빛 파동이 동시에 중앙으로 모여들며 문장을 완성합니다.
   */
  root.register_sparkle_plan("mirror_wave", function plan_mirror_wave(stage) {
    const reveal_times = make_center_times(stage.groups.length, 200, 115);
    const wave_ms = 1050;
    return {
      reveal_times: reveal_times,
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_mirror_wave(ctx, elapsed) {
        if (elapsed > wave_ms) {
          return;
        }
        const progress = u.ease_out_cubic(elapsed / wave_ms);
        const fade = Math.sin((elapsed / wave_ms) * Math.PI) * 0.75;
        const box = stage.box(stage.camera);
        const cy = box.y + box.height / 2;
        const gap = (box.height / 2 + 44) * (1 - progress);
        [-1, 1].forEach(function draw_bar(side) {
          const y = cy + side * gap;
          const grad = ctx.createLinearGradient(box.x, y, box.x + box.width, y);
          grad.addColorStop(0, u.rgba(C.GOLD, 0));
          grad.addColorStop(0.5, u.rgba(C.WARM, fade));
          grad.addColorStop(1, u.rgba(C.GOLD, 0));
          ctx.fillStyle = grad;
          ctx.fillRect(box.x, y - 1.2, box.width, 2.4);
        });
      },
    };
  });

  // ==================== 3. 자연·계절 계열 (5개) ====================

  /**
   * 11. 민들레 홀씨: 하얀 홀씨 같은 가벼운 빛점들이 바람에 흩날려 올라가며 문장이 드러납니다.
   */
  root.register_sparkle_plan("dandelion", function plan_dandelion(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 200);
    const box = stage.box(stage.camera);
    const dir = stage.is_rtl ? -1 : 1;
    for (let index = 0; index < 26; index += 1) {
      stage.particles.push({
        kind: "petal",
        x: box.x + u.random_between(0, box.width),
        y: box.y + box.height + u.random_between(-10, 30),
        vx: dir * u.random_between(24, 68),
        vy: u.random_between(-72, -32),
        angle: u.random_between(0, Math.PI * 2),
        spin: u.random_between(-1.2, 1.2),
        phase: u.random_between(0, Math.PI * 2),
        color: C.WHITE,
        born: u.random_between(0, 560),
        life: u.random_between(900, 1400),
        size: u.random_between(1.8, 3.0),
      });
    }
    return {
      reveal_times: reveal_times,
      reveal_mode: "mist",
      camera_delay: 140,
      draw: function draw_dandelion() {},
    };
  });

  /**
   * 12. 아침 햇살: 왼쪽 위에서 따뜻한 햇살 줄기 3개가 비스듬히 내려오며 글자를 비춥니다.
   */
  root.register_sparkle_plan("sunbeam", function plan_sunbeam(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 200);
    const beam_ms = 1350;
    return {
      reveal_times: reveal_times,
      reveal_mode: "bloom",
      camera_delay: 140,
      draw: function draw_sunbeam(ctx, elapsed) {
        if (elapsed > beam_ms) {
          return;
        }
        const fade = Math.sin((elapsed / beam_ms) * Math.PI) * 0.28;
        const box = stage.box(stage.camera);
        [-0.25, 0.05, 0.35].forEach(function draw_ray(offset) {
          const sx = box.x + box.width * (0.2 + offset);
          const sy = box.y - 68;
          const ex = sx + 70;
          const ey = box.y + box.height + 34;
          const grad = ctx.createLinearGradient(sx, sy, ex, ey);
          grad.addColorStop(0, u.rgba(C.CORE, fade));
          grad.addColorStop(0.6, u.rgba(C.WARM, fade * 0.5));
          grad.addColorStop(1, u.rgba(C.GOLD, 0));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(sx - 10, sy);
          ctx.lineTo(sx + 10, sy);
          ctx.lineTo(ex + 26, ey);
          ctx.lineTo(ex - 26, ey);
          ctx.closePath();
          ctx.fill();
        });
      },
    };
  });

  /**
   * 13. 이슬 방울: 맑은 빛방울이 위에서 톡 떨어져 작은 동심원을 만들며 단어가 나타납니다.
   */
  root.register_sparkle_plan("dew_drop", function plan_dew_drop(stage) {
    const drop_ms = 340;
    const reveal_times = make_linear_times(stage.groups.length, 140 + drop_ms);
    return {
      reveal_times: reveal_times,
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_dew_drop(ctx, elapsed) {
        stage.groups.forEach(function draw_one_drop(group, index) {
          const land_at = reveal_times[index];
          const box = stage.box(group);
          const cx = box.x + box.width / 2;
          const cy = box.y + box.height / 2;
          if (elapsed >= land_at - drop_ms && elapsed < land_at) {
            const progress = (elapsed - (land_at - drop_ms)) / drop_ms;
            const y = cy - 68 * (1 - progress * progress);
            u.draw_dot(ctx, cx, y, 2.2, 0.85, C.CYAN);
            return;
          }
          const age = elapsed - land_at;
          if (age >= 0 && age < 460) {
            const progress = u.ease_out_cubic(age / 460);
            ctx.strokeStyle = u.rgba(C.CYAN, 0.55 * (1 - age / 460));
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(cx, cy, 4 + progress * 24, 0, Math.PI * 2);
            ctx.stroke();
          }
        });
      },
    };
  });

  /**
   * 14. 금빛 낙엽: 따뜻한 주황·금빛 잎사귀 입자들이 S자로 흔들리며 내려옵니다.
   */
  root.register_sparkle_plan("autumn_leaf", function plan_autumn_leaf(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 200);
    const box = stage.box(stage.camera);
    const colors = [C.EMBER, C.GOLD, C.WARM];
    for (let index = 0; index < 22; index += 1) {
      stage.particles.push({
        kind: "petal",
        x: box.x + u.random_between(-12, box.width + 12),
        y: box.y - u.random_between(18, 64),
        vx: u.random_between(-18, 18),
        vy: u.random_between(52, 92),
        angle: u.random_between(0, Math.PI * 2),
        spin: u.random_between(-2.2, 2.2),
        phase: u.random_between(0, Math.PI * 2),
        color: colors[index % colors.length],
        born: u.random_between(0, 560),
        life: u.random_between(950, 1450),
        size: u.random_between(3.0, 4.6),
      });
    }
    return {
      reveal_times: reveal_times,
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_autumn_leaf() {},
    };
  });

  /**
   * 15. 바다 윤슬: 수면에 햇빛이 반사되듯 청록·흰빛 작은 반짝이들이 문장 위에 일렁입니다.
   */
  root.register_sparkle_plan("ocean_foam", function plan_ocean_foam(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 180);
    const foam_ms = 1250;
    return {
      reveal_times: reveal_times,
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_ocean_foam(ctx, elapsed) {
        if (elapsed > foam_ms) {
          return;
        }
        const box = stage.box(stage.camera);
        if (Math.random() < 0.65) {
          stage.particles.push({
            kind: "glint",
            x: box.x + u.random_between(0, box.width),
            y: box.y + u.random_between(0, box.height),
            born: elapsed,
            life: u.random_between(320, 620),
            size: u.random_between(2.2, 4.2),
          });
        }
      },
    };
  });

  // ==================== 4. 감성·축하 계열 (5개) ====================

  /**
   * 16. 풍등 오름: 따뜻한 주황빛 작은 등불들이 아래에서 천천히 떠오르며 문장이 밝아집니다.
   */
  root.register_sparkle_plan("lantern_rise", function plan_lantern_rise(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 220);
    const box = stage.box(stage.camera);
    for (let index = 0; index < 14; index += 1) {
      stage.particles.push({
        kind: "spark",
        x: box.x + u.random_between(-10, box.width + 10),
        y: box.y + box.height + u.random_between(16, 62),
        vx: u.random_between(-12, 12),
        vy: u.random_between(-86, -48),
        color: index % 2 === 0 ? C.EMBER : C.WARM,
        born: u.random_between(0, 520),
        life: u.random_between(950, 1400),
        size: u.random_between(2.6, 4.0),
      });
    }
    return {
      reveal_times: reveal_times,
      reveal_mode: "bloom",
      camera_delay: 160,
      draw: function draw_lantern_rise() {},
    };
  });

  /**
   * 17. 샴페인 기포: 아래에서 자잘한 금빛 기포들이 톡톡 올라오며 단어가 가볍게 떠오릅니다.
   */
  root.register_sparkle_plan("champagne_fizz", function plan_champagne_fizz(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 160);
    const box = stage.box(stage.camera);
    for (let index = 0; index < 36; index += 1) {
      stage.particles.push({
        kind: "spark",
        x: box.x + u.random_between(0, box.width),
        y: box.y + box.height + u.random_between(6, 42),
        vx: u.random_between(-10, 10),
        vy: u.random_between(-160, -90),
        color: C.GOLD,
        born: u.random_between(0, 620),
        life: u.random_between(520, 920),
        size: u.random_between(1.0, 2.0),
      });
    }
    return {
      reveal_times: reveal_times,
      reveal_mode: "pop",
      camera_delay: 120,
      draw: function draw_champagne_fizz() {},
    };
  });

  /**
   * 18. 빛 리본: 부드러운 곡선 빛줄기가 리본처럼 문장을 감싸고 지나갑니다.
   */
  root.register_sparkle_plan("ribbon_silk", function plan_ribbon_silk(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 180);
    const ribbon_ms = 1150;
    return {
      reveal_times: reveal_times,
      reveal_mode: "glow",
      camera_delay: 120,
      draw: function draw_ribbon_silk(ctx, elapsed) {
        if (elapsed > ribbon_ms) {
          return;
        }
        const progress = elapsed / ribbon_ms;
        const fade = Math.sin(progress * Math.PI);
        const box = stage.box(stage.camera);
        const head_x = stage.is_rtl
          ? box.x + box.width + 20 - (box.width + 40) * progress
          : box.x - 20 + (box.width + 40) * progress;
        const cy = box.y + box.height / 2;
        ctx.strokeStyle = u.rgba(C.PINK, 0.65 * fade);
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let step = 0; step <= 24; step += 1) {
          const ratio = step / 24;
          const x = head_x + (stage.is_rtl ? 1 : -1) * ratio * 90;
          const y = cy + Math.sin(ratio * Math.PI * 2 + progress * 8) * (box.height * 0.34);
          if (step === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
        u.draw_sparkle(ctx, head_x, cy + Math.sin(progress * 8) * (box.height * 0.34), 4.5, fade);
      },
    };
  });

  /**
   * 19. 촛불 온기: 촛불처럼 따뜻한 빛이 은은하게 일렁이며 문장이 또렷해집니다.
   */
  root.register_sparkle_plan("candle_flicker", function plan_candle_flicker(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 180);
    const flicker_ms = 1300;
    return {
      reveal_times: reveal_times,
      reveal_mode: "bloom",
      camera_delay: 140,
      draw: function draw_candle_flicker(ctx, elapsed) {
        if (elapsed > flicker_ms) {
          return;
        }
        const fade = Math.sin((elapsed / flicker_ms) * Math.PI);
        const wave = 0.78 + 0.22 * Math.sin(elapsed / 65) * Math.cos(elapsed / 110);
        const box = stage.box(stage.camera);
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height * 0.55;
        const radius = Math.max(box.width, box.height) * 0.56 + 24;
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius);
        grad.addColorStop(0, u.rgba(C.EMBER, 0.34 * fade * wave));
        grad.addColorStop(0.5, u.rgba(C.WARM, 0.2 * fade * wave));
        grad.addColorStop(1, u.rgba(C.GOLD, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      },
    };
  });

  /**
   * 20. 종소리 울림: 위쪽 중앙에서 맑은 빛 파동이 종소리처럼 아래로 퍼지며 글자가 나타납니다.
   */
  root.register_sparkle_plan("bell_chime", function plan_bell_chime(stage) {
    const reveal_times = make_linear_times(stage.groups.length, 200);
    const rings = [40, 280, 520];
    const ring_ms = 820;
    return {
      reveal_times: reveal_times,
      reveal_mode: "glow",
      camera_delay: 140,
      draw: function draw_bell_chime(ctx, elapsed) {
        const box = stage.box(stage.camera);
        const cx = box.x + box.width / 2;
        const top_y = box.y - 26;
        const max_r = box.height + 64;
        rings.forEach(function draw_arc(start) {
          const age = elapsed - start;
          if (age < 0 || age > ring_ms) {
            return;
          }
          const progress = u.ease_out_cubic(age / ring_ms);
          const fade = (1 - age / ring_ms) * 0.7;
          ctx.strokeStyle = u.rgba(C.CORE, fade);
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cx, top_y, 8 + max_r * progress, Math.PI * 0.15, Math.PI * 0.85);
          ctx.stroke();
        });
      },
    };
  });
})();
