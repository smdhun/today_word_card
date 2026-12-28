/**
 * 스케치, 오로라, 타로, 인간관계 화면을 바꾸고, 고른 화면을 브라우저에 기억합니다.
 * 휴대폰에서는 손가락을 세로로 밀면 스케치, 읽을거리, 오로라, 타로 순으로 바뀝니다.
 * PC에서는 마우스휠로 스케치, 읽을거리, 오로라, 타로, 뮤직 순으로 넘어갑니다.
 * 타로(마지막 화면)에서 같은 방향(뮤직 버튼 쪽)으로 밀면 노래 목록이 열립니다.
 * 화면이 그려지기 전에 스케치로 정해야 다른 화면이 깜빡이지 않으므로 head에서 불러옵니다.
 */
(function init_design() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});

  /**
   * 타로, 오로라, 스케치, 인간관계 중 하나인지 확인합니다.
   */
  function is_known_design(design) {
    return (
      design === root.DESIGN_TAROT ||
      design === root.DESIGN_AURORA ||
      design === root.DESIGN_SKETCH ||
      design === root.DESIGN_RELATION
    );
  }

  /**
   * 고른 디자인을 저장합니다. 성공하면 true를 돌려줍니다.
   * 다음 실행의 첫 화면은 이 값과 상관없이 스케치입니다.
   */
  function save_design(design) {
    try {
      window.localStorage.setItem(root.DESIGN_STORAGE_KEY, design);
      return true;
    } catch (error) {
      console.error("디자인을 기억해 두지 못했습니다.", error);
      return false;
    }
  }

  /**
   * html 태그에 디자인을 적습니다. 색과 배치는 css가 이 값을 보고 바꿉니다.
   */
  function apply_design(design) {
    try {
      const safe_design = is_known_design(design) ? design : root.DESIGN_DEFAULT;
      document.documentElement.dataset.design = safe_design;
      mark_pressed_button(safe_design);
    } catch (error) {
      console.error("디자인을 적용하지 못했습니다.", error);
    }
  }

  /**
   * 지금 고른 디자인 버튼만 눌린 상태로 표시합니다.
   */
  function mark_pressed_button(design) {
    try {
      document.querySelectorAll("[data-design-button]").forEach(function mark_button(button) {
        const is_pressed = button.dataset.design === design;
        button.setAttribute("aria-pressed", is_pressed ? "true" : "false");
      });
    } catch (error) {
      console.error("디자인 버튼 표시를 바꾸지 못했습니다.", error);
    }
  }

  /**
   * 디자인은 바뀌었지만 기억하지 못했을 때 다음 행동을 알려 줍니다.
   */
  function show_save_notice() {
    try {
      const status_message = document.getElementById("status_message");
      if (status_message && root.MESSAGES) {
        status_message.textContent = root.MESSAGES.design_save_failed;
      }
    } catch (error) {
      console.error("디자인 안내를 보여주지 못했습니다.", error);
    }
  }

  /**
   * 화면 안내를 이미 치운 브라우저인지 확인합니다.
   * 서랍을 읽지 못하면 안내를 다시 보여 줍니다.
   */
  function has_seen_design_hint() {
    try {
      if (!window.localStorage || !root.DESIGN_HINT_KEY) {
        return false;
      }
      return window.localStorage.getItem(root.DESIGN_HINT_KEY) === "seen";
    } catch (error) {
      console.error("화면 안내 기록을 읽지 못했습니다.", error);
      return false;
    }
  }

  /**
   * 화면 안내를 본 것으로 기록합니다. 실패해도 카드 사용은 그대로 둡니다.
   */
  function remember_design_hint() {
    try {
      if (!window.localStorage || !root.DESIGN_HINT_KEY) {
        return false;
      }
      window.localStorage.setItem(root.DESIGN_HINT_KEY, "seen");
      return true;
    } catch (error) {
      console.error("화면 안내를 기억해 두지 못했습니다. 다음 방문 때 안내가 다시 나올 수 있습니다.", error);
      return false;
    }
  }

  /**
   * 화면 안내를 숨기고, 이 브라우저에서는 다시 나오지 않게 기록합니다.
   */
  function hide_design_hint() {
    try {
      const hint = document.getElementById("design_hint");
      if (!hint || hint.hidden) {
        return;
      }
      hint.hidden = true;
      hint.classList.remove("is_showing");
      remember_design_hint();
    } catch (error) {
      console.error("화면 안내를 닫지 못했습니다.", error);
    }
  }

  /**
   * 처음 방문이면 세 버튼 아래 안내를 보여 줍니다.
   */
  function show_design_hint() {
    try {
      const hint = document.getElementById("design_hint");
      if (!hint) {
        console.error("화면 안내 칸을 찾지 못했습니다.");
        return;
      }
      if (has_seen_design_hint()) {
        return;
      }
      hint.hidden = false;
      hint.classList.add("is_showing");
    } catch (error) {
      console.error("화면 안내를 보여주지 못했습니다.", error);
    }
  }

  /**
   * 닫기를 누르면 안내만 치웁니다. 고른 화면은 바꾸지 않습니다.
   */
  function on_close_design_hint(event) {
    try {
      event.preventDefault();
      hide_design_hint();
    } catch (error) {
      console.error("화면 안내를 닫지 못했습니다.", error);
    }
  }

  const SWIPE_MIN_Y = 70;
  const SWIPE_MAX_MS = 400;
  const SLIDE_FOLLOW_MAX = 140;
  let swipe_start_x = 0;
  let swipe_start_y = 0;
  let swipe_start_at = 0;
  let is_swipe_tracking = false;
  // 한 번의 밀기에서 위치 막대를 한 번만 알리기 위한 표시입니다.
  let has_told_swipe_rail = false;
  let has_paused_weave = false;
  let is_slide_playing = false;
  let slide_token = 0;
  let slide_preview = null;
  let preview_direction = 0;
  let preview_travel = 0;
  let cached_css_text = "";
  let has_left_opening_tarot = false;

  /**
   * 버튼과 밀기가 같은 길로 화면을 바꿉니다.
   * 이미 그 화면이어도 안내는 치웁니다.
   */
  function commit_design(next_design) {
    try {
      if (!is_known_design(next_design)) {
        console.error("알 수 없는 디자인입니다.", next_design);
        return;
      }
      // 스케치를 떠나면 고른 사진을 바로 잊습니다. 관찰자보다 먼저 풀어, 곧장 다시 들어와도 다른 사진이 나옵니다.
      if (next_design !== root.DESIGN_SKETCH && root.cancel_sketch_arrival) {
        root.cancel_sketch_arrival();
      }
      // 스케치로 들어오기 전에 사진을 정해 두어, 도착한 화면과 밀려 들어오는 화면이 같습니다.
      if (next_design === root.DESIGN_SKETCH && document.documentElement.dataset.design !== root.DESIGN_SKETCH && root.prepare_sketch_arrival) {
        root.prepare_sketch_arrival();
      }
      // 브라우저 화면 전환이 옛 화면을 찍어 새 크기로 늘리지 않게, 바꾸는 순간에 끊습니다.
      document.documentElement.classList.add("is_design_cut");
      hide_read_page();
      apply_design(next_design);
      if (!save_design(next_design)) {
        show_save_notice();
      }
      document.dispatchEvent(new CustomEvent("today_word_design_change"));
      hide_design_hint();
      window.requestAnimationFrame(function end_design_cut() {
        document.documentElement.classList.remove("is_design_cut");
      });
    } catch (error) {
      console.error("디자인을 바꾸지 못했습니다.", error);
    }
  }

  /**
   * 버튼을 누르면 그 디자인으로 바꾸고 선택을 기억합니다.
   */
  function on_pick_design(event) {
    const button = event.currentTarget;
    const next_design = button && button.dataset ? button.dataset.design : "";
    // 읽을거리 장에서 스케치 버튼을 누르면 글 장을 닫고 첫 화면으로 돌아갑니다.
    if (next_design === root.DESIGN_SKETCH && is_read_page_open()) {
      hide_read_page();
      window.scrollTo(0, 0);
      document.dispatchEvent(new CustomEvent("today_word_design_change"));
      hide_design_hint();
      return;
    }
    commit_design(next_design);
  }

  /**
   * 카메라나 음악 질문이 열려 있으면 밀기로 화면을 바꾸지 않습니다.
   */
  function is_overlay_open(element_id) {
    const element = document.getElementById(element_id);
    return Boolean(element && !element.hidden);
  }

  /**
   * 버튼, 입력, 음악 목록에서 시작한 터치는 화면 넘기기가 아닙니다.
   */
  function is_swipe_blocked(target) {
    try {
      if (is_overlay_open("camera_sheet") || is_overlay_open("music_offer")) {
        return true;
      }
      if (!target || typeof target.closest !== "function") {
        return false;
      }
      return Boolean(target.closest("button, a, input, textarea, select, label, #music_panel, #lang_panel"));
    } catch (error) {
      console.error("밀기 시작 위치를 확인하지 못했습니다.", error);
      return true;
    }
  }

  /**
   * 읽을거리 장이 지금 펼쳐져 있는지 확인합니다.
   */
  function is_read_page_open() {
    return document.documentElement.classList.contains("is_read_page");
  }

  /**
   * 지금 보고 있는 장입니다. 읽을거리는 스케치와 오로라 사이의 한 페이지입니다.
   */
  function current_page() {
    if (is_read_page_open()) {
      return root.PAGE_READ || "read";
    }
    return document.documentElement.dataset.design;
  }

  /**
   * 읽을거리 장을 펼칩니다. 스케치 앱은 숨기고 글만 한 페이지로 보여 줍니다.
   */
  function show_read_page() {
    try {
      if (document.documentElement.dataset.design !== root.DESIGN_SKETCH) {
        commit_design(root.DESIGN_SKETCH);
      }
      document.documentElement.classList.add("is_read_page");
      window.scrollTo(0, 0);
      document.dispatchEvent(new CustomEvent("today_word_design_change"));
      hide_design_hint();
    } catch (error) {
      console.error("읽을거리 장을 열지 못했습니다. 화면을 아래로 내려 글을 읽어 주세요.", error);
    }
  }

  /**
   * 읽을거리 장을 닫고, 스케치 첫 화면을 다시 쓸 수 있게 합니다.
   */
  function hide_read_page() {
    try {
      if (!is_read_page_open()) {
        return;
      }
      document.documentElement.classList.remove("is_read_page");
      window.scrollTo(0, 0);
    } catch (error) {
      console.error("읽을거리 장을 닫지 못했습니다.", error);
    }
  }

  /**
   * 고른 장으로 옮깁니다. 읽을거리는 디자인 버튼을 바꾸지 않고 한 페이지로 엽니다.
   */
  function go_to_page(next_page) {
    try {
      has_left_opening_tarot = true;
      if (next_page === (root.PAGE_READ || "read")) {
        show_read_page();
        return;
      }
      const was_read_page = is_read_page_open();
      hide_read_page();
      if (next_page && next_page !== document.documentElement.dataset.design) {
        commit_design(next_page);
        window.scrollTo(0, 0);
        return;
      }
      if (was_read_page) {
        document.dispatchEvent(new CustomEvent("today_word_design_change"));
      }
    } catch (error) {
      console.error("다음 장으로 옮기지 못했습니다. 위쪽 버튼을 눌러 주세요.", error);
    }
  }

  /**
   * 손가락 방향의 다음 장입니다. 위(-1)는 다음, 아래(1)는 이전입니다.
   * 순서는 스케치, 읽을거리, 오로라, 타로입니다. 끝에서는 빈 문자열입니다.
   */
  function design_beside(direction) {
    const page = current_page();
    const read_page = root.PAGE_READ || "read";
    if (direction < 0) {
      if (page === root.DESIGN_SKETCH) {
        return read_page;
      }
      if (page === read_page) {
        return root.DESIGN_AURORA;
      }
      if (page === root.DESIGN_AURORA) {
        return root.DESIGN_TAROT;
      }
      return "";
    }
    if (direction > 0) {
      if (page === root.DESIGN_TAROT) {
        return root.DESIGN_AURORA;
      }
      if (page === root.DESIGN_AURORA) {
        return read_page;
      }
      if (page === read_page) {
        return root.DESIGN_SKETCH;
      }
    }
    return "";
  }

  /**
   * 읽을거리 장이 그 방향으로 더 스크롤될 수 있으면 참입니다.
   * 글이 길면 먼저 읽고, 끝에 닿으면 옆 장으로 넘깁니다.
   */
  function can_read_page_scroll(delta_y) {
    try {
      if (!is_read_page_open()) {
        return false;
      }
      const scroll_y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const page_height = Math.max(
        document.documentElement.scrollHeight || 0,
        document.body.scrollHeight || 0
      );
      const max_scroll = Math.max(0, page_height - window.innerHeight);
      if (delta_y < 0) {
        return scroll_y < max_scroll - 8;
      }
      if (delta_y > 0) {
        return scroll_y > 8;
      }
      return false;
    } catch (error) {
      console.error("읽을거리 스크롤 위치를 확인하지 못했습니다.", error);
      return false;
    }
  }

  /**
   * 타로(마지막 화면)에서 다음 화면 쪽으로 미는 손인지 확인합니다.
   * 다음 화면으로 가는 손과 같이 위로 움직입니다.
   * 목록이 이미 열려 있으면 같은 손이 목록을 접습니다.
   */
  function is_sketch_music_swipe(delta_y) {
    return document.documentElement.dataset.design === root.DESIGN_TAROT && delta_y < 0;
  }

  /**
   * 손가락이 충분히 움직였을 때만 다음 화면 이름을 돌려줍니다.
   */
  function design_for_swipe(delta_y) {
    if (Math.abs(delta_y) < SWIPE_MIN_Y) {
      return "";
    }
    return design_beside(delta_y < 0 ? -1 : 1);
  }

  /**
   * 본문과 따라오는 화면을 위아래로 옮기는 값입니다.
   */
  function slide_transform(shift_y) {
    return "translate3d(0, " + Math.round(shift_y) + "px, 0)";
  }

  /**
   * 밀리는 본문입니다. 위쪽 버튼은 제자리에 둡니다.
   */
  function stage_element() {
    return document.querySelector("main.stage");
  }

  /**
   * 움직임 줄이기를 켠 브라우저인지 확인합니다.
   */
  function prefers_still_motion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (error) {
      console.error("움직임 설정을 확인하지 못했습니다.", error);
      return false;
    }
  }

  /**
   * 손가락이 연 자리만큼 화면을 옮깁니다.
   * 넘어갈 수 있으면 손가락과 같게 움직이고, 없으면 조금만 밀립니다.
   */
  function follow_shift(delta_y) {
    const can_leave = Boolean(design_beside(delta_y < 0 ? -1 : 1));
    if (!can_leave) {
      const rubbed = delta_y * 0.16;
      return Math.max(-24, Math.min(24, rubbed));
    }
    const travel = preview_travel || SLIDE_FOLLOW_MAX;
    if (delta_y < 0) {
      return Math.max(delta_y, -travel);
    }
    return Math.min(delta_y, travel);
  }

  /**
   * 본문을 세로로 옮깁니다. is_animated가 참이면 부드럽게 이동합니다.
   * 위쪽 막대는 본문 밖에 있어 같이 움직이지 않습니다.
   */
  function move_stage(shift_y, is_animated) {
    const stage = stage_element();
    if (!stage) {
      return null;
    }
    document.documentElement.classList.add("is_design_sliding");
    stage.classList.toggle("is_design_sliding", Boolean(is_animated));
    stage.style.transform = slide_transform(shift_y);
    move_aurora_sky(shift_y, is_animated);
    return stage;
  }

  /**
   * 오로라 밤하늘 층입니다. 없으면 null입니다.
   */
  function aurora_sky_element() {
    return document.getElementById("design_sky");
  }

  /**
   * 밤하늘은 본문과 같은 거리만 움직입니다.
   * 더 빨리 빼면 가장자리 빛이 카드보다 먼저 사라져 번쩍입니다.
   */
  function aurora_sky_shift(sky, stage_shift) {
    const scale = Number(sky.dataset.sky_scale);
    if (!scale) {
      return stage_shift;
    }
    return stage_shift * scale;
  }

  /**
   * 오로라에서 타로로 밀 때 밤하늘을 본문과 같이 옮깁니다.
   * 이미 만든 층은 화면이 바뀐 뒤에도 같은 방향으로 이어 갑니다.
   */
  function move_aurora_sky(stage_shift, is_animated, duration_ms, force_leave) {
    try {
      const root_el = document.documentElement;
      const is_leaving = Boolean(force_leave) || (root_el.dataset.design === root.DESIGN_AURORA && stage_shift < 0);
      let sky = aurora_sky_element();
      if (!sky && !is_leaving) {
        return;
      }
      if (!sky) {
        sky = document.createElement("div");
        sky.id = "design_sky";
        sky.className = "design_sky";
        sky.setAttribute("aria-hidden", "true");
        sky.dataset.sky_scale = "1";
        document.body.appendChild(sky);
        root_el.classList.add("is_slide_to_tarot");
      }
      sky.classList.toggle("is_design_sliding", Boolean(is_animated));
      if (duration_ms) {
        sky.style.transitionDuration = duration_ms + "ms";
      } else if (!is_animated) {
        sky.style.transitionDuration = "";
      }
      if (is_animated) {
        void sky.offsetWidth;
      }
      sky.style.transform = slide_transform(aurora_sky_shift(sky, stage_shift));
    } catch (error) {
      console.error("오로라 바탕을 함께 옮기지 못했습니다. 화면 버튼으로 바꿀 수 있습니다.", error);
    }
  }

  /**
   * 밀기가 끝나면 따라가던 밤하늘을 치웁니다.
   */
  function remove_aurora_sky() {
    const sky = aurora_sky_element();
    if (sky) {
      sky.remove();
    }
  }

  /**
   * 밀기 이동을 걷어 내고 본문을 제자리로 되돌립니다.
   */
  function release_stage() {
    const stage = stage_element();
    document.documentElement.classList.remove("is_design_sliding", "is_slide_to_tarot", "is_slide_to_aurora");
    document.documentElement.style.removeProperty("--slide_from");
    remove_preview();
    remove_aurora_sky();
    if (stage) {
      stage.classList.remove("is_design_sliding");
      stage.style.transitionDuration = "";
      stage.style.transition = "";
      stage.style.transform = "";
    }
    try {
      document.dispatchEvent(new CustomEvent("today_word_slide_settled"));
    } catch (error) {
      console.error("화면 넘김이 끝났다는 소식을 전하지 못했습니다.", error);
    }
    // 스케치에 도착하지 못한 밀기면, 다음에 들어올 때 사진을 다시 고릅니다.
    if (document.documentElement.dataset.design !== root.DESIGN_SKETCH && root.cancel_sketch_arrival) {
      root.cancel_sketch_arrival();
    }
  }

  /**
   * 화면을 바꾸지 않으면 밀었던 두 화면이 제자리로 돌아옵니다.
   */
  function spring_stage_back() {
    const stage = stage_element();
    const token = ++slide_token;
    if (!stage) {
      remove_preview();
      return;
    }
    is_slide_playing = true;
    document.documentElement.classList.add("is_design_sliding");
    stage.classList.add("is_design_sliding");
    if (slide_preview && preview_direction) {
      slide_preview.classList.add("is_design_sliding");
    }
    void stage.offsetWidth;
    stage.style.transform = slide_transform(0);
    move_aurora_sky(0, true);
    if (slide_preview && preview_direction) {
      slide_preview.style.transform = slide_transform(-preview_direction * preview_travel);
    }
    window.setTimeout(function clear_spring() {
      if (token !== slide_token) {
        return;
      }
      is_slide_playing = false;
      release_stage();
    }, 580);
  }

  /**
   * 본문에 걸려 있는 세로 이동 거리를 읽습니다.
   */
  function read_stage_shift(stage) {
    const matched = /translate3d\(\s*0(?:px)?\s*,\s*(-?\d+(?:\.\d+)?)px/.exec(stage.style.transform || "");
    return matched ? Number(matched[1]) : 0;
  }

  /**
   * 옆에 붙여 둔 다음 화면을 치웁니다.
   */
  function remove_preview() {
    if (slide_preview) {
      slide_preview.remove();
      slide_preview = null;
    }
    preview_direction = 0;
    preview_travel = 0;
  }

  /**
   * 같은 주소의 스타일을 한 번만 모아, 옆 화면을 같은 모습으로 그립니다.
   */
  function collect_css_text() {
    if (cached_css_text) {
      return cached_css_text;
    }
    const css_parts = [];
    Array.prototype.forEach.call(document.styleSheets, function copy_sheet(sheet) {
      try {
        Array.prototype.forEach.call(sheet.cssRules, function copy_rule(rule) {
          css_parts.push(rule.cssText);
        });
      } catch (error) {
        /* 다른 주소의 글꼴 파일은 규칙으로 복사되지 않습니다. */
      }
    });
    cached_css_text = css_parts.join("\n");
    return cached_css_text;
  }

  /**
   * 위 버튼을 뺀 화면 칸입니다. 위아래로 넘길 때 다음 화면이 이 칸을 채웁니다.
   */
  function full_page_bleed() {
    return sketch_bleed_rect();
  }

  /**
   * 스케치가 도착한 뒤의 사진 칸입니다. 위 버튼을 뺀 화면 전체라, 넘기는 동안 비율이 바뀌지 않습니다.
   */
  function sketch_bleed_rect() {
    try {
      const bar = document.querySelector(".top_bar");
      const bar_bottom = bar ? Math.max(0, Math.round(bar.getBoundingClientRect().bottom)) : 0;
      const width = Math.round(window.innerWidth) || 320;
      const height = Math.max(120, Math.round(window.innerHeight - bar_bottom));
      return { top: bar_bottom, left: 0, width: width, height: height };
    } catch (error) {
      console.error("스케치 화면 크기를 재지 못했습니다.", error);
      return null;
    }
  }

  /**
   * 빈 문서가 하얗게 그려지기 전에 붙인 화면을 숨겼다가, 사진이 최종 크기로 놓이면 보여 줍니다.
   */
  function reveal_ghost_frame(frame, design_name) {
    try {
      const ghost_document = frame.contentDocument;
      const sketch_image = ghost_document && ghost_document.getElementById("sketch_image");
      const show_frame = function show_frame() {
        window.requestAnimationFrame(function paint_frame() {
          if (frame.isConnected) {
            frame.style.visibility = "";
          }
        });
      };
      if (design_name === root.DESIGN_SKETCH && sketch_image && !sketch_image.complete) {
        sketch_image.addEventListener("load", show_frame, { once: true });
        sketch_image.addEventListener("error", show_frame, { once: true });
        return;
      }
      show_frame();
    } catch (error) {
      frame.style.visibility = "";
      console.error("넘기는 화면을 보여주지 못했습니다.", error);
    }
  }

  /**
   * 밀리는 방향의 다음 화면을 바로 옆에 붙여 둡니다.
   */
  function ensure_preview(direction) {
    if (slide_preview || !direction) {
      return;
    }
    const stage = stage_element();
    if (!stage) {
      return;
    }
    const next_design = design_beside(direction);
    if (!next_design || next_design === (root.PAGE_READ || "read") || is_read_page_open()) {
      return;
    }
    // 옆 화면을 복사하기 전에 스케치 사진을 정해, 밀리는 동안 다른 사진이 보이지 않게 합니다.
    if (next_design === root.DESIGN_SKETCH && root.prepare_sketch_arrival) {
      root.prepare_sketch_arrival();
    }
    const from_y = read_stage_shift(stage);
    const bleed = full_page_bleed();
    const rect = bleed || stage.getBoundingClientRect();
    preview_travel = Math.round(rect.height) || 480;
    preview_direction = direction;
    slide_preview = build_slide_ghost(stage, next_design, from_y, bleed);
    if (!slide_preview) {
      preview_direction = 0;
      preview_travel = 0;
      return;
    }
    slide_preview.style.transform = slide_transform(from_y - direction * preview_travel);
  }

  /**
   * 지금 화면과 다음 화면을 같은 거리로 옮깁니다.
   */
  function place_pair(shift_y, is_animated) {
    const stage = move_stage(shift_y, is_animated);
    if (!slide_preview || !preview_direction) {
      return stage;
    }
    slide_preview.classList.toggle("is_design_sliding", Boolean(is_animated));
    const preview_y = shift_y - preview_direction * preview_travel;
    slide_preview.style.transform = slide_transform(preview_y);
    return stage;
  }

  /**
   * 옆 화면의 빈 바탕색입니다. 사진이 뜨기 전에 다른 화면 색이 비치지 않게 합니다.
   */
  function ghost_background(design_name) {
    if (design_name === root.DESIGN_AURORA) {
      return "#0f131d";
    }
    if (design_name === root.DESIGN_SKETCH) {
      return "#101418";
    }
    return "#16130a";
  }

  /**
   * 고른 디자인의 화면을 다른 문서에 붙여, 위아래에서 함께 밀리게 합니다.
   */
  function build_slide_ghost(stage, design_name, from_y, bleed_rect) {
    try {
      const is_sketch = design_name === root.DESIGN_SKETCH;
      const rect = bleed_rect
        || (is_sketch ? (sketch_bleed_rect() || stage.getBoundingClientRect()) : stage.getBoundingClientRect());
      const frame = document.createElement("iframe");
      const css_parts = [collect_css_text()];
      frame.className = "stage_ghost_frame";
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      frame.style.visibility = "hidden";
      frame.style.top = (rect.top - from_y) + "px";
      frame.style.left = rect.left + "px";
      frame.style.width = rect.width + "px";
      frame.style.height = rect.height + "px";
      frame.style.background = ghost_background(design_name);
      frame.style.transform = slide_transform(from_y);
      document.body.appendChild(frame);
      const font_links = [];
      document.querySelectorAll("link[rel='stylesheet']").forEach(function copy_font(link) {
        if (link.href && link.href.indexOf("fonts.googleapis.com") !== -1) {
          font_links.push("<link rel=\"stylesheet\" href=\"" + link.href + "\">");
        }
      });
      const ghost_document = frame.contentDocument;
      if (!ghost_document) {
        frame.remove();
        return null;
      }
      const sketch_lock = is_sketch
        ? "html,body{height:100%;background:#101418;}" +
          ".stage{height:100%!important;padding:0!important;gap:0!important;}" +
          ".sketch_stage,.sketch_frame{height:100%!important;flex:1 1 auto!important;}" +
          ".sketch_image{transition:none!important;}"
        : "";
      ghost_document.open();
      ghost_document.write(
        "<!DOCTYPE html><html data-design=\"" + design_name + "\"><head>" +
        font_links.join("") +
        "<style>" + css_parts.join("\n") +
        "html,body{margin:0;height:100%;overflow:hidden;background:" + ghost_background(design_name) + ";}" +
        ".stage{width:100%!important;max-width:none!important;margin:0!important;transform:none!important;}" +
        sketch_lock +
        "</style></head><body>" + stage.outerHTML + "</body></html>"
      );
      ghost_document.close();
      reveal_ghost_frame(frame, design_name);
      return frame;
    } catch (error) {
      console.error("넘기는 화면을 붙이지 못했습니다. 새 화면만 들입니다.", error);
      return null;
    }
  }

  /**
   * 손가락으로 밀어 오로라에 도착했을 때만 음악 질문에 알립니다.
   * 버튼으로 바꾼 경우에는 알리지 않습니다.
   */
  function notify_aurora_swipe(next_design) {
    try {
      if (next_design !== root.DESIGN_AURORA) {
        return;
      }
      document.dispatchEvent(new CustomEvent("today_word_aurora_swipe"));
    } catch (error) {
      console.error("오로라로 넘긴 소식을 전하지 못했습니다.", error);
    }
  }

  /**
   * 화면이 실제로 넘어가기 시작하면 위치 표시가 같은 시간에 채워지도록 알립니다.
   * direction이 -1이면 위로 다음 화면, 1이면 아래로 이전 화면입니다.
   */
  function notify_slide_start(next_design, direction, duration_ms) {
    try {
      document.dispatchEvent(new CustomEvent("today_word_slide_start", {
        detail: {
          next_design: next_design,
          direction: direction,
          duration_ms: duration_ms
        }
      }));
    } catch (error) {
      console.error("화면이 넘어가기 시작했다는 소식을 전하지 못했습니다.", error);
    }
  }

  /**
   * 옛 화면과 새 화면을 나란히 두고 같은 속도로 밀어서 이어 줍니다.
   */
  function play_joined_slide(next_design, delta_y, duration_scale) {
    const stage = stage_element();
    const token = ++slide_token;
    is_slide_playing = true;
    const join_ms = duration_scale === 2 ? 1200 : 600;
    const from_y = read_stage_shift(stage);
    const direction = delta_y < 0 ? -1 : 1;
    const current_design = document.documentElement.dataset.design || "";
    const is_aurora_to_tarot = current_design === root.DESIGN_AURORA && next_design === root.DESIGN_TAROT;
    const bleed = sketch_bleed_rect();
    const height = (bleed && bleed.height) || Math.round(stage.getBoundingClientRect().height) || 480;
    const travel = is_aurora_to_tarot ? height : height + 24;
    const ghost = build_slide_ghost(stage, current_design, from_y, bleed);
    const stage_start = from_y - direction * travel;
    if (current_design === root.DESIGN_AURORA && next_design === root.DESIGN_TAROT) {
      move_aurora_sky(from_y, false, 0, true);
    }
    document.documentElement.classList.add("is_design_sliding");
    stage.classList.remove("is_design_sliding");
    stage.style.transform = slide_transform(stage_start);
    // 화면이 바뀌기 직전에 알려, 위치 막대가 이 넘김 시간과 같게 채워지게 합니다.
    notify_slide_start(next_design, direction, join_ms);
    commit_design(next_design);
    window.requestAnimationFrame(function start_join() {
      if (token !== slide_token) {
        if (ghost) {
          ghost.remove();
        }
        remove_aurora_sky();
        return;
      }
      if (ghost) {
        ghost.classList.add("is_design_sliding");
        ghost.style.transitionDuration = join_ms + "ms";
        ghost.style.transform = slide_transform(from_y - stage_start);
      }
      move_aurora_sky(from_y - stage_start, true, join_ms, true);
      stage.classList.add("is_design_sliding");
      stage.style.transitionDuration = join_ms + "ms";
      stage.style.transform = slide_transform(0);
      window.setTimeout(function clear_join() {
        if (token !== slide_token) {
          return;
        }
        if (ghost) {
          ghost.remove();
        }
        is_slide_playing = false;
        release_stage();
        notify_aurora_swipe(next_design);
      }, join_ms + 40);
    });
  }

  /**
   * 손가락을 뗀 자리에서 옆 화면이 가운데로 들어올 때까지 이어 밀립니다.
   */
  function play_design_slide(next_design, delta_y, duration_scale) {
    has_left_opening_tarot = true;
    const stage = stage_element();
    const pace = duration_scale === 2 ? 2 : 1;
    if (!stage || prefers_still_motion()) {
      release_stage();
      commit_design(next_design);
      notify_aurora_swipe(next_design);
      return;
    }
    if (!slide_preview) {
      play_joined_slide(next_design, delta_y, pace);
      return;
    }
    const token = ++slide_token;
    is_slide_playing = true;
    const direction = delta_y < 0 ? -1 : 1;
    const travel = preview_travel || Math.round(stage.getBoundingClientRect().height) || 480;
    const from_y = read_stage_shift(stage);
    const end_shift = direction * travel;
    const distance = Math.abs(end_shift - from_y);
    const duration_ms = Math.max(180, Math.min(540, Math.round(distance / travel * 540))) * pace;
    if (distance < 2) {
      stage.classList.remove("is_design_sliding");
      settle_slide(next_design, token);
      return;
    }
    stage.style.transitionDuration = duration_ms + "ms";
    slide_preview.style.transitionDuration = duration_ms + "ms";
    stage.classList.add("is_design_sliding");
    slide_preview.classList.add("is_design_sliding");
    void stage.offsetWidth;
    // 손가락을 뗀 뒤 화면이 가운데로 들어오는 동안 위치 막대도 같이 채웁니다.
    notify_slide_start(next_design, direction, duration_ms);
    stage.style.transform = slide_transform(end_shift);
    slide_preview.style.transform = slide_transform(end_shift - direction * travel);
    move_aurora_sky(end_shift, true, duration_ms);
    window.setTimeout(function finish_settle() {
      if (token !== slide_token) {
        return;
      }
      settle_slide(next_design, token);
    }, duration_ms + 40);
  }

  /**
   * 밀기가 끝난 뒤 새 화면을 확정합니다.
   * 스케치는 실제 사진이 같은 크기로 그려진 다음에 옆 화면을 치워, 비율이 달라지거나 빈 화면이 번쩍이지 않습니다.
   */
  function settle_slide(next_design, token) {
    const stage = stage_element();
    if (stage) {
      stage.style.transition = "none";
    }
    if (slide_preview) {
      slide_preview.style.transition = "none";
    }
    commit_design(next_design);
    if (stage) {
      stage.style.transform = "";
    }
    const hold_sketch = next_design === root.DESIGN_SKETCH && slide_preview;
    if (!hold_sketch) {
      is_slide_playing = false;
      release_stage();
      notify_aurora_swipe(next_design);
      return;
    }
    window.requestAnimationFrame(function paint_sketch() {
      window.requestAnimationFrame(function drop_sketch_preview() {
        if (token !== slide_token) {
          return;
        }
        is_slide_playing = false;
        release_stage();
        notify_aurora_swipe(next_design);
      });
    });
  }

  /**
   * 손가락이 닿은 자리를 기억합니다. 손가락이 둘 이상이면 넘기지 않습니다.
   */
  function on_swipe_start(event) {
    try {
      if (is_slide_playing || !event.touches || event.touches.length !== 1) {
        is_swipe_tracking = false;
        return;
      }
      if (is_swipe_blocked(event.target)) {
        is_swipe_tracking = false;
        return;
      }
      const touch = event.touches[0];
      swipe_start_x = touch.clientX;
      swipe_start_y = touch.clientY;
      swipe_start_at = Date.now();
      is_swipe_tracking = true;
      has_told_swipe_rail = false;
      has_paused_weave = false;
      has_left_opening_tarot = true;
    } catch (error) {
      is_swipe_tracking = false;
      console.error("화면 밀기를 시작하지 못했습니다.", error);
    }
  }

  /**
   * 세로로 밀면 본문이 손가락과 같이 움직이고, 밀려 난 자리에 다음 화면이 보입니다.
   * 가로가 더 크면 화면 넘기기가 아니므로 그대로 둡니다.
   */
  function on_swipe_move(event) {
    try {
      if (!is_swipe_tracking || !event.touches || event.touches.length !== 1) {
        return;
      }
      const touch = event.touches[0];
      const delta_x = touch.clientX - swipe_start_x;
      const delta_y = touch.clientY - swipe_start_y;
      if (Math.abs(delta_y) <= 12 || Math.abs(delta_y) <= Math.abs(delta_x)) {
        return;
      }
      // 읽을거리 장이 아직 스크롤될 수 있으면 글만 움직이고, 화면은 넘기지 않습니다.
      if (can_read_page_scroll(delta_y)) {
        is_swipe_tracking = false;
        return;
      }
      event.preventDefault();
      // 빈곳을 먼저 누르지 않고 바로 밀어도 위치 막대가 보이게 알립니다.
      if (!has_told_swipe_rail) {
        has_told_swipe_rail = true;
        document.dispatchEvent(new CustomEvent("today_word_swipe_rail"));
      }
      if (!has_paused_weave && document.documentElement.dataset.design === root.DESIGN_TAROT) {
        // 카드를 누르기만 한 터치에서는 문양을 지우지 않습니다. 지웠다 다시 그리면 카드가 번쩍입니다.
        has_paused_weave = true;
        document.dispatchEvent(new CustomEvent("today_word_pause_tarot_weave"));
      }
      if (is_sketch_music_swipe(delta_y)) {
        return;
      }
      const direction = delta_y < 0 ? -1 : 1;
      const next_page = design_beside(direction);
      // 읽을거리 장은 옆 화면 복사 없이, 스케치 본문만 손가락을 따라가게 합니다.
      if (next_page === (root.PAGE_READ || "read") || is_read_page_open()) {
        if (!is_read_page_open()) {
          move_stage(follow_shift(delta_y), false);
        }
        return;
      }
      if (next_page) {
        ensure_preview(direction);
      }
      place_pair(follow_shift(delta_y), false);
    } catch (error) {
      console.error("화면 밀기를 따라가지 못했습니다.", error);
    }
  }

  /**
   * 손을 뗐을 때, 빠르게 밀었거나 화면을 충분히 밀었으면 옆 화면으로 이어 넘깁니다.
   */
  function on_swipe_end(event) {
    try {
      if (!is_swipe_tracking) {
        return;
      }
      is_swipe_tracking = false;
      const touch = event.changedTouches && event.changedTouches[0];
      if (!touch) {
        spring_stage_back();
        return;
      }
      const delta_x = touch.clientX - swipe_start_x;
      const delta_y = touch.clientY - swipe_start_y;
      const elapsed_ms = Date.now() - swipe_start_at;
      const stage = stage_element();
      const shift_y = stage ? read_stage_shift(stage) : 0;
      const travel = preview_travel || SLIDE_FOLLOW_MAX;
      const is_vertical = Math.abs(delta_y) > Math.abs(delta_x);
      if (is_vertical && is_sketch_music_swipe(delta_y) && Math.abs(delta_y) >= SWIPE_MIN_Y) {
        release_stage();
        document.dispatchEvent(new CustomEvent("today_word_open_music_list"));
        return;
      }
      const is_flung = elapsed_ms <= SWIPE_MAX_MS && Math.abs(delta_y) >= SWIPE_MIN_Y;
      const is_pushed = Math.abs(shift_y) >= Math.max(SWIPE_MIN_Y, travel * 0.33);
      const next_design = design_for_swipe(delta_y);
      const is_read_turn = next_design === (root.PAGE_READ || "read") || current_page() === (root.PAGE_READ || "read");
      if (!is_vertical || !next_design || (!is_flung && !is_pushed && !(is_read_turn && Math.abs(delta_y) >= SWIPE_MIN_Y))) {
        // 카드를 톡 누른 터치는 화면을 밀지 않습니다. 되돌리는 동작을 넣으면 카드가 번쩍입니다.
        if (Math.abs(shift_y) < 2 && !slide_preview) {
          is_slide_playing = false;
          release_stage();
          return;
        }
        spring_stage_back();
        return;
      }
      // 읽을거리 장은 스케치·오로라와 같이 한 페이지로 넘깁니다.
      if (is_read_turn) {
        release_stage();
        notify_slide_start(next_design, delta_y < 0 ? -1 : 1, 360);
        go_to_page(next_design);
        document.dispatchEvent(new CustomEvent("today_word_slide_settled"));
        return;
      }
      play_design_slide(next_design, delta_y);
    } catch (error) {
      is_swipe_tracking = false;
      is_slide_playing = false;
      release_stage();
      console.error("화면을 밀어서 바꾸지 못했습니다. 위쪽 버튼을 눌러 주세요.", error);
    }
  }

  /**
   * 터치가 끊기면 진행 중인 밀기를 버리고 본문을 되돌립니다.
   */
  function on_swipe_cancel() {
    if (!is_swipe_tracking) {
      return;
    }
    is_swipe_tracking = false;
    spring_stage_back();
  }

  /**
   * 카드 고르기가 시작되면 1초 뒤 자동 넘김은 하지 않습니다.
   */
  document.addEventListener("today_word_hold_opening", function on_hold_opening() {
    has_left_opening_tarot = true;
  });

  /**
   * 첫 스케치 화면이 보인 뒤 음악 질문을 엽니다. 다른 화면으로 넘기지 않습니다.
   */
  function open_starting_aurora() {
    try {
      if (has_left_opening_tarot || is_slide_playing) {
        return;
      }
      if (document.documentElement.dataset.design !== root.DESIGN_SKETCH) {
        return;
      }
      if (is_overlay_open("music_offer") || is_overlay_open("camera_sheet")) {
        return;
      }
      // 기존 음악 질문 연결(today_word_aurora_swipe)을 그대로 씁니다.
      document.dispatchEvent(new CustomEvent("today_word_aurora_swipe"));
    } catch (error) {
      console.error("첫 스케치 화면에서 음악 질문을 열지 못했습니다. Music 버튼으로 음악을 고를 수 있습니다.", error);
    }
  }

  /**
   * 휴대폰 터치로 오로라와 타로를 넘깁니다. 마우스는 버튼을 그대로 씁니다.
   */
  function bind_design_swipe() {
    const listen_options = { passive: false };
    document.addEventListener("touchstart", on_swipe_start, listen_options);
    document.addEventListener("touchmove", on_swipe_move, listen_options);
    document.addEventListener("touchend", on_swipe_end);
    document.addEventListener("touchcancel", on_swipe_cancel);
  }

  const WHEEL_EDGE_PX = 12;
  const WHEEL_STEP_DELTA = 48;
  const WHEEL_STEP_WAIT_MS = 560;
  let last_wheel_step_at = 0;
  let wheel_delta_sum = 0;
  let last_wheel_going_down = false;
  let has_bound_pc_wheel = false;

  /**
   * 지금 페이지가 얼마나 내려가 있는지 읽습니다.
   */
  function current_scroll_y() {
    return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
  }

  /**
   * 페이지를 끝까지 내렸을 때의 스크롤 값입니다.
   */
  function max_scroll_y() {
    const page_height = Math.max(
      document.documentElement.scrollHeight || 0,
      document.body.scrollHeight || 0
    );
    return Math.max(0, page_height - window.innerHeight);
  }

  /**
   * 휠 한 칸의 거리를 픽셀로 맞춥니다. 줄 단위, 화면 단위 휠도 같습니다.
   */
  function wheel_distance_y(event) {
    let distance = event.deltaY || 0;
    if (event.deltaMode === 1) {
      distance = distance * 16;
    } else if (event.deltaMode === 2) {
      distance = distance * window.innerHeight;
    }
    return distance;
  }

  /**
   * 음악 목록이 펼쳐져 있는지 확인합니다.
   * 닫히는 동안에는 목록 표시가 남아 있어도, 버튼 상태로 이미 닫힌 것으로 봅니다.
   */
  function is_music_list_open() {
    try {
      const toggle = document.getElementById("music_toggle");
      if (toggle) {
        return toggle.getAttribute("aria-expanded") === "true";
      }
      return document.documentElement.classList.contains("is_music_list_open");
    } catch (error) {
      console.error("음악 목록이 열려 있는지 확인하지 못했습니다.", error);
      return false;
    }
  }

  /**
   * 안내 창, 카메라, 언어 목록이 열려 있으면 휠로 화면을 넘기지 않습니다.
   */
  function is_wheel_nav_blocked(target) {
    try {
      if (document.documentElement.classList.contains("is_legal_overlay_open")) {
        return true;
      }
      if (is_overlay_open("camera_sheet") || is_overlay_open("music_offer")) {
        return true;
      }
      if (document.documentElement.classList.contains("is_language_list_open")) {
        return true;
      }
      if (!target || typeof target.closest !== "function") {
        return false;
      }
      // 음악 목록 위에서는 목록만 움직입니다. 목록을 닫는 일은 바깥 휠에서만 합니다.
      if (is_music_list_open() && target.closest("#music_panel")) {
        return true;
      }
      return Boolean(target.closest("#lang_panel"));
    } catch (error) {
      console.error("마우스휠을 막아도 되는지 확인하지 못했습니다.", error);
      return true;
    }
  }

  /**
   * 휠로 옆 장을 보여 줍니다. 읽을거리도 스케치·오로라와 같은 한 페이지입니다.
   */
  function show_design_from_wheel(next_design) {
    try {
      go_to_page(next_design);
      window.scrollTo(0, 0);
    } catch (error) {
      console.error("마우스휠로 화면을 바꾸지 못했습니다. 위쪽 버튼을 눌러 주세요.", error);
    }
  }

  /**
   * 음악 목록을 열거나 닫습니다. 이미 원하는 상태면 그대로 둡니다.
   */
  function set_music_list_from_wheel(should_open) {
    try {
      if (is_music_list_open() === should_open) {
        return;
      }
      document.dispatchEvent(new CustomEvent("today_word_open_music_list"));
    } catch (error) {
      console.error("마우스휠로 음악 목록을 바꾸지 못했습니다. Music 버튼을 눌러 주세요.", error);
    }
  }

  /**
   * 휠을 한 번 더 굴려도 화면이 두 장 넘어가지 않게, 잠시 다음 넘김을 쉽니다.
   */
  function can_take_wheel_step() {
    const now = Date.now();
    if (now - last_wheel_step_at < WHEEL_STEP_WAIT_MS) {
      return false;
    }
    last_wheel_step_at = now;
    wheel_delta_sum = 0;
    return true;
  }

  /**
   * 가장자리에서 휠이 충분히 모였을 때만 다음 장으로 넘깁니다.
   */
  function has_enough_wheel_delta(distance) {
    const is_going_down = distance > 0;
    if (is_going_down !== last_wheel_going_down) {
      wheel_delta_sum = 0;
      last_wheel_going_down = is_going_down;
    }
    wheel_delta_sum += distance;
    return Math.abs(wheel_delta_sum) >= WHEEL_STEP_DELTA;
  }

  /**
   * 지금 화면에서 휠을 아래로 굴렸을 때 다음 장을 보여 줍니다.
   * 순서는 스케치, 읽을거리, 오로라, 타로, 뮤직입니다.
   */
  function step_wheel_forward() {
    const current_design = document.documentElement.dataset.design;
    if (is_music_list_open()) {
      return;
    }
    if (is_read_page_open()) {
      show_design_from_wheel(root.DESIGN_AURORA);
      return;
    }
    if (current_design === root.DESIGN_SKETCH) {
      show_design_from_wheel(root.PAGE_READ || "read");
      return;
    }
    if (current_design === root.DESIGN_AURORA) {
      show_design_from_wheel(root.DESIGN_TAROT);
      return;
    }
    if (current_design === root.DESIGN_TAROT) {
      set_music_list_from_wheel(true);
    }
  }

  /**
   * 지금 화면에서 휠을 위로 굴렸을 때 이전 장을 보여 줍니다.
   */
  function step_wheel_back() {
    const current_design = document.documentElement.dataset.design;
    if (is_music_list_open()) {
      set_music_list_from_wheel(false);
      return;
    }
    if (current_design === root.DESIGN_TAROT) {
      show_design_from_wheel(root.DESIGN_AURORA);
      return;
    }
    if (current_design === root.DESIGN_AURORA) {
      show_design_from_wheel(root.PAGE_READ || "read");
      return;
    }
    if (is_read_page_open()) {
      show_design_from_wheel(root.DESIGN_SKETCH);
    }
  }

  /**
   * PC 마우스휠로 화면을 순서대로 넘깁니다.
   * 글이나 긴 화면은 먼저 위아래로 읽고, 끝에 닿으면 다음 장이 나타납니다.
   */
  function on_pc_wheel(event) {
    try {
      if (!event || event.ctrlKey) {
        return;
      }
      if (Math.abs(event.deltaX || 0) > Math.abs(event.deltaY || 0)) {
        return;
      }
      if (is_wheel_nav_blocked(event.target)) {
        return;
      }
      const distance = wheel_distance_y(event);
      if (!distance) {
        return;
      }
      const is_going_down = distance > 0;
      const scroll_y = current_scroll_y();
      const is_at_top = scroll_y <= WHEEL_EDGE_PX;
      const is_at_bottom = scroll_y >= max_scroll_y() - WHEEL_EDGE_PX;
      const current_design = document.documentElement.dataset.design;

      // 음악 목록이 열려 있으면 아래로는 목록을 두고, 위로는 목록을 접습니다.
      if (is_music_list_open()) {
        if (!is_going_down) {
          if (event.cancelable) {
            event.preventDefault();
          }
          if (has_enough_wheel_delta(distance) && can_take_wheel_step()) {
            step_wheel_back();
          }
        }
        return;
      }

      // 스케치 첫 장에서 아래로 굴리면, 읽을거리 한 페이지가 바로 나타나게 합니다.
      if (current_design === root.DESIGN_SKETCH && !is_read_page_open() && is_going_down) {
        if (event.cancelable) {
          event.preventDefault();
        }
        if (has_enough_wheel_delta(distance) && can_take_wheel_step()) {
          step_wheel_forward();
        }
        return;
      }

      const can_scroll_further = is_going_down ? !is_at_bottom : !is_at_top;
      if (can_scroll_further) {
        wheel_delta_sum = 0;
        return;
      }

      if (event.cancelable) {
        event.preventDefault();
      }
      if (!has_enough_wheel_delta(distance) || !can_take_wheel_step()) {
        return;
      }
      if (is_going_down) {
        step_wheel_forward();
      } else {
        step_wheel_back();
      }
    } catch (error) {
      console.error("마우스휠로 화면을 넘기지 못했습니다. 위쪽 버튼을 눌러 주세요.", error);
    }
  }

  /**
   * 바깥 액자 여백에서 넘어온 휠도 같은 순서로 처리합니다.
   */
  function on_outer_wheel_message(event) {
    try {
      if (!event || event.origin !== window.location.origin) {
        return;
      }
      const data = event.data;
      if (!data || data.today_word_wheel !== true) {
        return;
      }
      on_pc_wheel({
        deltaY: data.deltaY,
        deltaX: data.deltaX || 0,
        deltaMode: data.deltaMode || 0,
        ctrlKey: false,
        cancelable: false,
        target: document.body,
        preventDefault: function skip_prevent() {}
      });
    } catch (error) {
      console.error("바깥 화면의 마우스휠을 받지 못했습니다.", error);
    }
  }

  /**
   * PC 마우스휠과 바깥 액자에서 넘어온 휠을 연결합니다.
   * 같은 연결을 두 번 달면 한 번 굴려도 화면이 두 장 넘어가므로 한 번만 붙입니다.
   */
  function bind_pc_wheel() {
    if (has_bound_pc_wheel) {
      return;
    }
    has_bound_pc_wheel = true;
    window.addEventListener("wheel", on_pc_wheel, { capture: true, passive: false });
    window.addEventListener("message", on_outer_wheel_message);
  }

  /**
   * 위쪽 띠의 타로, 오로라 버튼에 클릭 동작을 연결합니다.
   */
  function bind_design_buttons() {
    try {
      const buttons = document.querySelectorAll("[data-design-button]");
      if (!buttons.length) {
        console.error("디자인 버튼을 찾지 못했습니다.");
        return;
      }
      buttons.forEach(function attach(button) {
        button.addEventListener("click", on_pick_design);
      });
      const close_button = document.getElementById("design_hint_close");
      if (!close_button) {
        console.error("화면 안내의 닫기 버튼을 찾지 못했습니다.");
      } else {
        close_button.addEventListener("click", on_close_design_hint);
      }
      const current_design = document.documentElement.dataset.design;
      mark_pressed_button(is_known_design(current_design) ? current_design : root.DESIGN_DEFAULT);
      show_design_hint();
      bind_design_swipe();
      bind_pc_wheel();
      window.setTimeout(open_starting_aurora, 400);
    } catch (error) {
      console.error("디자인 버튼을 연결하지 못했습니다.", error);
    }
  }

  /**
   * 디자인을 먼저 정하고, 버튼은 화면이 준비된 뒤에 연결합니다.
   */
  function start_design() {
    try {
      if (!root.DESIGN_STORAGE_KEY) {
        console.error("디자인 설정값을 불러오지 못했습니다.");
        return;
      }

      // 실행할 때마다 스케치로 시작합니다. 다른 화면은 먼저 보이지 않습니다.
      hide_read_page();
      apply_design(root.DESIGN_SKETCH);

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bind_design_buttons);
      } else {
        bind_design_buttons();
      }
    } catch (error) {
      console.error("디자인을 시작하지 못했습니다.", error);
    }
  }

  start_design();
})();
