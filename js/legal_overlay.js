/**
 * 첫 화면에서 소개, 개인정보 같은 안내 글을 위에 띄웁니다.
 * 페이지를 통째로 바꾸지 않으므로, 재생 중이던 음악이 끊기지 않습니다.
 */
(function init_legal_overlay() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});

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
      frame.src = page_url;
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
    const overlay = document.getElementById("legal_overlay");
    if (overlay && !overlay.hidden) {
      request_close_legal_overlay();
    }
  }

  function start_legal_overlay() {
    try {
      document.addEventListener("click", on_legal_link_click);
      window.addEventListener("message", on_legal_message);
      window.addEventListener("popstate", on_legal_popstate);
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
