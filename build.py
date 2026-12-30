#!/usr/bin/env python3
"""Builds the IQ Quest Academy site pages into ../website/.
Edit page content here, then run: python3 -I build.py <path to website folder>"""
import sys, pathlib

OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "../website")
SITE = "https://www.iqquestacademy.com"

NAV = [
    ("index.html", "Home", []),
    ("programmes.html", "Programmes", [
        ("programmes.html#regular", "3 days a week", "Steady practice around school"),
        ("programmes.html#plus", "5 days a week", "A puzzle a day, extra Olympiad practice"),
        ("programmes.html#holidays", "Holiday courses and camps", "Olympiad readiness and thinking camps"),
        ("programmes.html#joining", "How to join", "Free assessment, then pick your days"),
    ]),
    ("how-it-works.html", "How it works", [
        ("how-it-works.html#lesson", "The 15-minute lesson", "One thinking idea a day"),
        ("how-it-works.html#practice", "Practice sheets", "Colourful puzzles set for each age"),
        ("how-it-works.html#scorecard", "Progress scorecard", "See every skill, every month"),
        ("how-it-works.html#batches", "Batches and parent meetings", "Small groups, set days"),
    ]),
    ("about.html", "About us", [
        ("about.html#founder", "Our founder", "Vaibhav Bansal, Chartered Accountant"),
        ("about.html#vision", "The vision", "Why IQ Quest Academy began"),
        ("about.html#why", "Why thinking skills", "What we believe"),
    ]),
    ("videos.html", "Videos", [
        ("videos.html#puzzles", "Puzzle challenges", "Can your child solve this?"),
        ("videos.html#tips", "Parent tips", "Free ideas to try at home"),
        ("videos.html#olympiad", "Olympiad questions", "Solved step by step"),
    ]),
    ("contact.html", "Contact", [
        ("contact.html#book", "Book a free assessment", "Fill a short form"),
        ("contact.html#chat", "WhatsApp and email", "The quickest way to reach us"),
        ("contact.html#where", "Where we are", "Smart World Gems, Sector 89"),
    ]),
]

WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8C29 8.7 23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.8-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.8-1.9-5.9C5 10 9.9 5.2 16 5.2S27 10 27 15.9s-4.9 10.5-11 10.5zm6-7.8c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.6-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1.1-2.6c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.4 1.4.6 1.9.7.8.3 1.6.2 2.2.1.7-.1 2-.8 2.3-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4z"/></svg>'


def page(filename, title, description, body, scripts=()):
    def item(href, label, kids):
        cur = ' aria-current="page"' if href == filename else ""
        if not kids:
            return f'<li><a href="{href}"{cur}>{label}</a></li>'
        sub = (f'<li class="sub-overview"><a href="{href}"><strong>Open the {label} page</strong><span>Everything in one place</span></a></li>'
               + "".join(f'<li><a href="{h}"><strong>{t}</strong><span>{d}</span></a></li>' for h, t, d in kids))
        mid = href.split(".")[0] + "-menu"
        return (f'<li class="has-menu"><div class="menu-head"><a href="{href}"{cur}>{label}</a>'
                f'<button class="sub-toggle" type="button" aria-expanded="false" aria-controls="{mid}" aria-label="Show {label} options">'
                f'<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button></div>'
                f'<ul class="submenu" id="{mid}">{sub}</ul></li>')
    nav = "".join(item(*n) for n in NAV)
    extra = "".join(f'<script src="assets/js/{s}"></script>' for s in scripts)
    canonical = SITE + "/" + ("" if filename == "index.html" else filename)
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="Website for IQ Quest Academy, a thinking-skills academy for children in Gurugram. Visitors read about programmes and sessions, book a free assessment and take a free online puzzle check. Midnight blue and coral design with a light-bulb logo.">
<meta name="description" content="{description}">
<link rel="canonical" href="{canonical}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:type" content="website">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{SITE}/assets/img/icon-512.png">
<meta name="theme-color" content="#0F1B3D">
<link rel="icon" type="image/png" href="assets/img/favicon-64.png">
<link rel="apple-touch-icon" href="assets/img/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Poppins:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container nav">
    <a class="brand" href="index.html" aria-label="IQ Quest Academy home">
      <img src="assets/img/logo-mark.svg" alt="" width="46" height="46">
      <span class="brand-name">IQ Quest<span>Academy</span></span>
    </a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="nav-links">Menu</button>
    <ul class="nav-links" id="nav-links">
      {nav}
      <li><a class="btn btn-primary btn-small" href="assessment.html">Free assessment</a></li>
    </ul>
  </div>
