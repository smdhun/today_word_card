/**
 * 소개, 이용 방법처럼 글로 읽는 안내 페이지의 글자를 고른 언어로 바꿉니다.
 * 언어는 첫 화면과 같은 서랍(today_word_card_language)을 읽습니다.
 * 한국어를 포함한 각 언어 글은 js/i18n/legal/ 폴더에서 받습니다.
 */
(function init_legal_i18n() {
  const root = (window.TodayWordLegal = window.TodayWordLegal || {});
  // 번역을 받기 전에 화면을 가려, 한국어가 잠깐 보이지 않게 합니다.
  document.documentElement.classList.add("is_legal_language_loading");

  const LANGUAGE_STORAGE_KEY = "today_word_card_language";
  // 처음 방문해서 고른 언어가 없을 때 보여 줄 언어입니다. 첫 화면과 같습니다.
  const LANGUAGE_FIRST_VISIT = "en";
  const LANGUAGE_FOLDER = "js/i18n/legal/";
  const LANGUAGE_FILE_VERSION = "20261225a";
  // 번역을 받는 동안 한국어가 잠깐 보이지 않게 가려 두는 최대 시간입니다.
  const LANGUAGE_HIDE_MAX_MS = 2500;

  // 첫 화면 js/i18n.js와 같은 언어 목록입니다. file은 js/i18n/legal/ 안의 파일 이름입니다.
  const LANGUAGES = [
    { code: "ar", file: "ar" },
    { code: "zh-Hans", file: "zh_hans" },
    { code: "zh-Hant", file: "zh_hant" },
    { code: "en", file: "en" },
    { code: "fr", file: "fr" },
    { code: "de", file: "de" },
    { code: "hi", file: "hi" },
    { code: "id", file: "id" },
    { code: "ja", file: "ja" },
    { code: "ko", file: "ko" },
    { code: "pt", file: "pt" },
    { code: "ru", file: "ru" },
    { code: "es", file: "es" },
    { code: "vi", file: "vi" },
  ];

  const dictionaries = {};
  let hide_timer = 0;

  /**
   * 코드에 맞는 언어 정보를 찾습니다. 없으면 null입니다.
   */
  function find_language(code) {
    return LANGUAGES.find(function match_language(language) {
      return language.code === code;
    }) || null;
  }

  /**
   * 언어 파일이 자기 글자 묶음을 등록할 때 부릅니다.
   */
  root.add_legal_language = function add_legal_language(code, dictionary) {
    if (!find_language(code) || !dictionary || typeof dictionary !== "object") {
      console.error("알 수 없는 언어의 안내 글 묶음입니다.", code);
      return;
    }
    dictionaries[code] = dictionary;
  };

  /**
   * 이 브라우저에 기억해 둔 언어입니다. 처음 방문이면 영어입니다.
   */
  function read_saved_language() {
    try {
      const saved = window.localStorage ? window.localStorage.getItem(LANGUAGE_STORAGE_KEY) : null;
      return saved && find_language(saved) ? saved : LANGUAGE_FIRST_VISIT;
    } catch (error) {
      console.error("기억해 둔 언어를 읽지 못했습니다. 영어로 보여 줍니다.", error);
      return LANGUAGE_FIRST_VISIT;
    }
  }

  /**
   * 스크립트 파일 하나를 받아 실행합니다. 받은 뒤 묶음이 등록되어야 성공입니다.
   */
  function load_script(src, code) {
    return new Promise(function wait_script(resolve, reject) {
      const script = document.createElement("script");
      script.src = src;
      script.onload = function on_script_loaded() {
        if (dictionaries[code]) {
          resolve();
          return;
        }
        reject(new Error("파일에 묶음이 없습니다: " + src));
      };
      script.onerror = function on_script_failed() {
        reject(new Error("파일을 받지 못했습니다: " + src));
      };
      document.head.appendChild(script);
    });
  }

  /**
   * 고른 언어의 안내 글 파일을 받아 옵니다.
   */
  function load_legal_language(code) {
    if (dictionaries[code]) {
      return Promise.resolve();
    }
    const language = find_language(code);
    if (!language) {
      return Promise.reject(new Error("알 수 없는 언어입니다: " + code));
    }
    const src = LANGUAGE_FOLDER + language.file + ".js?v=" + LANGUAGE_FILE_VERSION;
    return load_script(src, code);
  }

  /**
   * 가려 둔 화면을 다시 보여 줍니다.
   */
  function reveal_page() {
    window.clearTimeout(hide_timer);
    document.documentElement.classList.remove("is_legal_language_loading");
  }

  /**
   * 키가 붙은 안내 글, 링크가 들어 있는 글, 탭 제목을 지금 언어로 바꿉니다.
   */
  function paint_legal_page(code) {
    const dictionary = dictionaries[code];
    if (!dictionary) {
      console.error("안내 글 묶음이 없습니다. 한국어로 보여 줍니다.", code);
      return;
    }
    document.documentElement.lang = code;
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-legal]").forEach(function translate_text(element) {
      const key = element.dataset.legal;
      if (typeof dictionary[key] !== "string") {
        console.error("안내 글 키가 없습니다.", key);
        return;
      }
      if (element.tagName === "META") {
        element.setAttribute("content", dictionary[key]);
        return;
      }
      element.textContent = dictionary[key];
    });

    document.querySelectorAll("[data-legal-html]").forEach(function translate_html(element) {
      const key = element.dataset.legalHtml;
      if (typeof dictionary[key] !== "string") {
        console.error("안내 글 키가 없습니다.", key);
        return;
      }
      element.innerHTML = dictionary[key];
    });

    document.querySelectorAll("[data-legal-aria]").forEach(function translate_aria(element) {
      const key = element.dataset.legalAria;
      if (typeof dictionary[key] !== "string") {
        console.error("안내 글 키가 없습니다.", key);
        return;
      }
      element.setAttribute("aria-label", dictionary[key]);
    });

    const title_element = document.querySelector("title[data-legal]");
    if (title_element && typeof dictionary[title_element.dataset.legal] === "string") {
      document.title = dictionary[title_element.dataset.legal];
    }
  }

  /**
   * 고른 언어의 안내 글을 받아 화면에 칠합니다.
   * 처음 열 때만 화면을 가리고, 이미 보이는 중이면 글자만 바꿉니다.
   */
  function apply_legal_language(code, should_hide) {
    const language_code = find_language(code) ? code : LANGUAGE_FIRST_VISIT;
    if (should_hide) {
      document.documentElement.classList.add("is_legal_language_loading");
      hide_timer = window.setTimeout(reveal_page, LANGUAGE_HIDE_MAX_MS);
    }
    return load_legal_language(language_code)
      .then(function paint_loaded_language() {
        paint_legal_page(language_code);
      })
      .catch(function on_legal_language_failed(error) {
        console.error("안내 글을 고른 언어로 바꾸지 못했습니다. 한국어로 보여 줍니다.", error);
      })
      .then(reveal_page);
  }

  // 첫 화면에서 언어를 바꾸면, 안내 글 창이 이 함수를 바로 부를 수 있게 열어 둡니다.
  root.apply_legal_language = apply_legal_language;

  /**
   * 기억해 둔 언어를 받아 안내 페이지에 칠합니다.
   */
  function start_legal_i18n() {
    apply_legal_language(read_saved_language(), true);
  }

  /**
   * 첫 화면에서 언어를 바꾸면, 열려 있는 안내 글도 같은 언어로 맞춥니다.
   */
  function on_parent_language_message(event) {
    try {
      if (event.origin !== window.location.origin) {
        return;
      }
      if (!event.data || event.data.type !== "today_word_legal_language") {
        return;
      }
      apply_legal_language(event.data.code, false);
    } catch (error) {
      console.error("안내 글의 언어를 바꾸지 못했습니다. 안내 메뉴를 다시 눌러 주세요.", error);
    }
  }

  window.addEventListener("message", on_parent_language_message);

  /**
   * 첫 화면이 언어를 기억해 두면, 같은 사이트의 안내 글 창도 그 값을 보고 바로 바꿉니다.
   */
  function on_saved_language_change(event) {
    try {
      if (event.key !== LANGUAGE_STORAGE_KEY || !event.newValue) {
        return;
      }
      apply_legal_language(event.newValue, false);
    } catch (error) {
      console.error("안내 글의 언어를 바꾸지 못했습니다. 안내 메뉴를 다시 눌러 주세요.", error);
    }
  }

  window.addEventListener("storage", on_saved_language_change);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start_legal_i18n);
  } else {
    start_legal_i18n();
  }
})();
