/* Rohan Deshmukh — 3D portfolio (shared by index, work and certifications pages) */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* nav: mark current page */
const page = location.pathname.includes("work")
  ? "work"
  : location.pathname.includes("cert")
    ? "certs"
    : "";
$$(".links a[data-p]").forEach((a) => a.classList.toggle("act", a.dataset.p === page));

/* hamburger menu (mobile) */
(() => {
  const btn = $(".burger"),
    menu = $("#menu");
  if (!btn || !menu) return;
  const set = (open) => {
    btn.classList.toggle("open", open);
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    set(!menu.classList.contains("open"));
  });
  menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") set(false);
  });
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) set(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") set(false);
  });
  addEventListener("resize", () => {
    if (innerWidth > 800) set(false);
  });
})();

/* 1. WebGL backdrop: sky-blue wireframe + particles; camera flies forward on scroll */
(() => {
  const cv = $("#bg");
  if (!cv || !window.THREE) return;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  const mesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.2, 1),
    new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    }),
  );
  scene.add(mesh);
  const n = 1400,
    pos = new Float32Array(n * 3).map(() => (Math.random() - 0.5) * 44);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.06 }));
  scene.add(pts);
  let mx = 0,
    my = 0,
    p = 0;
  const size = () => {
    r.setSize(innerWidth, innerHeight, false);
    cam.aspect = innerWidth / innerHeight;
    cam.updateProjectionMatrix();
    mesh.position.x = innerWidth > 800 ? 3.2 : 0;
  };
  addEventListener("resize", size);
  size();
  addEventListener("pointermove", (e) => {
    mx = e.clientX / innerWidth - 0.5;
    my = e.clientY / innerHeight - 0.5;
  });
  addEventListener(
    "scroll",
    () => {
      p = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
    },
    { passive: true },
  );
  (function loop() {
    if (!reduce) {
      mesh.rotation.x += 0.002;
      mesh.rotation.y += 0.003;
    }
    cam.position.z += (8 - p * 22 - cam.position.z) * 0.06;
    cam.position.x += (mx * 1.5 - cam.position.x) * 0.05;
    cam.position.y += (-my * 1.5 - cam.position.y) * 0.05;
    cam.lookAt(0, 0, cam.position.z - 8);
    pts.rotation.z = p * 1.5;
    mesh.material.opacity = Math.max(0.1, 0.35 - p * 1.2);
    r.render(scene, cam);
    requestAnimationFrame(loop);
  })();
})();

/* 2. Typewriter */
(() => {
  const el = $("#tw");
  if (!el) return;
  const words = ["Flutter apps", "AI/ML systems", "Python backends", "Offline-first mobile"];
  let w = 0,
    c = 0,
    del = false;
  (function tick() {
    const t = words[w];
    c += del ? -1 : 1;
    el.textContent = t.slice(0, c);
    let d = del ? 40 : 75;
    if (!del && c === t.length) {
      del = true;
      d = 1800;
    } else if (del && c === 0) {
      del = false;
      w = (w + 1) % words.length;
      d = 350;
    }
    setTimeout(tick, d);
  })();
})();

