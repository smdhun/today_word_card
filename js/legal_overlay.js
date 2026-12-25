/**
 * 첫 화면에서 소개, 개인정보 같은 안내 글을 위에 띄웁니다.
 * 페이지를 통째로 바꾸지 않으므로, 재생 중이던 음악이 끊기지 않습니다.
 */
(function init_legal_overlay() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});
  // 안내 글을 열 때 예전 파일이 남지 않도록 주소 뒤에 붙이는 표시입니다.
  const LEGAL_FRAME_VERSION = "20261225c";

  /**
   * 주소에서 파일 이름만 꺼냅니다. 예: about.html
   */
  function read_page_name(page_url) {
    try {
      const path_name = new URL(page_url, window.location.href).pathname;
      const parts = path_name.split("/");
      return parts[parts.length - 1] || "";
    } catch (error) {
      console.error("안내 페이지 이름을 읽지 못했습니다.", error);
      return "";
    }
  }

  /**
   * 소개, 이용 방법처럼 글로 읽는 안내 페이지인지 확인합니다.
   */
  function is_legal_page_name(page_name) {
    const legal_pages = root.LEGAL_PAGE_NAMES || [];
    return legal_pages.indexOf(page_name) !== -1;
  }

  /**
   * 새 창으로 여는 클릭은 가로채지 않습니다.
   */
  function is_plain_left_click(event) {
    return (
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    );
  }

  /**
   * 위쪽 띠 높이를 재서, 안내 글이 그 아래에서 시작하게 합니다.
   */
  function fit_overlay_below_top_bar() {
    try {
      const top_bar = document.querySelector(".top_bar");
      if (!top_bar) {
        return;
      }
      const chrome_height = Math.ceil(top_bar.getBoundingClientRect().height);
      if (chrome_height > 0) {
        document.documentElement.style.setProperty("--legal_chrome_height", chrome_height + "px");
      }
    } catch (error) {
      console.error("위쪽 띠 높이를 재지 못했습니다. 안내 글은 기본 높이 아래에서 보여 줍니다.", error);
    }
  }

  /**
   * 안내 화면이 열려 있는지 확인합니다.
   */
  function is_legal_overlay_open() {
    const overlay = document.getElementById("legal_overlay");
    return Boolean(overlay && !overlay.hidden);
  }

  /**
   * 안내 페이지 주소에 새 파일 표시를 붙입니다. 브라우저가 예전 안내 글을 다시 쓰지 않게 합니다.
   */
  function with_legal_cache(page_url) {
    try {
      const url = new URL(page_url, window.location.href);
      url.searchParams.set("v", LEGAL_FRAME_VERSION);
      return url.href;
    } catch (error) {
      console.error("안내 페이지 주소를 준비하지 못했습니다. 원래 주소로 엽니다.", error);
      return page_url;
    }
  }

  /**
   * 안내 글 창에 지금 보이는 언어를 읽습니다. 읽지 못하면 빈 글자입니다.
   */
  function read_legal_frame_language(frame) {
    try {
      return frame.contentDocument.documentElement.lang || "";
    } catch (error) {
      console.error("안내 글의 지금 언어를 읽지 못했습니다.", error);
      return "";
    }
  }

  /**
   * 안내 글 창에 고른 언어를 바로 넣습니다. 창 안의 함수가 없으면 쪽지로 알립니다.
   */
  function apply_language_to_legal_frame(frame, language_code) {
    try {
      const legal_root = frame.contentWindow.TodayWordLegal;
      if (legal_root && typeof legal_root.apply_legal_language === "function") {
        legal_root.apply_legal_language(language_code, false);
        return true;
      }
    } catch (error) {
      console.error("안내 글 창에 언어를 바로 넣지 못했습니다. 다른 방법으로 다시 시도합니다.", error);
    }
    try {
      frame.contentWindow.postMessage(
        { type: "today_word_legal_language", code: language_code },
        window.location.origin
      );
      return true;
    } catch (error) {
      console.error("안내 글에 언어 변경을 전달하지 못했습니다.", error);
      return false;
    }
  }

  /**
   * 안내 글 창을 지금 주소로 다시 열어, 기억해 둔 언어를 처음부터 읽게 합니다.
   */
  function reload_legal_frame(frame) {
    try {
      const current_href = frame.contentWindow.location.href;
      if (current_href && current_href.indexOf("about:blank") === -1) {
        frame.src = with_legal_cache(current_href);
        return;
      }
    } catch (error) {
      console.error("안내 글 주소를 읽지 못해 지금 창을 다시 엽니다.", error);
    }
    if (frame.src) {
      frame.src = with_legal_cache(frame.src);
    }
  }

  /**
   * 안내 화면 덮개를 엽니다. 첫 화면의 음악은 그대로 둡니다.
   */
  function open_legal_overlay(page_url) {
    const overlay = document.getElementById("legal_overlay");
    const frame = document.getElementById("legal_overlay_frame");
    if (!overlay || !frame) {
      console.error("안내 화면 덮개를 찾지 못했습니다. 페이지를 새로고침해 주세요.");
      return false;
    }
    try {
      fit_overlay_below_top_bar();
      frame.src = with_legal_cache(page_url);
      overlay.hidden = false;
      document.documentElement.classList.add("is_legal_overlay_open");
      window.history.pushState({ today_legal_overlay: true }, "", window.location.href);
      frame.focus();
      return true;
    } catch (error) {
      console.error("안내 화면을 열지 못했습니다. 잠시 후 다시 눌러 주세요.", error);
      overlay.hidden = true;
      document.documentElement.classList.remove("is_legal_overlay_open");
      return false;
    }
  }

  /**
   * 안내 화면 덮개를 닫고 스케치 첫 화면으로 돌아갑니다.
   */
  function close_legal_overlay() {
    const overlay = document.getElementById("legal_overlay");
    const frame = document.getElementById("legal_overlay_frame");
    if (!overlay) {
      return;
    }
    try {
      overlay.hidden = true;
      document.documentElement.classList.remove("is_legal_overlay_open");
      if (frame) {
        frame.src = "about:blank";
      }
    } catch (error) {
      console.error("안내 화면을 닫지 못했습니다. 첫 화면을 새로고침해 주세요.", error);
    }
  }

  /**
   * 첫 화면으로 돌아갈 때 덮개만 닫습니다.
   * 안내 화면 안에서 페이지를 옮긴 뒤에는 history.back()이 이전 안내 글로 돌아가므로 쓰지 않습니다.
   */
  function request_close_legal_overlay() {
    try {
      close_legal_overlay();
      if (window.history.state && window.history.state.today_legal_overlay) {
        window.history.replaceState(null, "", window.location.href);
      }
    } catch (error) {
      console.error("안내 화면을 닫지 못했습니다. 첫 화면 버튼을 다시 눌러 주세요.", error);
      close_legal_overlay();
    }
  }

  /**
   * 안내 글을 보는 중에 스케치, 오로라, 타로를 누르면 덮개를 닫고 그 화면으로 갑니다.
   */
  function on_design_button_click(event) {
    try {
      if (!is_legal_overlay_open()) {
        return;
      }
      const button = event.target && event.target.closest
        ? event.target.closest("[data-design-button]")
        : null;
      if (!button || button.hidden) {
        return;
      }
      request_close_legal_overlay();
    } catch (error) {
      console.error("안내 화면을 닫고 다른 화면으로 가지 못했습니다. 첫 화면 버튼을 눌러 주세요.", error);
    }
  }

  /**
   * 안내 글을 보는 중에 언어를 바꾸면, 아래 안내 글도 같은 언어로 다시 칠합니다.
   */
  function on_language_change(event) {
    try {
      if (!is_legal_overlay_open()) {
        return;
      }
      const frame = document.getElementById("legal_overlay_frame");
      const language_code = event && event.detail && event.detail.language
        ? event.detail.language
        : document.documentElement.lang;
      if (!frame || !frame.contentWindow || !language_code) {
        return;
      }
      apply_language_to_legal_frame(frame, language_code);
      // 예전 안내 글 파일이 남아 바로 바뀌지 않으면, 창을 다시 열어 새 언어를 읽습니다.
      window.setTimeout(function ensure_legal_language() {
        try {
          if (!is_legal_overlay_open()) {
            return;
          }
          if (read_legal_frame_language(frame) !== language_code) {
            reload_legal_frame(frame);
          }
        } catch (error) {
          console.error("안내 글의 언어를 다시 맞추지 못했습니다. 안내 메뉴를 다시 눌러 주세요.", error);
        }
      }, 400);
    } catch (error) {
      console.error("안내 글의 언어를 바꾸지 못했습니다. 안내 메뉴를 다시 눌러 주세요.", error);
    }
  }

  /**
   * 창 크기가 바뀌면 위쪽 띠 높이를 다시 맞춥니다.
   */
  function on_overlay_resize() {
    if (is_legal_overlay_open()) {
      fit_overlay_below_top_bar();
    }
  }

  /**
   * 안내 링크를 누르면 첫 화면을 떠나지 않고 덮개로 엽니다.
   */
  function on_legal_link_click(event) {
    try {
      if (!is_plain_left_click(event)) {
        return;
      }
      const link = event.target && event.target.closest
        ? event.target.closest(".site_legal_nav a, .site_noscript a")
        : null;
      if (!link) {
        return;
      }
      const page_name = read_page_name(link.href);
      if (!is_legal_page_name(page_name)) {
        return;
      }
      event.preventDefault();
      open_legal_overlay(link.href);
    } catch (error) {
      console.error("안내 화면으로 바꾸지 못했습니다. 링크를 다시 눌러 주세요.", error);
    }
  }

  /**
   * 안내 화면 안의 첫 화면 버튼이 보낸 닫기 요청을 받습니다.
   */
  function on_legal_message(event) {
    try {
      if (event.origin !== window.location.origin) {
        return;
      }
      if (!event.data || event.data.type !== "today_word_close_legal") {
        return;
      }
      request_close_legal_overlay();
    } catch (error) {
      console.error("안내 화면 닫기 요청을 처리하지 못했습니다.", error);
    }
  }

  /**
   * 뒤로 가기를 누르면 안내 화면을 닫습니다.
   */
  function on_legal_popstate() {
    const overlay = document.getElementById("legal_overlay");
    if (overlay && !overlay.hidden) {
      close_legal_overlay();
    }
  }

  /**
   * Esc 키로도 안내 화면을 닫을 수 있게 합니다.
   */
  function on_legal_keydown(event) {
    if (event.key !== "Escape") {
      return;
    }
    // 언어 목록이나 음악 목록이 열려 있으면, Esc는 그 목록만 닫습니다.
    if (
      document.documentElement.classList.contains("is_language_list_open") ||
      document.documentElement.classList.contains("is_music_list_open")
    ) {
      return;
    }
    const overlay = document.getElementById("legal_overlay");
    if (overlay && !overlay.hidden) {
      request_close_legal_overlay();
    }
  }

  function start_legal_overlay() {
    try {
      document.addEventListener("click", on_legal_link_click);
      // 디자인 버튼보다 먼저 닫아야, 누른 화면이 안내 글 뒤에 가려지지 않습니다.
      document.addEventListener("click", on_design_button_click, true);
      document.addEventListener("today_word_language_change", on_language_change);
      window.addEventListener("message", on_legal_message);
      window.addEventListener("popstate", on_legal_popstate);
      window.addEventListener("resize", on_overlay_resize);
      document.addEventListener("keydown", on_legal_keydown);
    } catch (error) {
      console.error("안내 화면 연결을 시작하지 못했습니다. 링크는 일반 페이지로 열립니다.", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start_legal_overlay);
  } else {
    start_legal_overlay();
  }
})();
