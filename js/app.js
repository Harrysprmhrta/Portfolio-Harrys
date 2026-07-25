// --- TYPEWRITER ENGINE FOR HERO SECTION ---
const typeWords = [
  "UI/UX Designer",
  "Front End Web Developer",
  "Graphic Designer",
];
let wordIdx = 0;
let charIdx = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = typeWords[wordIdx];
  const targetElem = document.getElementById("typewriter-text");
  if (!targetElem) return;

  if (isDeleting) {
    targetElem.textContent = currentWord.substring(0, charIdx - 1);
    charIdx--;
  } else {
    targetElem.textContent = currentWord.substring(0, charIdx + 1);
    charIdx++;
  }

  let typeSpeed = isDeleting ? 40 : 80;

  if (!isDeleting && charIdx === currentWord.length) {
    typeSpeed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    wordIdx = (wordIdx + 1) % typeWords.length;
    typeSpeed = 300;
  }

  setTimeout(typeEffect, typeSpeed);
}

// WEB PROJECTS DATA
const webProjectsData = [
  {
    num: "01",
    title: "Ngunying",
    category: "Interactive Heritage",
    desc: "An interactive web showcase exploring the sacred Balinese ritual of Ngunying.",
    fullDesc:
      "An interactive web project dedicated to the Balinese sacred ritual of Ngunying, blending cultural heritage with smooth scroll interactions and dynamic visual storytelling to present an immersive digital experience.",
    problem:
      "Sacred Balinese traditions like Ngunying are usually documented in heavy academic texts or static archives. This makes it difficult for younger generations and global audiences to truly connect with the spiritual depth and history behind the ritual.",
    strategy:
      "I combined structured information architecture with interactive design. By using smooth scroll storytelling and subtle micro interactions, the website guides visitors through the ritual step by step, keeping the experience engaging while respecting the sacred nature of the culture.",
    usp: "It turns a traditional cultural archive into a smooth, interactive web experience that makes deep heritage accessible to anyone in the world.",
    image: "assets/Ngunying.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
    url: "https://harrysprmhrta.github.io/Ngunying/",
  },
  {
    num: "02",
    title: "Bali In One Screen",
    category: "Cultural Web Experience",
    desc: "Discover sacred ceremonies, hidden traditions, and timeless stories of Bali.",
    fullDesc:
      "A rich digital portal exploring Bali's living heritage, sacred ceremonies, and cultural narratives through an interactive web presentation.",
    problem:
      "Information about Balinese ceremonies and traditions is scattered across unverified sources online. People looking to learn about the culture often struggle to find clear, structured, and authentic information in one place.",
    strategy:
      "I built a single page portal that organizes various cultural elements into clear visual categories. The card based layout and interactive map allow users to explore different traditions easily without feeling overwhelmed by dense text.",
    usp: "A clean, centralized hub for Balinese culture that packages deep local traditions into an effortless digital format.",
    image: "assets/Baliinonescreen.jpeg",
    fallbackImage:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    url: "https://harrysprmhrta.github.io/bali-in-one-screen/",
  },
  {
    num: "03",
    title: "Confidence Is Within You",
    category: "Web & Parfum Campaign",
    desc: "Inner Confidence explores HARZERA philosophy, creative process, and scent driven confidence.",
    fullDesc:
      "A blog article titled Inner Confidence: The Story Behind HARZERA, exploring the Duality of Elements philosophy, the creative process behind the Within You concept, and insights into how fragrance influences daily self confidence.",
    problem:
      "Independent fragrance brands often struggle to communicate their deeper philosophy through standard product photos alone, missing out on building a genuine emotional connection with their audience.",
    strategy:
      "I crafted a web editorial campaign that weaves the brand philosophy, Duality of Elements, into a personal narrative about self confidence. The layout combines behind the scenes creative photography with reflective quotes that naturally guide readers toward the product line.",
    usp: "A storytelling campaign that blends editorial design, brand philosophy, and subtle marketing strategy into a seamless reading experience.",
    image: "assets/web3.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    url: "https://harrysprmhrta.github.io/Harzera-Within-You/",
    pdfUrl: "assets/conceptbook-harzera.pdf", // PDF Concept Book HARZERA dipindah ke sini
  },
  {
    num: "04",
    title: "RetailOS",
    category: "ERP & Inventory System",
    desc: "Centralized Inventory & ERP System for enterprise retail management.",
    fullDesc:
      "A comprehensive web based ERP and inventory management system designed for multi branch business operations, featuring real time cloud synchronization, smart SKU barcode detection, stock movement analytics, and data security.",
    problem:
      "Managing inventory across multiple retail branches often leads to stock discrepancies, slow checkout processes, and frustrated staff due to overly complicated software interfaces.",
    strategy:
      "I designed a streamlined ERP dashboard focused on low cognitive load. By organizing core actions logically, incorporating fast barcode scanning, and using clean analytics charts, store managers can track inventory and stock movements effortlessly.",
    usp: "An enterprise grade inventory system that pairs complex real time data processing with an interface that anyone on the floor can use with ease.",
    image: "assets/RetailOS.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    url: "https://harrysprmhrta.github.io/RetailOS/",
  },
  {
    num: "05",
    title: "Nyepi Simulator",
    category: "Interactive Simulation",
    desc: "Experience Bali's Day of Silence through ambient soundscapes and visual art.",
    fullDesc:
      "An interactive web simulator bringing the tranquil atmosphere of Bali's Nyepi (Day of Silence) to users globally.",
    problem:
      "Nyepi is a unique day of total silence in Bali, but people outside the island can rarely imagine what that atmosphere actually feels like without a way to experience it firsthand.",
    strategy:
      "I developed a web simulator that pairs multi layered ambient audio, like wind and night crickets, with dynamic lighting controls. Users can interact with the environment to transition through different times of day and feel the stillness.",
    usp: "An ambient web experience that translates the quiet atmosphere of a sacred tradition into a calming digital environment.",
    image: "assets/Nyepisimulator.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80",
    url: "https://harrysprmhrta.github.io/nyepi-simulator/",
  },
  {
    num: "06",
    title: "Hospital Emergency System",
    category: "UI/UX & Health System",
    desc: "24 Hour Emergency Medical Command & Dispatch Interface.",
    fullDesc:
      "A high priority emergency medical interface allowing one touch dispatch for ambulance and medical evacuation command centers.",
    problem:
      "In medical emergencies, confusing software interfaces with too many form fields can delay ambulance dispatch times and put lives at risk.",
    strategy:
      "I built a high contrast emergency interface focused entirely on speed and clarity. The design highlights urgent dispatch status, features a one touch call system, and provides real time ambulance tracking to reduce stress for dispatchers.",
    usp: "A critical health interface designed specifically to eliminate friction and speed up decision making when seconds count.",
    image: "assets/Emergencyhospital.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
    url: "https://hospital-emergency.vercel.app",
  },
  {
    num: "07",
    title: "Arah Karir",
    category: "Career Navigation & Mentorship",
    desc: "Data driven career roadmap, MBTI self discovery & 1 on 1 mentorship platform.",
    fullDesc:
      "A comprehensive career switch and mentorship ecosystem featuring dynamic skill gap matrices, curated learning roadmaps, ATS resume evaluation, and 1 on 1 session booking.",
    problem:
      "People wanting to switch careers often feel lost because they do not know what skills they are missing or how to find trustworthy industry mentors to guide them.",
    strategy:
      "I designed a platform that maps out career transitions logically. The system analyzes a user's current background, highlights their skill gaps, generates a custom learning path, and connects them directly with verified mentors.",
    usp: "A complete career guidance platform that combines smart skill data with personal 1 on 1 mentorship.",
    image: "assets/web-project-7.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    url: "https://harrysprmhrta.github.io/Arah-Karir/",
  },
];