/* 3. Content data */
const SK = [
  [
    "🧠",
    "Languages",
    [
      [
        "Python",
        "My main language for ML, backends and automation, used in ChalakDristi and LogSentinel.",
        1,
      ],
      ["C++", "Object-oriented and data-structure work where performance matters."],
      ["Java", "Object-oriented programming from my coursework."],
      ["C", "Used for my custom UNIX shell: pipes, redirection and process control."],
      ["Dart", "The language behind all my Flutter apps."],
      ["HTML", "Structure of web pages like this portfolio."],
      ["CSS", "Styling, layout and animation for the web."],
    ],
  ],
  [
    "📱",
    "Flutter & Mobile",
    [
      ["Flutter", "My primary framework for building Android and iOS apps from one codebase.", 1],
      ["Dart", "The language behind all my Flutter apps."],
      ["Firebase", "Auth and cloud backend, used in SwachhRailways."],
      ["REST APIs", "Connecting mobile apps to backend services over HTTP."],
      ["Provider", "Simple state management, used in my Issue Tracker app."],
      ["Riverpod", "Testable state management for larger Flutter apps."],
      ["State Management", "Keeping app data and the UI in sync as an app grows."],
      ["Shared Preferences", "Simple on-device storage for settings and small pieces of data."],
    ],
  ],
  [
    "⚙️",
    "Backend",
    [
      ["FastAPI", "Quick, typed Python APIs for ML-backed apps.", 1],
      ["Django", "Full-featured Python web framework with built-in admin and ORM."],
      ["Flask", "Lightweight web framework, used for the ChalakDristi dashboard."],
      ["Pandas", "Cleaning and analysing tabular data."],
      ["NumPy", "Fast numerical arrays behind my ML code."],
      ["Docker", "Packages apps so they run the same everywhere."],
      [".NET Core", "Cross-platform Microsoft framework for building APIs and services."],
      ["ASP.NET", "Microsoft's framework for building web apps and APIs with C#."],
    ],
  ],
  [
    "🤖",
    "AI / ML",
    [
      ["TensorFlow", "Building and training neural networks.", 1],
      ["Deep Learning", "Neural networks that learn patterns from large amounts of data."],
      ["CNN", "Convolutional networks for image-based tasks."],
      ["LSTM", "Sequence model that spots unusual patterns in logs and time series."],
      ["OpenCV", "Video and image processing in ChalakDristi and CCTV detection."],
      ["Anomaly Detection", "Finding unusual events in logs and video without labelled data."],
    ],
  ],
  [
    "🗄️",
    "Databases",
    [
      ["SQL Server", "Relational database for structured data and queries.", 1],
      ["MySQL", "Popular open-source relational database."],
      ["Schema Design", "Modelling tables and relations so data stays clean."],
    ],
  ],
  [
    "☁️",
    "Cloud & Tools",
    [
      ["AWS EC2", "Virtual servers, covered in my AWS course.", 1],
      ["AWS S3", "Object storage for files and media."],
      ["AWS Lambda", "Serverless functions that run on demand."],
      ["Linux", "My working environment, backed by a Linux Administration course."],
      ["Bash", "Shell scripting to automate repetitive tasks."],
      ["Git", "Version control for every project I build."],
      ["GitHub", "Hosting code and collaborating through pull requests and reviews."],
    ],
  ],
  [
    "✅",
    "Practices",
    [
      ["Agile / Scrum", "Bi-weekly sprints, planning and demos with my team.", 1],
      ["Unit Testing", "Writing tests that catch regressions and raise coverage."],
      ["REST API Design", "Clean, predictable endpoints and status codes."],
      ["System Design", "Breaking an app into services, data flow and trade-offs."],
      ["DSA", "Data structures and algorithms for efficient solutions."],
      ["Debugging", "Tracing production issues back to their root cause."],
      ["Code Review", "150+ reviews across 3 production codebases with senior developers in my Agile team."],
    ],
  ],
];
const PR = [
  {
    n: "ChalakDristi",
    s: "AI driver drowsiness and distraction detection",
    y: 2026,
    i: "logo.png",
    l: "CD",
    pts: [
      "Tracks the driver's face in real time with MediaPipe FaceMesh.",
      "Flags drowsiness using Eye Aspect Ratio (EAR) analysis.",
      "Detects distraction from head pose using OpenCV solvePnP.",
      "Flask dashboard backed by SQLite, with PDF reports.",
      "Sends alerts by email and WhatsApp.",
    ],
    t: ["Python", "OpenCV", "MediaPipe", "Flask", "SQLite"],
  },
  {
    n: "LogSentinel",
    s: "Real-time log anomaly detection platform",
    y: 2026,
    i: "logo2.png",
    l: "LS",
    pts: [
      "A Python agent streams Linux CPU, memory and network metrics through Kafka.",
      "Isolation Forest and an LSTM autoencoder detect anomalies.",
      "Metrics are stored in InfluxDB and visualised in Grafana.",
    ],
    t: ["Python", "Kafka", "LSTM", "Grafana", "InfluxDB"],
  },
  {
    n: "CCTV Anomaly Detection",
    s: "Computer vision surveillance pipeline",
    y: 2025,
    i: "logo3.jpg",
    l: "CV",
    pts: [
      "Frame differencing plus unsupervised ML flags unusual events in video.",
      "Works in real time with few false positives.",
      "Needs no labelled training data.",
    ],
    t: ["Python", "OpenCV", "Unsupervised ML"],
  },
  {
    n: "Custom UNIX Shell",
    s: "Systems programming in C",
    y: 2024,
    c: "term",
    l: "$ ./myshell<br>rohan@unix:~$ _",
    pts: [
      "A working shell written in C.",
      "Supports command piping, I/O redirection and command history.",
      "A deep dive into process management, file descriptors and OS internals.",
    ],
    t: ["C", "Linux", "OS internals", "Systems"],
  },
  {
    n: "SwachhRailways",
    s: "Flutter station rating app",
    y: 2026,
    i: "logo4.png",
    l: "SR",
    pts: [
      "Flutter station cleanliness rating app for Indian Railways.",
      "Offline data handling with connectivity-aware synchronisation.",
      "Role-based workflows for citizens and officers.",
      "Monthly Billing Attendance: shift-wise attendance generation with Excel and PDF export.",
      "110 pull requests and 54 code reviews.",
    ],
    t: ["Flutter", "Dart", "Hive", "Firebase"],
    link: "work.html",
  },
  {
    n: "Passenger Feedback Website",
    s: "Railway passenger feedback system",
    y: 2026,
    i: "logo4.png",
    l: "PF",
    pts: [
      "Web-based passenger feedback form for railway stations (pf-sr.suvidhaen.com).",
      "Replaced hardcoded station-specific logic with a generic, API-driven approach.",
      "100 pull requests and 62 code reviews.",
    ],
    t: ["HTML", "CSS", "JavaScript"],
    link: "work.html",
  },
  {
    n: "Vande Bharat Troubleshooting",
    s: "Fault management app for railway technicians",
    y: 2026,
    i: "vbt_logo.png",
    l: "VB",
    pts: [
      "Fault management app for Indian Railways technical staff.",
      "Troubleshooting procedures with S3-hosted images and a detail screen.",
      "95 pull requests and 36 code reviews.",
    ],
    t: ["Flutter", "Dart", "AWS S3"],
    link: "work.html",
  },
  {
    n: "Issue Tracker App",
    s: "GitHub-style Flutter to-do app",
    y: 2024,
    c: "iss",
    l: "● Fix login bug<br>● Timetable view",
    pts: [
      "Mobile issue tracker inspired by GitHub.",
      "Provider state management with local persistence.",
      "Timetable features, activity logging and a clean developer-focused UI.",
    ],
    t: ["Flutter", "Provider", "Dart", "Local DB"],
  },
];

