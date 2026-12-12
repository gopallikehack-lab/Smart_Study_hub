(function () {
  const DATA = window.STUDY_ZONE_DATA;
  const STORAGE_USERS = "studyzone_users_v1";
  const STORAGE_CURRENT_USER = "studyzone_current_user_v1";
  const STORAGE_BLOGS = "studyzone_blogs_v1";

  let currentView = "home";
  let selectedYearId = "se";
  let selectedResourceFilter = "all";
  let selectedBlogCat = "all";
  let authMode = "login";

  // Quiz State
  let activeLangKey = null;
  let stageIdx = 0;
  let questionIdx = 0;
  let selectedOption = null;
  let totalCorrect = 0;
  let totalQuestions = 0;

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.add("hidden"), 3000);
  }

  // Auth Helpers
  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_USERS)) || [
        { username: "VedikaPatil10", email: "vedikapatil@gmail.com", password: "demo" }
      ];
    } catch {
      return [];
    }
  }

  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_CURRENT_USER));
    } catch {
      return null;
    }
  }

  function renderAuthBar() {
    learning.refresh();
    const bar = $("#authBar");
    const user = getCurrentUser();
    if (user) {
      bar.innerHTML = `
        <div class="user-chip">
          <span>Hi, ${escapeHtml(user.username)}</span>
          <button type="button" class="top-link top-link-accent" id="logoutBtn">Logout</button>
        </div>
      `;
      $("#logoutBtn").addEventListener("click", () => {
        localStorage.removeItem(STORAGE_CURRENT_USER);
        renderAuthBar();
        showToast("Logged out successfully.");
      });
    } else {
      bar.innerHTML = `
        <button type="button" class="top-link" id="openLoginBtn">Login</button>
        <button type="button" class="top-link top-link-accent" id="openSignupBtn">Sign Up</button>
      `;
      $("#openLoginBtn").addEventListener("click", () => openAuthModal("login"));
      $("#openSignupBtn").addEventListener("click", () => openAuthModal("signup"));
    }
  }

  function openAuthModal(mode = "login") {
    authMode = mode;
    const isSignup = mode === "signup";
    $("#authModalTitle").textContent = isSignup ? "Sign Up" : "Login";
    $("#authSubmitBtn").textContent = isSignup ? "Sign Up" : "Login";
    $("#switchAuthModeBtn").textContent = isSignup
      ? "Already have an account? Log in!"
      : "Not a Member? Sign up now!";
    $("#usernameField").classList.toggle("hidden", !isSignup);
    $("#termsRow").classList.toggle("hidden", !isSignup);
    $("#authUsername").required = isSignup;
    $("#authError").classList.add("hidden");
    $$(".auth-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.authMode === mode);
    });
    $("#authModal").classList.remove("hidden");
  }

  function closeAuthModal() {
    $("#authModal").classList.add("hidden");
  }

  const learning = createLearning({user:getCurrentUser,escape:escapeHtml,toast:showToast});
  const learningRoute = name => ["semester1","semester2","dashboard"].includes(name) || lessons.some(l=>name==="learn/"+l.id);
  // Navigation
  function navigateTo(viewName, push=true) {
    if (push && location.hash !== "#"+viewName) history.pushState(null,"","#"+viewName);
    $("#mobileMenuBtn").setAttribute("aria-expanded","false");
    $$(".nav-link").forEach(a=>a.setAttribute("aria-current",a.dataset.nav===viewName?"page":"false"));
    currentView = viewName;
    const section = learningRoute(viewName) ? "learn" : viewName;
    if(section==="learn") learning.open(viewName);
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${section}`));
    $$(".nav-link").forEach((a) => a.classList.toggle("active", a.dataset.nav === viewName));
    $("#navLinks").classList.remove("open");
    window.scrollTo(0,0);
  }

  // Syllabus Renderer
  function renderYearCards() {
    const container = $("#yearCardsContainer");
    container.innerHTML = DATA.years.map((y) => `
      <article class="year-card">
        <div class="year-badge-box">
          <strong>${y.code}</strong>
          <span>VIT Pune Comp Engg</span>
        </div>
        <div class="year-info">
          <h3>${y.title}</h3>
          <p>${y.desc}</p>
          <div class="tag-row">
            ${y.tags.map((t) => `<span class="pill pill-blue">${t}</span>`).join("")}
          </div>
        </div>
        <button type="button" class="btn btn-primary" data-open-year="${y.id}">Open Resources</button>
      </article>
    `).join("");

    $$("[data-open-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedYearId = btn.dataset.openYear;
        selectedResourceFilter = "all";
        renderYearDetail();
      });
    });
  }

  function renderYearDetail() {
    const year = DATA.years.find((y) => y.id === selectedYearId) || DATA.years[0];
    $("#yearDetailPanel").classList.remove("hidden");
    $("#detailYearBadge").textContent = year.code;
    $("#detailYearTitle").textContent = year.title;

    $$("#resourceTypeTabs .filter-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.filter === selectedResourceFilter);
    });

    const filtered = year.subjects.filter(
      (s) => selectedResourceFilter === "all" || s.type === selectedResourceFilter
    );

    $("#subjectGrid").innerHTML = filtered.map((s, idx) => `
      <div class="subject-card">
        <span class="pill pill-blue">${s.type.toUpperCase()}</span>
        <h4>${s.name}</h4>
        <p>${s.summary}</p>
        <button type="button" class="card-cta" data-subj-idx="${idx}">View Details &rarr;</button>
      </div>
    `).join("");

    $$("[data-subj-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subj = filtered[Number(btn.dataset.subjIdx)];
        openReaderModal(
          `${year.code} • ${subj.type.toUpperCase()}`,
          subj.name,
          `<p><strong>Overview:</strong> ${escapeHtml(subj.summary)}</p><p>${escapeHtml(subj.details)}</p>`
        );
      });
    });

    $("#yearDetailPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Quizzes Engine
  function startQuiz(langKey) {
    activeLangKey = langKey;
    stageIdx = 0;
    questionIdx = 0;
    selectedOption = null;
    totalCorrect = 0;
    totalQuestions = DATA.quizzes[langKey].stages.reduce((acc, st) => acc + st.questions.length, 0);

    $("#quizSelector").classList.add("hidden");
    $("#quizCertificate").classList.add("hidden");
    $("#quizRunner").classList.remove("hidden");
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const quiz = DATA.quizzes[activeLangKey];
    const stage = quiz.stages[stageIdx];
    const qObj = stage.questions[questionIdx];

    $("#quizStageTitle").textContent = `${quiz.name} Quiz [${stage.label}]`;
    $("#quizProgressText").textContent = `Question ${questionIdx + 1} of ${stage.questions.length}`;

    $("#stagePills").innerHTML = quiz.stages.map((st, i) => {
      const cls = i < stageIdx ? "done" : i === stageIdx ? "active" : "";
      return `<span class="stage-pill ${cls}">Stage ${st.stage}</span>`;
    }).join("");

    const isLastOfAll = stageIdx === quiz.stages.length - 1 && questionIdx === stage.questions.length - 1;
    $("#nextQuestionBtn").textContent = isLastOfAll ? "Finish & Claim Certificate →" : "Submit & Continue →";

    $("#quizQuestionBox").innerHTML = `
      <h4>${questionIdx + 1}. ${escapeHtml(qObj.q)}</h4>
      ${qObj.options.map((opt, idx) => `
        <button type="button" class="quiz-option ${selectedOption === idx ? "selected" : ""}" data-opt="${idx}">
          <span>${selectedOption === idx ? "●" : "○"}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `).join("")}
    `;

    $$("#quizQuestionBox .quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedOption = Number(btn.dataset.opt);
        renderQuizQuestion();
      });
    });
  }

  function advanceQuiz() {
    if (selectedOption === null) {
      showToast("Please select an answer before continuing.");
      return;
    }
    const quiz = DATA.quizzes[activeLangKey];
    const stage = quiz.stages[stageIdx];
    const qObj = stage.questions[questionIdx];

    if (selectedOption === qObj.answer) {
      totalCorrect += 1;
    }
    selectedOption = null;

    if (questionIdx + 1 < stage.questions.length) {
      questionIdx += 1;
      renderQuizQuestion();
    } else if (stageIdx + 1 < quiz.stages.length) {
      stageIdx += 1;
      questionIdx = 0;
      showToast(`Stage ${stage.stage} completed! Advancing to Stage ${stage.stage + 1}.`);
      renderQuizQuestion();
    } else {
      showCertificate();
    }
  }

  function showCertificate() {
    const quiz = DATA.quizzes[activeLangKey];
    const pct = Math.round((totalCorrect / totalQuestions) * 100);
    const user = getCurrentUser();
    $("#quizRunner").classList.add("hidden");
    $("#quizCertificate").classList.remove("hidden");
    $("#certScoreBadge").textContent = `STAGE 3 COMPLETED • ${pct}% SCORE (${totalCorrect}/${totalQuestions})`;
    $("#certSubtitle").textContent = `Congratulations on completing all 3 stages of the ${quiz.name} Skill Quiz on Smart Study Hub!`;
    $("#certStudentName").textContent = user ? `Awarded to: ${user.username}` : "Tip: Log in to personalize your certificate.";
  }

  // Discussions / Blogs
  function getBlogs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_BLOGS));
      return Array.isArray(saved) && saved.length ? saved : DATA.initialBlogs;
    } catch {
      return DATA.initialBlogs;
    }
  }

  function saveBlogs(list) {
    localStorage.setItem(STORAGE_BLOGS, JSON.stringify(list));
  }

  function renderBlogs() {
    const list = getBlogs().filter(
      (b) => selectedBlogCat === "all" || b.category === selectedBlogCat
    );
    $("#blogGrid").innerHTML = list.map((b) => `
      <article class="blog-card">
        <div class="blog-banner">
          <span class="pill pill-amber">${escapeHtml(b.date)} &bull; ${escapeHtml(b.category)}</span>
        </div>
        <div class="blog-body">
          <h3>${escapeHtml(b.title)}</h3>
          <p>${escapeHtml(b.excerpt)}</p>
          <button type="button" class="card-cta" data-read-blog="${b.id}">Read More &rarr;</button>
        </div>
      </article>
    `).join("");

    $$("[data-read-blog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const post = getBlogs().find((p) => p.id === btn.dataset.readBlog);
        if (post) {
          openReaderModal(
            `${post.date} • ${post.category}`,
            post.title,
            `<p><strong>By ${escapeHtml(post.author || "Smart Study Hub Senior")}</strong></p><p>${escapeHtml(post.fullText)}</p>`
          );
        }
      });
    });
  }

  function openReaderModal(badge, title, htmlBody) {
    $("#readerModalBadge").textContent = badge;
    $("#readerModalTitle").textContent = title;
    $("#readerModalBody").innerHTML = htmlBody;
    $("#readerModal").classList.remove("hidden");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Event Wiring
  document.addEventListener("DOMContentLoaded", () => {
    renderAuthBar();
    renderYearCards();
    renderBlogs();

    $$("[data-nav]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo(el.dataset.nav);
      });
    });

    $$("[data-scroll]").forEach((el) => {
      el.addEventListener("click", () => {
        document.getElementById(el.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
      });
    });

    $("#mobileMenuBtn").addEventListener("click", () => {
      const nav = $("#navLinks");
      const open = nav.classList.toggle("open");
      $("#mobileMenuBtn").setAttribute("aria-expanded", String(open));
    });

    function applyTheme(name) {
      document.documentElement.dataset.theme = name;
      $$("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === name));
    }
    try { applyTheme(localStorage.getItem("studyTheme") || "indigo"); } catch { applyTheme("indigo"); }
    $$("[data-mode]").forEach(b => b.onclick = () => {
      applyTheme(b.dataset.mode);
      $("#themes").open = false;
      try { localStorage.setItem("studyTheme", b.dataset.mode); } catch {}
    });

    const results = $("#results"), query = $("#query");
    function hideSearch() { results.hidden = true; }
    function search() {
      const words = query.value.trim().toLowerCase().split(/\s+/);
      const entries = [];
      function add(name, label, tags, run) {
        const source = [name,label,tags].join(" ").toLowerCase();
        if (words.every(word => source.includes(word))) entries.push({name,label,run});
      }
      lessons.forEach(l=>add(l.title, "Semester "+l.sem+" · "+l.subject, l.unit+" "+l.note+" video lecture",()=>navigateTo("learn/"+l.id)));
      for (const [key,quiz] of Object.entries(DATA.quizzes)) {
        add(quiz.name+" quiz","Practice quizzes","programming",()=>{
          navigateTo("quizzes");
          if ($("#quizRunner").classList.contains("hidden")) startQuiz(key);
          else if (key !== activeLangKey) showToast("Choose another language to switch quizzes.");
        });
      }
      DATA.years.forEach(y=>y.subjects.forEach(s=>{
        const label = y.code+" · "+({pyq:"PYQs",ebook:"E-book",syllabus:"Syllabus"})[s.type];
        add(s.name,label,[s.type,y.title,s.summary,s.type==="pyq"?"previous year papers":"",y.id].join(" "),
          ()=>openReaderModal(label,s.name,"<p>"+escapeHtml(s.summary)+"</p><p>"+escapeHtml(s.details)+"</p>"));
      }));
      getBlogs().forEach(b=>add(b.title,"Discussions · "+b.category,b.excerpt,()=>
        openReaderModal(b.category,b.title,"<p><strong>"+escapeHtml(b.author || "Student")+"</strong></p><p>"+escapeHtml(b.fullText)+"</p>")));
      results.replaceChildren();
      entries.forEach(e=>{
        const button=document.createElement("button");
        button.type="button";
        button.innerHTML="<small>"+escapeHtml(e.label)+"</small>"+escapeHtml(e.name);
        button.onclick=()=>{hideSearch();e.run();};
        results.append(button);
      });
      if (!entries.length) results.textContent="No matches. Try Python, Java or PYQs.";
      results.hidden=false;
    }
    query.oninput=()=>query.value.trim()?search():hideSearch();
    query.onfocus=()=>{if(query.value.trim()) search();};
    $("#search").onsubmit=e=>{e.preventDefault();search();};
    $("#search").onkeydown=e=>{
      const items=[query,...$$("#results button")];
      if(["ArrowDown","ArrowUp"].includes(e.key) && !results.hidden){
        e.preventDefault();
        items[(items.indexOf(e.target)+(e.key==="ArrowDown"?1:-1)+items.length)%items.length].focus();
      }
    };
    $$(".popular button").forEach(b=>b.onclick=()=>{query.value=b.textContent;search();});
    function closeMenu(){
      $("#navLinks").classList.remove("open");
      $("#mobileMenuBtn").setAttribute("aria-expanded","false");
    }
    document.addEventListener("click",e=>{
      if(!e.target.closest("#themes")) $("#themes").open=false;
      if(!e.target.closest("#search,.popular")) hideSearch();
      if(!e.target.closest("nav")) closeMenu();
    });
    document.addEventListener("keydown",e=>{
      if(e.key==="Escape"){
        hideSearch();closeMenu();$("#themes").open=false;
        closeAuthModal();$("#readerModal").classList.add("hidden");
      }
    });
    DATA.years.forEach((y,i)=>{
      const link=document.createElement("a");
      link.href="#syllabus";
      link.textContent=["Second year","Third year","Final year"][i]+" · "+y.code;
      link.onclick=e=>{
        e.preventDefault();
        navigateTo("syllabus");
        document.querySelector('[data-open-year="'+y.id+'"]').click();
      };
      $(".years").append(link);
    });
    function restorePage(){
      const key=location.hash.slice(1);
      navigateTo(learningRoute(key)||($$(".view").some(v=>v.id==="view-"+key)&&key!=="learn")?key:"home",false);
    }
    window.addEventListener("hashchange",restorePage);
    restorePage();

    // Auth Modal Events
    $("#closeAuthModal").addEventListener("click", closeAuthModal);
    $("#switchAuthModeBtn").addEventListener("click", () => {
      openAuthModal(authMode === "login" ? "signup" : "login");
    });
    $$(".auth-tab").forEach((tab) => {
      tab.addEventListener("click", () => openAuthModal(tab.dataset.authMode));
    });

    $("#authForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#authEmail").value.trim().toLowerCase();
      const password = $("#authPassword").value.trim();
      const errEl = $("#authError");
      const users = getUsers();

      if (authMode === "signup") {
        const username = $("#authUsername").value.trim();
        if (!username) {
          errEl.textContent = "Please enter a username.";
          errEl.classList.remove("hidden");
          return;
        }
        if (!$("#acceptTerms").checked) {
          errEl.textContent = "Please accept the Terms & Conditions.";
          errEl.classList.remove("hidden");
          return;
        }
        if (users.some((u) => u.email === email)) {
          errEl.textContent = "An account with this email already exists.";
          errEl.classList.remove("hidden");
          return;
        }
        const newUser = { username, email, password };
        users.push(newUser);
        localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
        localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify({ username, email }));
        renderAuthBar();
        closeAuthModal();
        showToast(`Welcome to Smart Study Hub, ${username}!`);
      } else {
        const match = users.find((u) => u.email === email && u.password === password);
        if (!match && email !== "vedikapatil@gmail.com") {
          // Allow seamless local sign-in for demo testing or registered users
          const fallbackName = email.split("@")[0];
          localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify({ username: fallbackName, email }));
          renderAuthBar();
          closeAuthModal();
          showToast(`Signed in as ${fallbackName}.`);
          return;
        }
        const userObj = match || { username: "VedikaPatil10", email };
        localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify({ username: userObj.username, email: userObj.email }));
        renderAuthBar();
        closeAuthModal();
        showToast(`Welcome back, ${userObj.username}!`);
      }
    });

    // Resource filter tabs
    $$("#resourceTypeTabs .filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        selectedResourceFilter = tab.dataset.filter;
        renderYearDetail();
      });
    });

    // Quiz Events
    $$("[data-start-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => startQuiz(btn.dataset.startQuiz));
    });
    $("#nextQuestionBtn").addEventListener("click", advanceQuiz);
    $("#quitQuizBtn").addEventListener("click", () => {
      $("#quizRunner").classList.add("hidden");
      $("#quizSelector").classList.remove("hidden");
    });
    $("#printCertBtn").addEventListener("click", () => window.print());
    $("#backHomeFromQuizBtn").addEventListener("click", () => {
      $("#quizCertificate").classList.add("hidden");
      $("#quizSelector").classList.remove("hidden");
      navigateTo("home");
    });

    // Blog Events
    $$("#blogFilterTabs .filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        selectedBlogCat = tab.dataset.blogCat;
        $$("#blogFilterTabs .filter-tab").forEach((t) => t.classList.toggle("active", t === tab));
        renderBlogs();
      });
    });

    $("#togglePostFormBtn").addEventListener("click", () => {
      $("#newPostForm").classList.toggle("hidden");
    });
    $("#cancelPostBtn").addEventListener("click", () => {
      $("#newPostForm").classList.add("hidden");
    });

    $("#newPostForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#postTitleInput").value.trim();
      const category = $("#postCatInput").value;
      const body = $("#postBodyInput").value.trim();
      const user = getCurrentUser();
      const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long" });

      const newPost = {
        id: "blog-" + Date.now(),
        date: today,
        category,
        author: user ? user.username : "VIT Pune Student",
        title,
        excerpt: body.length > 130 ? body.slice(0, 127) + "..." : body,
        fullText: body
      };
      const updated = [newPost, ...getBlogs()];
      saveBlogs(updated);
      $("#newPostForm").reset();
      $("#newPostForm").classList.add("hidden");
      selectedBlogCat = "all";
      $$("#blogFilterTabs .filter-tab").forEach((t) => t.classList.toggle("active", t.dataset.blogCat === "all"));
      renderBlogs();
      showToast("Post saved in this browser.");
    });

    // Contact Form
    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      
      showToast("This demo has no email service. Your message has not been sent.");
    });

    // Reader Modal close
    $("#closeReaderModal").addEventListener("click", () => {
      $("#readerModal").classList.add("hidden");
    });
    $("#readerModal").addEventListener("click", (e) => {
      if (e.target.id === "readerModal") $("#readerModal").classList.add("hidden");
    });
    $("#authModal").addEventListener("click", (e) => {
      if (e.target.id === "authModal") closeAuthModal();
    });
  });
})();
