(function () {
  var C = window.IQQA || {};
  var root = document.getElementById("assessment");
  if (!root) return;

  var state = {
    details: null,
    proofs: {},
    band: null,
    questions: [],
    index: 0,
    answers: [],
    startedAt: 0
  };

  function $(id) { return document.getElementById(id); }
  function show(id) {
    ["stage-soon", "stage-details", "stage-email", "stage-whatsapp", "stage-handover", "stage-quiz", "stage-result"].forEach(function (s) {
      var el = $(s); if (el) el.classList.toggle("hidden", s !== id);
    });
    var map = { "stage-details": 0, "stage-email": 1, "stage-whatsapp": 1, "stage-handover": 2, "stage-quiz": 2, "stage-result": 3 };
    document.querySelectorAll(".stepper span").forEach(function (sp, i) {
      sp.classList.toggle("active", i === map[id]);
      sp.classList.toggle("done", i < map[id]);
    });
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function msg(id, text, ok) { var el = $(id); el.className = "form-msg " + (ok ? "ok" : "error"); el.textContent = text; }

  // Preview mode: outside the real site and before the backend exists, codes are faked (any 6 digits work)
  var demo = !C.backendUrl && !/(^|\.)iqquestacademy\.com$|github\.io$/.test(location.hostname);
  function api(payload) {
    if (demo) {
      return new Promise(function (res) {
        setTimeout(function () { res(payload.action === "verifyOtp" ? { ok: true, proof: "preview" } : { ok: true }); }, 400);
      });
    }
    return fetch(C.backendUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); });
  }

  var errors = {
    too_many: "Too many tries. Please wait 10 minutes and try again.",
    bad_code: "That code doesn't match. Please check and try again.",
    expired: "That code has expired. Please ask for a new one.",
    whatsapp_not_ready: "WhatsApp verification is being set up. Please try again a little later, or message us on WhatsApp.",
    daily_limit: "We've hit today's limit for codes. Please try again tomorrow, or message us on WhatsApp.",
    bad_input: "Please check the details and try again."
  };
  function errText(res) { return (res && errors[res.error]) || "Something went wrong. Please try again."; }

  // Opening-soon mode until the backend is connected
  if (!C.backendUrl && !demo) { show("stage-soon"); return; }
  if (demo) { var dn = document.getElementById("demo-note"); if (dn) dn.classList.remove("hidden"); }
  show("stage-details");

  // Age options
  var ageSel = $("childAge");
  for (var a = 5; a <= 17; a++) {
    var op = document.createElement("option"); op.value = a; op.textContent = a + " years"; ageSel.appendChild(op);
  }

  // Step 1: parent details
  $("details-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(e.target);
    var d = {
      parentName: (f.get("parentName") || "").trim(),
      relation: f.get("relation") || "",
      childName: (f.get("childName") || "").trim(),
      childAge: parseInt(f.get("childAge"), 10),
      mobile: (f.get("mobile") || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""),
      email: (f.get("email") || "").trim().toLowerCase(),
      consent: !!f.get("consent"),
      offers: !!f.get("offers")
    };
    if (!d.parentName || !d.childName || !d.relation || !d.childAge) return msg("details-msg", "Please fill in every field.");
    if (!/^[6-9]\d{9}$/.test(d.mobile)) return msg("details-msg", "Please enter a valid 10-digit Indian mobile number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return msg("details-msg", "Please enter a valid email address.");
    if (!d.consent) return msg("details-msg", "Please tick the box to confirm you are the parent or guardian and agree.");
    state.details = d;
    sendCode("email", d.email, "details-msg", function () {
      $("email-shown").textContent = d.email;
      show("stage-email");
    });
  });

  function sendCode(channel, to, msgId, done) {
    var btns = root.querySelectorAll("button"); btns.forEach(function (b) { b.disabled = true; });
    api({ action: "sendOtp", channel: channel, to: to, name: state.details.parentName })
      .then(function (res) { if (res && res.ok) done(); else msg(msgId, errText(res)); })
      .catch(function () { msg(msgId, "We couldn't reach our server. Please check your internet and try again."); })
      .finally(function () { btns.forEach(function (b) { b.disabled = false; }); });
  }

  function verify(channel, to, codeId, msgId, next) {
    var code = ($(codeId).value || "").replace(/\D/g, "");
    if (code.length !== 6) return msg(msgId, "Please enter the 6-digit code.");
    api({ action: "verifyOtp", channel: channel, to: to, code: code })
      .then(function (res) {
        if (res && res.ok) { state.proofs[channel] = res.proof; next(); }
        else msg(msgId, errText(res));
      })
      .catch(function () { msg(msgId, "We couldn't reach our server. Please try again."); });
  }

  // Step 2a: email code
  $("email-form").addEventListener("submit", function (e) {
    e.preventDefault();
    verify("email", state.details.email, "email-code", "email-msg", function () {
      sendCode("whatsapp", state.details.mobile, "email-msg", function () {
        $("mobile-shown").textContent = "+91 " + state.details.mobile;
        show("stage-whatsapp");
      });
    });
  });
  $("email-resend").addEventListener("click", function () {
    sendCode("email", state.details.email, "email-msg", function () { msg("email-msg", "A new code is on its way.", true); });
  });

  // Step 2b: WhatsApp code
  $("whatsapp-form").addEventListener("submit", function (e) {
    e.preventDefault();
    verify("whatsapp", state.details.mobile, "whatsapp-code", "whatsapp-msg", function () {
      $("handover-name").textContent = state.details.childName;
      show("stage-handover");
    });
  });
  $("whatsapp-resend").addEventListener("click", function () {
    sendCode("whatsapp", state.details.mobile, "whatsapp-msg", function () { msg("whatsapp-msg", "A new code is on its way.", true); });
  });

  // Step 3: the child takes the check
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  }
  $("start-quiz").addEventListener("click", function () {
    var age = state.details.childAge;
    state.band = window.IQQA_BANDS.filter(function (b) { return age >= b.min && age <= b.max; })[0] || window.IQQA_BANDS[0];
    state.questions = state.band.questions.map(function (q) {
      var order = shuffle(q.o.map(function (_, i) { return i; }));
      return { s: q.s, q: q.q, v: q.v, o: order.map(function (i) { return q.o[i]; }), a: order.indexOf(q.a) };
    });
    state.index = 0; state.answers = []; state.startedAt = Date.now();
    $("quiz-hello").textContent = "Hi " + state.details.childName + "! Take your time. There's no pass or fail.";
    show("stage-quiz");
    renderQ();
  });

  function renderQ() {
    var q = state.questions[state.index];
    $("q-count").textContent = "Question " + (state.index + 1) + " of " + state.questions.length;
    $("q-progress").style.width = (state.index / state.questions.length * 100) + "%";
    $("q-text").textContent = q.q;
    var vis = $("q-visual"); vis.textContent = q.v || ""; vis.classList.toggle("hidden", !q.v);
    var box = $("q-options"); box.innerHTML = "";
    q.o.forEach(function (opt, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "option"; b.textContent = opt;
      if (state.answers[state.index] === i) b.classList.add("selected");
      b.addEventListener("click", function () {
        state.answers[state.index] = i;
        box.querySelectorAll(".option").forEach(function (x) { x.classList.remove("selected"); });
        b.classList.add("selected");
        $("q-next").disabled = false;
      });
      box.appendChild(b);
    });
    $("q-next").disabled = state.answers[state.index] === undefined;
    $("q-next").textContent = state.index === state.questions.length - 1 ? "See result" : "Next";
    $("q-back").classList.toggle("hidden", state.index === 0);
  }
  $("q-next").addEventListener("click", function () {
    if (state.answers[state.index] === undefined) return;
    if (state.index < state.questions.length - 1) { state.index++; renderQ(); }
    else finish();
  });
  $("q-back").addEventListener("click", function () { if (state.index > 0) { state.index--; renderQ(); } });

  // Step 4: result
  function finish() {
    var skills = {}, correct = 0;
    state.questions.forEach(function (q, i) {
      skills[q.s] = skills[q.s] || { right: 0, total: 0 };
      skills[q.s].total++;
      if (state.answers[i] === q.a) { skills[q.s].right++; correct++; }
    });
    var secs = Math.round((Date.now() - state.startedAt) / 1000);
    var S = window.IQQA_SKILLS;
    var keys = Object.keys(skills);
    var strong = keys.filter(function (k) { return skills[k].right / skills[k].total >= 0.75; });
    var build = keys.filter(function (k) { return skills[k].right / skills[k].total < 0.75; });

    $("r-title").textContent = state.details.childName + "'s thinking-skills snapshot";
    $("r-summary").textContent = state.details.childName + " answered " + correct + " of " + state.questions.length +
      " puzzles set for " + state.band.label.toLowerCase() + ", in about " + (function (m) { return m + (m === 1 ? " minute." : " minutes."); })(Math.max(1, Math.round(secs / 60)));
    var bars = $("r-bars"); bars.innerHTML = "";
    keys.forEach(function (k) {
      var pct = Math.round(skills[k].right / skills[k].total * 100);
      var div = document.createElement("div");
      div.className = "skill-bar" + (pct >= 75 ? " strong" : "");
      div.innerHTML = '<div class="label"><span></span><span></span></div><div class="bar"><span style="width:' + pct + '%"></span></div>';
      div.querySelector(".label span:first-child").textContent = S[k].name;
      div.querySelector(".label span:last-child").textContent = skills[k].right + " of " + skills[k].total;
      bars.appendChild(div);
    });
    function fill(listId, arr, fn) {
      var ul = $(listId); ul.innerHTML = "";
      arr.forEach(function (k) { var li = document.createElement("li"); li.textContent = fn(k); ul.appendChild(li); });
    }
    var name = state.details.childName;
    fill("r-strong", strong.length ? strong : [], function (k) { return S[k].name + ": " + name + " " + S[k].strong; });
    $("r-strong-wrap").classList.toggle("hidden", !strong.length);
    fill("r-build", build, function (k) { return S[k].name + ": " + S[k].build; });
    $("r-build-wrap").classList.toggle("hidden", !build.length);
    fill("r-home", (build.length ? build : keys).slice(0, 3), function (k) { return S[k].home; });
    $("q-progress").style.width = "100%";
    show("stage-result");

    var waText = "Hi IQ Quest Academy, " + name + " just finished the free online thinking-skills check (" + correct + "/" +
      state.questions.length + "). I'd like to book the free in-person assessment.";
    $("r-book").setAttribute("href", window.IQQA_waLink(waText));

    var d = state.details;
    api({
      action: "result",
      proofs: state.proofs,
      parentName: d.parentName, relation: d.relation, childName: d.childName, childAge: d.childAge,
      mobile: d.mobile, email: d.email, consent: d.consent, offers: d.offers,
      band: state.band.id, score: correct, total: state.questions.length, seconds: secs,
      skills: keys.map(function (k) { return S[k].name + " " + skills[k].right + "/" + skills[k].total; }).join(", ")
    }).catch(function () { /* the parent still sees the result */ });
  }
})();