</header>
<main id="main">
{body}
</main>
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <a class="brand" href="index.html"><img src="assets/img/logo-mark.svg" alt="" width="46" height="46"><span class="brand-name">IQ Quest<span>Academy</span></span></a>
        <p style="margin-top:1rem">Where young minds think sharp. A thinking-skills programme for children in Gurugram.</p>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a href="programmes.html">Programmes</a></li>
          <li><a href="how-it-works.html">How a session works</a></li>
          <li><a href="assessment.html">Free online assessment</a></li>
          <li><a href="videos.html">Videos</a></li>
          <li><a href="privacy.html">Privacy notice</a></li>
        </ul>
      </div>
      <div>
        <h4>Get in touch</h4>
        <ul>
          <li>WhatsApp: <a data-wa href="#"><span data-wa-display>+91 93108 63021</span></a></li>
          <li>Email: <a href="mailto:sales@iqquestacademy.com">sales@iqquestacademy.com</a></li>
          <li>Smart World Gems, Sector 89, Gurugram</li>
          <li><a href="https://www.youtube.com/@iqquestacademy" target="_blank" rel="noopener">YouTube</a> · <a href="https://www.instagram.com/iqquestacademy" target="_blank" rel="noopener">Instagram</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span data-year>2026</span> IQ Quest Academy. All rights reserved.</span>
      <span>Teaching children how to think, not what to memorise.</span>
    </div>
  </div>
</footer>
<a class="wa-float" data-wa href="#" aria-label="Chat with us on WhatsApp">{WA_ICON}</a>
<script src="assets/js/config.js"></script>
{extra}
<script src="assets/js/main.js"></script>
</body>
</html>
"""
    (OUT / filename).write_text(html, encoding="utf-8")


CTA = """
<section>
  <div class="container">
    <div class="cta-band">
      <div>
        <h2>How does your child think?</h2>
        <p>Try our free online thinking-skills check, or book a free assessment in person.</p>
      </div>
      <div class="actions">
        <a class="btn btn-primary" href="assessment.html">Start the free check</a>
        <a class="btn btn-whatsapp" data-wa="Hi IQ Quest Academy, I'd like to book the free thinking-skills assessment." href="#">Book on WhatsApp</a>
      </div>
    </div>
  </div>
</section>"""

# ---------------- Home ----------------
page("index.html", "IQ Quest Academy | Thinking skills for children in Gurugram",
     "IQ Quest Academy builds reasoning, problem solving and focus in children, one puzzle a day. Free thinking-skills assessment in Gurugram.",
     """
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="tag">Gurugram · Thinking skills</span>
      <h1>Where young minds <em>think sharp</em></h1>
      <p class="lead">We teach children how to think, not what to memorise. Reasoning, problem solving and focus, built step by step.</p>
      <div class="actions">
        <a class="btn btn-primary" href="assessment.html">Take the free assessment</a>
        <a class="btn btn-outline" href="programmes.html">See programmes</a>
      </div>
    </div>
    <img class="hero-art" src="assets/img/logo-mark.svg" alt="IQ Quest Academy logo: a light bulb rising from an open book">
  </div>
</section>

<section>
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Not tuition</span>
      <h2>A thinking-skills programme</h2>
      <p>School teaches what to learn. We build the skills that help children learn anything: spotting patterns, reasoning through clues and staying focused on a problem.</p>
    </div>
    <div class="grid grid-4">
      <div class="card"><div class="icon">🧩</div><h3>Patterns</h3><p>Seeing the rule behind a sequence, a shape or a set of numbers.</p></div>
      <div class="card"><div class="icon">💡</div><h3>Logic</h3><p>Lining up clues and reasoning one step at a time.</p></div>
      <div class="card"><div class="icon">🔢</div><h3>Numbers</h3><p>Confident, quick number sense for school and Olympiads.</p></div>
      <div class="card"><div class="icon">🎯</div><h3>Focus</h3><p>Staying with a problem calmly until it's solved.</p></div>
    </div>
  </div>
</section>

