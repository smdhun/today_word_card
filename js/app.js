/**
 * 입력 화면과 결과 카드를 연결합니다.
 * 버튼을 누르면 검사, 문장 선택, 화면 표시, 저장이 차례로 일어납니다.
 */
(function init_app() {
  const root = window.TodayWordCard || {};

  const els = {};
  let current_card = null;
  let startup_tarot_vignette = null;
  let is_startup_tarot_active = true;
  // 그림을 요청할 때마다 1씩 올립니다. 늦게 도착한 예전 그림을 걸러내는 번호표입니다.
  let vignette_request_no = 0;
  // 아직 화면에 안 걸린 그림 주소입니다. 넘기는 동안 이전 그림에서 다시 세지 않게 합니다.
  let pending_vignette_src = "";
  // 오로라 등장을 다시 누르면 이전 움직임을 멈추는 번호입니다.
  let aurora_motion_no = 0;
  let aurora_hold_timer = 0;
  // 타로 사진이 가득 찬 모습을 0.5초 유지한 뒤 전체를 보여주는 타이머입니다.
  let tarot_reveal_timer = 0;
  // 사진을 빨리 넘기면 이전 확대 계산을 무시하는 번호입니다.
  let tarot_reveal_no = 0;
  // 음악 선택 뒤에 캐릭터가 기분마다 바뀌는 동안만 참입니다.
  let is_intro_running = false;
  // 음악 재생 여부를 한 번 고른 뒤에만 자동 변경을 켭니다.
  let has_music_choice = false;
  // 기분, 문장, 얼굴 찾기를 누르면 이번 오로라 화면의 자동 변경만 멈춥니다.
  // 타로나 스케치에서 오로라로 돌아오면 처음 실행처럼 다시 시작합니다.
  let has_user_stopped_intro = false;
  // 직전에 보던 화면입니다. 다른 화면에서 오로라로 들어왔는지 구분합니다.
  let last_design = root.DESIGN_SKETCH || "sketch";
  let intro_timer = 0;
  // 한 바퀴에 여섯 기분을 한 번씩 담습니다. 비면 다시 섞습니다.
  let intro_queue = [];
  // 기분별로 이미 보여 준 캐릭터 파일입니다. 같은 얼굴이 다시 나오지 않게 합니다.
  const shown_intro_files = {};
  const last_intro_file = {};
  const INTRO_MOOD_IDS = ["joy", "calm", "excited", "anxious", "tired", "sad"];
  // 얼굴이 나타난 뒤 다음 기분으로 넘어가기까지 기다립니다.
  const INTRO_STEP_MS = 1600;
  // 한 문장 모드에서 맺음말 영역 아래와 화면 아래 사이에 남길 여백입니다.
  const SINGLE_SCREEN_BOTTOM_GAP = 16;
  // 한 문장 모드가 마지막으로 도착한 스크롤 위치입니다. 칸을 바꿀 때 같은 화면 기준으로 다시 맞춥니다.
  let single_layout_scroll_top = null;

  /**
   * id로 요소를 찾고, 없으면 기록만 남깁니다.
   */
  function require_element(id) {
    const element = document.getElementById(id);
    if (!element) {
      console.error("화면 요소를 찾지 못했습니다.", id);
    }
    return element;
  }

  /**
   * 필요한 화면 요소를 한 번에 모읍니다.
   */
  function cache_elements() {
    els.form = require_element("fortune_form");
    els.form_message = require_element("form_message");
    els.status_message = require_element("status_message");
    els.draw_button = require_element("draw_button");
    els.result_card = require_element("result_card");
    els.card_empty = require_element("card_empty");
    els.card_head = require_element("card_head");
    els.card_body = require_element("card_body");
    els.card_caption = require_element("card_caption");
    els.card_mood = require_element("card_mood");
    els.card_lead = require_element("card_lead");
    els.card_caution = require_element("card_caution");
    els.wise_quote_first = require_element("wise_quote_first");
    els.wise_category_first = require_element("wise_category_first");
    els.wise_text_first = require_element("wise_text_first");
    els.wise_person_first = require_element("wise_person_first");
    els.wise_quote_second = require_element("wise_quote_second");
    els.wise_category_second = require_element("wise_category_second");
    els.wise_text_second = require_element("wise_text_second");
    els.wise_person_second = require_element("wise_person_second");
    els.card_vignette = require_element("card_vignette");
    els.vignette_image = require_element("vignette_image");
    els.vignette_caption = require_element("vignette_caption");
    els.vignette_prev = require_element("vignette_prev");
    els.vignette_next = require_element("vignette_next");

    return Boolean(
      els.form &&
      els.form_message &&
      els.status_message &&
      els.draw_button &&
      els.result_card &&
      els.card_empty &&
      els.card_head &&
      els.card_body &&
      els.card_caption &&
      els.card_mood &&
      els.card_lead &&
      els.card_caution &&
      els.vignette_prev &&
      els.vignette_next
    );
  }

  /**
   * 오류 문장을 보여주고, 해당 입력으로 커서를 옮깁니다.
   */
  function show_error(message, focus_id) {
    try {
      els.form_message.textContent = message || root.MESSAGES.draw_failed;
      els.status_message.textContent = "";
      if (!focus_id) {
        return;
      }
      const target = document.getElementById(focus_id);
      if (target && typeof target.focus === "function") {
        target.focus();
      }
    } catch (error) {
      console.error("오류 안내를 보여주지 못했습니다.", error);
    }
  }

  /**
   * 복사나 저장처럼 카드 아래에 보여주는 짧은 안내입니다.
   * is_error가 true이면 실패 안내 색으로 보여줍니다.
   */
  function show_status(message, is_error) {
    try {
      els.form_message.textContent = "";
      els.status_message.textContent = message || "";
      els.status_message.classList.toggle("is_error", Boolean(is_error));
    } catch (error) {
      console.error("안내 문장을 보여주지 못했습니다.", error);
    }
  }

  /**
   * 안내 문장을 비웁니다.
   */
  function clear_messages() {
    try {
      els.form_message.textContent = "";
      els.status_message.textContent = "";
    } catch (error) {
      console.error("안내 문장을 지우지 못했습니다.", error);
    }
  }

  /**
   * 폼에서 고른 기분을 읽습니다.
   * 타로는 기분 칸이 없으므로 기본 기분으로 문장을 고릅니다.
   */
  function collect_input() {
    try {
      if (document.documentElement.dataset.design === root.DESIGN_TAROT) {
        return { mood: root.MOOD_DEFAULT || "joy" };
      }
      const mood_input = document.querySelector('input[name="mood"]:checked');
      return { mood: mood_input ? mood_input.value : "" };
    } catch (error) {
      console.error("입력을 읽지 못했습니다. 기쁨으로 다시 뽑아 주세요.", error);
      return { mood: "" };
    }
  }

  /**
   * 라디오 버튼 하나를 선택 상태로 되돌립니다.
   */
  function check_radio(name, value) {
    try {
      const inputs = document.querySelectorAll('input[name="' + name + '"]');
      inputs.forEach(function mark_input(input) {
        input.checked = input.value === value;
      });
    } catch (error) {
      console.error("이전 선택을 되돌리지 못했습니다.", error);
    }
  }

  /**
   * 지금 카드의 기분으로 검사에 통과한 입력을 만듭니다.
   */
  function validated_current_mood() {
    try {
      const mood_id = current_card && current_card.mood ? current_card.mood.id : "";
      const validated = root.validate_input({ mood: mood_id });
      if (!validated || !validated.is_valid) {
        console.error("칸을 바꿀 기분을 확인하지 못했습니다.");
        return null;
      }
      return validated;
    } catch (error) {
      console.error("칸을 바꿀 기분을 확인하지 못했습니다.", error);
      return null;
    }
  }

  /**
   * 밤의 한 줄 또는 사색의 결만 다음 문장으로 바꿉니다.
   */
  function replace_phrase_slot(field_name) {
    const validated = validated_current_mood();
    if (!validated) {
      return false;
    }
    const is_lead = field_name === "lead";
    const offset_key = is_lead ? "lead_offset" : "caution_offset";
    const text_key = is_lead ? "lead_text" : "caution_text";
    const text_el = is_lead ? els.card_lead : els.card_caution;
    let cursor = Number.isInteger(current_card[offset_key]) ? current_card[offset_key] : current_card.offset;
    const current_text = current_card[text_key];
    for (let step = 0; step < 40; step += 1) {
      cursor += 1;
      const card = root.pick_today_phrase(validated, cursor);
      const next_text = card ? card[text_key] : "";
      if (!next_text || next_text === current_text) {
        continue;
      }
      current_card[offset_key] = cursor;
      current_card[text_key] = next_text;
      if (is_lead && can_play_kinetic()) {
        root.swap_kinetic_text(text_el, function apply_lead_text() {
          root.set_content_text(text_el, next_text);
        });
      } else {
        root.set_content_text(text_el, next_text);
      }
      return true;
    }
    console.error("다른 문장을 찾지 못했습니다.", field_name);
    return false;
  }

  /**
   * 격언 칸 하나만 다음 격언으로 바꿉니다. 다른 칸의 분야와 겹치지 않습니다.
   */
  function replace_wise_slot(slot_index) {
    const validated = validated_current_mood();
    if (!validated) {
      return false;
    }
    const quotes = Array.isArray(current_card.wise_quotes) ? current_card.wise_quotes.slice() : [];
    const current_quote = quotes[slot_index] || {};
    const other_quote = quotes[slot_index === 0 ? 1 : 0] || {};
    const offset_key = slot_index === 0 ? "wise_offset_0" : "wise_offset_1";
    let cursor = Number.isInteger(current_card[offset_key]) ? current_card[offset_key] : current_card.offset;
    for (let step = 0; step < 40; step += 1) {
      cursor += 1;
      const card = root.pick_today_phrase(validated, cursor);
      const pair = card && Array.isArray(card.wise_quotes) ? card.wise_quotes : [];
      const quote = pair[slot_index];
      if (!quote || !quote.text || !quote.category || !quote.person) {
        continue;
      }
      if (quote.category === other_quote.category) {
        continue;
      }
      if (quote.text === current_quote.text && quote.person === current_quote.person) {
        continue;
      }
      current_card[offset_key] = cursor;
      quotes[slot_index] = quote;
      current_card.wise_quotes = quotes;
      if (slot_index === 0) {
        render_wise_quote(els.wise_quote_first, els.wise_category_first, els.wise_text_first, els.wise_person_first, quote);
      } else {
        render_wise_quote(els.wise_quote_second, els.wise_category_second, els.wise_text_second, els.wise_person_second, quote);
      }
      return true;
    }
    console.error("다른 격언을 찾지 못했습니다.", slot_index);
    return false;
  }

  /**
   * 오로라에서 누른 칸의 문장만 바꿉니다.
   */
  function refresh_aurora_slot(slot_name) {
    try {
      stop_intro_faces_for_user();
      if (document.documentElement.dataset.design !== root.DESIGN_AURORA) {
        return;
      }
      if (!current_card) {
        show_status(root.t("status_draw_first"));
        return;
      }
      if (is_single_sentence_mode()) {
        refresh_single_sentence();
        return;
      }
      // 문장이 드러나는 중에 그 칸을 누르면 바꾸지 않고 연출만 끝 장면으로 건너뜁니다.
      if (slot_name === "lead" && can_play_kinetic() && root.finish_kinetic_text(els.card_lead)) {
        return;
      }
      const is_changed = slot_name === "wise_0" || slot_name === "wise_1"
        ? replace_wise_slot(slot_name === "wise_0" ? 0 : 1)
        : replace_phrase_slot(slot_name);
      if (!is_changed) {
        show_status(root.t("status_slot_failed"), true);
      }
    } catch (error) {
      console.error("누른 칸의 문장을 바꾸지 못했습니다. 잠시 후 다시 눌러 주세요.", error);
      show_status(root.t("status_slot_failed"), true);
    }
  }

  /**
   * 한 문장 모드에서 칸을 누르면, 연출 중이면 끝 장면으로 건너뛰고,
   * 아니면 다른 종류의 칸을 골라 새 문장을 넣습니다. 그림은 그대로 둡니다.
   */
  function refresh_single_sentence() {
    if (root.finish_single_sentence()) {
      return;
    }
    root.swap_single_sentence(function fill_kind(kind_id) {
      if (kind_id === "wise_0" || kind_id === "wise_1") {
        return replace_wise_slot(kind_id === "wise_0" ? 0 : 1);
      }
      return replace_phrase_slot(kind_id);
    }).then(function on_swapped(is_changed) {
      if (is_changed === false) {
        show_status(root.t("status_slot_failed"), true);
        return;
      }
      // 칸 종류가 바뀌면 라벨, 인물 이름, 줄 수가 달라지므로 처음 도착한 화면 기준으로 다시 맞춥니다.
      if (single_layout_scroll_top !== null) {
        // 높이를 잠깐 지우는 사이 페이지가 짧아지면 브라우저가 스크롤을 끌어올리므로, 원래 자리로 되돌립니다.
        const scroll_before = window.scrollY;
        fit_single_sentence_layout(single_layout_scroll_top);
        if (Math.abs(window.scrollY - scroll_before) > 1) {
          window.scrollTo({ top: scroll_before, behavior: "instant" });
        }
      }
    });
  }

  /**
   * 오로라 문장 칸을 누르면 그 칸만 바뀌게 연결합니다.
   * label_key는 화면 읽기용 설명의 번역 키입니다.
   */
  function bind_aurora_slot(block, slot_name, label_key) {
    if (!block) {
      console.error("문장 칸을 찾지 못했습니다.", slot_name);
      return;
    }
    block.setAttribute("role", "button");
    block.tabIndex = 0;
    root.set_i18n_aria(block, label_key);
    block.addEventListener("click", function on_slot_click() {
      refresh_aurora_slot(slot_name);
    });
    block.addEventListener("keydown", function on_slot_key(event) {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }
      event.preventDefault();
      refresh_aurora_slot(slot_name);
    });
  }

  /**
   * 카드가 떠오르는 움직임을 처음부터 다시 재생합니다.
   * 클래스를 뗐다가 다시 붙여야 같은 움직임이 매번 새로 시작됩니다.
   */
  function play_reveal() {
    try {
      els.result_card.classList.remove("is_revealing");
      void els.result_card.offsetWidth;
      els.result_card.classList.add("is_revealing");
    } catch (error) {
      console.error("카드 움직임을 재생하지 못했습니다.", error);
    }
  }

  /**
   * 격언 칸 하나를 채웁니다. 문장이나 인물이 없으면 칸을 숨깁니다.
   * 분류, 격언, 인물은 한국어 원문을 남기고 지금 언어로 보여 줍니다.
   */
  function render_wise_quote(block, category_el, text_el, person_el, quote) {
    try {
      if (!block || !category_el || !text_el || !person_el) {
        return;
      }
      const is_ready = Boolean(quote && quote.category && quote.text && quote.person);
      root.set_content_text(category_el, is_ready ? quote.category : "");
      root.set_content_text(text_el, is_ready ? quote.text : "");
      root.set_content_text(person_el, is_ready ? quote.person : "");
      block.hidden = !is_ready;
    } catch (error) {
      console.error("격언을 보여주지 못했습니다.", error);
      if (block) {
        block.hidden = true;
      }
    }
  }

  /**
   * 격언 두 칸을 채웁니다. 카테고리가 같으면 둘 다 비워 잘못 보여 주지 않습니다.
   */
  function render_wise_quotes(wise_quotes) {
    try {
      const quotes = Array.isArray(wise_quotes) ? wise_quotes : [];
      const first = quotes[0] || null;
      const second = quotes[1] || null;
      const is_same_category = Boolean(first && second && first.category === second.category);
      if (is_same_category) {
        console.error("두 격언의 카테고리가 같아 칸을 비웁니다. 문장을 다시 뽑아 주세요.");
      }
      const visible_first = is_same_category ? null : first;
      const visible_second = is_same_category ? null : second;
      render_wise_quote(
        els.wise_quote_first,
        els.wise_category_first,
        els.wise_text_first,
        els.wise_person_first,
        visible_first
      );
      render_wise_quote(
        els.wise_quote_second,
        els.wise_category_second,
        els.wise_text_second,
        els.wise_person_second,
        visible_second
      );
    } catch (error) {
      console.error("격언 두 칸을 보여주지 못했습니다.", error);
    }
  }

  /**
   * 달빛 풍경 주소인지 확인합니다. 오로라 캐릭터 칸에는 이 사진을 올리지 않습니다.
   */
  function is_scene_photo(src) {
    return typeof src === "string" && src.indexOf("images/vignettes/") !== -1;
  }

  /**
   * 숨겨진 그림 칸에 오로라 캐릭터를 미리 겁니다.
   * 화면이 넘어갈 때 풍경이 보이지 않고, 도착한 캐릭터와 같은 얼굴이 나오게 합니다.
   */
  function place_hidden_aurora_face() {
    try {
      if (typeof root.pick_face_vignette !== "function" || !els.vignette_image) {
        return;
      }
      const mood_id = current_card && current_card.mood && current_card.mood.id
        ? current_card.mood.id
        : (root.MOOD_DEFAULT || "joy");
      const offset = current_card && Number.isInteger(current_card.offset) ? current_card.offset : 0;
      const face = root.pick_face_vignette(mood_id, offset);
      if (!face || !face.src || is_scene_photo(face.src)) {
        return;
      }
      if (els.vignette_image.getAttribute("src") === face.src) {
        return;
      }
      els.vignette_image.src = face.src;
      els.vignette_image.alt = "Aurora 캐릭터, " + face.caption;
    } catch (error) {
      console.error("오로라 캐릭터를 미리 걸지 못했습니다. 화면을 넘긴 뒤 다시 확인해 주세요.", error);
    }
  }

  /**
   * 다 불러온 새 그림과 캡션을 화면에 겁니다.
   * 지금 그림을 바닥에 깔아 두고 새 그림을 그 위에서 서서히 나타나게 해서, 두 그림이 겹쳐 바뀌어 보입니다.
   */
  function show_vignette(vignette) {
    try {
      const is_tarot = document.documentElement.dataset.design === root.DESIGN_TAROT;
      // 이 칸은 오로라 캐릭터 자리입니다. 달빛 풍경은 넘기는 동안에도 올리지 않습니다.
      if (is_scene_photo(vignette.src)) {
        els.card_vignette.style.backgroundImage = "";
        if (is_tarot) {
          place_hidden_aurora_face();
        }
        return;
      }
      const previous_src = els.vignette_image.getAttribute("src") || "";
      const is_previous_loaded = els.vignette_image.naturalWidth > 0;
      const is_previous_scene = is_scene_photo(previous_src);
      // 타로는 여백에 이전 사진이 비치면 안 되므로, 카드 색만 남깁니다.
      if (!is_tarot && !is_previous_scene && is_previous_loaded && els.vignette_image.currentSrc) {
        els.card_vignette.style.backgroundImage = 'url("' + els.vignette_image.currentSrc + '")';
      } else {
        els.card_vignette.style.backgroundImage = "";
      }
      els.vignette_image.src = vignette.src;
      els.vignette_caption.textContent = vignette.caption;
      // 타로는 달빛 설명, 오로라는 캐릭터 표정을 그림 이름으로 둡니다.
      const is_aurora = document.documentElement.dataset.design === root.DESIGN_AURORA;
      els.vignette_image.alt = is_aurora
        ? "Aurora 캐릭터, " + vignette.caption
        : vignette.caption;

      // 그림과 그림 이름이 같은 박자로 다시 움직이게 합니다.
      els.card_vignette.classList.remove("is_changing");
      els.card_caption.classList.remove("is_changing");
      void els.card_vignette.offsetWidth;
      els.card_vignette.classList.add("is_changing");
      els.card_caption.classList.add("is_changing");
      start_tarot_reveal();
    } catch (error) {
      console.error("그림을 바꾸지 못했습니다.", error);
    }
  }

  /**
   * 액자를 가득 채우는 확대 배율입니다. 1이면 이미 원본 전체가 들어옵니다.
   * 가로로 넓은 액자면 위아래가 잘리고, 세로로 긴 액자면 좌우가 잘립니다.
   */
  function tarot_cover_scale(frame_width, frame_height) {
    try {
      const natural_width = els.vignette_image.naturalWidth;
      const natural_height = els.vignette_image.naturalHeight;
      if (!natural_width || !natural_height || frame_width <= 0 || frame_height <= 0) {
        return 1;
      }
      const image_ratio = natural_width / natural_height;
      const frame_ratio = frame_width / frame_height;
      const scale = image_ratio > frame_ratio
        ? image_ratio / frame_ratio
        : frame_ratio / image_ratio;
      return Math.max(1, scale);
    } catch (error) {
      console.error("사진 확대 배율을 계산하지 못했습니다. 원본 전체를 보여 줍니다.", error);
      return 1;
    }
  }

  /**
   * 타로 사진을 지금 액자처럼 보여 준 뒤, 0.5초 후에 원본 전체로 줄입니다.
   * 오로라 캐릭터는 이 움직임을 쓰지 않습니다.
   */
  function start_tarot_reveal() {
    try {
      window.clearTimeout(tarot_reveal_timer);
      tarot_reveal_timer = 0;
      tarot_reveal_no += 1;
      const reveal_no = tarot_reveal_no;
      if (!els.card_vignette) {
        return;
      }
      const is_tarot = document.documentElement.dataset.design === root.DESIGN_TAROT;
      if (!is_tarot) {
        els.card_vignette.classList.remove("is_tarot_full", "is_tarot_snap");
        els.card_vignette.style.removeProperty("--tarot_cover_scale");
        return;
      }
      if (prefers_reduced_motion()) {
        els.card_vignette.style.setProperty("--tarot_cover_scale", "1");
        els.card_vignette.classList.add("is_tarot_full");
        return;
      }

      const apply_cover = function apply_cover() {
        if (reveal_no !== tarot_reveal_no || !els.card_vignette) {
          return;
        }
        if (document.documentElement.dataset.design !== root.DESIGN_TAROT) {
          return;
        }
        if (!els.vignette_image.naturalWidth) {
          els.vignette_image.addEventListener("load", apply_cover, { once: true });
          return;
        }
        const scale = tarot_cover_scale(els.card_vignette.clientWidth, els.card_vignette.clientHeight);
        els.card_vignette.classList.add("is_tarot_snap");
        els.card_vignette.classList.remove("is_tarot_full");
        els.card_vignette.style.setProperty("--tarot_cover_scale", String(Math.round(scale * 1000) / 1000));
        void els.card_vignette.offsetWidth;
        els.card_vignette.classList.remove("is_tarot_snap");
        tarot_reveal_timer = window.setTimeout(function show_full_tarot_photo() {
          if (reveal_no !== tarot_reveal_no || !els.card_vignette) {
            return;
          }
          if (document.documentElement.dataset.design !== root.DESIGN_TAROT) {
            return;
          }
          els.card_vignette.classList.add("is_tarot_full");
        }, 500);
      };
      window.requestAnimationFrame(apply_cover);
    } catch (error) {
      console.error("사진 전체 보기를 시작하지 못했습니다. 새로고침 후 다시 뽑아 주세요.", error);
    }
  }

  /**
   * 카드의 그림을 바꿉니다. 그림이 없는 카드이거나 불러오지 못하면 지금 그림을 그대로 둡니다.
   * 새 그림을 먼저 다 받은 뒤에 바꿔 걸어서, 반쯤 그려진 그림이 보이지 않게 합니다.
   */
  function render_vignette(vignette) {
    try {
      if (!vignette || !els.card_vignette || !els.vignette_image || !els.vignette_caption) {
        return;
      }

      vignette_request_no += 1;
      const request_no = vignette_request_no;
      pending_vignette_src = vignette.src;

      if (els.vignette_image.getAttribute("src") === vignette.src) {
        pending_vignette_src = "";
        els.vignette_caption.textContent = vignette.caption;
        const is_aurora_same = document.documentElement.dataset.design === root.DESIGN_AURORA;
        els.vignette_image.alt = is_aurora_same
          ? "Aurora 캐릭터, " + vignette.caption
          : vignette.caption;
        return;
      }

      const loader = new Image();
      loader.onload = function on_vignette_loaded() {
        // 기다리는 사이에 버튼을 또 눌렀다면, 이 그림은 이미 지나간 카드의 것이므로 버립니다.
        if (request_no === vignette_request_no) {
          pending_vignette_src = "";
          show_vignette(vignette);
        }
      };
      loader.onerror = function on_vignette_failed() {
        // 없는 파일이면 화면을 깨지 않고, 있는 기본 그림으로 바꿉니다.
        console.error("그림을 불러오지 못했습니다. 기본 그림으로 바꿉니다.", vignette.src);
        if (request_no !== vignette_request_no) {
          return;
        }
        pending_vignette_src = "";
        const fallback_src = "images/faces/joy/open_laugh.jpg";
        if (vignette.src === fallback_src) {
          return;
        }
        show_vignette({
          src: fallback_src,
          caption: vignette.caption || "오늘의 한마디",
        });
      };
      loader.src = vignette.src;
    } catch (error) {
      console.error("그림을 보여주지 못했습니다.", error);
    }
  }

  /**
   * 주소 끝이 같은 그림인지 확인합니다. 화면에는 전체 주소가 붙을 수 있습니다.
   */
  function is_same_vignette_src(shown, item_src) {
    if (!shown || !item_src) {
      return false;
    }
    return shown === item_src || shown.endsWith("/" + item_src) || shown.endsWith(item_src);
  }

  /**
   * 화살표가 넘길 그림 묶음의 기분입니다.
   * 타로는 기분과 상관없이 같은 달빛 사진이고, 오로라는 고른 기분의 캐릭터입니다.
   */
  function current_browse_mood() {
    try {
      if (document.documentElement.dataset.design === root.DESIGN_TAROT) {
        return root.MOOD_DEFAULT || "joy";
      }
      const checked = document.querySelector('input[name="mood"]:checked');
      if (checked && checked.value) {
        return checked.value;
      }
      if (current_card && current_card.mood && current_card.mood.id) {
        return current_card.mood.id;
      }
      return root.MOOD_DEFAULT || "joy";
    } catch (error) {
      console.error("그림 넘김의 기분을 읽지 못했습니다. 기쁨 그림을 사용합니다.", error);
      return root.MOOD_DEFAULT || "joy";
    }
  }

  /**
   * 그림 주소에서 기분 폴더와 파일 이름만 남깁니다.
   */
  function intro_file_key(src) {
    const text = String(src || "");
    const marker = "images/faces/";
    const at = text.indexOf(marker);
    if (at < 0) {
      return text.split("?")[0];
    }
    return text.slice(at + marker.length).split("?")[0];
  }

  /**
   * 지금 화면에 있는 얼굴을 이미 쓴 캐릭터로 기억합니다.
   */
  function remember_current_intro_face() {
    try {
      const mood_id = current_browse_mood();
      const src = els.vignette_image ? els.vignette_image.getAttribute("src") : "";
      const file_key = intro_file_key(src);
      if (!mood_id || !file_key) {
        return;
      }
      if (!shown_intro_files[mood_id]) {
        shown_intro_files[mood_id] = {};
      }
      shown_intro_files[mood_id][file_key] = true;
      last_intro_file[mood_id] = file_key;
    } catch (error) {
      console.error("처음 캐릭터를 기억하지 못했습니다.", error);
    }
  }

  /**
   * 여섯 기분을 임의의 순서로 한 바퀴 만듭니다.
   */
  function refill_intro_queue() {
    const order = INTRO_MOOD_IDS.slice();
    for (let index = order.length - 1; index > 0; index -= 1) {
      const swap_index = Math.floor(Math.random() * (index + 1));
      const held = order[index];
      order[index] = order[swap_index];
      order[swap_index] = held;
    }
    intro_queue = order;
  }

  /**
   * 이 기분에서 아직 안 보여 준 캐릭터 한 장을 고릅니다.
   */
  function take_intro_face(mood_id) {
    const list = typeof root.list_vignettes === "function" ? root.list_vignettes(mood_id) : [];
    if (!list.length) {
      return null;
    }
    if (!shown_intro_files[mood_id]) {
      shown_intro_files[mood_id] = {};
    }
    let pool = list.filter(function is_new_face(item) {
      return !shown_intro_files[mood_id][intro_file_key(item.src)];
    });
    if (!pool.length) {
      const last_key = last_intro_file[mood_id] || "";
      shown_intro_files[mood_id] = {};
      if (last_key) {
        shown_intro_files[mood_id][last_key] = true;
      }
      pool = list.filter(function is_not_last_face(item) {
        return !shown_intro_files[mood_id][intro_file_key(item.src)];
      });
      if (!pool.length) {
        pool = list.slice();
      }
    }
    const face = pool[Math.floor(Math.random() * pool.length)];
    const file_key = intro_file_key(face.src);
    shown_intro_files[mood_id][file_key] = true;
    last_intro_file[mood_id] = file_key;
    return face;
  }

  /**
   * 자동으로 바뀌던 캐릭터를 멈춥니다.
   */
  function stop_intro_faces() {
    is_intro_running = false;
    window.clearTimeout(intro_timer);
    intro_timer = 0;
  }

  /**
   * 사용자가 기분이나 문장, 얼굴 찾기를 누르면 이번 오로라 화면의 변화를 끝냅니다.
   * 타로나 스케치에서 다시 들어오면 처음 실행처럼 다시 시작합니다.
   */
  function stop_intro_faces_for_user() {
    has_user_stopped_intro = true;
    stop_intro_faces();
  }

  /**
   * 다음 기분의 새 캐릭터를 화면에 올립니다. 문장은 그대로 둡니다.
   */
  function show_next_intro_face() {
    try {
      if (!is_intro_running) {
        return;
      }
      if (document.documentElement.dataset.design !== root.DESIGN_AURORA) {
        stop_intro_faces();
        return;
      }
      if (!intro_queue.length) {
        refill_intro_queue();
      }
      const mood_id = intro_queue.shift();
      const face = take_intro_face(mood_id);
      if (!face) {
        console.error("바꿀 캐릭터를 찾지 못했습니다.", mood_id);
        return;
      }
      check_radio("mood", mood_id);
      const mood = (root.MOODS || []).find(function match_mood(item) {
        return item.id === mood_id;
      });
      if (els.card_mood && mood) {
        root.set_i18n_text(els.card_mood, "mood_" + mood.id);
      }
      if (els.result_card) {
        els.result_card.dataset.mood = mood_id;
      }
      render_vignette(face);
    } catch (error) {
      console.error("캐릭터를 다음 기분으로 바꾸지 못했습니다.", error);
      stop_intro_faces_for_user();
    }
  }

  /**
   * 한 얼굴이 보이도록 잠시 쉰 뒤 다음 기분으로 넘깁니다.
   */
  function schedule_intro_face() {
    window.clearTimeout(intro_timer);
    intro_timer = window.setTimeout(function on_intro_tick() {
      intro_timer = 0;
      if (!is_intro_running) {
        return;
      }
      show_next_intro_face();
      if (is_intro_running) {
        schedule_intro_face();
      }
    }, INTRO_STEP_MS);
  }

  /**
   * 음악 재생 여부를 고른 뒤에 캐릭터 변화를 시작합니다.
   * 다른 화면을 다녀와 오로라로 돌아오면, 사용자가 직접 멈추지 않았을 때 다시 켭니다.
   */
  function start_intro_faces() {
    try {
      if (!has_music_choice || has_user_stopped_intro || is_intro_running) {
        return;
      }
      if (document.documentElement.dataset.design !== root.DESIGN_AURORA) {
        return;
      }
      is_intro_running = true;
      remember_current_intro_face();
      refill_intro_queue();
      schedule_intro_face();
    } catch (error) {
      console.error("캐릭터 변화를 시작하지 못했습니다. 기분을 직접 골라 주세요.", error);
      stop_intro_faces();
    }
  }

  /**
   * 스케치에서 같은 감정 버튼을 다시 눌렀을 때, 외곽이 한 번 깜빡이며 선택감을 줍니다.
   */
  function pulse_sketch_mood_choice(mood_id) {
    try {
      const input = document.querySelector('input[name="mood"][value="' + String(mood_id || "") + '"]');
      const choice = input ? input.closest(".choice") : null;
      if (!choice) {
        return;
      }
      choice.classList.remove("is_mood_press_pulse");
      // 같은 클래스를 바로 다시 넣어도 애니메이션이 재생되도록 한 프레임 비웁니다.
      void choice.offsetWidth;
      choice.classList.add("is_mood_press_pulse");
      window.setTimeout(function clear_mood_press_pulse() {
        choice.classList.remove("is_mood_press_pulse");
      }, 520);
    } catch (error) {
      console.error("감정 버튼 선택 표시를 보여 주지 못했습니다.", error);
    }
  }

  /* 스케치 감정 버튼이 한 번에 두 번 눌린 것처럼 처리되지 않게 막는 시각(ms). */
  let sketch_mood_action_lock_until = 0;

  /**
   * 스케치에서 감정을 고른 동작 = 캐릭터 방울을 누른 동작.
   * (캐릭터·테두리 변경 + 좋은말 한 번). 같은 클릭의 중복 호출은 무시합니다.
   */
  function trigger_sketch_mood_pick(mood_id) {
    try {
      if (document.documentElement.dataset.design !== root.DESIGN_SKETCH) {
        return;
      }
      const now_ms = Date.now();
      // change + 재클릭이 연달아 오면 문장이 두 번 접혀 방울이 두 개 생깁니다.
      if (now_ms < sketch_mood_action_lock_until) {
        return;
      }
      sketch_mood_action_lock_until = now_ms + 350;

      if (typeof root.set_sketch_float_mood === "function") {
        root.set_sketch_float_mood(mood_id);
      }
      // 감정 버튼이 이미 캐릭터를 바꾸므로, 방울 터치의 추가 포즈 변경은 건너뜁니다.
      on_sketch_bubble_tap({ skip_pose_change: true });
    } catch (error) {
      console.error("감정 선택과 문장 뽑기를 맞추지 못했습니다. 다시 눌러 주세요.", error);
    }
  }

  /**
   * 오로라·스케치에서 감정을 고르면 선택을 반영합니다.
   * 오로라: 그 감정의 캐릭터 그림으로 바로 바꿉니다. 문장은 그대로 둡니다.
   * 스케치: 캐릭터 방울 클릭과 동일한 동작으로 맞춥니다.
   */
  function on_mood_change() {
    try {
      stop_intro_faces_for_user();
      const design = document.documentElement.dataset.design;
      const is_aurora = design === root.DESIGN_AURORA;
      const is_sketch = design === root.DESIGN_SKETCH;
      if (!is_aurora && !is_sketch) {
        return;
      }
      const validated = root.validate_input(collect_input());
      if (!validated || !validated.is_valid) {
        console.error("고른 감정을 확인하지 못했습니다.");
        show_status(root.t("status_mood_unknown"), true);
        return;
      }
      if (is_sketch) {
        trigger_sketch_mood_pick(validated.mood);
        return;
      }
      const offset = current_card && Number.isInteger(current_card.offset) ? current_card.offset : 0;
      const picked = root.pick_today_phrase(validated, offset);
      if (!picked || !picked.vignette || !picked.mood) {
        console.error("고른 감정의 그림이 없습니다.", validated.mood);
        show_status(root.t("status_mood_image_missing"), true);
        return;
      }
      render_vignette(picked.vignette);
      if (current_card) {
        current_card.vignette = picked.vignette;
      }
      root.set_i18n_text(els.card_mood, "mood_" + picked.mood.id);
      els.result_card.dataset.mood = picked.mood.id;
    } catch (error) {
      console.error("고른 감정의 그림으로 바꾸지 못했습니다. 감정을 다시 골라 주세요.", error);
      show_status(root.t("status_image_change_failed"), true);
    }
  }

  /**
   * 오로라 화살표를 누르면 가리키는 쪽으로 한 번 움찔합니다.
   */
  function nudge_aurora_arrow(step) {
    try {
      if (document.documentElement.dataset.design !== root.DESIGN_AURORA) {
        return;
      }
      const button = step < 0 ? els.vignette_prev : els.vignette_next;
      if (!button) {
        return;
      }
      button.classList.remove("is_nudging");
      void button.offsetWidth;
      button.classList.add("is_nudging");
    } catch (error) {
      console.error("화살표 움직임을 시작하지 못했습니다.", error);
    }
  }

  /**
   * 왼쪽·오른쪽 화살표로 그림만 바꿉니다. 문장과 순번은 그대로 둡니다.
   * step이 1이면 다음 그림, -1이면 이전 그림입니다. 끝에서는 처음으로 돌아갑니다.
   */
  function on_browse_vignette(step) {
    try {
      // 화살표로 넘기는 동안만 멈춥니다. 다른 화면을 갔다가 오로라로 돌아오면 다시 시작합니다.
      stop_intro_faces();
      if (typeof root.list_vignettes !== "function") {
        show_status(root.t("status_image_list_failed"), true);
        return;
      }

      const list = root.list_vignettes(current_browse_mood());
      if (!list.length) {
        show_status(root.t("status_no_images"), true);
        return;
      }

      const shown = pending_vignette_src || (els.vignette_image ? els.vignette_image.getAttribute("src") : "");
      const shown_index = list.findIndex(function find_shown(item) {
        return is_same_vignette_src(shown, item.src);
      });
      // 지금 그림이 이 목록에 없으면, 다음을 누르면 첫 장부터, 이전을 누르면 마지막 장부터 봅니다.
      const base_index = shown_index >= 0 ? shown_index : (step > 0 ? -1 : 0);
      const next_index = (base_index + step + list.length) % list.length;
      const next_vignette = list[next_index];

      render_vignette(next_vignette);
      if (current_card) {
        current_card.vignette = next_vignette;
      }

      const ahead = list[(next_index + 1) % list.length];
      const behind = list[(next_index - 1 + list.length) % list.length];
      if (ahead) {
        new Image().src = ahead.src;
      }
      if (behind) {
        new Image().src = behind.src;
      }
    } catch (error) {
      console.error("그림을 넘기지 못했습니다.", error);
      show_status(root.t("status_image_flip_failed"), true);
    }
  }

  /**
   * 다음 순번의 그림을 미리 받아 둡니다.
   * 덕분에 문장 뽑기를 눌렀을 때 그림이 문장과 거의 동시에 바뀝니다.
   */
  function preload_next_vignette(validated, card) {
    try {
      const next_card = root.pick_today_phrase(validated, card.offset + 1);
      if (next_card && next_card.vignette) {
        new Image().src = next_card.vignette.src;
      }
    } catch (error) {
      console.error("다음 그림을 미리 받지 못했습니다.", error);
    }
  }

  /**
   * 얼굴로 고른 칸을 끄고, 밤의 한 줄과 사색의 결을 다시 보여 줍니다.
   */
  function reset_face_reading() {
    const lead = document.querySelector(".verse_lead");
    const caution = document.querySelector(".verse_caution");
    const face = document.getElementById("face_reading");
    if (lead) {
      lead.hidden = false;
    }
    if (caution) {
      caution.hidden = false;
    }
    if (face) {
      face.hidden = true;
    }
  }

  /**
   * 형태가 고른 두 칸만 남기고 나머지는 숨깁니다.
   */
  function show_face_slots(reading) {
    const lead = document.querySelector(".verse_lead");
    const caution = document.querySelector(".verse_caution");
    const face = document.getElementById("face_reading");
    if (lead) {
      lead.hidden = !reading.is_lead_visible;
    }
    if (caution) {
      caution.hidden = !reading.is_caution_visible;
    }
    if (face) {
      face.hidden = false;
    }
    render_wise_quotes(reading.quotes);
  }

  /**
   * 스케치에서 얼굴 읽기 결과를 상단 문장·감정 방울에 반영합니다.
   */
  function show_sketch_face_reading(reading) {
    try {
      check_radio("mood", reading.mood_id);
      if (typeof root.set_sketch_float_mood === "function") {
        root.set_sketch_float_mood(reading.mood_id);
      }
      // 스케치에서는 얼굴 추천 칸 대신, 고른 문장을 상단 키네틱으로 엽니다.
      let quote_text = "";
      if (reading.is_lead_visible && reading.lead_text) {
        quote_text = reading.lead_text;
      } else if (reading.is_caution_visible && reading.caution_text) {
        quote_text = reading.caution_text;
      } else if (Array.isArray(reading.quotes) && reading.quotes.length) {
        const first = reading.quotes[0];
        quote_text = (first && (first.text || first.line || first)) || "";
      }
      quote_text = String(quote_text || "").trim();
      if (!quote_text) {
        console.error("스케치에 올릴 얼굴 추천 문장이 비어 있습니다. 다시 찍어 주세요.");
        show_error(root.MESSAGES.draw_failed, "sketch_float_face_hit");
        return false;
      }
      if (is_sketch_quote_open()) {
        dismiss_sketch_quote_to_bubble();
      }
      open_sketch_quote_with_text(quote_text);
      clear_messages();
      return true;
    } catch (error) {
      console.error("스케치 얼굴 추천을 보여주지 못했습니다. 감정을 직접 고른 뒤 뽑아 주세요.", error);
      show_error(root.MESSAGES.draw_failed, "sketch_float_face_hit");
      return false;
    }
  }

  /**
   * 스케치 렌즈 방울을 누르면 오로라와 같은 얼굴 촬영 창을 엽니다.
   */
  function on_sketch_face_bubble_tap() {
    try {
      if (document.documentElement.dataset.design !== root.DESIGN_SKETCH) {
        return;
      }
      stop_intro_faces_for_user();
      if (typeof root.open_face_camera_sheet === "function") {
        root.open_face_camera_sheet();
        return;
      }
      console.error("얼굴 촬영 기능을 찾지 못했습니다.");
      show_error(root.MESSAGES.draw_failed, "sketch_float_face_hit");
    } catch (error) {
      console.error("얼굴찾기 방울을 열지 못했습니다. 다시 눌러 주세요.", error);
      show_error(root.MESSAGES.draw_failed, "sketch_float_face_hit");
    }
  }

  /**
   * 읽은 기분의 그림과, 형태가 고른 두 칸을 카드에 올립니다.
   */
  function show_face_reading(reading) {
    try {
      const quotes = reading && Array.isArray(reading.quotes) ? reading.quotes : [];
      const has_slot = Boolean(
        reading &&
        (reading.is_lead_visible || reading.is_caution_visible || quotes.length > 0)
      );
      if (!reading || !reading.mood_id || !reading.label || !reading.link_text || !has_slot) {
        console.error("얼굴 추천 글이 비어 있습니다. 다시 찍어 주세요.");
        return false;
      }
      if (reading.is_lead_visible && !reading.lead_text) {
        console.error("밤의 한 줄이 비어 있습니다. 다시 찍어 주세요.");
        return false;
      }
      if (reading.is_caution_visible && !reading.caution_text) {
        console.error("사색의 결이 비어 있습니다. 다시 찍어 주세요.");
        return false;
      }
      // 스케치에서는 카드 칸 대신 상단 문장·방울로 이어집니다.
      if (document.documentElement.dataset.design === root.DESIGN_SKETCH) {
        return show_sketch_face_reading(reading);
      }
      check_radio("mood", reading.mood_id);
      const label = document.getElementById("face_reading_label");
      const link = document.getElementById("face_reading_text");
      const face = document.getElementById("face_reading");
      if (!label || !link || !face) {
        console.error("얼굴 추천 글 칸을 찾지 못했습니다.");
        return false;
      }
      label.textContent = reading.label;
      link.textContent = reading.link_text;
      stop_kinetic_texts();
      root.set_content_text(els.card_lead, reading.lead_text || "");
      root.set_content_text(els.card_caution, reading.caution_text || "");
      if (typeof root.list_vignettes === "function") {
        const list = root.list_vignettes(reading.mood_id);
        if (list && list.length > 0) {
          const index = Math.floor(Math.random() * list.length);
          render_vignette(list[index]);
        }
      }
      const mood = root.MOODS.find(function match_mood(item) {
        return item.id === reading.mood_id;
      });
      if (els.card_mood && mood) {
        root.set_i18n_text(els.card_mood, "mood_" + mood.id);
      }
      if (els.result_card) {
        els.result_card.dataset.mood = reading.mood_id;
      }
      els.card_empty.hidden = true;
      els.card_head.hidden = false;
      els.card_body.hidden = false;
      show_face_slots(reading);
      // 한 문장 모드에서는 얼굴 형태가 고른 칸들 중 하나만 보입니다. 얼굴 추천 글은 숨습니다.
      sync_single_sentence(reading.mood_id, false);
      clear_messages();
      play_reveal();
      if (uses_card_arrival()) {
        face.focus({ preventScroll: true });
        play_aurora_arrival();
      }
      return true;
    } catch (error) {
      console.error("얼굴 추천 글을 보여주지 못했습니다. 감정을 직접 고른 뒤 뽑아 주세요.", error);
      show_error(root.MESSAGES.draw_failed);
      return false;
    }
  }

  /**
   * 고른 카드를 화면에 그립니다.
   */
  function render_card(card, options) {
    try {
      const keep_vignette = Boolean(options && options.keep_vignette);
      reset_face_reading();
      stop_kinetic_texts();
      root.set_i18n_text(els.card_mood, "mood_" + card.mood.id);
      root.set_content_text(els.card_lead, card.lead_text);
      root.set_content_text(els.card_caution, card.caution_text);
      render_wise_quotes(card.wise_quotes);
      if (!keep_vignette) {
        render_vignette(card.vignette);
      }
      els.result_card.dataset.mood = card.mood.id;
      els.card_empty.hidden = true;
      els.card_head.hidden = false;
      els.card_body.hidden = false;
      sync_single_sentence(card.mood.id, Boolean(options && options.keep_kind));
      if (!keep_vignette) {
        play_reveal();
      }
    } catch (error) {
      console.error("카드를 그리지 못했습니다.", error);
      show_error(root.MESSAGES.draw_failed);
    }
  }

  /**
   * 고른 기분과 현재 카드의 순번을 브라우저에 저장합니다.
   */
  function persist_card(validated, card) {
    const is_saved = root.save_card_state({
      version: root.STORAGE_VERSION,
      mood: validated.mood,
      offset: card.offset,
      date_key: card.date_key,
    });
    if (!is_saved) {
      show_status(root.MESSAGES.save_failed);
    }
    return is_saved;
  }

  /**
   * 이번 실행에서 타로에 처음 보여줄 달빛 사진 한 장을 뽑습니다.
   * 같은 실행 안에서는 같은 사진을 유지하고, 문장을 뽑으면 그날 순서로 돌아갑니다.
   */
  function random_startup_tarot_vignette() {
    try {
      if (startup_tarot_vignette) {
        return startup_tarot_vignette;
      }
      if (typeof root.list_vignettes !== "function") {
        console.error("타로 첫 그림 목록을 열지 못했습니다. 오늘의 그림을 그대로 둡니다.");
        return null;
      }
      const list = root.list_vignettes(root.MOOD_DEFAULT || "joy");
      if (!list || list.length === 0) {
        console.error("타로 첫 그림이 없습니다. 오늘의 그림을 그대로 둡니다.");
        return null;
      }
      const index = Math.floor(Math.random() * list.length);
      startup_tarot_vignette = list[index];
      return startup_tarot_vignette;
    } catch (error) {
      console.error("타로 첫 그림을 고르지 못했습니다. 오늘의 그림을 그대로 둡니다.", error);
      return null;
    }
  }

  /**
   * 타로를 처음 열었을 때만 그림 칸을 무작위 사진으로 바꿉니다.
   */
  function apply_startup_tarot_image(card) {
    if (!is_startup_tarot_active || !card) {
      return card;
    }
    if (document.documentElement.dataset.design !== root.DESIGN_TAROT) {
      return card;
    }
    const vignette = random_startup_tarot_vignette();
    if (!vignette) {
      return card;
    }
    card.vignette = vignette;
    return card;
  }

  /**
   * 만든 카드를 현재 카드로 삼아 화면에 그리고, 저장하고, 다음 그림을 미리 받아 둡니다.
   */
  function apply_card(validated, card, options) {
    apply_startup_tarot_image(card);
    current_card = card;
    render_card(card, options);
    // 타로에 있는 동안 캐릭터 칸은 숨겨져 있습니다. 풍경이 아니라 오로라 얼굴을 미리 걸어 둡니다.
    if (document.documentElement.dataset.design === root.DESIGN_TAROT) {
      place_hidden_aurora_face();
    }
    persist_card(validated, card);
    preload_next_vignette(validated, card);
  }

  /**
   * 검사에 통과한 입력으로 카드를 만들고 보여줍니다.
   */
  function draw_card(validated, offset, is_quiet) {
    const card = root.pick_today_phrase(validated, offset);
    if (!card) {
      show_error(root.MESSAGES.draw_failed, "draw_button");
      return null;
    }

    if (!is_quiet) {
      clear_messages();
    }
    apply_card(validated, card);
    return card;
  }

  /**
   * 고른 기분의 다음 문장과 그림을 보여줍니다.
   * 카드가 없으면 이번 실행의 첫 장을, 있으면 섞어 둔 다음 장을 엽니다.
   * 그림 아래의 문장 뽑기 버튼이 이 길을 씁니다.
   */
  function show_next_card(focus_id) {
    clear_messages();
    const validated = root.validate_input(collect_input());
    if (!validated.is_valid) {
      show_error(validated.message, validated.focus_id);
      return null;
    }

    const next_offset = current_card ? current_card.offset + 1 : 0;
    if (document.documentElement.dataset.design === root.DESIGN_TAROT) {
      is_startup_tarot_active = false;
    }
    const card = root.pick_today_phrase(validated, next_offset);
    if (!card) {
      console.error("다음 문장을 고르지 못했습니다.", next_offset);
      show_error(root.MESSAGES.draw_failed, focus_id);
      return null;
    }

    apply_card(validated, card);
    return card;
  }

  /**
   * 문장을 뽑을 때 그림이 가운데 나타났다가 올라가는 화면인지 확인합니다.
   * 오로라만 이 움직임을 씁니다. 타로는 카드를 뒤집습니다.
   */
  function uses_card_arrival() {
    try {
      const design = document.documentElement.dataset.design;
      return design === root.DESIGN_AURORA;
    } catch (error) {
      console.error("화면 종류를 확인하지 못했습니다. 그림 이동 없이 문장만 바꿉니다.", error);
      return false;
    }
  }

  /**
   * 움직임 줄이기를 켠 브라우저인지 확인합니다.
   */
  function prefers_reduced_motion() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (error) {
      console.error("움직임 설정을 확인하지 못했습니다.", error);
      return false;
    }
  }

  /**
   * 문장을 단어 묶음으로 드러내는 연출(js/kinetic_text.js)을 쓸 수 있는지 확인합니다.
   * 오로라의 밤의 한 줄, 스케치 비눗방울로 뽑은 문장에 씁니다.
   */
  function can_play_kinetic() {
    const design = document.documentElement.dataset.design;
    const is_kinetic_screen = design === root.DESIGN_AURORA || design === root.DESIGN_SKETCH;
    return is_kinetic_screen
      && !is_single_sentence_mode()
      && typeof root.play_kinetic_text === "function"
      && typeof root.swap_kinetic_text === "function"
      && typeof root.finish_kinetic_text === "function";
  }

  /**
   * 카드에 문장 칸 하나만 보이는 한 문장 모드(js/single_sentence.js)인지 확인합니다.
   */
  function is_single_sentence_mode() {
    return typeof root.is_single_sentence_active === "function" && root.is_single_sentence_active();
  }

  /**
   * 카드의 기분에 맞춰 한 문장 모드를 켜거나 끕니다. 오로라에서만 켭니다.
   * keep_kind가 참이면 전에 보이던 칸 종류를 그대로 씁니다.
   */
  function sync_single_sentence(mood_id, keep_kind) {
    try {
      if (typeof root.apply_single_sentence !== "function" || typeof root.clear_single_sentence !== "function") {
        return;
      }
      const is_aurora = document.documentElement.dataset.design === root.DESIGN_AURORA;
      if (is_aurora && root.is_single_sentence_mood(mood_id)) {
        root.apply_single_sentence({ keep_kind: Boolean(keep_kind) });
      } else {
        root.clear_single_sentence();
      }
    } catch (error) {
      console.error("한 문장 화면을 맞추지 못했습니다. 네 칸을 그대로 보여 줍니다.", error);
    }
  }

  /**
   * 새 문장을 넣기 전에 진행 중인 문장 연출을 멈춥니다.
   */
  function stop_kinetic_texts() {
    if (typeof root.stop_kinetic_text === "function") {
      root.stop_kinetic_text(els.card_lead);
    }
    if (typeof root.stop_single_sentence === "function") {
      root.stop_single_sentence();
    }
  }

  /**
   * 상단 문장 아래 장식을 준비하거나 숨깁니다.
   * 좋은말: 별빛 장식 / 타로: ◇ 장식. 등장은 reveal_sketch_quote_flourish에서 합니다.
   */
  function set_sketch_quote_flourish(is_show, options) {
    try {
      const flourish = document.getElementById("sketch_quote_flourish");
      if (!flourish) {
        return;
      }
      const is_tarot_question = Boolean(options && options.is_tarot_question);
      flourish.classList.remove("is_revealed", "is_good_word", "is_tarot_quote");
      flourish.hidden = !is_show;
      flourish.setAttribute("aria-hidden", is_show ? "false" : "true");
      if (!is_show) {
        delete flourish.dataset.isTarotQuestion;
        return;
      }
      if (is_tarot_question) {
        flourish.classList.add("is_tarot_quote");
        flourish.dataset.isTarotQuestion = "1";
        const sr = flourish.querySelector(".sketch_quote_flourish_sr");
        if (sr) {
          sr.textContent = "--◇--";
        }
      } else {
        flourish.classList.add("is_good_word");
        delete flourish.dataset.isTarotQuestion;
        const sr = flourish.querySelector(".sketch_quote_flourish_sr");
        if (sr) {
          sr.textContent = "· ✦ ·";
        }
      }
    } catch (error) {
      console.error("문장 아래 표기를 바꾸지 못했습니다.", error);
    }
  }

  /**
   * 장식을 문장 별빛과 같은 타이밍에 떠오르게 합니다.
   */
  function reveal_sketch_quote_flourish() {
    try {
      const flourish = document.getElementById("sketch_quote_flourish");
      if (!flourish || flourish.hidden) {
        return;
      }
      // 한 프레임 쉬어 transition이 처음부터 재생되게 합니다.
      window.requestAnimationFrame(function on_flourish_reveal_frame() {
        flourish.classList.add("is_revealed");
      });
    } catch (error) {
      console.error("질문 아래 표기를 나타내지 못했습니다.", error);
    }
  }

  /**
   * 스케치 문장 카드를 닫습니다.
   */
  function hide_sketch_result_card() {
    try {
      stop_sketch_quote_effects();
      set_sketch_quote_flourish(false);
      if (!els.result_card) {
        return;
      }
      els.result_card.classList.remove("is_sketch_open");
      delete els.result_card.dataset.isTarotQuestion;
      document.documentElement.style.removeProperty("--sketch_quote_top");
    } catch (error) {
      console.error("스케치 문장 카드를 숨기지 못했습니다.", error);
    }
  }

  /**
   * 스케치 상단에 문장 카드가 열려 있는지 확인합니다.
   */
  function is_sketch_quote_open() {
    return Boolean(els.result_card && els.result_card.classList.contains("is_sketch_open"));
  }

  /**
   * 지금 상단에 보이는 밤의 한 줄 글자를 읽습니다.
   * 번역 칸이면 한국어 원문(data-content-ko)을 우선합니다.
   */
  function read_sketch_open_lead_text() {
    try {
      if (!els.card_lead) {
        return "";
      }
      if (els.card_lead.dataset && els.card_lead.dataset.contentKo) {
        return String(els.card_lead.dataset.contentKo).trim();
      }
      return String(els.card_lead.textContent || "").trim();
    } catch (error) {
      console.error("상단 문장을 읽지 못했습니다.", error);
      return "";
    }
  }

  /**
   * 문장 카드를 위쪽 버튼 줄 바로 아래에 맞춥니다.
   * 스케치 상단 안내 문구는 없으므로, 버튼 줄을 기준으로 둡니다.
   */
  function place_sketch_result_card_under_title() {
    try {
      const top_bar = document.querySelector(".top_bar");
      if (!top_bar || !els.result_card) {
        return;
      }
      /* 버튼 줄 바로 아래보다 조금 더 내려 숨이 트이게 둡니다. */
      const gap_px = 28;
      const top_px = Math.round(top_bar.getBoundingClientRect().bottom + gap_px);
      document.documentElement.style.setProperty("--sketch_quote_top", top_px + "px");
    } catch (error) {
      console.error("스케치 문장 위치를 버튼 줄 아래에 맞추지 못했습니다.", error);
    }
  }

  /**
   * 스케치 상단 문장에 걸려 있는 키네틱·별빛 연출을 멈춥니다.
   */
  function stop_sketch_quote_effects() {
    try {
      if (!els.card_lead) {
        return;
      }
      els.card_lead.style.opacity = "";
      const flourish = document.getElementById("sketch_quote_flourish");
      if (flourish) {
        flourish.classList.remove("is_revealed");
      }
      if (typeof root.stop_kinetic_text === "function") {
        root.stop_kinetic_text(els.card_lead);
      }
      if (typeof root.stop_sparkle_text === "function") {
        root.stop_sparkle_text(els.card_lead);
      }
    } catch (error) {
      console.error("스케치 문장 연출을 멈추지 못했습니다.", error);
    }
  }

  /**
   * 오로라와 같은 기준으로 별빛(모션그래픽) 효과를 골라 상단 문장에 재생합니다.
   */
  function play_sketch_quote_sparkle() {
    try {
      if (!els.card_lead || typeof root.play_sparkle_text !== "function") {
        return;
      }
      const style = typeof root.pick_sparkle_style === "function"
        ? root.pick_sparkle_style("burst")
        : "burst";
      const host = els.card_lead.closest(".verse_lead")
        || els.card_lead.parentElement
        || els.result_card;
      // pace > 1 이면 모션그래픽이 그만큼 천천히 재생됩니다(스케치만 살짝 느리게).
      root.play_sparkle_text(els.card_lead, {
        style: style,
        canvas_host: host,
        pace: 1.35,
      });
    } catch (error) {
      console.error("스케치 문장 연출을 시작하지 못했습니다. 문장은 그대로 보여 줍니다.", error);
    }
  }

  /**
   * 지금 상단 문장이 타로 '오늘의 질문'인지 확인합니다.
   */
  function is_sketch_open_quote_tarot() {
    try {
      return Boolean(
        els.result_card && els.result_card.dataset.isTarotQuestion === "1"
      );
    } catch (error) {
      console.error("타로 질문 여부를 확인하지 못했습니다.", error);
      return false;
    }
  }

  /**
   * 상단 문장을 작은 비눗방울로 접어 하단으로 보냅니다.
   * 타로 질문이면 방울 안에 타로 뒷면 + 초승달을 넣습니다.
   */
  function dismiss_sketch_quote_to_bubble() {
    try {
      if (!is_sketch_quote_open()) {
        return;
      }
      const lead_text = read_sketch_open_lead_text();
      const is_tarot_question = is_sketch_open_quote_tarot();
      const from_rect = els.result_card.getBoundingClientRect();
      stop_sketch_quote_effects();
      hide_sketch_result_card();
      if (lead_text && typeof root.spawn_sketch_quote_bubble === "function") {
        root.spawn_sketch_quote_bubble(lead_text, from_rect, {
          is_tarot_question: is_tarot_question,
        });
      }
    } catch (error) {
      console.error("문장을 비눗방울로 접지 못했습니다.", error);
    }
  }

  /**
   * 상단에 문장을 펼칩니다. 바탕 반짝임과 아래 표기는 쓰지 않습니다.
   * options.is_tarot_question: 타로 질문이면 접을 때 초승달 방울로 보냅니다.
   */
  function open_sketch_quote_with_text(lead_text, options) {
    try {
      const text = String(lead_text || "").trim();
      if (!text || !els.card_lead || !els.result_card) {
        return;
      }
      const is_tarot_question = Boolean(options && options.is_tarot_question);
      stop_sketch_quote_effects();
      place_sketch_result_card_under_title();
      els.result_card.classList.add("is_sketch_open");
      // 접을 때 타로 질문 방울인지 구분하려고, 보이는 표기 없이 표시만 남깁니다.
      if (is_tarot_question) {
        els.result_card.dataset.isTarotQuestion = "1";
      } else {
        delete els.result_card.dataset.isTarotQuestion;
      }
      if (typeof root.set_content_text === "function") {
        root.set_content_text(els.card_lead, text);
      } else {
        els.card_lead.textContent = text;
      }
      // 하단 표기는 좋은말, 타로, 얼굴 문장 모두 숨깁니다.
      set_sketch_quote_flourish(false);
      if (els.card_empty) {
        els.card_empty.hidden = true;
      }
      if (els.card_body) {
        els.card_body.hidden = false;
      }
      // 스케치에서는 card_reveal(우측 점프→중앙)과 바탕 반짝임을 쓰지 않습니다.
      els.result_card.classList.remove("is_revealing");
      els.card_lead.style.opacity = "";
      window.requestAnimationFrame(function on_open_sketch_quote_layout() {
        place_sketch_result_card_under_title();
      });
    } catch (error) {
      console.error("상단 문장을 펼치지 못했습니다.", error);
    }
  }

  /**
   * 상단 문장이 펼쳐질 목표 위치를 계산합니다. (물방울이 날아갈 도착점)
   */
  function get_sketch_quote_fly_target_rect() {
    try {
      place_sketch_result_card_under_title();
      if (els.result_card && is_sketch_quote_open()) {
        return els.result_card.getBoundingClientRect();
      }
      const top_raw = window.getComputedStyle(document.documentElement)
        .getPropertyValue("--sketch_quote_top")
        .trim();
      const top_px = parseFloat(top_raw) || 120;
      const width_px = Math.min(window.innerWidth * 0.92, 440);
      const left_px = (window.innerWidth - width_px) / 2;
      const height_px = 56;
      return {
        left: left_px,
        top: top_px,
        width: width_px,
        height: height_px,
        right: left_px + width_px,
        bottom: top_px + height_px,
      };
    } catch (error) {
      console.error("문장 도착 위치를 계산하지 못했습니다.", error);
      return {
        left: window.innerWidth * 0.1,
        top: 120,
        width: window.innerWidth * 0.8,
        height: 56,
        right: window.innerWidth * 0.9,
        bottom: 176,
      };
    }
  }

  /**
   * 하단 문장 비눗방울을 누르면 위로 올라가며 상단 문장으로 펼칩니다.
   */
  function on_sketch_quote_bubble_open(lead_text, bubble_el) {
    try {
      if (document.documentElement.dataset.design !== root.DESIGN_SKETCH) {
        return;
      }
      const text = String(lead_text || "").trim();
      if (!text) {
        return;
      }
      // 이미 상단에 문장이 있으면 먼저 방울로 접어, 여러 문장이 쌓이게 합니다.
      if (is_sketch_quote_open()) {
        dismiss_sketch_quote_to_bubble();
      }

      const is_tarot_question = Boolean(
        bubble_el && bubble_el.dataset && bubble_el.dataset.isTarotQuestion === "1"
      );
      const target_rect = get_sketch_quote_fly_target_rect();
      const open_quote = function open_quote_after_fly() {
        open_sketch_quote_with_text(text, { is_tarot_question: is_tarot_question });
      };

      // 물방울이 위로 올라가며 문장 자리로 변한 뒤, 별빛 문장을 펼칩니다.
      if (bubble_el && typeof root.fly_sketch_quote_bubble_to_top === "function") {
        root.fly_sketch_quote_bubble_to_top(bubble_el, target_rect, open_quote);
        return;
      }
      if (typeof root.remove_sketch_quote_bubble === "function") {
        root.remove_sketch_quote_bubble(bubble_el);
      } else if (bubble_el && bubble_el.parentNode) {
        bubble_el.parentNode.removeChild(bubble_el);
      }
      open_quote();
    } catch (error) {
      console.error("저장된 문장 방울을 열지 못했습니다. 다시 눌러 주세요.", error);
    }
  }

  // 화면 전환이 끝난 뒤, 위치 표시가 잠시 머물다 사라지기까지 기다리는 시간입니다.
  const SCREEN_RAIL_AFTER_MS = 1800;
  // 위치 막대가 오른쪽에서 날아오거나, 다시 오른쪽으로 사라지는 시간입니다. CSS와 같게 둡니다.
  const SCREEN_RAIL_MOVE_MS = 840;
  // 버튼을 눌러 화면을 바꿀 때, 막대가 채워지는 기본 시간입니다. 화면 밀기와 비슷합니다.
  const SCREEN_RAIL_FILL_MS = 540;
  let screen_rail_timer = 0;
  // 채우기가 끝난 뒤 남은 표시를 지우는 타이머입니다.
  let screen_rail_fill_timer = 0;
  // 채우기를 다시 시작하면 이전 채우기를 무시하는 번호표입니다.
  let screen_rail_fill_token = 0;
  // 직전에 막대가 가리킨 칸입니다. 처음 보여 줄 때는 -1입니다.
  let last_screen_rail_index = -1;
  // 지금 흰 채우기가 진행 중이면 참입니다.
  let is_screen_rail_filling = false;
  // 빈곳을 눌러 켜 둔 위치 표시는 다시 누를 때까지 유지합니다.
  let is_screen_rail_pinned = false;
  // 화면을 민 직후의 클릭이 위치 표시를 다시 켜거나 끄지 않게 합니다.
  let screen_rail_ignore_click_until = 0;
  // 오른쪽으로 날아가 사라지는 중이면 참입니다. 이때는 다시 불러올 수 있습니다.
  let is_screen_rail_leaving = false;
  // 사라짐 움직임이 끝난 뒤 hidden을 켜는 타이머입니다.
  let screen_rail_leave_timer = 0;

  /**
   * 움직임 줄이기를 켠 브라우저인지 확인합니다.
   */
  function prefers_still_rail_motion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (error) {
      console.error("움직임 설정을 확인하지 못했습니다.", error);
      return false;
    }
  }

  /**
   * 음악 목록이 열려 있으면 다섯 번째 칸, 읽을거리 장이면 두 번째 칸을 고릅니다.
   */
  function read_screen_rail_index() {
    if (document.documentElement.classList.contains("is_music_list_open")) {
      return 4;
    }
    if (document.documentElement.classList.contains("is_read_page")) {
      return 1;
    }
    return screen_rail_index_for_design(document.documentElement.dataset.design);
  }

  /**
   * 화면 이름을 위치 표시 칸 번호로 바꿉니다.
   * 순서는 스케치, 읽을거리, 오로라, 타로, 뮤직입니다.
   */
  function screen_rail_index_for_design(design) {
    if (design === (root.PAGE_READ || "read")) {
      return 1;
    }
    if (design === root.DESIGN_AURORA) {
      return 2;
    }
    if (design === root.DESIGN_TAROT) {
      return 3;
    }
    return 0;
  }

  /**
   * 한 칸에 남은 채우기 표시를 지우고, 평소 흰색 막대로 되돌립니다.
   */
  function clear_screen_rail_fill(slot) {
    if (!slot) {
      return;
    }
    slot.classList.remove("is_filling", "is_fill_up", "is_fill_down");
    slot.style.removeProperty("--rail_fill");
    slot.style.removeProperty("--rail_fill_ms");
  }

  /**
   * 진행 중인 채우기를 멈추고 모든 칸을 평소 모습으로 되돌립니다.
   */
  function stop_screen_rail_fill() {
    screen_rail_fill_token += 1;
    window.clearTimeout(screen_rail_fill_timer);
    screen_rail_fill_timer = 0;
    is_screen_rail_filling = false;
    const rail = document.getElementById("screen_rail");
    if (!rail) {
      return;
    }
    rail.querySelectorAll(".screen_rail_slot").forEach(clear_screen_rail_fill);
  }

  /**
   * 화면 전환이 끝난 뒤, 잠시 보여 주고 위치 표시를 숨깁니다.
   * 빈곳을 눌러 켜 둔 경우에는 다시 누르기 전까지 숨기지 않습니다.
   */
  function schedule_screen_rail_hide() {
    window.clearTimeout(screen_rail_timer);
    screen_rail_timer = 0;
    if (is_screen_rail_pinned) {
      return;
    }
    screen_rail_timer = window.setTimeout(hide_screen_rail, SCREEN_RAIL_AFTER_MS);
  }

  /**
   * 위치 막대가 화면에 보이거나, 날아오는 중이면 참입니다.
   * 오른쪽으로 사라지는 중이면 거짓입니다.
   */
  function is_screen_rail_open(rail) {
    return Boolean(rail && !rail.hidden && !is_screen_rail_leaving);
  }

  /**
   * 사라지는 움직임을 멈추고, 다시 나타날 수 있게 표시를 되돌립니다.
   */
  function cancel_screen_rail_leave() {
    window.clearTimeout(screen_rail_leave_timer);
    screen_rail_leave_timer = 0;
    is_screen_rail_leaving = false;
  }

  /**
   * 숨어 있던 위치 표시를 오른쪽 바깥에서 제자리로 날려 보냅니다.
   */
  function play_screen_rail_enter(rail) {
    rail.classList.remove("is_shown");
    if (prefers_still_rail_motion()) {
      rail.classList.add("is_shown");
      return;
    }
    // 오른쪽 밖 위치를 먼저 그린 뒤 제자리로 옮겨야 날아오는 움직임이 보입니다.
    void rail.offsetWidth;
    window.requestAnimationFrame(function start_screen_rail_enter() {
      rail.classList.add("is_shown");
    });
  }

  /**
   * 위치 표시를 화면에 올립니다. 채우기 방향은 호출한 쪽에서 정합니다.
   * 숨어 있거나 사라지는 중이면 오른쪽에서 다시 날아옵니다.
   */
  function reveal_screen_rail(should_animate) {
    const rail = document.getElementById("screen_rail");
    if (!rail) {
      console.error("화면 위치 표시를 찾지 못했습니다.");
      return;
    }
    const was_away = rail.hidden || is_screen_rail_leaving;
    cancel_screen_rail_leave();
    paint_screen_rail({ animate: should_animate === true });
    rail.hidden = false;
    rail.setAttribute("aria-hidden", "false");
    if (was_away) {
      play_screen_rail_enter(rail);
    } else {
      rail.classList.add("is_shown");
    }
  }

  /**
   * 새 칸의 둥근 막대를 화면이 넘어가는 방향으로 서서히 채웁니다.
   * 칸 번호가 커지면 아래에서 위로, 작아지면 위에서 아래로 채웁니다.
   */
  function start_screen_rail_fill(slot, is_fill_up, duration_ms) {
    const token = ++screen_rail_fill_token;
    const fill_ms = Math.max(180, duration_ms || SCREEN_RAIL_FILL_MS);
    is_screen_rail_filling = true;
    slot.classList.add("is_filling", is_fill_up ? "is_fill_up" : "is_fill_down");
    slot.style.setProperty("--rail_fill_ms", fill_ms + "ms");
    slot.style.setProperty("--rail_fill", "0%");
    // 0%를 먼저 그린 뒤 100%로 바꿔야 채우기가 중간부터 건너뛰지 않습니다.
    void slot.offsetWidth;
    window.requestAnimationFrame(function grow_screen_rail_fill() {
      if (token !== screen_rail_fill_token) {
        return;
      }
      slot.style.setProperty("--rail_fill", "100%");
    });
    window.clearTimeout(screen_rail_fill_timer);
    screen_rail_fill_timer = window.setTimeout(function finish_screen_rail_fill() {
      if (token !== screen_rail_fill_token) {
        return;
      }
      is_screen_rail_filling = false;
      clear_screen_rail_fill(slot);
    }, fill_ms + 40);
  }

  /**
   * 위치 표시의 막대를 지정한 칸으로 옮깁니다.
   * animate가 참이고 칸이 바뀌면, 새 막대를 이동 방향에 맞춰 채웁니다.
   */
  function paint_screen_rail(options) {
    const rail = document.getElementById("screen_rail");
    if (!rail) {
      return;
    }
    const settings = options || {};
    const here = typeof settings.here === "number" ? settings.here : read_screen_rail_index();
    const previous = last_screen_rail_index;
    const can_animate = settings.animate === true
      && previous >= 0
      && previous !== here
      && !prefers_still_rail_motion();
    // 같은 칸으로 이미 채우는 중이면, 화면이 확정되어도 채우기를 다시 시작하지 않습니다.
    if (is_screen_rail_filling && previous === here) {
      return;
    }
    stop_screen_rail_fill();
    const slots = rail.querySelectorAll(".screen_rail_slot");
    slots.forEach(function mark_slot(slot, index) {
      slot.classList.toggle("is_here", index === here);
    });
    last_screen_rail_index = here;
    if (can_animate && slots[here]) {
      start_screen_rail_fill(slots[here], here > previous, settings.duration_ms);
    }
  }

  /**
   * 위치 표시를 오른쪽 바깥으로 날려 보낸 뒤 숨깁니다.
   * 나타날 때와 같이, 바로 지우지 않고 움직임이 끝난 다음에 감춥니다.
   */
  function hide_screen_rail() {
    const rail = document.getElementById("screen_rail");
    window.clearTimeout(screen_rail_timer);
    screen_rail_timer = 0;
    is_screen_rail_pinned = false;
    stop_screen_rail_fill();
    last_screen_rail_index = -1;
    if (!rail || rail.hidden || is_screen_rail_leaving) {
      return;
    }
    try {
      rail.classList.remove("is_shown");
      rail.setAttribute("aria-hidden", "true");
      is_screen_rail_leaving = true;
      const finish_hide = function finish_screen_rail_hide() {
        screen_rail_leave_timer = 0;
        if (!is_screen_rail_leaving) {
          return;
        }
        rail.hidden = true;
        is_screen_rail_leaving = false;
      };
      if (prefers_still_rail_motion()) {
        finish_hide();
        return;
      }
      screen_rail_leave_timer = window.setTimeout(finish_hide, SCREEN_RAIL_MOVE_MS);
    } catch (error) {
      console.error("위치 표시를 숨기지 못했습니다. 화면을 한 번 더 눌러 주세요.", error);
      rail.hidden = true;
      is_screen_rail_leaving = false;
    }
  }

  /**
   * 스케치 하단 감정 카드가 지금 보이는지 확인합니다.
   */
  function is_sketch_mood_shown() {
    return !document.documentElement.classList.contains("is_sketch_mood_tucked");
  }

  /**
   * 스케치 하단 감정 카드를 아래·위로 밀어 넣거나 다시 꺼냅니다.
   * 처음 시작할 때는 지금처럼 보이는 상태를 유지합니다.
   */
  function set_sketch_mood_shown(is_shown) {
    const panel = document.querySelector(".layout > .panel");
    try {
      document.documentElement.classList.toggle("is_sketch_mood_tucked", !is_shown);
      if (panel) {
        panel.setAttribute("aria-hidden", is_shown ? "false" : "true");
      }
    } catch (error) {
      console.error("감정 카드를 움직이지 못했습니다. 화면을 한 번 더 눌러 주세요.", error);
    }
  }

  /**
   * 빈곳을 누르면 감정 카드를 아래로 숨기고, 다시 누르면 위로 올립니다.
   */
  function toggle_sketch_mood_cards() {
    set_sketch_mood_shown(!is_sketch_mood_shown());
  }

  /**
   * 빈곳을 눌러 위치 표시를 켜고, 다시 누르면 끕니다.
   * 처음 나타날 때는 방향 채우기 없이 바로 흰색으로 채웁니다.
   */
  function toggle_screen_rail() {
    try {
      const rail = document.getElementById("screen_rail");
      if (!rail) {
        console.error("화면 위치 표시를 찾지 못했습니다.");
        return;
      }
      if (is_screen_rail_open(rail)) {
        hide_screen_rail();
        return;
      }
      is_screen_rail_pinned = true;
      window.clearTimeout(screen_rail_timer);
      screen_rail_timer = 0;
      reveal_screen_rail(false);
    } catch (error) {
      console.error("화면 위치 표시를 바꾸지 못했습니다. 위쪽 버튼으로 화면을 확인할 수 있습니다.", error);
    }
  }

  /**
   * 빈곳을 먼저 누르지 않고 화면을 밀어도 위치 표시를 보여 줍니다.
   * 전환이 끝나기 전에는 숨기지 않습니다.
   */
  function on_screen_rail_swipe() {
    try {
      screen_rail_ignore_click_until = Date.now() + 700;
      window.clearTimeout(screen_rail_timer);
      screen_rail_timer = 0;
      const rail = document.getElementById("screen_rail");
      if (!rail || is_screen_rail_open(rail)) {
        return;
      }
      is_screen_rail_pinned = false;
      reveal_screen_rail(false);
    } catch (error) {
      console.error("화면을 미는 동안 위치 표시를 보여 주지 못했습니다.", error);
    }
  }

  /**
   * 표시가 보이는 동안 화면이나 음악 목록이 바뀌면 막대를 옮기고 채웁니다.
   */
  function sync_screen_rail() {
    const rail = document.getElementById("screen_rail");
    if (!is_screen_rail_open(rail)) {
      return;
    }
    try {
      paint_screen_rail({ animate: true });
    } catch (error) {
      console.error("화면 위치 표시를 바꾸지 못했습니다. 위쪽 버튼으로 화면을 확인할 수 있습니다.", error);
    }
  }

  /**
   * 화면이 밀려 넘어가기 시작하면, 도착할 칸을 그 방향으로 채웁니다.
   * 밀기가 끝난 뒤 화면이 확정되어도 같은 칸이면 채우기를 다시 하지 않습니다.
   */
  function on_screen_rail_slide_start(event) {
    try {
      const rail = document.getElementById("screen_rail");
      if (!rail) {
        return;
      }
      window.clearTimeout(screen_rail_timer);
      screen_rail_timer = 0;
      if (!is_screen_rail_open(rail)) {
        is_screen_rail_pinned = false;
        reveal_screen_rail(false);
      }
      const detail = event && event.detail ? event.detail : {};
      const here = screen_rail_index_for_design(detail.next_design);
      paint_screen_rail({
        animate: true,
        here: here,
        duration_ms: detail.duration_ms
      });
    } catch (error) {
      console.error("화면이 넘어가는 동안 위치 표시를 채우지 못했습니다.", error);
    }
  }

  /**
   * 화면 전환이 끝나면 잠시 뒤 위치 표시를 숨깁니다.
   */
  function on_screen_rail_slide_settled() {
    try {
      const rail = document.getElementById("screen_rail");
      if (!is_screen_rail_open(rail)) {
        return;
      }
      schedule_screen_rail_hide();
    } catch (error) {
      console.error("화면 전환 뒤 위치 표시를 숨기지 못했습니다.", error);
    }
  }

  /**
   * 음악 목록이 열리고 닫힐 때 위치 표시를 맞춥니다.
   */
  function bind_screen_rail_music() {
    try {
      let was_music_open = document.documentElement.classList.contains("is_music_list_open");
      const observer = new MutationObserver(function on_music_class() {
        const is_music_open = document.documentElement.classList.contains("is_music_list_open");
        if (is_music_open === was_music_open) {
          return;
        }
        was_music_open = is_music_open;
        sync_screen_rail();
        // 밀어서 음악 목록을 연 경우에는 전환이 끝난 뒤 잠시 머물다 숨깁니다.
        const rail = document.getElementById("screen_rail");
        if (is_screen_rail_open(rail) && !is_screen_rail_pinned) {
          schedule_screen_rail_hide();
        }
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    } catch (error) {
      console.error("음악 목록과 위치 표시를 연결하지 못했습니다.", error);
    }
  }

  /**
   * 캐릭터·문장 방울·버튼이 아닌 빈 우주를 누르면 위치 표시를 켜거나 끄고,
   * 상단 문장이 열려 있으면 그 문장을 방울로 접습니다.
   */
  function on_sketch_empty_space_click(event) {
    try {
      const is_sketch_or_read = document.documentElement.dataset.design === root.DESIGN_SKETCH
        || document.documentElement.classList.contains("is_read_page");
      if (!is_sketch_or_read) {
        return;
      }
      if (Date.now() < screen_rail_ignore_click_until) {
        return;
      }
      const target = event && event.target;
      if (!target || typeof target.closest !== "function") {
        return;
      }
      // 캐릭터·문장 방울·기분·상단 띠·문장 카드 자체는 빈 공간이 아닙니다.
      if (
        target.closest(
          "#sketch_float_joy_hit, #sketch_float_joy_wrap, " +
          "#sketch_float_tarot_hit, #sketch_float_tarot_wrap, " +
          "#sketch_float_face_hit, #sketch_float_face_wrap, .sketch_quote_bubble, " +
          ".mood_grid, .top_bar, #result_card, .lang_box, .music_box, .design_hint, " +
          "#site_read, button, a, input, label"
        )
      ) {
        return;
      }
      toggle_screen_rail();
      toggle_sketch_mood_cards();
      if (is_sketch_quote_open()) {
        dismiss_sketch_quote_to_bubble();
      }
    } catch (error) {
      console.error("빈 공간 터치를 처리하지 못했습니다.", error);
    }
  }

  /**
   * 스케치 캐릭터 비눗방울을 누르면 다음 문장을 뽑고 상단에 키네틱으로 보여 줍니다.
   * 이미 상단에 문장이 있으면 그걸 먼저 작은 방울로 접은 뒤 새 문장을 엽니다.
   * options.skip_pose_change: 감정 버튼처럼 이미 캐릭터를 바꿨으면 true
   */
  function on_sketch_bubble_tap(options) {
    try {
      if (document.documentElement.dataset.design !== root.DESIGN_SKETCH) {
        return;
      }
      const settings = options || {};
      const should_change_pose = settings.skip_pose_change !== true;
      stop_intro_faces_for_user();
      if (typeof root.clear_single_sentence === "function") {
        root.clear_single_sentence();
      }
      // 다음 문장으로 바뀔 때, 지금 보던 문장은 하단 비눗방울로 남깁니다.
      if (is_sketch_quote_open()) {
        dismiss_sketch_quote_to_bubble();
      }
      const card = show_next_card("sketch_float_joy_hit");
      if (!card) {
        return;
      }
      // 방울을 직접 누르면 다른 캐릭터로 바꿉니다. (중앙 환영은 띄우지 않습니다.)
      if (should_change_pose && typeof root.change_sketch_float_pose_random === "function") {
        root.change_sketch_float_pose_random();
      }
      const lead_text = card.lead_text || "";
      open_sketch_quote_with_text(lead_text);
    } catch (error) {
      console.error("비눗방울에서 문장을 뽑지 못했습니다. 다시 눌러 주세요.", error);
      show_error(root.MESSAGES.draw_failed, "sketch_float_joy_hit");
    }
  }

  /**
   * 스케치 타로 비눗방울을 누르면 뒷면에서 앞면(타로 캐릭터)으로 열고,
   * 타로 덱의 다음 카드 '오늘의 질문'을 상단에 펼칩니다.
   */
  function on_sketch_tarot_bubble_tap() {
    try {
      if (document.documentElement.dataset.design !== root.DESIGN_SKETCH) {
        return;
      }
      stop_intro_faces_for_user();
      if (typeof root.clear_single_sentence === "function") {
        root.clear_single_sentence();
      }
      if (is_sketch_quote_open()) {
        dismiss_sketch_quote_to_bubble();
      }
      if (typeof root.take_next_tarot_card !== "function") {
        console.error("타로 카드를 꺼내는 기능을 찾지 못했습니다.");
        show_error(root.MESSAGES.draw_failed, "sketch_float_tarot_hit");
        return;
      }
      const tarot_card = root.take_next_tarot_card();
      if (!tarot_card || !tarot_card.question) {
        show_error(root.MESSAGES.draw_failed, "sketch_float_tarot_hit");
        return;
      }
      // 뒷면 → 뽑힌 카드의 타로 캐릭터(앞면)로 뒤집습니다. (중앙 환영은 띄우지 않습니다.)
      if (typeof root.set_float_tarot_card_face === "function") {
        root.set_float_tarot_card_face(tarot_card);
      }
      // 타로 태그와 같은 '오늘의 질문'을 상단 문장으로 보여 줍니다.
      open_sketch_quote_with_text(tarot_card.question, { is_tarot_question: true });
    } catch (error) {
      console.error("타로 비눗방울에서 질문을 뽑지 못했습니다. 다시 눌러 주세요.", error);
      show_error(root.MESSAGES.draw_failed, "sketch_float_tarot_hit");
    }
  }

  /**
   * 그림이 제자리에 도착하면 문장을 드러냅니다.
   * 한 문장 모드는 고른 칸을 별빛으로, 네 칸 모드는 밤의 한 줄을 단어 묶음으로 보여 줍니다.
   */
  function play_lead_kinetic() {
    try {
      if (is_single_sentence_mode() && typeof root.play_single_sentence === "function") {
        root.play_single_sentence();
        return;
      }
      if (can_play_kinetic()) {
        root.play_kinetic_text(els.card_lead);
      }
    } catch (error) {
      console.error("문장 연출을 시작하지 못했습니다. 문장은 그대로 보여 줍니다.", error);
    }
  }

  /**
   * 날아다니던 그림을 카드 안의 제자리로 되돌립니다.
   */
  function release_flying_image() {
    try {
      const image = els.card_vignette;
      if (!image) {
        return;
      }
      const hold = document.getElementById("card_vignette_hold");
      if (hold && hold.parentNode) {
        hold.parentNode.insertBefore(image, hold.nextSibling);
        hold.remove();
      }
      image.classList.remove("is_aurora_flight");
      image.style.position = "";
      image.style.zIndex = "";
      image.style.margin = "";
      image.style.left = "";
      image.style.top = "";
      image.style.width = "";
      image.style.height = "";
      if (els.result_card) {
        els.result_card.classList.remove("is_aurora_hold", "is_aurora_arriving");
      }
    } catch (error) {
      console.error("그림을 제자리로 되돌리지 못했습니다.", error);
    }
  }

  /**
   * 요소의 한가운데가 화면 한가운데에 오도록 스크롤 위치를 계산합니다.
   */
  function scroll_top_for_center(element) {
    const rect = element.getBoundingClientRect();
    const next_top = rect.top + window.scrollY + rect.height / 2 - window.innerHeight / 2;
    return Math.max(0, next_top);
  }

  /**
   * 문장 뽑기 버튼이 내려가도 되는 화면 위쪽 한계입니다.
   * 디자인 버튼 막대는 스크롤해도 위에 붙어 있으므로, 그 막대 아래로 12px을 비웁니다.
   */
  function arrival_top_gap() {
    try {
      const bar = document.querySelector(".top_bar");
      const bar_bottom = bar ? bar.getBoundingClientRect().bottom : 0;
      return Math.max(16, Math.ceil(bar_bottom) + 12);
    } catch (error) {
      console.error("위쪽 막대 높이를 읽지 못했습니다. 버튼은 화면 위 16px에 둡니다.", error);
      return 16;
    }
  }

  /**
   * 문장 뽑기 버튼부터 격언 2까지를 한 묶음으로 보고, 그 한가운데가 화면 한가운데에 오게 합니다.
   * 문장 줄수가 많아 묶음이 길면 버튼을 위쪽 막대 아래에 남기고, 아래 문장만 더 내려갑니다.
   * 격언이 없으면 문장 칸 전체를 기준으로 삼습니다.
   */
  function scroll_top_for_arrival() {
    try {
      if (is_single_sentence_mode()) {
        return scroll_top_for_single_arrival();
      }
      const start = els.draw_button;
      const has_second_quote = els.wise_quote_second && !els.wise_quote_second.hidden;
      const end = has_second_quote ? els.wise_quote_second : els.card_body;
      if (!start || !end) {
        return scroll_top_for_center(els.card_body);
      }
      const start_rect = start.getBoundingClientRect();
      const end_rect = end.getBoundingClientRect();
      const top = start_rect.top + window.scrollY;
      const bottom = end_rect.bottom + window.scrollY;
      const centered = top + (bottom - top) / 2 - window.innerHeight / 2;
      const button_limit = Math.max(0, top - arrival_top_gap());
      return Math.max(0, Math.min(centered, button_limit));
    } catch (error) {
      console.error("문장 묶음의 위치를 계산하지 못했습니다. 문장 칸만 가운데로 맞춥니다.", error);
      return scroll_top_for_center(els.card_body);
    }
  }

  /**
   * 한 문장 모드는 칸이 짧아도 다른 기분과 같은 자리, 곧 위쪽 막대 바로 아래에 문장 뽑기 버튼을 둡니다.
   */
  function scroll_top_for_single_arrival() {
    if (!els.draw_button) {
      return scroll_top_for_center(els.card_body);
    }
    const button_top = els.draw_button.getBoundingClientRect().top + window.scrollY;
    const scroll_top = Math.max(0, button_top - arrival_top_gap());
    single_layout_scroll_top = scroll_top;
    fit_single_sentence_layout(scroll_top);
    return scroll_top;
  }

  /**
   * 한 문장 모드에서 스크롤이 scroll_top에 멈췄을 때를 기준으로 문장 칸 높이를 늘립니다.
   * 맺음말 영역(푸터)은 화면 맨 아래에 닿고, 문장은 화면 세로 가운데에 옵니다.
   * 칸 안에서는 CSS가 문장을 가운데에 두므로, 문장 길이가 바뀌어도 다시 계산하지 않아도 됩니다.
   */
  function fit_single_sentence_layout(scroll_top) {
    const body = els.card_body;
    if (!body) {
      return;
    }
    try {
      body.style.removeProperty("--single_body_height");
      body.style.removeProperty("--single_shift_top");
      body.style.removeProperty("--single_shift_bottom");
      // 맺음말 영역(푸터)이 페이지의 마지막 요소이므로, 그 아래 끝을 화면 맨 아래 기준으로 씁니다.
      const footer_end = document.querySelector(".epilogue");
      if (!is_single_sentence_mode() || !footer_end) {
        return;
      }
      const body_rect = body.getBoundingClientRect();
      const body_top = body_rect.top + window.scrollY;
      const body_bottom = body_rect.bottom + window.scrollY;
      const epilogue_bottom = footer_end.getBoundingClientRect().bottom + window.scrollY + SINGLE_SCREEN_BOTTOM_GAP;
      const screen_bottom = scroll_top + window.innerHeight;
      const extra = screen_bottom - epilogue_bottom;
      // 글이 이미 화면보다 길면 늘리지 않습니다.
      if (extra <= 0) {
        return;
      }
      // 칸 위쪽(화면 위~칸 위)과 아래쪽(칸 아래~화면 아래) 높이가 같아야 칸 가운데가 화면 가운데입니다.
      const space_above = body_top - scroll_top;
      const space_below = epilogue_bottom - body_bottom;
      let shift = space_above - space_below;
      body.style.setProperty("--single_body_height", Math.round(body_rect.height + extra) + "px");
      apply_single_shift(body, shift);
      // 칸 안에는 라벨과 인물 이름도 있으므로, 문장 줄 자체의 가운데를 한 번 더 화면 가운데로 옮깁니다.
      // 아래 여백이 1px 늘면 내용은 0.5px 올라가므로 차이의 두 배만큼 고칩니다.
      const sentence = body.querySelector(".is_single_pick .sentence");
      if (sentence) {
        const sentence_rect = sentence.getBoundingClientRect();
        const sentence_center = sentence_rect.top + window.scrollY + sentence_rect.height / 2;
        const screen_center = scroll_top + window.innerHeight / 2;
        shift += (sentence_center - screen_center) * 2;
        apply_single_shift(body, shift);
      }
    } catch (error) {
      console.error("한 문장 화면의 높이를 맞추지 못했습니다. 기본 배치로 보여 줍니다.", error);
    }
  }

  /**
   * shift가 양수면 아래 여백을, 음수면 위 여백을 늘려 칸 안의 내용을 위아래로 옮깁니다.
   */
  function apply_single_shift(body, shift) {
    body.style.setProperty("--single_shift_top", Math.round(Math.max(0, -shift)) + "px");
    body.style.setProperty("--single_shift_bottom", Math.round(Math.max(0, shift)) + "px");
  }

  /**
   * 문장 묶음이 화면 한가운데까지 내려갈 빈칸을 아래에 더합니다.
   */
  function ensure_scroll_room(scroll_top) {
    const page = document.documentElement;
    page.style.paddingBottom = "0px";
    const max_scroll = page.scrollHeight - window.innerHeight;
    const deficit = scroll_top - max_scroll;
    if (deficit > 1) {
      page.style.paddingBottom = Math.ceil(deficit + 16) + "px";
    } else {
      page.style.paddingBottom = "";
    }
  }

  /**
   * 고정된 그림의 위치와 크기를 한 번에 넣습니다.
   */
  function place_flying_image(rect) {
    const image = els.card_vignette;
    image.style.position = "fixed";
    image.style.zIndex = "20";
    image.style.margin = "0";
    image.style.left = rect.left + "px";
    image.style.top = rect.top + "px";
    image.style.width = rect.width + "px";
    image.style.height = rect.height + "px";
  }

  /**
   * 0에서 1로 갈 때 처음과 끝이 천천히 움직이게 합니다.
   */
  function ease_in_out(progress) {
    if (progress < 0.5) {
      return 2 * progress * progress;
    }
    return 1 - Math.pow(-2 * progress + 2, 2) / 2;
  }

  /**
   * 오로라와 타로에서 문장을 뽑으면 그림이 화면 가운데 나타났다가 위로 올라갑니다.
   * 그림이 움직이는 동안 버튼과 문장은 비워 두고, 그림이 도착한 뒤에 나타납니다.
   * 버튼은 위쪽 디자인 막대를 넘지 않습니다.
   */
  function play_aurora_arrival() {
    try {
      aurora_motion_no += 1;
      const motion_no = aurora_motion_no;
      window.clearTimeout(aurora_hold_timer);
      release_flying_image();

      const image = els.card_vignette;
      const text = els.card_body;
      if (!image || !text || text.hidden) {
        return;
      }

      if (prefers_reduced_motion()) {
        const reduced_scroll = scroll_top_for_arrival();
        ensure_scroll_room(reduced_scroll);
        window.scrollTo(0, reduced_scroll);
        play_lead_kinetic();
        return;
      }

      if (is_single_sentence_mode()) {
        play_single_arrival();
        return;
      }

      const rest = image.getBoundingClientRect();
      const hold = document.createElement("div");
      hold.id = "card_vignette_hold";
      hold.className = "card_vignette_hold";
      hold.setAttribute("aria-hidden", "true");
      hold.style.height = rest.height + "px";
      image.parentNode.insertBefore(hold, image);
      // 카드에 backdrop-filter가 있으면 fixed가 화면이 아니라 카드 기준으로 붙습니다.
      document.body.appendChild(image);

      // 가로는 카드 칸에 두고, 세로는 화면 한가운데에 띄웁니다. 그래서 이후 이동은 위로만 갑니다.
      const center_width = Math.min(rest.width, window.innerWidth - 32);
      const center_height = Math.min(window.innerHeight * 0.42, Math.max(rest.height, 220));
      const center_left = Math.max(16, rest.left + (rest.width - center_width) / 2);
      const center_rect = {
        left: center_left,
        top: Math.max(16, (window.innerHeight - center_height) / 2),
        width: center_width,
        height: center_height,
      };
      place_flying_image(center_rect);
      image.classList.add("is_aurora_flight");
      els.result_card.classList.add("is_aurora_hold");

      // 가운데에서 잠깐 보여 준 뒤 위로 올립니다.
      aurora_hold_timer = window.setTimeout(function rise_image() {
        try {
          if (motion_no !== aurora_motion_no) {
            return;
          }
          const text_scroll = scroll_top_for_arrival();
          ensure_scroll_room(text_scroll);
          const target_scroll = scroll_top_for_arrival();
          const place = hold.getBoundingClientRect();
          const place_top = place.top + window.scrollY - target_scroll;
          const end_rect = {
            left: place.left,
            top: place_top,
            width: place.width,
            height: place.height,
          };
          const start_scroll = window.scrollY;
          const start_time = performance.now();
          const fly_ms = 850;

          function step_flight(now) {
            if (motion_no !== aurora_motion_no) {
              return;
            }
            const progress = Math.min(1, (now - start_time) / fly_ms);
            const eased = ease_in_out(progress);
            window.scrollTo(0, start_scroll + (target_scroll - start_scroll) * eased);
            place_flying_image({
              left: center_rect.left + (end_rect.left - center_rect.left) * eased,
              top: center_rect.top + (end_rect.top - center_rect.top) * eased,
              width: center_rect.width + (end_rect.width - center_rect.width) * eased,
              height: center_rect.height + (end_rect.height - center_rect.height) * eased,
            });
            if (progress < 1) {
              window.requestAnimationFrame(step_flight);
              return;
            }
            release_flying_image();
            // 나타나는 움직임은 버튼을 아래로 밀어 위치를 속입니다. 스크롤을 먼저 맞춘 뒤 보여 줍니다.
            const settled_scroll = scroll_top_for_arrival();
            ensure_scroll_room(settled_scroll);
            window.scrollTo(0, settled_scroll);
            if (els.result_card) {
              els.result_card.classList.add("is_aurora_arriving");
            }
            play_lead_kinetic();
          }
          window.requestAnimationFrame(step_flight);
        } catch (error) {
          console.error("그림을 위로 올리지 못했습니다. 문장은 카드에 그대로 있습니다.", error);
          release_flying_image();
        }
      }, 700);
    } catch (error) {
      console.error("그림 등장을 시작하지 못했습니다. 문장을 다시 뽑아 주세요.", error);
      release_flying_image();
    }
  }

  /**
   * 한 문장 모드는 캐릭터를 띄우지 않습니다.
   * 문장 자리로 바로 스크롤한 뒤, 버튼과 문장만 서서히 나타나게 합니다.
   */
  function play_single_arrival() {
    try {
      // 카드가 살짝 작게 시작하는 등장 효과가 남아 있으면 위치가 몇 px 어긋나게 재어지므로 먼저 끝냅니다.
      if (els.result_card) {
        els.result_card.getAnimations().forEach(function finish_animation(animation) {
          animation.finish();
        });
      }
      const settled_scroll = scroll_top_for_arrival();
      ensure_scroll_room(settled_scroll);
      window.scrollTo({ top: settled_scroll, behavior: "instant" });
      if (els.result_card) {
        // 같은 클래스를 다시 붙이면 애니메이션이 다시 돌지 않으므로, 한 번 그려지게 한 뒤 붙입니다.
        els.result_card.classList.remove("is_aurora_arriving");
        void els.result_card.offsetWidth;
        els.result_card.classList.add("is_aurora_arriving");
      }
      play_lead_kinetic();
    } catch (error) {
      console.error("한 문장 화면으로 옮기지 못했습니다. 문장은 카드에 그대로 있습니다.", error);
    }
  }

  /**
   * 그림 아래의 문장 뽑기. 다음 문장과 다음 그림을 보여줍니다.
   */
  function on_submit(event) {
    try {
      event.preventDefault();
      stop_intro_faces_for_user();
      if (document.documentElement.dataset.design === root.DESIGN_TAROT) {
        if (typeof root.flip_tarot_card !== "function") {
          console.error("타로 카드를 뒤집는 기능을 찾지 못했습니다.");
          show_error(root.t("card_open_failed_reload"), "draw_button");
          return;
        }
        if (typeof root.fly_tarot_to_character === "function" && root.fly_tarot_to_character()) {
          return;
        }
        root.flip_tarot_card();
        return;
      }
      const card = show_next_card("draw_button");
      if (!card) {
        return;
      }
      // 오로라는 그림이 가운데 나타났다가 문장 쪽으로 올라갑니다. 포커스가 스크롤을 가로채지 않게 합니다.
      if (uses_card_arrival()) {
        els.card_lead.focus({ preventScroll: true });
        play_aurora_arrival();
        return;
      }
      els.card_lead.focus();
    } catch (error) {
      console.error("문장 뽑기를 끝내지 못했습니다.", error);
      show_error(root.MESSAGES.draw_failed, "draw_button");
    }
  }

  /**
   * 저장된 카드가 없으면 오로라의 기쁨 카드를 첫 화면으로 보여 줍니다.
   */
  function show_default_card() {
    try {
      const mood_id = root.MOOD_DEFAULT || "joy";
      check_radio("mood", mood_id);
      const validated = root.validate_input({ mood: mood_id });
      if (!validated.is_valid) {
        console.error("첫 화면의 기분을 확인하지 못했습니다.", mood_id);
        return;
      }
      draw_card(validated, 0, true);
    } catch (error) {
      console.error("첫 화면 카드를 열지 못했습니다. 기쁨을 고른 뒤 다시 뽑아 주세요.", error);
    }
  }

  /**
   * 프로그램을 열면 항상 오로라의 기쁨 카드를 먼저 보여 줍니다.
   * 예전에 다른 기분이나 다른 화면을 골랐어도, 이번 실행의 첫 그림은 기쁨입니다.
   */
  function restore_saved_card() {
    try {
      show_default_card();
    } catch (error) {
      console.error("첫 화면 카드를 열지 못했습니다. 기쁨을 고른 뒤 다시 뽑아 주세요.", error);
    }
  }

  /**
   * 화면 값과 문장 데이터가 어긋나면 콘솔에만 남깁니다.
   */
  function warn_if_options_mismatch() {
    try {
      document.querySelectorAll('input[name="mood"]').forEach(function check_mood(input) {
        const is_known = root.MOODS.some(function match_mood(mood) {
          return mood.id === input.value;
        });
        if (!is_known) {
          console.error("알 수 없는 기분 값입니다.", input.value);
        }
      });
    } catch (error) {
      console.error("선택 값을 확인하지 못했습니다.", error);
    }
  }

  /**
   * 음악 재생 여부를 고르면 표시해 두고, 오로라에 있을 때 캐릭터 변화를 켭니다.
   */
  function on_music_choice() {
    has_music_choice = true;
    start_intro_faces();
  }

  /**
   * 디자인이 바뀌면 같은 순번의 문장과 그림을 그 모드 덱에서 다시 고릅니다.
   * 오로라를 떠나면 자동 변경만 멈추고, 타로나 스케치에서 돌아오면 처음처럼 다시 시작합니다.
   */
  function on_design_change() {
    try {
      const design = document.documentElement.dataset.design;
      const came_back_to_aurora = design === root.DESIGN_AURORA
        && last_design
        && last_design !== root.DESIGN_AURORA;
      if (design !== root.DESIGN_AURORA) {
        stop_intro_faces();
      } else if (came_back_to_aurora) {
        // 다른 화면을 다녀온 뒤에는, 사용자가 멈춘 적 있어도 처음 실행과 같이 다시 바꿉니다.
        has_user_stopped_intro = false;
      }
      // 스케치를 떠나도 하단 비눗방울은 유지합니다. (상단 문장만 접어둡니다.)
      if (design !== root.DESIGN_SKETCH) {
        // 다른 화면의 기분 카드는 가운데에 있으므로, 스케치에서 숨긴 상태를 풀어 둡니다.
        set_sketch_mood_shown(true);
        hide_sketch_result_card();
        if (typeof root.clear_sketch_tarot_vision === "function") {
          root.clear_sketch_tarot_vision();
        }
        if (typeof root.clear_sketch_aurora_vision === "function") {
          root.clear_sketch_aurora_vision();
        }
        if (typeof root.stash_sketch_quote_bubbles_for_leave === "function") {
          root.stash_sketch_quote_bubbles_for_leave();
        }
      } else if (last_design && last_design !== root.DESIGN_SKETCH) {
        // 타로·오로라에서 돌아오면 보관해 둔 방울을 다시 움직입니다.
        if (typeof root.resume_sketch_quote_bubbles === "function") {
          root.resume_sketch_quote_bubbles();
        }
      }
      last_design = design;
      sync_screen_rail();
      aurora_motion_no += 1;
      window.clearTimeout(aurora_hold_timer);
      release_flying_image();
      document.documentElement.style.paddingBottom = "";
      // 한 문장 모드는 오로라에만 씁니다. 다른 화면에서는 네 칸으로 되돌리고, 돌아오면 아래에서 다시 켭니다.
      if (design !== root.DESIGN_AURORA && typeof root.clear_single_sentence === "function") {
        root.clear_single_sentence();
      }
      if (document.documentElement.dataset.design === root.DESIGN_TAROT) {
        if (typeof root.show_tarot_back === "function") {
          root.show_tarot_back();
        }
        return;
      }
      if (!current_card) {
        return;
      }
      const validated = root.validate_input(collect_input());
      if (!validated || !validated.is_valid) {
        return;
      }
      const card = root.pick_today_phrase(validated, current_card.offset);
      if (!card) {
        show_error(root.MESSAGES.draw_failed);
        return;
      }
      // 자동 변경 중이면 지금 얼굴을 유지합니다. 돌아오자마자 다른 얼굴로 바뀌지 않습니다.
      const keep_vignette = document.documentElement.dataset.design === root.DESIGN_AURORA
        && has_music_choice
        && !has_user_stopped_intro;
      apply_card(validated, card, { keep_vignette: keep_vignette, keep_kind: true });
    } catch (error) {
      console.error("디자인에 맞는 문장을 다시 고르지 못했습니다.", error);
      show_error(root.MESSAGES.draw_failed);
    } finally {
      try {
        if (document.documentElement.dataset.design === root.DESIGN_AURORA) {
          start_intro_faces();
        }
      } catch (error) {
        console.error("오로라로 돌아온 뒤 캐릭터 변화를 다시 켜지 못했습니다. 화면을 한 번 더 옮겨 주세요.", error);
      }
    }
  }

  /**
   * 버튼과 저장 카드를 연결하고 첫 화면을 준비합니다.
   */
  function start_app() {
    try {
      if (!cache_elements()) {
        return;
      }
      if (!root.PHRASES || !root.WISE_QUOTES || !root.validate_input || !root.pick_today_phrase || !root.save_card_state) {
        console.error("필요한 스크립트를 모두 불러오지 못했습니다.");
        show_error(root.MESSAGES ? root.MESSAGES.data_missing : "페이지를 새로고침해 주세요.");
        return;
      }

      warn_if_options_mismatch();
      // 프로그램이 열릴 때 기분 선택은 항상 기쁨으로 맞춥니다.
      check_radio("mood", root.MOOD_DEFAULT || "joy");
      els.form.addEventListener("submit", on_submit);
      document.querySelectorAll('input[name="mood"]').forEach(function watch_mood(input) {
        input.addEventListener("change", on_mood_change);
      });
      // 라벨(이모지·이름)을 눌러도 동작하도록, 버튼 전체(.choice)에 재클릭을 감지합니다.
      document.querySelectorAll(".mood_grid .choice").forEach(function watch_mood_choice(choice) {
        const input = choice.querySelector('input[name="mood"]');
        if (!input) {
          return;
        }
        choice.addEventListener("pointerdown", function remember_mood_checked() {
          input.dataset.was_checked = input.checked ? "1" : "0";
        });
        choice.addEventListener("click", function on_mood_reselect_click() {
          // 라디오는 이미 선택된 버튼을 다시 눌러도 change가 안 납니다. 스케치만 재클릭을 처리합니다.
          if (document.documentElement.dataset.design !== root.DESIGN_SKETCH) {
            return;
          }
          if (input.dataset.was_checked !== "1") {
            return;
          }
          // change와 같은 한 길로만 처리해, 방울이 두 번 접히지 않게 합니다.
          trigger_sketch_mood_pick(input.value);
          pulse_sketch_mood_choice(input.value);
        });
      });
      els.vignette_prev.addEventListener("pointerdown", function on_prev_nudge() {
        nudge_aurora_arrow(-1);
      });
      els.vignette_next.addEventListener("pointerdown", function on_next_nudge() {
        nudge_aurora_arrow(1);
      });
      els.vignette_prev.addEventListener("click", function on_prev_vignette() {
        on_browse_vignette(-1);
      });
      els.vignette_next.addEventListener("click", function on_next_vignette() {
        on_browse_vignette(1);
      });
      bind_aurora_slot(document.querySelector(".verse_lead"), "lead", "slot_lead");
      bind_aurora_slot(document.querySelector(".verse_caution"), "caution", "slot_caution");
      bind_aurora_slot(els.wise_quote_first, "wise_0", "slot_wise_first");
      bind_aurora_slot(els.wise_quote_second, "wise_1", "slot_wise_second");
      document.addEventListener("today_word_design_change", on_design_change);
      document.addEventListener("today_word_music_choice", on_music_choice);
      // 빈 우주를 누르면 위치 표시를 켜거나 끄고, 열린 문장은 작은 비눗방울로 접습니다.
      document.addEventListener("click", on_sketch_empty_space_click);
      document.addEventListener("today_word_swipe_rail", on_screen_rail_swipe);
      document.addEventListener("today_word_slide_start", on_screen_rail_slide_start);
      document.addEventListener("today_word_slide_settled", on_screen_rail_slide_settled);
      bind_screen_rail_music();
      // 처음 시작할 때 위치 막대를 오른쪽에서 날려 보여 주고, 빈곳을 누르기 전까지 둡니다.
      is_screen_rail_pinned = true;
      reveal_screen_rail(false);
      // 처음 시작할 때 하단 감정 카드는 지금처럼 보이게 둡니다.
      set_sketch_mood_shown(true);
      // 창 크기가 바뀌면 제목 아래 문장 카드 위치를 다시 맞춥니다.
      window.addEventListener("resize", function on_resize_sketch_quote() {
        if (
          document.documentElement.dataset.design === root.DESIGN_SKETCH
          && els.result_card
          && els.result_card.classList.contains("is_sketch_open")
        ) {
          place_sketch_result_card_under_title();
        }
      });
      const camera_open = document.getElementById("camera_open");
      if (camera_open) {
        camera_open.addEventListener("click", stop_intro_faces_for_user);
      }
      restore_saved_card();
    } catch (error) {
      console.error("화면을 시작하지 못했습니다.", error);
    }
  }

  root.show_face_reading = show_face_reading;
  // 스케치 캐릭터 비눗방울 → 새 문장 / 하단 문장 방울 → 상단 복원
  root.on_sketch_bubble_tap = on_sketch_bubble_tap;
  root.on_sketch_tarot_bubble_tap = on_sketch_tarot_bubble_tap;
  root.on_sketch_face_bubble_tap = on_sketch_face_bubble_tap;
  root.on_sketch_quote_bubble_open = on_sketch_quote_bubble_open;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start_app);
  } else {
    start_app();
  }
})();
