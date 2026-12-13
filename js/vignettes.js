/**
 * 타로 카드 맨 위에 거는 그림입니다. 달빛이 잔잔한 물에 비친 세로 사진입니다.
 * 가로로 긴 사진은 넣지 않았습니다.
 * Pixabay에서 받은 사진이고, Pixabay Content License로 쓸 수 있습니다.
 * 각 항목 위 주석은 올린 사람과 원본 주소입니다.
 */
(function init_vignettes() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});

  root.VIGNETTE_FOLDER = "images/vignettes/";

  // 여섯 기분이 같은 세로 사진을 씁니다. 기분마다 섞는 순서는 달라집니다.
  const moon_photos = [
    { file: "moonwater/moon_001.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_014.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_015.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_021.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_028.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_035.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_037.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_051.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_056.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_060.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_061.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_091.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_092.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_095.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_096.jpg", caption: "달빛에 비친 물" },
    { file: "moonwater/moon_099.jpg", caption: "달빛에 비친 물" }
  ]

  root.VIGNETTES = {
    joy: moon_photos,
    calm: moon_photos,
    excited: moon_photos,
    anxious: moon_photos,
    tired: moon_photos,
    sad: moon_photos,
  };
})();