// DESIGN PROJECTS DATA
const designProjectsData = [
  {
    num: "01",
    title: "Homepage Background",
    category: "Visual Identity",
    desc: "HARZERA Portfolio Visual Asset design execution.",
    fullDesc:
      "Exclusive high resolution background asset and visual identity element created for Ngunying Interactive Heritage website.",
    problem:
      "Cultural websites often struggle to balance rich art assets with readable text, causing the background to clash with main content.",
    strategy:
      "I created a high resolution atmospheric background using dark gradients and careful layering. This added cultural mood without distracting from text or interactive elements.",
    usp: "An artistic visual asset that gives the website a strong mood while keeping everything easy to read.",
    image: "assets/homepage.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "02",
    title: "Exclusive Brand Pattern",
    category: "Brand Pattern",
    desc: "Custom luxury pattern creation inspired by dragon motifs.",
    fullDesc:
      "A signature brand pattern meticulously crafted for luxury fragrance packaging and print collateral.",
    problem:
      "Luxury packaging needs a signature pattern that builds instant brand recognition even when the primary logo is not visible.",
    strategy:
      "I studied classic dragon motifs and simplified them into a symmetrical geometric pattern. The design is modular, meaning it scales beautifully across perfume boxes, tissue paper, and gold foil print assets.",
    usp: "A timeless brand pattern that adds a subtle touch of heritage and luxury to physical products.",
    image: "assets/exclusive.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1606744888344-493238951221?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "03",
    title: "Logo Brand Harzera Parfum",
    category: "Logo Design",
    desc: "Primary metallic brand identity mark.",
    fullDesc:
      "Minimalist yet bold emblem representing symmetry, elegance, and modern fragrance branding.",
    problem:
      "An independent perfume brand needs an identity mark that feels premium, modern, and memorable across print and digital media.",
    strategy:
      "I explored symmetrical geometry to represent balance and paired it with custom lettering. The metallic finish adds a sense of understated luxury that fits high end packaging.",
    usp: "A clean and bold logo emblem that gives the fragrance brand an established, high end presence.",
    image: "assets/Harzeralogo.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "04",
    title: "Redesign Logo Loloh Cemcem",
    category: "Brand Refresh",
    desc: "Local traditional Penglipuran beverage brand refresh.",
    fullDesc:
      "Modern redesign of the iconic traditional Balinese herbal drink logo, retaining cultural roots with a contemporary touch. You can explore the full strategy in the Brandbook PDF.",
    problem:
      "Loloh Cemcem is a beloved traditional herbal drink from Penglipuran village, but its original visual identity felt dated, making it hard to reach broader markets outside local tourism.",
    strategy:
      "Following the official Brandbook guidelines, I refreshed the brand mark by combining traditional Balinese leaf motifs with clean geometric lines. The vibrant green palette and modern typography keep the brand feeling natural and fresh.",
    usp: "A thoughtful brand refresh that respects traditional roots while opening doors to a modern lifestyle market.",
    image: "assets/Lolohcemcem.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=80",
    pdfUrl: "assets/brandbook-loloh-cemcem.pdf",
  },
  {
    num: "05",
    title: "Member Card HARZERA Parfum",
    category: "Print & Loyalty Card",
    desc: "Exclusive customer loyalty member card design.",
    fullDesc:
      "Premium member card layout with deep navy foil accents and clean typography.",
    problem:
      "Loyalty cards often feel like cheap plastic giveaways instead of a personal token of appreciation for VIP clients.",
    strategy:
      "I picked a deep navy matte stock paired with metallic foil accents. The layout is clean and minimal, keeping the focus on member details and brand elegance.",
    usp: "A physical membership card that gives customers a genuine sense of VIP ownership.",
    image: "assets/cardharzera.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1589758438368-0ad531db3366?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "06",
    title: "Redesign Character Gatot Kaca",
    category: "Character Illustration",
    desc: "Dark fantasy conceptual character design.",
    fullDesc:
      "Dark fantasy reimagining of legendary Indonesian hero Gatot Kaca, incorporating intricate armor details.",
    problem:
      "Traditional folklore heroes like Gatot Kaca are often seen as old fashioned by younger audiences who grow up on modern digital media and gaming.",
    strategy:
      "I reimagined Gatot Kaca through a dark fantasy lens. I combined traditional Indonesian armor carving with dramatic lighting, metallic textures, and a powerful hero silhouette.",
    usp: "A fresh take on Indonesian folklore that brings traditional characters into modern entertainment design.",
    image: "assets/gatotkaca.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "07",
    title: "Box Design Harzera Variant Z",
    category: "Packaging Design",
    desc: "Packaging graphic design featuring fluid visuals for Harzera Variant Z.",
    fullDesc:
      "Comprehensive packaging design execution for Harzera Parfum Variant Z, featuring fluid liquid art visuals, elegant typography, and cohesive back of pack graphic composition.",
    problem:
      "Translating the abstract brand story of Growth into a physical perfume box that stands out on retail shelves.",
    strategy:
      "Following the HARZERA visual strategy, I used organic fluid artwork to represent natural growth. I balanced the fluid art with precise typography and a clean back of pack layout for product details.",
    usp: "A packaging design that turns a story about growth into a striking physical box people want to hold.",
    image: "assets/Boxz.png",
    fallbackImage:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80",
  },
];

