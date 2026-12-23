const muscles = {
  deltoid: {
    name: "삼각근",
    latin: "Deltoideus",
    group: "SHOULDER · 어깨",
    description: "어깨를 둥글게 감싸는 근육으로, 팔을 여러 방향으로 들어 올리고 어깨 관절을 안정적으로 지지합니다.",
    location: "어깨 관절의 바깥쪽을 덮어 쇄골과 견갑골에서 위팔뼈까지 이어집니다.",
    function: "팔을 옆·앞·뒤로 들어 올리는 동작과 어깨 관절의 안정화에 관여합니다.",
    movement: "팔 들어 올리기"
  },
  chest: {
    name: "대흉근",
    latin: "Pectoralis major",
    group: "CHEST · 가슴",
    description: "가슴 앞면을 넓게 덮는 부채꼴 근육입니다. 팔을 몸의 중앙으로 모으고 앞쪽으로 밀어내는 움직임을 만듭니다.",
    location: "쇄골과 흉골, 위쪽 갈비뼈에서 시작해 위팔뼈에 붙습니다.",
    function: "팔을 앞으로 밀거나 안쪽으로 모으고, 팔을 안으로 회전시킵니다.",
    movement: "밀기 · 팔 모으기"
  },
  biceps: {
    name: "상완이두근",
    latin: "Biceps brachii",
    group: "ARM · 위팔 앞면",
    description: "위팔 앞쪽에 있는 두 갈래 근육입니다. 팔꿈치를 굽히고 손바닥이 위를 향하도록 아래팔을 회전시키는 데 중요한 역할을 합니다.",
    location: "견갑골에서 시작해 위팔 앞면을 지나 아래팔의 노뼈에 붙습니다.",
    function: "팔꿈치를 굽히고 아래팔을 바깥쪽으로 돌립니다.",
    movement: "팔꿈치 굽히기"
  },
  forearm: {
    name: "전완근",
    latin: "Forearm muscles",
    group: "ARM · 아래팔",
    description: "아래팔에 모여 있는 여러 근육을 통칭합니다. 손목과 손가락을 움직이고 물건을 쥐는 힘을 만들어 냅니다.",
    location: "팔꿈치 부근에서 시작해 손목과 손가락까지 이어지는 근육군입니다.",
    function: "손목·손가락을 굽히고 펴며, 아래팔의 회전과 쥐는 동작을 돕습니다.",
    movement: "쥐기 · 손목 움직이기"
  },
  abs: {
    name: "복직근",
    latin: "Rectus abdominis",
    group: "CORE · 복부",
    description: "복부 앞면을 세로로 지나는 한 쌍의 근육입니다. 몸통을 앞으로 굽히고 복부 내 압력을 조절해 몸통을 안정시킵니다.",
    location: "가슴뼈 아래쪽과 갈비연골에서 시작해 치골까지 이어집니다.",
    function: "몸통 굽히기, 골반 안정화, 복압 유지에 관여합니다.",
    movement: "몸통 굽히기"
  },
  obliques: {
    name: "외복사근",
    latin: "External oblique",
    group: "CORE · 옆구리",
    description: "복부 양옆을 비스듬히 덮는 넓은 근육입니다. 몸통을 회전하거나 옆으로 굽히고, 복벽을 지지합니다.",
    location: "아래쪽 갈비뼈에서 시작해 골반과 복부 중앙의 널힘줄로 이어집니다.",
    function: "몸통 회전·옆굽힘과 복부 안정화에 관여합니다.",
    movement: "몸통 회전"
  },
  quadriceps: {
    name: "대퇴사두근",
    latin: "Quadriceps femoris",
    group: "LEG · 허벅지 앞면",
    description: "허벅지 앞면을 이루는 네 개의 근육입니다. 무릎을 펴는 가장 중요한 근육군으로 걷기와 계단 오르기에 쓰입니다.",
    location: "골반과 넙다리뼈에서 시작해 무릎뼈를 거쳐 정강뼈까지 이어집니다.",
    function: "무릎을 펴고, 일부 근육은 엉덩관절을 굽힙니다.",
    movement: "무릎 펴기"
  },
  calves: {
    name: "비복근",
    latin: "Gastrocnemius",
    group: "LEG · 종아리",
    description: "종아리 뒤쪽의 윤곽을 만드는 표층 근육입니다. 발목을 아래로 밀어 몸을 앞으로 나아가게 하고 무릎 굽힘도 돕습니다.",
    location: "넙다리뼈 아래쪽에서 시작해 아킬레스힘줄을 통해 발꿈치뼈에 붙습니다.",
    function: "발목을 펴고 무릎을 굽히며, 걷기와 점프를 돕습니다.",
    movement: "발끝으로 서기"
  },
  trapezius: {
    name: "승모근",
    latin: "Trapezius",
    group: "BACK · 등 위쪽",
    description: "목 뒤에서 등 위쪽까지 넓게 펼쳐지는 마름모꼴 근육입니다. 어깨뼈의 위치를 조절하고 목과 어깨의 움직임을 돕습니다.",
    location: "뒤통수와 목뼈·등뼈에서 시작해 쇄골과 어깨뼈에 붙습니다.",
    function: "어깨를 으쓱하거나 어깨뼈를 모으고, 팔을 들 때 어깨뼈를 위쪽으로 회전시킵니다.",
    movement: "어깨 으쓱하기"
  },
  triceps: {
    name: "상완삼두근",
    latin: "Triceps brachii",
    group: "ARM · 위팔 뒷면",
    description: "위팔 뒤쪽을 차지하는 세 갈래 근육입니다. 팔꿈치를 펴는 주된 근육으로 밀어내는 동작을 만들어 냅니다.",
    location: "견갑골과 위팔뼈 뒤쪽에서 시작해 팔꿈치의 자뼈에 붙습니다.",
    function: "팔꿈치를 펴고, 긴갈래는 어깨 관절의 움직임에도 관여합니다.",
    movement: "팔꿈치 펴기"
  },
  lats: {
    name: "광배근",
    latin: "Latissimus dorsi",
    group: "BACK · 등 아래쪽",
    description: "등 아래쪽에서 허리까지 넓게 펼쳐지는 근육입니다. 팔을 몸통 쪽으로 당기거나 위에서 아래로 끌어내리는 움직임을 만듭니다.",
    location: "아래쪽 등뼈와 허리근막, 골반에서 시작해 위팔뼈에 붙습니다.",
    function: "팔을 뒤로 당기고 몸통 쪽으로 모으며 안쪽으로 회전시킵니다.",
    movement: "당기기 · 팔 내리기"
  },
  glutes: {
    name: "대둔근",
    latin: "Gluteus maximus",
    group: "HIP · 엉덩이",
    description: "엉덩이의 바깥 윤곽을 만드는 크고 강한 근육입니다. 엉덩관절을 펴 몸을 세우고 걷거나 달릴 때 추진력을 냅니다.",
    location: "골반과 엉치뼈 뒤쪽에서 시작해 넙다리뼈와 넙다리근막에 붙습니다.",
    function: "엉덩관절을 펴고 바깥쪽으로 돌리며 골반을 안정시킵니다.",
    movement: "엉덩이 펴기"
  },
  hamstrings: {
    name: "햄스트링",
    latin: "Hamstring group",
    group: "LEG · 허벅지 뒷면",
    description: "허벅지 뒤쪽의 세 근육을 묶어 부르는 이름입니다. 무릎을 굽히고 엉덩이를 펴며 걷고 달리는 동작을 돕습니다.",
    location: "골반 아래쪽에서 시작해 무릎 뒤를 지나 정강뼈와 종아리뼈에 붙습니다.",
    function: "무릎을 굽히고 엉덩관절을 펴며, 달릴 때 다리를 뒤로 밀어냅니다.",
    movement: "무릎 굽히기"
  }
};