/* 4. Skills: old domain cards; click a chip for a one-line detail */
(() => {
  const g = $("#skgrid");
  if (!g) return;
  SK.forEach(([ico, name, items]) => {
    const c = document.createElement("div");
    c.className = "skc rv";
    c.dataset.tilt = "";
    c.innerHTML = `<h3><span>${ico}</span>${name}</h3><div class="chips"></div><p class="skd">Click a skill to see how I use it.</p>`;
    const chips = $(".chips", c),
      d = $(".skd", c);
    items.forEach(([t, desc, pr]) => {
      const b = document.createElement("button");
      b.className = "chip" + (pr ? " pr" : "");
      b.textContent = t;
      b.onclick = () => {
        $$(".chip", c).forEach((x) => x.classList.toggle("on", x === b));
        d.textContent = t + ": " + desc;
      };
      chips.appendChild(b);
    });
    g.appendChild(c);
  });
})();

/* 5. Projects: click a card to open its details card over a blurred page */
(() => {
  const grid = $("#pgrid"),
    modal = $("#modal");
  if (!grid) return;

  const thumb = (p) =>
    p.c
      ? `<div class="th ${p.c}">${p.l}</div>`
      : `<div class="th"><b>${p.l}</b><img src="assets/${p.i}" alt="" onerror="this.remove()"></div>`;

  const details = (p) => `
    <span class="pill">${p.y}</span>
    <h3>${p.n}</h3>
    <p class="mut">${p.s}</p>
    <ul>${p.pts.map((x) => `<li>${x}</li>`).join("")}</ul>
    ${p.t.map((x, k) => `<span class="tag${k < 3 ? " bl" : ""}">${x}</span>`).join("")}
    ${p.link ? `<p style="margin-top:1rem"><a class="btn p" href="${p.link}">Full work details</a></p>` : ""}`;

  function openCard(p) {
    $("#mc").innerHTML =
      `<article class="dcard"><div class="dimg">${thumb(p)}</div><div class="dtxt">${details(p)}</div></article>`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $(".x", modal).focus();
  }

  function closeCard() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  PR.forEach((p) => {
    const card = document.createElement("button");
    card.className = "pc rv";
    card.dataset.tilt = "";
    card.innerHTML = `${thumb(p)}<div class="pcb"><h3>${p.n}</h3><p class="sm mut">${p.s} · ${p.y}</p><span class="go">View details</span></div>`;
    card.onclick = () => openCard(p);
    grid.appendChild(card);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.classList.contains("x")) closeCard();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCard();
  });
})();