<section class="section-alt">
  <div class="container grid grid-2" style="align-items:center">
    <div>
      <span class="eyebrow">Every session</span>
      <h2>Short lessons. Daily practice. Visible progress.</h2>
      <ul class="ticks">
        <li>A short, focused lesson on one thinking concept</li>
        <li>A colourful printed practice sheet</li>
        <li>Yesterday's sheet scored and explained</li>
        <li>A progress scorecard parents can see every month</li>
      </ul>
      <a class="btn btn-dark" href="how-it-works.html">How a session works</a>
    </div>
    <div class="card card-dark">
      <h3>Olympiad-ready thinking, at every age</h3>
      <p>Our puzzles are set for your child's age, from early school years all the way up to class 12. Small batches, set days, and a friendly teacher who knows each child.</p>
      <p>See exactly which skills your child has mastered, every month.</p>
    </div>
  </div>
</section>

<section class="section-alt founder-strip">
  <div class="container founder">
    <div class="founder-photo small">
      <img src="assets/img/founder.jpg" alt="Vaibhav Bansal, founder of IQ Quest Academy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'founder-initials',textContent:'VB'}))">
    </div>
    <div>
      <span class="eyebrow">Founded by Vaibhav Bansal, CA</span>
      <h2>Two decades in business, one mission for children</h2>
      <p>A Chartered Accountant and co-founder of five ventures, Vaibhav started IQ Quest Academy to give children the thinking skills that a fast-changing, AI-driven world will ask of them.</p>
      <a class="btn btn-dark" href="about.html#founder">Read his story</a>
    </div>
  </div>
</section>

<section>
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Programmes</span>
      <h2>Pick the pace that suits your child</h2>
    </div>
    <div class="grid grid-3">
      <div class="card"><h3>3 days a week</h3><p>Steady practice that fits around school and other classes.</p></div>
      <div class="card card-highlight"><span class="badge">Most practice</span><h3>5 days a week</h3><p>A puzzle a day for children who love a challenge.</p></div>
      <div class="card"><h3>Holiday courses and camps</h3><p>Olympiad readiness courses and fun thinking camps in school breaks.</p></div>
    </div>
    <p style="margin-top:1.5rem"><a href="programmes.html">See all programmes →</a></p>
  </div>
</section>
""" + CTA)

# ---------------- Programmes ----------------
page("programmes.html", "Programmes | IQ Quest Academy, Gurugram",
     "Thinking-skills programmes for children: 3 or 5 days a week, plus Olympiad readiness courses and holiday camps in Gurugram.",
     """
<section class="page-hero">
  <div class="container">
    <h1>Programmes</h1>
    <p>Small batches, set days for each child, and puzzles matched to your child's age.</p>
  </div>
</section>

<section>
  <div class="container">
    <div class="grid grid-2">
      <div class="card" id="regular">
        <span class="eyebrow">Regular</span>
        <h2>3 days a week</h2>
        <ul class="ticks">
          <li>Three sessions a week on set days</li>
          <li>All thinking skills: patterns, logic, numbers, words, shapes and focus</li>
          <li>Printed practice sheets included</li>
          <li>Monthly progress scorecard</li>
        </ul>
      </div>
      <div class="card card-highlight" id="plus">
        <span class="badge">Most practice</span>
        <span class="eyebrow">Plus</span>
        <h2>5 days a week</h2>
        <ul class="ticks">
          <li>Five sessions a week, a puzzle a day</li>
          <li>Everything in the regular plan</li>
          <li>Extra Olympiad-style practice</li>
          <li>Holiday Olympiad readiness course included</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section-alt" id="holidays">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">School breaks</span>
      <h2>Holiday courses and camps</h2>
    </div>
    <div class="grid grid-2">
      <div class="card"><div class="icon">🏆</div><h3>Olympiad readiness course</h3><p>A focused course in school breaks to get comfortable with Olympiad-style questions, timing and tricks.</p></div>
      <div class="card"><div class="icon">🎒</div><h3>Thinking camps</h3><p>Morning camps full of puzzles, games and challenges during summer and winter breaks.</p></div>
    </div>
  </div>
</section>