const svg = document.querySelector("#anatomy-svg");
const detailContent = document.querySelector("#detail-content");
const numberLabel = document.querySelector("#muscle-number");
const viewName = document.querySelector("#view-name");
const viewButtons = [...document.querySelectorAll(".view-button")];
const viewLayers = [...document.querySelectorAll(".view-layer")];
const originalViewBox = { x: 0, y: 0, width: 400, height: 650 };
let currentView = "front";
let selectedMuscle = null;
let zoomFrame = null;

function showMuscle(key) {
  const muscle = muscles[key];
  if (!muscle) return;

  selectedMuscle = key;
  svg.querySelectorAll(".muscle").forEach((region) => {
    const active = region.dataset.muscle === key && region.closest(".view-layer:not([hidden])");
    region.classList.toggle("is-selected", Boolean(active));
    region.setAttribute("aria-pressed", String(Boolean(active)));
  });
  const index = Object.keys(muscles).indexOf(key) + 1;
  numberLabel.textContent = `${String(index).padStart(2, "0")} / 13`;
  detailContent.innerHTML = `
    <article class="muscle-profile">
      <p class="profile-kicker">${muscle.group}</p>
      <h2>${muscle.name}</h2>
      <p class="latin-name">${muscle.latin}</p>
      <div class="profile-rule"></div>
      <p class="profile-description">${muscle.description}</p>
      <section class="info-block">
        <span class="tiny-label">위치</span>
        <p>${muscle.location}</p>
      </section>
      <section class="info-block">
        <span class="tiny-label">주요 기능</span>
        <p>${muscle.function}</p>
      </section>
      <span class="action-chip"><span aria-hidden="true">↗</span> 대표 움직임 · ${muscle.movement}</span>
    </article>`;

  const region = [...svg.querySelectorAll(".view-layer:not([hidden]) .muscle")]
    .find((item) => item.dataset.muscle === key);
  if (region) zoomTo(region);
}

