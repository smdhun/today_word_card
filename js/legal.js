/**
 * 소개, 개인정보처럼 글로 읽는 안내 페이지에서 씁니다.
 * 첫 화면 위에 열린 안내 화면이면, 첫 화면으로 돌아갈 때 음악을 끊지 않고 덮개만 닫습니다.
 * 프로그램을 처음 시작할 때는 첫 화면에서 음악 재생 여부를 다시 묻습니다.
 */
(function init_legal() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});

  /**
   * 안내 페이지를 다녀왔다는 표시를 남깁니다.
   */
  function remember_skip_music_offer() {
    try {
      const skip_key = root.MUSIC_OFFER_SKIP_KEY || "today_word_card_skip_music_offer";
      if (!window.sessionStorage) {
        return;
      }
      window.sessionStorage.setItem(skip_key, "1");
    } catch (error) {
      console.error("안내 페이지 방문 표시를 남기지 못했습니다. 첫 화면에서 음악 질문이 다시 열릴 수 있습니다.", error);
    }
  }

  /**
   * 첫 화면 위 덮개 안에서 열린 안내 페이지인지 확인합니다.
   */
  function is_inside_legal_overlay() {
    try {
      if (window.parent === window) {
        return false;
      }
      return Boolean(window.parent.document.getElementById("legal_overlay"));
    } catch (error) {
      console.error("안내 화면이 첫 화면 위에 있는지 확인하지 못했습니다.", error);
      return false;
    }
  }

  /**
   * 첫 화면으로 가는 링크인지 확인합니다.
   */
  function is_home_link(link) {
    try {
      const path_name = new URL(link.href, window.location.href).pathname;
      const parts = path_name.split("/");
      const page_name = parts[parts.length - 1] || "";
      return page_name === "" || page_name === "index.html";
    } catch (error) {
      console.error("첫 화면 링크인지 확인하지 못했습니다.", error);
      return false;
    }
  }

  /**
   * 덮개 안에서 첫 화면 링크를 누르면, 부모 화면의 음악은 유지한 채 덮개만 닫습니다.
   */
  function on_home_link_click(event) {
    try {
      if (!is_inside_legal_overlay()) {
        return;
      }
      const link = event.target && event.target.closest ? event.target.closest("a") : null;
      if (!link || !is_home_link(link)) {
        return;
      }
      event.preventDefault();
      window.parent.postMessage({ type: "today_word_close_legal" }, window.location.origin);
    } catch (error) {
      console.error("첫 화면으로 돌아가지 못했습니다. 첫 화면 버튼을 다시 눌러 주세요.", error);
    }
  }

  remember_skip_music_offer();
  document.addEventListener("click", on_home_link_click);
})();