function renderCards(data, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  data.forEach((item, index) => {
    container.innerHTML += `
      <div class="project-slide-item" onclick="openModal('${containerId}', ${index})">
          <div class="glow-card-wrapper">
              <div class="glow-card-inner project-card-inner">
                  <img src="${item.image}" onerror="this.src='${item.fallbackImage}'" alt="${item.title}" class="project-card-thumb">
                  <div class="project-card-content">
                      <div>
                          <div class="card-num-badge">${item.num} — ${item.category}</div>
                          <div class="card-title">${item.title}</div>
                          <div class="card-desc-short">${item.desc}</div>
                      </div>
                  </div>
                  <div class="expand-trigger-btn"><i data-lucide="plus"></i></div>
              </div>
          </div>
      </div>
    `;
  });
}

renderCards(webProjectsData, "web-slider");
renderCards(designProjectsData, "design-slider");
lucide.createIcons();

let currentModalSource = null;
let currentModalIndex = 0;

function openModal(sliderId, index) {
  currentModalSource = sliderId;
  currentModalIndex = index;
  updateModalContent();

  document.getElementById("project-modal").classList.add("active");
  document.body.style.overflow = "hidden";
  lucide.createIcons();
}

function switchModalTab(tabName, event) {
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  document
    .querySelectorAll(".tab-content")
    .forEach((content) => content.classList.remove("active"));

  if (event && event.currentTarget) {
    event.currentTarget.classList.add("active");
  }

  if (tabName === "overview") {
    document.getElementById("tab-overview").classList.add("active");
  } else if (tabName === "process") {
    document.getElementById("tab-process").classList.add("active");
  } else if (tabName === "pdf") {
    document.getElementById("tab-pdf").classList.add("active");
  }
}

