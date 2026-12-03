(() => {
  const hero = document.querySelector("header.hero");
  if (!hero || hero.querySelector(".devops-scene")) return;

  const style = document.createElement("style");
  style.textContent = `
    header.hero {
      position: relative;
      isolation: isolate;
    }
    .devops-scene {
      position: absolute;
      inset: 0;
      z-index: -1;
      overflow: hidden;
      border-radius: 24px;
      pointer-events: none;
      background:
        radial-gradient(ellipse at 80% 50%, #dbeafe80, transparent 66%),
        radial-gradient(circle, #2563eb2b 1px, transparent 1.5px) 0 0 / 24px 24px;
      -webkit-mask-image: linear-gradient(90deg, transparent, #000 32%, #000 91%, transparent);
      mask-image: linear-gradient(90deg, transparent, #000 32%, #000 91%, transparent);
    }
    .devops-token {
      position: absolute;
      left: var(--x);
      bottom: 0;
      padding: 4px 8px;
      border: 1px solid #a8c4ef;
      border-radius: 6px;
      background: #f5f9ff;
      color: #244b81;
      white-space: nowrap;
      font: 500 .8125rem / 1.35 ui-monospace, monospace;
      animation: devops-float var(--duration) linear var(--delay) infinite;
    }
    .devops-token[data-kind="cloud"] {
      border-color: #8dd4c5;
      color: #176155;
      background: #e8faf6;
    }
    @keyframes devops-float {
      0% { transform: translateY(10px); opacity: 0; }
      20%, 66% { opacity: .8; }
      100% { transform: translateY(var(--travel, -290px)); opacity: 0; }
    }
    .devops-scene[data-paused="true"] .devops-token {
      animation-play-state: paused;
    }
    .devops-motion {
      display: block;
      margin-top: 12px;
      padding: 6px 0;
      border: 0;
      background: transparent;
      color: #344c70;
      font: inherit;
      cursor: pointer;
    }
    .devops-motion:hover { text-decoration: underline; }
    .devops-motion:focus-visible { outline: 2px solid #2563eb; outline-offset: 3px; }
    @media (max-width: 760px) {
      .devops-scene { opacity: .65; }
      .devops-token:nth-child(2) { display: none; }
    }
    @media (prefers-reduced-motion: reduce) {
      .devops-token { animation: none; display: none; }
      .devops-motion { display: none; }
    }
  `;
  document.head.append(style);

  const scene = document.createElement("div");
  scene.className = "devops-scene";
  scene.setAttribute("aria-hidden", "true");
  const tokens = [
    ["workflow.yml", "31%", "10s", "-4s"],
    ["Dockerfile", "49%", "12s", "-9s"],
    ["main.tf", "57%", "11s", "-8s"],
    ["AWS", "21%", "14s", "-3s", "cloud"],
    ["Azure", "76%", "13s", "-5s", "cloud"]
  ];

  for (const [label, x, duration, delay, kind] of tokens) {
    const token = document.createElement("span");
    token.className = "devops-token";
    token.textContent = label;
    if (kind) token.dataset.kind = kind;
    token.style.setProperty("--x", x);
    token.style.setProperty("--duration", duration);
    token.style.setProperty("--delay", delay);
    scene.append(token);
  }
  hero.append(scene);

  const updateTravel = () => {
    scene.style.setProperty("--travel", `-${hero.offsetHeight + 24}px`);
  };
  updateTravel();
  new ResizeObserver(updateTravel).observe(hero);

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "devops-motion";
  toggle.textContent = "Pause background animation";
  toggle.setAttribute("aria-pressed", "false");

  toggle.addEventListener("click", () => {
    const paused = scene.dataset.paused !== "true";
    scene.dataset.paused = String(paused);
    toggle.setAttribute("aria-pressed", String(paused));
  });

  const heroActions = hero.querySelector(".btns");
  if (heroActions) heroActions.after(toggle);
  else hero.append(toggle);
})();