<section>
  <div class="container">
    <div class="grid grid-2" style="align-items:center">
      <div id="joining">
        <h2>Joining is simple</h2>
        <div class="steps">
          <div class="step"><div class="step-num">1</div><div><h3>Free assessment</h3><p>A fun, no pass-or-fail check of how your child thinks.</p></div></div>
          <div class="step"><div class="step-num">2</div><div><h3>Pick a plan and days</h3><p>We suggest a batch near you that matches your child's age.</p></div></div>
          <div class="step"><div class="step-num">3</div><div><h3>Start the quest</h3><p>A welcome kit, then sessions and a progress scorecard every month.</p></div></div>
        </div>
      </div>
      <div class="note">
        <h3>Fees</h3>
        <p>Message us on WhatsApp for fees, batch timings and the centre nearest you. We'll reply with everything in one message.</p>
        <a class="btn btn-whatsapp" data-wa="Hi IQ Quest Academy, please share fees and batch timings." href="#">Ask on WhatsApp</a>
      </div>
    </div>
  </div>
</section>
""" + CTA)

# ---------------- How it works ----------------
page("how-it-works.html", "How a session works | IQ Quest Academy",
     "Each IQ Quest Academy session has a short lesson, a practice sheet, scoring and a progress scorecard.",
     """
<section class="page-hero">
  <div class="container">
    <h1>How a session works</h1>
    <p>About an hour, the same simple rhythm every time, so children know what to expect and enjoy the challenge.</p>
  </div>
</section>

<section>
  <div class="container">
    <div class="steps">
      <div class="step" id="lesson"><div class="step-num">15<small>min</small></div><div><h3>A short lesson on one idea</h3><p>One thinking concept a day, taught with examples children can see and touch. Short enough to keep attention, focused enough to stick.</p></div></div>
      <div class="step" id="practice"><div class="step-num">📝</div><div><h3>Today's practice sheet</h3><p>A colourful printed sheet of puzzles built on today's idea, set for your child's age.</p></div></div>
      <div class="step"><div class="step-num">✔️</div><div><h3>Yesterday's sheet, scored</h3><p>We go through the last sheet together, so mistakes become lessons, not worries.</p></div></div>
      <div class="step" id="scorecard"><div class="step-num">⭐</div><div><h3>Progress scorecard</h3><p>Stars and scores for each skill. Parents see exactly which skills their child has mastered, every month.</p></div></div>
    </div>
  </div>
</section>

<section class="section-alt" id="batches">
  <div class="container grid grid-3">
    <div class="card"><h3>Small batches</h3><p>Children of the same age learn together, so every puzzle is the right level.</p></div>
    <div class="card"><h3>Set days</h3><p>Each child has fixed days, so it fits neatly around school and other classes.</p></div>
    <div class="card"><h3>Parent meetings</h3><p>A parent-teacher meeting every quarter to go through progress together.</p></div>
  </div>
</section>
""" + CTA)

# ---------------- About ----------------
page("about.html", "About us | IQ Quest Academy, Gurugram",
     "Meet Vaibhav Bansal, Chartered Accountant and founder of IQ Quest Academy, and the vision behind a thinking-skills academy for children in Gurugram.",
     """
<section class="page-hero">
  <div class="container">
    <h1>About IQ Quest Academy</h1>
    <p>Teaching children how to think, not what to memorise.</p>
  </div>
</section>