/* 6. Reveal, counters, stack unfold (after cards exist) */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target;
      if (t.classList.contains("rv")) setTimeout(() => t.classList.add("in"), t.dataset.d || 0);
      if (t.id === "stack") t.classList.add("on");
      io.unobserve(t);
    }),
  { threshold: 0.15 },
);
$$(".rv").forEach((el, i) => {
  el.dataset.d = (i % 3) * 120;
  io.observe(el);
});
if ($("#stack")) io.observe($("#stack"));
const cio = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target,
        to = +el.dataset.n,
        dec = String(to).includes(".") ? 2 : 0;
      let k = 0;
      const id = setInterval(() => {
        k = Math.min(1, k + 0.05);
        el.textContent = (to * k).toFixed(dec);
        if (k >= 1) clearInterval(id);
      }, 30);
      cio.unobserve(el);
    }),
  { threshold: 0.5 },
);
$$("[data-n]").forEach((el) => cio.observe(el));

/* 7. 3D tilt with glare, click-to-flip */
$$("[data-tilt]").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || reduce) return;
    const b = el.getBoundingClientRect(),
      x = (e.clientX - b.left) / b.width,
      y = (e.clientY - b.top) / b.height;
    el.style.transition = "none";
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg) translateZ(8px)`;
    el.style.setProperty("--mx", x * 100 + "%");
    el.style.setProperty("--my", y * 100 + "%");
  });
  el.addEventListener("pointerleave", () => {
    el.style.transition = "transform .5s";
    el.style.transform = "";
  });
});
$$(".fl").forEach((el) => {
  const flip = () => el.classList.toggle("flip");
  el.addEventListener("click", flip);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flip();
    }
  });
});

/* 8. Education road trip: the car follows your scroll */
(() => {
  const map = $("#map");
  if (!map) return;
  const road = $("#road"),
    lit = $("#lit"),
    car = $("#car"),
    svg = $("svg", map);
  const len = road.getTotalLength(),
    stops = $$(".stop", map),
    pins = [];
  lit.setAttribute("d", road.getAttribute("d"));
  stops.forEach((s) => {
    const f = +s.dataset.f,
      pt = road.getPointAtLength(len * f);
    s.style.top = pt.y / 10 + "%";
    if (pt.x > 310) s.style.right = 100 - pt.x / 6 + 5 + "%";
    else s.style.left = pt.x / 6 + 5 + "%";
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", pt.x);
    c.setAttribute("cy", pt.y);
    c.setAttribute("r", 9);
    c.setAttribute("fill", "#fff");
    c.setAttribute("stroke", "#0EA5E9");
    c.setAttribute("stroke-width", 3);
    svg.insertBefore(c, car);
    pins.push(c);
  });
  function update() {
    const b = map.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.7 - b.top) / b.height));
    const at = len * p,
      a = road.getPointAtLength(at),
      a2 = road.getPointAtLength(Math.min(len, at + 2));
    car.setAttribute(
      "transform",
      `translate(${a.x} ${a.y}) rotate(${(Math.atan2(a2.y - a.y, a2.x - a.x) * 180) / Math.PI})`,
    );
    lit.style.strokeDasharray = `${at} ${len}`;
    stops.forEach((s, i) => {
      const on = p >= +s.dataset.f - 0.02;
      s.classList.toggle("on", on);
      pins[i].setAttribute("fill", on ? "#0EA5E9" : "#fff");
    });
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();

/* 9. Work page: tap a layer of the sync stack */
$$(".plate").forEach((p) =>
  p.addEventListener("click", () => {
    $$(".plate").forEach((x) => x.classList.toggle("sel", x === p));
    $("#lay").textContent = p.dataset.t;
  }),
);