function updateModalContent() {
  const dataList =
    currentModalSource === "web-slider" ? webProjectsData : designProjectsData;
  const data = dataList[currentModalIndex];

  switchModalTab("overview");
  const firstTabBtn = document.querySelector(".tab-btn");
  if (firstTabBtn) firstTabBtn.classList.add("active");

  document.getElementById("modal-category").innerText =
    `${data.num} — ${data.category}`;
  document.getElementById("modal-title").innerText = data.title;

  const imgElem = document.getElementById("modal-img");
  imgElem.src = data.image;
  imgElem.onerror = function () {
    this.src = data.fallbackImage;
  };
  document.getElementById("modal-desc").innerText = data.fullDesc;

  document.getElementById("process-problem").innerText =
    data.problem ||
    "Modernizing visual identity while optimizing system usability for real world application.";
  document.getElementById("process-strategy").innerText =
    data.strategy ||
    "Combining information system logic with contemporary visual communication strategy.";
  document.getElementById("process-usp").innerText =
    data.usp ||
    "A balanced execution that pairs functional efficiency with clear visual appeal.";

  const pdfTabBtn = document.getElementById("pdf-tab-btn");
  const pdfIframe = document.getElementById("modal-pdf-iframe");

  if (data.pdfUrl) {
    pdfTabBtn.style.display = "inline-flex";
    pdfIframe.src = `${data.pdfUrl}#toolbar=0`;
  } else {
    pdfTabBtn.style.display = "none";
    pdfIframe.src = "";
  }

  const linkBtn = document.getElementById("modal-link");
  if (currentModalSource === "web-slider" && data.url) {
    linkBtn.style.display = "inline-flex";
    linkBtn.href = data.url;
    linkBtn.innerHTML = `Visit Live Website <i data-lucide="external-link" style="width:18px;"></i>`;
  } else {
    linkBtn.style.display = "none";
  }

  lucide.createIcons();
}

