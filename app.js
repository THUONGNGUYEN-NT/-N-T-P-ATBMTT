(function () {
  const STORAGE_KEY = "attt_quiz_state_v1";
  const LEVEL_ORDER = { easy: 1, medium: 2, hard: 3, expert: 4 };
  const LEVEL_META = {
    easy: { label: "Mức 1: Dễ", cls: "badge-easy" },
    medium: { label: "Mức 2: Trung bình", cls: "badge-medium" },
    hard: { label: "Mức 3: Khó", cls: "badge-hard" },
    expert: { label: "Mức 4: Vận dụng cao", cls: "badge-expert" },
  };
  const LETTERS = ["A", "B", "C", "D"];

  // Sort chapters by id
  const CHAPTERS = (window.QUIZ_CHAPTERS || []).sort((a, b) => a.id - b.id);
  const ALL_QUESTIONS = [];
  CHAPTERS.forEach((ch) => {
    // Ensure ascending difficulty order inside each chapter
    ch.questions.sort((a, b) => (LEVEL_ORDER[a.level] || 9) - (LEVEL_ORDER[b.level] || 9));
    ch.questions.forEach((q) => {
      q._chapterId = ch.id;
      q._chapterCode = ch.code;
      ALL_QUESTIONS.push(q);
    });
  });

  // Persistent state: { answers: { qId: optionIdx }, bookmarks: { qId: true }, theme: "light", fontScale: 1 }
  let saved = loadState();

  // Active quiz session state
  let session = {
    mode: "practice", // "practice" | "exam"
    title: "",
    subtitle: "",
    chapterId: null, // null for global/search/exam
    baseQuestions: [],
    filteredQuestions: [],
    currentIndex: 0,
    examAnswers: {}, // for exam mode before submit
    examSubmitted: false,
    timerId: null,
    secondsLeft: 0,
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          answers: parsed.answers || {},
          bookmarks: parsed.bookmarks || {},
          theme: parsed.theme || "light",
          fontScale: parsed.fontScale || 1,
        };
      }
    } catch (_) {}
    return { answers: {}, bookmarks: {}, theme: "light", fontScale: 1 };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (_) {}
  }

  function applyThemeAndFont() {
    document.body.classList.toggle("dark", saved.theme === "dark");
    $("themeToggle").textContent = saved.theme === "dark" ? "☀️" : "🌙";
    document.documentElement.style.setProperty("--q-font-scale", saved.fontScale);
  }

  function isRealWorld(q) {
    const t = (q.tag || "").toLowerCase();
    return t.includes("kinh tế") || t.includes("xã hội") || t.includes("thực tiễn") || t.includes("tình huống");
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ==================== HOME VIEW ====================
  function renderHome() {
    stopTimer();
    $("homeView").classList.remove("hidden");
    $("quizView").classList.add("hidden");
    $("resultModal").classList.add("hidden");

    const total = ALL_QUESTIONS.length;
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    let bookmarks = 0;

    ALL_QUESTIONS.forEach((q) => {
      if (saved.bookmarks[q.id]) bookmarks++;
      if (saved.answers[q.id] !== undefined) {
        answered++;
        if (saved.answers[q.id] === q.correct) correct++;
        else wrong++;
      }
    });

    $("statTotalQuestions").textContent = total;
    $("statAnswered").textContent = answered;
    $("statAccuracy").textContent = answered ? Math.round((correct / answered) * 100) + "%" : "0%";
    $("globalProgressBar").style.width = total ? Math.round((answered / total) * 100) + "%" : "0%";
    $("globalWrongCount").textContent = wrong;
    $("globalBookmarkCount").textContent = bookmarks;

    const grid = $("chapterGrid");
    grid.innerHTML = "";
    CHAPTERS.forEach((ch) => {
      const counts = { easy: 0, medium: 0, hard: 0, expert: 0 };
      let chAns = 0, chOk = 0;
      ch.questions.forEach((q) => {
        if (counts[q.level] !== undefined) counts[q.level]++;
        if (saved.answers[q.id] !== undefined) {
          chAns++;
          if (saved.answers[q.id] === q.correct) chOk++;
        }
      });
      const pct = ch.questions.length ? Math.round((chAns / ch.questions.length) * 100) : 0;
      const acc = chAns ? Math.round((chOk / chAns) * 100) : 0;

      const card = document.createElement("div");
      card.className = "chapter-card";
      card.innerHTML = `
        <div class="ch-top">
          <div style="display:flex;gap:12px;align-items:flex-start;">
            <div class="ch-icon-wrap">${ch.icon || "📘"}</div>
            <div>
              <div class="ch-code">${ch.code}</div>
              <div class="ch-title">${ch.title}</div>
            </div>
          </div>
          <span class="ch-count-badge">${ch.questions.length} câu</span>
        </div>
        <div class="ch-sub">${ch.subtitle || ""}</div>
        <div class="ch-pills">
          <span class="pill pill-easy">Dễ: ${counts.easy}</span>
          <span class="pill pill-medium">TB: ${counts.medium}</span>
          <span class="pill pill-hard">Khó: ${counts.hard}</span>
          <span class="pill pill-expert">VDC: ${counts.expert}</span>
        </div>
        <div>
          <div class="ch-progress-row">
            <span>Tiến độ: <strong>${chAns}/${ch.questions.length}</strong> (${pct}%)</span>
            <span>Đúng: <strong style="color:var(--green)">${acc}%</strong></span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
        <div class="ch-actions">
          <button class="btn btn-primary btn-sm" data-practice="${ch.id}">📖 Ôn tập bậc thang</button>
          <button class="btn btn-outline btn-sm" data-exam="${ch.id}">⏱️ Thi thử (25 câu)</button>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll("[data-practice]").forEach((btn) => {
      btn.addEventListener("click", () => startChapterPractice(Number(btn.dataset.practice)));
    });
    grid.querySelectorAll("[data-exam]").forEach((btn) => {
      btn.addEventListener("click", () => startChapterExam(Number(btn.dataset.exam)));
    });
  }

  // ==================== START MODES ====================
  function startChapterPractice(chapterId) {
    const ch = CHAPTERS.find((c) => c.id === chapterId);
    if (!ch) return;
    session = {
      mode: "practice",
      title: `${ch.code}: ${ch.title}`,
      subtitle: "Chế độ ôn tập từng câu (tăng dần Dễ → Khó) • Chọn đáp án để xem giải thích ngay",
      chapterId: ch.id,
      baseQuestions: ch.questions.slice(),
      filteredQuestions: ch.questions.slice(),
      currentIndex: 0,
      examAnswers: {},
      examSubmitted: false,
      timerId: null,
      secondsLeft: 0,
    };
    openQuizView();
  }

  function startChapterExam(chapterId) {
    const ch = CHAPTERS.find((c) => c.id === chapterId);
    if (!ch) return;
    const picked = shuffleArray(ch.questions).slice(0, Math.min(25, ch.questions.length));
    session = {
      mode: "exam",
      title: `Thi thử ${ch.code}: ${ch.title}`,
      subtitle: `${picked.length} câu ngẫu nhiên • Nộp bài để chấm thang điểm 10 & xem giải thích`,
      chapterId: ch.id,
      baseQuestions: picked,
      filteredQuestions: picked.slice(),
      currentIndex: 0,
      examAnswers: {},
      examSubmitted: false,
      timerId: null,
      secondsLeft: 20 * 60,
    };
    openQuizView();
    startTimer();
  }

  function startGlobalExam() {
    const picked = shuffleArray(ALL_QUESTIONS).slice(0, Math.min(40, ALL_QUESTIONS.length));
    session = {
      mode: "exam",
      title: "Thi thử tổng hợp toàn môn ATTT (7 chương)",
      subtitle: `${picked.length} câu ngẫu nhiên phủ đều các chương • Nộp bài để chấm điểm & xem giải thích`,
      chapterId: null,
      baseQuestions: picked,
      filteredQuestions: picked.slice(),
      currentIndex: 0,
      examAnswers: {},
      examSubmitted: false,
      timerId: null,
      secondsLeft: 35 * 60,
    };
    openQuizView();
    startTimer();
  }

  function startSpecialList(type, customList, title, subtitle) {
    if (!customList.length) {
      alert(type === "wrong"
        ? "Bạn chưa có câu nào làm sai! Hãy bắt đầu ôn tập một chương nhé."
        : type === "bookmark"
          ? "Bạn chưa đánh dấu câu hỏi nào (bấm nút ☆ Lưu câu khi ôn tập)."
          : "Không tìm thấy câu hỏi phù hợp từ khóa này.");
      return;
    }
    session = {
      mode: "practice",
      title,
      subtitle,
      chapterId: null,
      baseQuestions: customList,
      filteredQuestions: customList.slice(),
      currentIndex: 0,
      examAnswers: {},
      examSubmitted: false,
      timerId: null,
      secondsLeft: 0,
    };
    openQuizView();
  }

  function openQuizView() {
    $("homeView").classList.add("hidden");
    $("quizView").classList.remove("hidden");
    $("quizTitle").textContent = session.title;
    $("quizSubtitle").textContent = session.subtitle;
    $("levelFilter").value = "all";

    const isExam = session.mode === "exam";
    $("examTimerBox").classList.toggle("hidden", !isExam);
    $("btnSubmitExam").classList.toggle("hidden", !isExam);
    $("levelFilter").classList.toggle("hidden", isExam);
    $("btnShuffle").classList.toggle("hidden", isExam);
    $("btnResetChapter").classList.toggle("hidden", isExam || session.chapterId === null);
    $("btnRetryCurrent").classList.toggle("hidden", isExam);

    renderQuiz();
  }

  // ==================== TIMER ====================
  function startTimer() {
    stopTimer();
    updateTimerDisplay();
    session.timerId = setInterval(() => {
      session.secondsLeft--;
      updateTimerDisplay();
      if (session.secondsLeft <= 0) {
        stopTimer();
        submitExam(true);
      }
    }, 1000);
  }

  function stopTimer() {
    if (session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const m = Math.floor(Math.max(0, session.secondsLeft) / 60);
    const s = Math.max(0, session.secondsLeft) % 60;
    $("examTimerText").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  // ==================== FILTER & RENDER QUIZ ====================
  function applyFilter() {
    const val = $("levelFilter").value;
    session.filteredQuestions = session.baseQuestions.filter((q) => {
      if (val === "all") return true;
      if (val === "realworld") return isRealWorld(q);
      if (val === "wrong") return saved.answers[q.id] !== undefined && saved.answers[q.id] !== q.correct;
      if (val === "bookmarked") return !!saved.bookmarks[q.id];
      return q.level === val;
    });
    session.currentIndex = 0;
    renderQuiz();
  }

  function getAnswerFor(q) {
    return session.mode === "exam" ? session.examAnswers[q.id] : saved.answers[q.id];
  }

  function renderQuiz() {
    const list = session.filteredQuestions;
    if (!list.length) {
      $("emptyState").classList.remove("hidden");
      $("questionCard").classList.add("hidden");
      renderSidebar();
      return;
    }
    $("emptyState").classList.add("hidden");
    $("questionCard").classList.remove("hidden");

    if (session.currentIndex >= list.length) session.currentIndex = list.length - 1;
    if (session.currentIndex < 0) session.currentIndex = 0;

    const q = list[session.currentIndex];
    const chosen = getAnswerFor(q);
    const showFeedback = session.mode === "practice" ? chosen !== undefined : session.examSubmitted;

    $("qCounter").textContent = `Câu ${session.currentIndex + 1} / ${list.length}`;
    const lm = LEVEL_META[q.level] || LEVEL_META.easy;
    const lvlEl = $("qLevelBadge");
    lvlEl.textContent = lm.label;
    lvlEl.className = `badge ${lm.cls}`;

    const tagPrefix = isRealWorld(q) ? "🌍 " : "📘 ";
    $("qTagBadge").textContent = `${tagPrefix}${q.tag || "Lý thuyết"}${session.chapterId === null ? " • " + q._chapterCode : ""}`;

    const bmBtn = $("btnBookmark");
    const isBm = !!saved.bookmarks[q.id];
    bmBtn.classList.toggle("active", isBm);
    bmBtn.textContent = isBm ? "★ Đã lưu" : "☆ Lưu câu";

    $("quizProgressBar").style.width = `${Math.round(((session.currentIndex + 1) / list.length) * 100)}%`;
    $("qText").textContent = q.question;

    // Options
    const optList = $("optionsList");
    optList.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      if (showFeedback) {
        btn.disabled = true;
        if (idx === q.correct) btn.classList.add("correct");
        else if (idx === chosen && chosen !== q.correct) btn.classList.add("wrong");
      } else if (chosen === idx) {
        btn.classList.add("selected");
      }

      btn.innerHTML = `<span class="opt-letter">${LETTERS[idx]}</span><span>${escapeHtml(optText)}</span>`;
      btn.addEventListener("click", () => handleSelectOption(q, idx));
      optList.appendChild(btn);
    });

    // Explanation box
    const expBox = $("explanationBox");
    if (showFeedback) {
      expBox.classList.remove("hidden");
      const verdict = $("verdictBanner");
      if (chosen === q.correct) {
        verdict.className = "verdict-banner ok";
        verdict.textContent = `✅ Chính xác! Đáp án đúng là ${LETTERS[q.correct]}.`;
      } else if (chosen === undefined) {
        verdict.className = "verdict-banner bad";
        verdict.textContent = `⚪ Bạn chưa chọn đáp án. Đáp án đúng là ${LETTERS[q.correct]}.`;
      } else {
        verdict.className = "verdict-banner bad";
        verdict.textContent = `❌ Chưa chính xác! Bạn chọn ${LETTERS[chosen]}, nhưng đáp án đúng là ${LETTERS[q.correct]}.`;
      }

      $("expSummaryText").textContent = q.explanation || "";
      const expOptList = $("expOptionsList");
      expOptList.innerHTML = "";
      q.options.forEach((_, idx) => {
        const isRight = idx === q.correct;
        const item = document.createElement("div");
        item.className = `exp-opt-item ${isRight ? "is-right" : "is-wrong"}`;
        const detail = (q.optionExplanations && q.optionExplanations[idx])
          ? q.optionExplanations[idx]
          : (isRight ? "ĐÚNG: Đây là phương án chính xác." : "SAI: Phương án này không chính xác.");
        item.innerHTML = `<span class="exp-opt-label">${isRight ? "✅" : "❌"} Đáp án ${LETTERS[idx]}:</span> ${escapeHtml(detail)}`;
        expOptList.appendChild(item);
      });
    } else {
      expBox.classList.add("hidden");
    }

    $("btnPrev").disabled = session.currentIndex === 0;
    $("btnNext").textContent = session.currentIndex === list.length - 1 ? "Hoàn tất ✓" : "Câu tiếp theo →";
    $("btnRetryCurrent").disabled = chosen === undefined;

    renderSidebar();
  }

  function handleSelectOption(q, idx) {
    if (session.mode === "exam") {
      if (session.examSubmitted) return;
      session.examAnswers[q.id] = idx;
      renderQuiz();
    } else {
      if (saved.answers[q.id] !== undefined) return;
      saved.answers[q.id] = idx;
      saveState();
      renderQuiz();
    }
  }

  function renderSidebar() {
    const list = session.filteredQuestions;
    const grid = $("questionGrid");
    grid.innerHTML = "";

    let ok = 0, bad = 0, todo = 0;
    const showFeedback = session.mode === "practice" || session.examSubmitted;

    list.forEach((q, i) => {
      const ans = getAnswerFor(q);
      const btn = document.createElement("button");
      btn.className = "q-num-btn";
      btn.textContent = i + 1;
      if (i === session.currentIndex) btn.classList.add("current");
      if (saved.bookmarks[q.id]) btn.classList.add("marked");

      if (ans === undefined) {
        todo++;
      } else if (showFeedback) {
        if (ans === q.correct) { ok++; btn.classList.add("ok"); }
        else { bad++; btn.classList.add("bad"); }
      } else {
        btn.classList.add("picked");
      }

      btn.addEventListener("click", () => {
        session.currentIndex = i;
        renderQuiz();
      });
      grid.appendChild(btn);
    });

    $("sideCorrect").textContent = showFeedback ? ok : Object.keys(session.examAnswers).length;
    $("sideWrong").textContent = showFeedback ? bad : 0;
    $("sideTodo").textContent = todo;
  }

  function submitExam(autoTimeout = false) {
    if (session.examSubmitted) return;
    if (!autoTimeout) {
      const unanswered = session.filteredQuestions.filter((q) => session.examAnswers[q.id] === undefined).length;
      if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn vẫn muốn nộp bài?`)) {
        return;
      }
    }
    stopTimer();
    session.examSubmitted = true;
    $("btnSubmitExam").classList.add("hidden");

    let right = 0;
    const byLvl = { easy: [0, 0], medium: [0, 0], hard: [0, 0], expert: [0, 0] };
    session.filteredQuestions.forEach((q) => {
      const ans = session.examAnswers[q.id];
      if (byLvl[q.level]) byLvl[q.level][1]++;
      if (ans !== undefined) {
        saved.answers[q.id] = ans;
      }
      if (ans === q.correct) {
        right++;
        if (byLvl[q.level]) byLvl[q.level][0]++;
      }
    });
    saveState();

    const total = session.filteredQuestions.length;
    const score10 = total ? ((right / total) * 10).toFixed(2) : "0.00";
    const pct = total ? Math.round((right / total) * 100) : 0;

    $("modalScore10").textContent = `${score10} / 10`;
    $("modalScoreDetail").textContent = `Đúng ${right} / ${total} câu (${pct}%)${autoTimeout ? " • Hết giờ tự động nộp" : ""}`;

    const bd = $("modalBreakdown");
    bd.innerHTML = "";
    Object.keys(byLvl).forEach((k) => {
      const [c, t] = byLvl[k];
      if (t === 0) return;
      const div = document.createElement("div");
      div.className = "mb-item";
      div.innerHTML = `<strong>${LEVEL_META[k].label}</strong><br/>Đúng ${c} / ${t} câu`;
      bd.appendChild(div);
    });

    $("resultModal").classList.remove("hidden");
    renderQuiz();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== EVENT LISTENERS ====================
  $("brandHome").addEventListener("click", renderHome);
  $("btnBackHome").addEventListener("click", renderHome);
  $("btnModalHome").addEventListener("click", renderHome);
  $("btnCloseModal").addEventListener("click", () => $("resultModal").classList.add("hidden"));
  $("btnReviewExamDetails").addEventListener("click", () => {
    $("resultModal").classList.add("hidden");
    session.currentIndex = 0;
    renderQuiz();
  });

  $("themeToggle").addEventListener("click", () => {
    saved.theme = saved.theme === "dark" ? "light" : "dark";
    saveState();
    applyThemeAndFont();
  });
  $("fontIncBtn").addEventListener("click", () => {
    saved.fontScale = Math.min(1.3, +(saved.fontScale + 0.08).toFixed(2));
    saveState();
    applyThemeAndFont();
  });
  $("fontDecBtn").addEventListener("click", () => {
    saved.fontScale = Math.max(0.85, +(saved.fontScale - 0.08).toFixed(2));
    saveState();
    applyThemeAndFont();
  });

  $("btnMockExamAll").addEventListener("click", startGlobalExam);
  $("btnReviewWrong").addEventListener("click", () => {
    const wrongs = ALL_QUESTIONS.filter((q) => saved.answers[q.id] !== undefined && saved.answers[q.id] !== q.correct);
    startSpecialList("wrong", wrongs, "Ôn lại các câu làm sai", `${wrongs.length} câu cần củng cố lại kiến thức`);
  });
  $("btnReviewBookmarks").addEventListener("click", () => {
    const bms = ALL_QUESTIONS.filter((q) => !!saved.bookmarks[q.id]);
    startSpecialList("bookmark", bms, "Các câu hỏi đã đánh dấu", `${bms.length} câu bạn đã lưu để xem lại`);
  });
  $("btnResetAll").addEventListener("click", () => {
    if (!confirm("Xóa toàn bộ lịch sử làm bài và câu đã đánh dấu?")) return;
    saved.answers = {};
    saved.bookmarks = {};
    saveState();
    renderHome();
  });

  function doSearch() {
    const kw = $("searchInput").value.trim().toLowerCase();
    if (!kw) return;
    const matched = ALL_QUESTIONS.filter((q) =>
      q.question.toLowerCase().includes(kw) ||
      q.options.some((o) => o.toLowerCase().includes(kw)) ||
      (q.explanation || "").toLowerCase().includes(kw)
    );
    startSpecialList("search", matched, `Kết quả tìm kiếm: "${kw}"`, `Tìm thấy ${matched.length} câu hỏi liên quan`);
  }
  $("btnSearchQuestions").addEventListener("click", doSearch);
  $("searchInput").addEventListener("keydown", (e) => { if (e.key === "Enter") doSearch(); });

  $("levelFilter").addEventListener("change", applyFilter);
  $("btnClearFilter").addEventListener("click", () => { $("levelFilter").value = "all"; applyFilter(); });
  $("btnShuffle").addEventListener("click", () => {
    session.filteredQuestions = shuffleArray(session.filteredQuestions);
    session.currentIndex = 0;
    renderQuiz();
  });
  $("btnSubmitExam").addEventListener("click", () => submitExam(false));

  $("btnPrev").addEventListener("click", () => {
    if (session.currentIndex > 0) { session.currentIndex--; renderQuiz(); }
  });
  $("btnNext").addEventListener("click", () => {
    if (session.currentIndex < session.filteredQuestions.length - 1) {
      session.currentIndex++;
      renderQuiz();
    } else if (session.mode === "exam" && !session.examSubmitted) {
      submitExam(false);
    } else {
      renderHome();
    }
  });
  $("btnRetryCurrent").addEventListener("click", () => {
    const q = session.filteredQuestions[session.currentIndex];
    if (!q) return;
    delete saved.answers[q.id];
    saveState();
    renderQuiz();
  });
  $("btnBookmark").addEventListener("click", () => {
    const q = session.filteredQuestions[session.currentIndex];
    if (!q) return;
    if (saved.bookmarks[q.id]) delete saved.bookmarks[q.id];
    else saved.bookmarks[q.id] = true;
    saveState();
    renderQuiz();
  });
  $("btnResetChapter").addEventListener("click", () => {
    if (!confirm("Xóa kết quả đã làm của chương này để ôn lại từ đầu?")) return;
    session.baseQuestions.forEach((q) => delete saved.answers[q.id]);
    saveState();
    session.currentIndex = 0;
    renderQuiz();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if ($("quizView").classList.contains("hidden")) return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
    const q = session.filteredQuestions[session.currentIndex];
    if (!q) return;

    if (e.key >= "1" && e.key <= "4") {
      handleSelectOption(q, Number(e.key) - 1);
    } else if (e.key === "ArrowRight") {
      if (session.currentIndex < session.filteredQuestions.length - 1) { session.currentIndex++; renderQuiz(); }
    } else if (e.key === "ArrowLeft") {
      if (session.currentIndex > 0) { session.currentIndex--; renderQuiz(); }
    } else if (e.key.toLowerCase() === "b") {
      $("btnBookmark").click();
    }
  });

  applyThemeAndFont();
  renderHome();
})();