<section id="founder">
  <div class="container founder">
    <div class="founder-photo">
      <img src="assets/img/founder.jpg" alt="Vaibhav Bansal, founder of IQ Quest Academy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'founder-initials',textContent:'VB'}))">
    </div>
    <div>
      <span class="eyebrow">Our founder</span>
      <h2>Vaibhav Bansal</h2>
      <p class="founder-role">Chartered Accountant · Founder, IQ Quest Academy</p>
      <div class="stat-row">
        <div class="stat"><strong>20 years</strong><span>in industry, since 2006</span></div>
        <div class="stat"><strong>CA</strong><span>qualified in 2010</span></div>
        <div class="stat"><strong>5</strong><span>ventures co-founded</span></div>
      </div>
      <p>Vaibhav has spent two decades inside businesses of every kind. As a Chartered Accountant he has worked across automobiles, credit, audit, advisory, taxation, consulting, food and beverage, hotels and liquor, seeing up close how organisations think, decide and grow.</p>
      <div class="ventures">
        <h3>Ventures co-founded</h3>
        <ol>
          <li><span class="v-name">PremiumCAD Private Limited</span><span class="v-field">Engineering outsourcing for US solar companies</span></li>
          <li><span class="v-name">RS Solar</span><span class="v-field">Solar energy</span></li>
          <li><span class="v-name">RKN Financial Services</span><span class="v-field">Financial consultancy</span></li>
          <li><span class="v-name">Zefficacy Software and AI Private Limited</span><span class="v-field">Software and AI</span></li>
          <li><span class="v-name">IQ Quest Academy</span><span class="v-field">Thinking skills for children</span></li>
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="section-alt" id="vision">
  <div class="container vision">
    <span class="eyebrow">The vision</span>
    <h2>It began as a father's question</h2>
    <p class="vision-lead">"What will my own children need to stand out in a world that AI is changing every year?"</p>
    <p>Working across so many industries showed Vaibhav one thing again and again: the people who do well are the ones who can think clearly, adapt quickly and solve problems they have never seen before. With generative AI changing how the world works, that matters more for today's children than ever.</p>
    <p>School gives children a strong foundation of knowledge. But on its own, a traditional curriculum has little time to build the agility, reasoning and problem-solving habits that a fast-changing, global and AI-driven world will ask of them.</p>
    <p>What started as a concern for his own kids grew into IQ Quest Academy: a place where children at large can build those thinking skills step by step, reach their real potential, and face an unpredictable future with confidence and a competitive edge.</p>
  </div>
</section>

<section id="why">
  <div class="container grid grid-2">
    <div>
      <span class="eyebrow">Why thinking skills</span>
      <h2>Skills that last beyond any exam</h2>
      <p>Marks come and go with each exam. The ability to spot a pattern, reason through a problem and stay focused stays for life, and it helps in every subject.</p>
      <p>IQ Quest Academy is a thinking-skills programme for children in Gurugram. We are not tuition and we don't do homework help. We build the skills underneath: reasoning, problem solving and focus, one puzzle a day.</p>
    </div>
    <div class="card card-dark">
      <h3>What we believe</h3>
      <ul class="ticks">
        <li>Every child can learn to think sharply</li>
        <li>Short, daily practice beats long, rare sessions</li>
        <li>Progress should be visible to parents</li>
        <li>Learning should feel like a game</li>
      </ul>
    </div>
  </div>
</section>

<section class="section-alt">
  <div class="container">
    <h2>Our logo</h2>
    <p class="prose">The letters I and Q form a light bulb rising out of an open book: learning leads to bright thinking.</p>
    <h2 style="margin-top:2rem">Meet the team</h2>
    <p class="prose">Our first centres open in residential societies around New Gurgaon. We'll introduce our teachers here soon.</p>
  </div>
</section>
""" + CTA)

# ---------------- Videos ----------------
page("videos.html", "Videos and puzzles | IQ Quest Academy",
     "Puzzles, parent tips and Olympiad questions for children, from IQ Quest Academy on YouTube and Instagram.",
     """
<section class="page-hero">
  <div class="container">
    <h1>Videos</h1>
    <p>Puzzles for every age, parent tips and Olympiad questions. Can your child solve them?</p>
  </div>
</section>

<section>
  <div class="container">
    <div class="grid grid-3">
      <a class="card video-card" id="puzzles" href="https://www.youtube.com/@iqquestacademy" target="_blank" rel="noopener"><div class="video-thumb">▶</div><h3>Puzzle challenges</h3><p>"Can your 8-year-old solve this?" Pause, think, then see the answer.</p></a>
      <a class="card video-card" id="tips" href="https://www.youtube.com/@iqquestacademy" target="_blank" rel="noopener"><div class="video-thumb">💡</div><h3>Parent tips</h3><p>Simple, free ideas to build thinking skills at home.</p></a>
      <a class="card video-card" id="olympiad" href="https://www.youtube.com/@iqquestacademy" target="_blank" rel="noopener"><div class="video-thumb">🏆</div><h3>Olympiad questions</h3><p>Sample questions solved step by step.</p></a>
    </div>
    <div class="cta-band" style="margin-top:2.5rem">
      <div><h2>Follow for a new puzzle every day</h2><p>New videos on YouTube and Instagram.</p></div>
      <div class="actions">
        <a class="btn btn-primary" href="https://www.youtube.com/@iqquestacademy" target="_blank" rel="noopener">YouTube</a>
        <a class="btn btn-outline" href="https://www.instagram.com/iqquestacademy" target="_blank" rel="noopener">Instagram</a>
      </div>
    </div>
  </div>