function navigateModal(direction) {
  const dataList =
    currentModalSource === "web-slider" ? webProjectsData : designProjectsData;
  currentModalIndex =
    (currentModalIndex + direction + dataList.length) % dataList.length;
  updateModalContent();
}

function closeModal() {
  document.getElementById("project-modal").classList.remove("active");
  document.body.style.overflow = "auto";
}

function closeModalOnOverlay(e) {
  if (e.target.id === "project-modal") closeModal();
}

// NAVIGATION LAMP ENGINE
const navPill = document.getElementById("nav-pill");
const navLamp = document.getElementById("nav-lamp");
const navItems = document.querySelectorAll(".nav-item");

function updateNavIndicator(activeElement) {
  if (!activeElement) return;
  const left = activeElement.offsetLeft;
  const width = activeElement.offsetWidth;

  navPill.style.left = `${left}px`;
  navPill.style.width = `${width}px`;
  navLamp.style.left = `${left + width * 0.2}px`;
  navLamp.style.width = `${width * 0.6}px`;

  navItems.forEach((item) => item.classList.remove("active"));
  activeElement.classList.add("active");
}

function setActiveNav(element) {
  updateNavIndicator(element);
}

const sections = document.querySelectorAll("section, .tools-section, footer");
window.addEventListener("scroll", () => {
  let currentSectionId = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 200;
    const height = sec.offsetHeight;
    if (window.scrollY >= top && window.scrollY < top + height) {
      currentSectionId = sec.getAttribute("id");
    }
  });

  if (currentSectionId) {
    const matchingNavItem = document.querySelector(
      `.nav-item[href="#${currentSectionId}"]`,
    );
    if (matchingNavItem) updateNavIndicator(matchingNavItem);
  }
});

function scrollSlider(sliderId, distance) {
  const slider = document.getElementById(sliderId);
  slider.scrollBy({ left: distance, behavior: "smooth" });
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const icon = document.getElementById("theme-icon");

  if (currentTheme === "light") {
    document.documentElement.removeAttribute("data-theme");
    icon.setAttribute("data-lucide", "sun");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    icon.setAttribute("data-lucide", "moon");
  }

  lucide.createIcons();
  const currentActive = document.querySelector(".nav-item.active");
  updateNavIndicator(currentActive);
}

// BACKGROUND CANVAS ANIMATION
var ctx,
  f,
  e = 0,
  pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 },
  lines = [],
  E = {
    debug: true,
    friction: 0.5,
    trails: 80,
    size: 50,
    dampening: 0.025,
    tension: 0.99,
  };

function OscillatingValue(e) {
  this.init(e || {});
}
OscillatingValue.prototype = {
  init: function (e) {
    this.phase = e.phase || 0;
    this.offset = e.offset || 0;
    this.frequency = e.frequency || 0.001;
    this.amplitude = e.amplitude || 1;
  },
  update: function () {
    this.phase += this.frequency;
    return (e = this.offset + Math.sin(this.phase) * this.amplitude);
  },
};