function setViewBox(box) {
  svg.setAttribute("viewBox", `${box.x} ${box.y} ${box.width} ${box.height}`);
}

function zoomTo(region) {
  const bounds = region.getBBox();
  const aspect = originalViewBox.width / originalViewBox.height;
  let height = Math.max(bounds.height * 2.45, bounds.width / aspect * 1.55, 215);
  let width = height * aspect;
  if (width > 365) {
    width = 365;
    height = width / aspect;
  }
  const target = {
    x: bounds.x + bounds.width / 2 - width / 2,
    y: bounds.y + bounds.height / 2 - height / 2,
    width,
    height
  };
  if (zoomFrame) cancelAnimationFrame(zoomFrame);
  const current = svg.viewBox.baseVal;
  const start = { x: current.x, y: current.y, width: current.width, height: current.height };
  const startTime = performance.now();
  const duration = 430;
  const animate = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    setViewBox({
      x: start.x + (target.x - start.x) * eased,
      y: start.y + (target.y - start.y) * eased,
      width: start.width + (target.width - start.width) * eased,
      height: start.height + (target.height - start.height) * eased
    });
    if (progress < 1) zoomFrame = requestAnimationFrame(animate);
  };
  zoomFrame = requestAnimationFrame(animate);
}

function resetView() {
  if (zoomFrame) cancelAnimationFrame(zoomFrame);
  zoomFrame = null;
  selectedMuscle = null;
  setViewBox(originalViewBox);
  svg.querySelectorAll(".muscle").forEach((region) => {
    region.classList.remove("is-selected");
    region.setAttribute("aria-pressed", "false");
  });
  numberLabel.textContent = "— / 13";
  detailContent.innerHTML = `
    <div class="empty-state">
      <span class="empty-icon" aria-hidden="true">
        <svg viewBox="0 0 48 48"><path d="M14 9c5 0 7 5 7 10v4h6v-4c0-5 2-10 7-10M10 15v20m28-20v20M14 25h20M14 39c5 0 7-5 7-10m13 10c-5 0-7-5-7-10"/></svg>
      </span>
      <p class="empty-kicker">EXPLORE THE BODY</p>
      <h2>어떤 근육이<br>궁금하신가요?</h2>
      <p class="empty-copy">왼쪽 해부도에서 원하는 부위를 누르면 위치와 주요 기능을 확인할 수 있습니다.</p>
      <div class="quick-picks">
        <span class="tiny-label">빠른 선택</span>
        <div class="quick-pick-list">
          <button type="button" data-pick="chest">대흉근 <span>↗</span></button>
          <button type="button" data-pick="abs">복직근 <span>↗</span></button>
          <button type="button" data-pick="quadriceps">대퇴사두근 <span>↗</span></button>
        </div>
      </div>
    </div>`;
  bindQuickPicks();
}

function bindQuickPicks() {
  detailContent.querySelectorAll("[data-pick]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.pick;
      const targetView = ["trapezius", "triceps", "lats", "glutes", "hamstrings"].includes(key) ? "back" : "front";
      if (targetView !== currentView) changeView(targetView);
      showMuscle(key);
    });
  });
}

function changeView(view) {
  currentView = view;
  viewLayers.forEach((layer) => layer.toggleAttribute("hidden", layer.id !== `${view}-layer`));
  viewButtons.forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  viewName.textContent = view === "front" ? "앞면" : "뒷면";
  svg.setAttribute("aria-label", `${view === "front" ? "앞면" : "뒷면"} 인체 근육 해부도. 근육 부위를 선택할 수 있습니다.`);
  const coordinate = document.querySelector(".coordinate-top");
  coordinate.innerHTML = `${view === "front" ? "ANTERIOR" : "POSTERIOR"} <span>·</span> 01`;
  resetView();
}

svg.querySelectorAll(".muscle").forEach((region) => {
  region.setAttribute("aria-pressed", "false");
  region.addEventListener("click", () => showMuscle(region.dataset.muscle));
  region.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showMuscle(region.dataset.muscle);
    }
  });
});
viewButtons.forEach((button) => button.addEventListener("click", () => changeView(button.dataset.view)));
document.querySelector("#reset-view").addEventListener("click", resetView);
bindQuickPicks();