</section>
""")

# ---------------- Contact ----------------
page("contact.html", "Contact and free assessment | IQ Quest Academy, Gurugram",
     "Book a free thinking-skills assessment at IQ Quest Academy, Smart World Gems, Sector 89, Gurugram. WhatsApp or email us.",
     """
<section class="page-hero">
  <div class="container">
    <h1>Contact us</h1>
    <p>Book a free thinking-skills assessment, or ask us anything.</p>
  </div>
</section>

<section>
  <div class="container grid grid-2">
    <div class="card" id="book">
      <h2>Book the free assessment</h2>
      <p class="small">Fun puzzles, no pass or fail, and a report on your child's strengths. Please fill this in as the parent or guardian.</p>
      <form id="booking-form" novalidate>
        <div class="field"><label for="b-parent">Parent's name</label><input id="b-parent" name="parentName" type="text" autocomplete="name" required></div>
        <div class="form-row">
          <div class="field"><label for="b-mobile">Mobile (WhatsApp)</label><input id="b-mobile" name="mobile" type="tel" inputmode="numeric" autocomplete="tel" required></div>
          <div class="field"><label for="b-email">Email (optional)</label><input id="b-email" name="email" type="email" autocomplete="email"></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="b-age">Child's age</label>
            <select id="b-age" name="childAge" required>
              <option value="">Choose</option><option>5</option><option>6</option><option>7</option><option>8</option><option>9</option><option>10</option><option>11</option><option>12</option><option>13</option><option>14</option><option>15</option><option>16</option><option>17</option>
            </select></div>
          <div class="field"><label for="b-time">Preferred time</label>
            <select id="b-time" name="preferredTime"><option value="">Any time</option><option>Weekday after school</option><option>Weekday evening</option><option>Weekend morning</option><option>Weekend afternoon</option></select></div>
        </div>
        <div class="field"><label for="b-area">Society or area</label><input id="b-area" name="area" type="text" placeholder="e.g. Sector 89"></div>
        <div class="field"><label for="b-msg">Anything else? (optional)</label><textarea id="b-msg" name="message" rows="3"></textarea></div>
        <label class="check"><input type="checkbox" name="consent" required> I am the parent or guardian, and I agree that IQ Quest Academy may use these details to contact me about this booking. <a href="privacy.html">Privacy notice</a></label>
        <label class="check"><input type="checkbox" name="offers"> Send me offers and updates from IQ Quest Academy on WhatsApp, SMS and email. I can stop these at any time. (optional)</label>
        <button class="btn btn-primary" type="submit">Book free assessment</button>
        <p id="booking-msg" class="form-msg" role="status"></p>
      </form>
    </div>
    <div>
      <div class="card card-dark" id="chat" style="margin-bottom:1.4rem">
        <h3>Chat with us</h3>
        <p>The quickest way to reach us is WhatsApp.</p>
        <a class="btn btn-whatsapp" data-wa href="#">WhatsApp <span data-wa-display>+91 93108 63021</span></a>
      </div>
      <div class="card" style="margin-bottom:1.4rem">
        <h3>Email</h3>
        <p><a href="mailto:sales@iqquestacademy.com">sales@iqquestacademy.com</a></p>
      </div>
      <div class="card" id="where">
        <h3>Where we are</h3>
        <p>Smart World Gems, Sector 89, Gurugram. We share the exact flat number on WhatsApp when you book.</p>
        <p class="small">More centres in New Gurgaon societies are opening soon.</p>
      </div>
    </div>
  </div>
</section>
""")

# ---------------- Assessment ----------------
page("assessment.html", "Free online thinking-skills check | IQ Quest Academy",
     "A free online thinking-skills check for children. Age-matched puzzles, no pass or fail, and a skills snapshot for parents.",
     """
<section class="page-hero">
  <div class="container">
    <h1>Free online thinking-skills check</h1>
    <p>Ten age-matched puzzles, about 10 to 15 minutes, no pass or fail. The parent fills in the form, then hands the screen to the child.</p>
  </div>
</section>