function Node() {
  this.x = 0;
  this.y = 0;
  this.vy = 0;
  this.vx = 0;
}
function Line(e) {
  this.init(e || {});
}
Line.prototype = {
  init: function (e) {
    this.spring = e.spring + 0.1 * Math.random() - 0.05;
    this.friction = E.friction + 0.01 * Math.random() - 0.005;
    this.nodes = [];
    for (var t = 0; t < E.size; t++) {
      var nNode = new Node();
      nNode.x = pos.x;
      nNode.y = pos.y;
      this.nodes.push(nNode);
    }
  },
  update: function () {
    let eSpring = this.spring,
      tNode = this.nodes[0];
    tNode.vx += (pos.x - tNode.x) * eSpring;
    tNode.vy += (pos.y - tNode.y) * eSpring;
    for (var n, i = 0, a = this.nodes.length; i < a; i++) {
      tNode = this.nodes[i];
      if (0 < i) {
        n = this.nodes[i - 1];
        tNode.vx += (n.x - tNode.x) * eSpring;
        tNode.vy += (n.y - tNode.y) * eSpring;
        tNode.vx += n.vx * E.dampening;
        tNode.vy += n.vy * E.dampening;
      }
      tNode.vx *= this.friction;
      tNode.vy *= this.friction;
      tNode.x += tNode.vx;
      tNode.y += tNode.vy;
      eSpring *= E.tension;
    }
  },
  draw: function () {
    let eNode,
      tNode,
      nX = this.nodes[0].x,
      iY = this.nodes[0].y;
    ctx.beginPath();
    ctx.moveTo(nX, iY);
    for (var a = 1, o = this.nodes.length - 2; a < o; a++) {
      eNode = this.nodes[a];
      tNode = this.nodes[a + 1];
      nX = 0.5 * (eNode.x + tNode.x);
      iY = 0.5 * (eNode.y + tNode.y);
      ctx.quadraticCurveTo(eNode.x, eNode.y, nX, iY);
    }
    eNode = this.nodes[a];
    tNode = this.nodes[a + 1];
    ctx.quadraticCurveTo(eNode.x, eNode.y, tNode.x, tNode.y);
    ctx.stroke();
    ctx.closePath();
  },
};

function onMousemove(e) {
  function createLines() {
    lines = [];
    for (let i = 0; i < E.trails; i++)
      lines.push(new Line({ spring: 0.45 + (i / E.trails) * 0.025 }));
  }
  function updatePos(e) {
    if (e.touches) {
      pos.x = e.touches[0].pageX;
      pos.y = e.touches[0].pageY;
    } else {
      pos.x = e.clientX;
      pos.y = e.clientY;
    }
  }
  document.removeEventListener("mousemove", onMousemove);
  document.removeEventListener("touchstart", onMousemove);
  document.addEventListener("mousemove", updatePos);
  document.addEventListener("touchmove", updatePos);
  updatePos(e);
  createLines();
  renderWave();
}

function renderWave() {
  if (ctx && ctx.running) {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = "hsla(" + Math.round(f.update()) + ", 100%, 50%, 0.035)";
    ctx.lineWidth = 12;

    for (var t = 0; t < E.trails; t++) {
      lines[t].update();
      lines[t].draw();
    }
    window.requestAnimationFrame(renderWave);
  }
}

function resizeCanvas() {
  if (ctx && ctx.canvas) {
    ctx.canvas.width = window.innerWidth;
    ctx.canvas.height = window.innerHeight;
  }
}

window.addEventListener("load", () => {
  const canvasElem = document.getElementById("canvas");
  ctx = canvasElem.getContext("2d");
  ctx.running = true;

  f = new OscillatingValue({
    phase: Math.random() * 2 * Math.PI,
    amplitude: 85,
    frequency: 0.0015,
    offset: 285,
  });

  document.addEventListener("mousemove", onMousemove);
  document.addEventListener("touchstart", onMousemove);
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  typeEffect();

  const initialActive = document.querySelector(".nav-item.active");
  updateNavIndicator(initialActive);
});