<section id="assessment">
  <div class="container quiz-wrap">
    <p id="demo-note" class="note hidden">Preview mode: no codes are sent. Type any 6 digits to go on.</p>
    <div class="stepper" aria-hidden="true"><span>1. Parent details</span><span>2. Verify</span><span>3. Puzzles</span><span>4. Result</span></div>

    <div id="stage-soon" class="q-card hidden">
      <span class="tag" style="background:var(--peach);color:var(--midnight);border:0">Opening soon</span>
      <h2>The online check opens very soon</h2>
      <p>Meanwhile, book a free thinking-skills assessment in person. Fun puzzles, no pass or fail, and a report on your child's strengths.</p>
      <a class="btn btn-whatsapp" data-wa="Hi IQ Quest Academy, I'd like to book the free thinking-skills assessment." href="#">Book on WhatsApp</a>
      <a class="btn btn-dark" href="contact.html">Booking form</a>
    </div>

    <div id="stage-details" class="q-card hidden">
      <h2>Parent or guardian details</h2>
      <p class="small">Please fill this in yourself. We'll send a code to your email and to your WhatsApp to confirm them, then your child can start.</p>
      <form id="details-form" novalidate>
        <div class="form-row">
          <div class="field"><label for="parentName">Your full name</label><input id="parentName" name="parentName" type="text" autocomplete="name" required></div>
          <div class="field"><label for="relation">You are the child's</label>
            <select id="relation" name="relation" required><option value="">Choose</option><option>Father</option><option>Mother</option><option>Guardian</option></select></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="childName">Child's first name</label><input id="childName" name="childName" type="text" autocomplete="off" required></div>
          <div class="field"><label for="childAge">Child's age</label><select id="childAge" name="childAge" required><option value="">Choose</option></select></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="mobile">Your mobile (WhatsApp)</label><input id="mobile" name="mobile" type="tel" inputmode="numeric" autocomplete="tel" placeholder="10-digit number" required></div>
          <div class="field"><label for="email">Your email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
        </div>
        <label class="check"><input type="checkbox" name="consent" required> I am this child's parent or legal guardian. I agree that IQ Quest Academy may use these details to run this check, show me the result and contact me about it. <a href="privacy.html" target="_blank">Privacy notice</a></label>
        <label class="check"><input type="checkbox" name="offers"> Send me offers and updates from IQ Quest Academy on WhatsApp, SMS and email. I can stop these at any time. (optional)</label>
        <button class="btn btn-primary" type="submit">Send my email code</button>
        <p id="details-msg" class="form-msg" role="status"></p>
      </form>
    </div>

    <div id="stage-email" class="q-card hidden">
      <h2>Check your email</h2>
      <p>We sent a 6-digit code to <strong id="email-shown"></strong>. It may take a minute, and it can land in Promotions or Spam.</p>
      <form id="email-form" novalidate>
        <div class="field"><label for="email-code">Email code</label><input id="email-code" class="otp-input" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></div>
        <button class="btn btn-primary" type="submit">Verify email</button>
        <button class="btn btn-small" type="button" id="email-resend" style="background:none;color:var(--orange)">Send a new code</button>
        <p id="email-msg" class="form-msg" role="status"></p>
      </form>
    </div>

    <div id="stage-whatsapp" class="q-card hidden">
      <h2>Check your WhatsApp</h2>
      <p>Email confirmed. We sent a 6-digit code on WhatsApp to <strong id="mobile-shown"></strong>.</p>
      <form id="whatsapp-form" novalidate>
        <div class="field"><label for="whatsapp-code">WhatsApp code</label><input id="whatsapp-code" class="otp-input" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></div>
        <button class="btn btn-primary" type="submit">Verify mobile</button>
        <button class="btn btn-small" type="button" id="whatsapp-resend" style="background:none;color:var(--orange)">Send a new code</button>
        <p id="whatsapp-msg" class="form-msg" role="status"></p>
      </form>
    </div>

    <div id="stage-handover" class="q-card hidden">
      <h2>All set! Please hand the screen to <span id="handover-name"></span></h2>
      <p>Ten puzzles, one at a time. There's no timer and no pass or fail. Ask your child to work alone so the result shows how they think.</p>
      <button class="btn btn-primary" id="start-quiz" type="button">Start the puzzles</button>
    </div>

    <div id="stage-quiz" class="hidden">
      <p id="quiz-hello" style="font-weight:800;color:var(--midnight)"></p>
      <div class="progress"><span id="q-progress"></span></div>
      <div class="q-card">
        <p class="small" id="q-count"></p>
        <div class="q-text" id="q-text"></div>
        <div class="q-visual" id="q-visual"></div>
        <div class="options" id="q-options"></div>
        <div class="quiz-foot">
          <button class="btn btn-small" type="button" id="q-back" style="background:none;color:var(--muted)">← Back</button>
          <button class="btn btn-primary" type="button" id="q-next" disabled>Next</button>
        </div>
      </div>
    </div>

    <div id="stage-result" class="q-card hidden">
      <span class="eyebrow">Result</span>
      <h2 id="r-title"></h2>
      <p id="r-summary"></p>
      <div id="r-bars"></div>
      <div id="r-strong-wrap"><h3>Strengths</h3><ul class="ticks" id="r-strong"></ul></div>
      <div id="r-build-wrap"><h3>Skills to build next</h3><ul class="ticks" id="r-build"></ul></div>
      <h3>Ideas to try at home</h3>
      <ul class="ticks" id="r-home"></ul>
      <p class="small">This is a short online snapshot, not a test score or an IQ measure. Our free in-person assessment gives a fuller picture and a printed report.</p>
      <a class="btn btn-whatsapp" id="r-book" href="#" target="_blank" rel="noopener">Book the free in-person assessment</a>
    </div>
  </div>
</section>
""", scripts=("questions.js", "assessment.js"))

# ---------------- Privacy ----------------
page("privacy.html", "Privacy notice | IQ Quest Academy",
     "How IQ Quest Academy collects and uses parents' and children's details.",
     """
<section class="page-hero">
  <div class="container"><h1>Privacy notice</h1><p>Last updated: 29 December 2026</p></div>
</section>
<section>
  <div class="container prose">
    <h2>Who we are</h2>
    <p>IQ Quest Academy runs thinking-skills classes for children in Gurugram. You can reach us at <a href="mailto:sales@iqquestacademy.com">sales@iqquestacademy.com</a>.</p>
    <h2>What we collect</h2>
    <p>When a parent or guardian books an assessment or uses the online check, we collect the parent's name, mobile number and email address, the relationship to the child, and the child's first name and age. For the online check we also keep the child's answers summary (score by skill and time taken).</p>
    <p>We do not ask children to give us any details. A parent or guardian fills in every form on the child's behalf.</p>
    <h2>Why we use it</h2>
    <ul>
      <li>To confirm the parent's email and mobile number with a one-time code</li>
      <li>To show the result of the online check and to contact the parent about it or about a booking</li>
      <li>Only if the parent ticks the separate box: to send offers and updates about IQ Quest Academy to the parent</li>
    </ul>
    <p>We never send advertising to children, and we don't track children's behaviour for advertising.</p>
    <h2>Who sees it</h2>
    <p>Only the IQ Quest Academy team. Details are stored in our Google account and codes are sent through Google (email) and Meta's WhatsApp service. We don't sell or share details with anyone else.</p>
    <h2>Your choices</h2>
    <p>A parent can ask us at any time to see, correct or delete their or their child's details, or to stop offers and updates, by writing to <a href="mailto:sales@iqquestacademy.com">sales@iqquestacademy.com</a> or by telling us on WhatsApp.</p>
    <h2>How long we keep it</h2>
    <p>We keep enquiry and check details for up to 12 months after our last contact, unless the child joins the academy, and delete them sooner on request.</p>
  </div>
</section>
""")

# ---------------- 404 ----------------
page("404.html", "Page not found | IQ Quest Academy", "This page could not be found.",
     """
<section class="page-hero"><div class="container"><h1>Puzzle: where did this page go?</h1><p>We couldn't find it. Try the home page instead.</p></div></section>
<section><div class="container"><a class="btn btn-primary" href="index.html">Go to the home page</a></div></section>
""")

# Static extras
# CNAME is added when the domain is pointed at GitHub Pages:
# (OUT / "CNAME").write_text("www.iqquestacademy.com\n")
(OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n")
urls = ["", "programmes.html", "how-it-works.html", "about.html", "videos.html", "contact.html", "assessment.html", "privacy.html"]
(OUT / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{SITE}/{u}</loc></url>\n" for u in urls) + "</urlset>\n")
(OUT / ".nojekyll").write_text("")
print("built", sorted(p.name for p in OUT.iterdir()))
