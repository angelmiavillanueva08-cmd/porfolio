/* Renders every section from window.SITE (js/data.js). No dependencies. */
(() => {
  const D = window.SITE, P = D.person, L = D.links;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  /* ---------- Helpers ---------- */
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ph = t => "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#14121E"/><text x="320" y="190" fill="#E2A4B8" font-family="monospace" font-size="24" text-anchor="middle">&lt;${esc(t).slice(0, 24)} /&gt;</text></svg>`);

  /* ---------- Reusable components ---------- */
  const Tags = a => a?.length ? `<ul class="tags">${a.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : "";
  const Btn = (href, label, kind = "") =>
    `<a class="btn ${kind}" href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(label)}</a>`;
  const Heading = (n, t, sub = "") => `<div class="sh-wrap"><h2 class="sh"><span>0${n}.</span>${esc(t)}</h2>${sub ? `<p class="sh-sub">${esc(sub)}</p>` : ""}</div>`;
  const Section = (n, t, inner, sub = "") => `<div class="wrap">${Heading(n, t, sub)}${inner}</div>`;

  /* Skills: Clean top-bordered category block */
  const SkillCard = g => `<div class="skill-group rv"><h3 class="mono"><span>//</span> ${esc(g.category)}</h3>${Tags(g.items)}</div>`;

  /* Projects: First two items get the featured horizontal treatment */
  const ProjectCard = (p, i) => {
    const featured = i < 2;
    return `<article class="card ${featured ? "featured" : ""} rv">
    <div class="card-img"><img src="${esc(p.image || ph(p.title))}" alt="${esc(p.imageAlt || p.title + " preview")}" loading="lazy" width="640" height="360"></div>
    <div class="pad">
      ${featured ? `<span class="feat-badge">Featured Project</span>` : ""}
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      ${Tags(p.technologies)}
      <div class="row">
        <button class="btn sm" data-i="${i}">Case study</button>
        ${p.liveUrl ? Btn(p.liveUrl, "Live demo", "ghost sm") : ""}
        ${p.githubUrl ? Btn(p.githubUrl, "GitHub", "ghost sm") : ""}
      </div>
    </div>
  </article>`;
  };

  /* Certifications: Horizontal credential row */
  const CertCard = (c, i) => `<article class="cert-row rv">
    <div class="cert-icon">${c.badge ? `<img src="${esc(c.badge)}" alt="${esc(c.name)} badge" loading="lazy">` : `<span>✦</span>`}</div>
    <div class="cert-info">
      <h3>${esc(c.name)}</h3>
      <p class="mono">${esc(c.issuer)} · Issued ${esc(c.date)}${c.credentialId ? " · ID: " + esc(c.credentialId) : ""}</p>
    </div>
    <div class="cert-act">${c.url ? Btn(c.url, "Verify ↗", "ghost sm") : `<span class="mono muted">Verified</span>`}</div>
  </article>`;

  /* Experience: Timeline with elevated card panels */
  const TimelineItem = e => `<article class="tl-item rv">
    <div class="tl-card">
      <div class="tl-head">
        <div>
          <span class="meta">${esc(e.type)}</span>
          <h3>${esc(e.role)} <span class="accent">@ ${esc(e.org)}</span></h3>
        </div>
        <span class="tl-date">${esc(e.start)} — ${esc(e.end)}</span>
      </div>
      <p class="muted">${esc(e.summary)}</p>
      ${e.bullets?.length ? `<ul class="b">${e.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
      ${Tags(e.tech)}
    </div>
  </article>`;

  const ProjectDetail = p => {
    const d = p.details || {};
    const block = (h, body) => body ? `<h4>${h}</h4>${body}` : "";
    const txt = s => s ? `<p>${esc(s)}</p>` : "";
    const shots = (d.screenshots || []).map(s => `<img src="${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy">`).join("");
    return `<h3 id="mt">${esc(p.title)}</h3>${Tags(p.technologies)}
      ${block("Problem", txt(d.problem))}${block("Role", txt(d.role))}${block("Approach", txt(d.approach))}
      ${block("Key features", d.features?.length ? `<ul>${d.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : "")}
      ${block("Challenges & solutions", txt(d.challenges))}${block("Results", txt(d.results))}${block("Screenshots", shots)}
      <div class="row"><button class="btn ghost sm" data-close>Close</button></div>`;
  };

  /* ---------- Navigation ---------- */
  const nav = [["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["certifications", "Certifications"], ["experience", "Experience"], ["contact", "Contact"]];
  $("#logo").textContent = `${P.initials.toLowerCase()}`;
  $("#links").innerHTML = nav.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join("");
  const burger = $(".burger"), menu = $("#links");
  burger.onclick = () => burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
  menu.onclick = e => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } };

  /* ---------- Hero (Split Layout with Code Card) ---------- */
  const social = `<ul class="social">
    <li>${Btn(L.github, "GitHub", "").replace('class="btn "', 'class=""')}</li>
    <li>${Btn(L.linkedin, "LinkedIn").replace('class="btn "', 'class=""')}</li>
    <li><a href="mailto:${esc(L.email)}">Email</a></li>
    <li>${Btn(L.resume, "Resume ↗").replace('class="btn "', 'class=""')}</li></ul>`;

  $("#top").innerHTML = `<div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="prompt">My portfolio, Hi I'm</p>
      <h1>${esc(P.name)}</h1>
      <p class="type"><span class="sr">${esc(P.title)}</span><span id="ty" aria-hidden="true"></span></p>
      <p class="lead">${esc(P.tagline)}</p>
      <div class="row">${Btn("#projects", "Explore Work")}${Btn("#contact", "Get in Touch", "ghost")}</div>
      ${social}
    </div>
    <aside class="hero-card" aria-label="Developer profile summary">
      <div class="win-bar"><span></span><span></span><span></span><small>profile.json</small></div>
      <pre class="code-box"><code><span class="c-punc">{</span>
  <span class="c-key">"name"</span>: <span class="c-str">"${esc(P.name)}"</span>,
  <span class="c-key">"role"</span>: <span class="c-str">"${esc(P.title)}"</span>,
  <span class="c-key">"location"</span>: <span class="c-str">"${esc(P.location)}"</span>,
  <span class="c-key">"focus"</span>: <span class="c-str">"${esc(P.focus)}"</span>,
  <span class="c-key">"status"</span>: <span class="c-ok">"Available for opportunities"</span>
<span class="c-punc">}</span></code></pre>
    </aside>
  </div>`;

  // Typing effect
  const roles = P.roles?.length ? P.roles : [P.title], ty = $("#ty");
  if (reduce) ty.textContent = roles[0];
  else {
    let r = 0, c = 0, del = false;
    (function tick() {
      const w = roles[r]; c += del ? -1 : 1; ty.textContent = w.slice(0, c);
      let t = del ? 35 : 70;
      if (!del && c === w.length) { del = true; t = 1600; }
      else if (del && c === 0) { del = false; r = (r + 1) % roles.length; t = 300; }
      setTimeout(tick, t);
    })();
  }

  /* ---------- Sections ---------- */
  const facts = [["Location", P.location], ["Availability", P.availability], ["Core Focus", P.focus], ["Interests", P.interests]];
  $("#about").innerHTML = Section(1, "About Me", `<div class="two">
    <div class="about-text">
      ${P.bio.map(t => `<p>${esc(t)}</p>`).join("")}
      <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </div>
    <div class="photo-wrap"><img class="photo" src="${esc(P.photo || ph("dev"))}" alt="${esc(P.photoAlt)}" loading="lazy" width="640" height="360"></div>
  </div>`);

  $("#skills").innerHTML = Section(2, "Technical Stack", `<div class="skills-grid">${D.skills.map(SkillCard).join("")}</div>`, "Technologies, tools, and environments I work with.");

  const projects = D.projects.filter(p => p.featured !== false);
  $("#projects").innerHTML = Section(3, "Selected Projects", `<div class="projects-layout">${projects.map(ProjectCard).join("")}</div>`, "Academic, personal, and collaborative builds.");

  $("#certifications").innerHTML = Section(4, "Certifications", `<div class="cert-list">${D.certifications.map(CertCard).join("")}</div>`);

  $("#experience").innerHTML = Section(5, "Experience & Education", `<div class="tl">${D.experience.map(TimelineItem).join("")}</div>`);

  $("#contact").innerHTML = Section(6, "Contact", `<div class="contact-split">
    <div class="contact-info">
      <h3>${esc(D.contact.heading)}</h3>
      <p class="muted">${esc(D.contact.text)}</p>
      <div class="contact-direct">
        <a href="mailto:${esc(L.email)}" class="direct-link"><span>Email</span><strong>${esc(L.email)}</strong></a>
        <a href="${esc(L.linkedin)}" target="_blank" rel="noopener" class="direct-link"><span>LinkedIn</span><strong>Connect with me ↗</strong></a>
        <a href="${esc(L.github)}" target="_blank" rel="noopener" class="direct-link"><span>GitHub</span><strong>View repositories ↗</strong></a>
      </div>
    </div>
    <form id="cf" class="contact-form" novalidate>
      <p class="hp"><label>Leave empty <input name="_gotcha" tabindex="-1" autocomplete="off"></label></p>
      <div class="form-row">
        <label>Name <input name="name" placeholder="Jane Doe" required autocomplete="name"></label>
        <label>Email <input name="email" type="email" placeholder="jane@example.com" required autocomplete="email"></label>
      </div>
      <label>Subject <input name="subject" placeholder="Internship / Project Inquiry" required></label>
      <label>Message <textarea name="message" rows="4" placeholder="Tell me about your project or role..." required></textarea></label>
      <button class="btn" type="submit">Send Message</button>
      <p id="fs" role="status" aria-live="polite"></p>
    </form>
  </div>`);

  /* ---------- Footer ---------- */
  $("#footer").innerHTML = `<div class="wrap footer-inner">
    <p>© ${new Date().getFullYear()} ${esc(P.name)} · Designed &amp; built with clean code</p>
    <a href="#top" class="top-btn">Back to top ↑</a>
  </div>`;

  /* ---------- Contact form ---------- */
  const f = $("#cf"), fs = $("#fs");
  f.addEventListener("submit", async e => {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); fs.className = "err"; fs.textContent = "Please complete every field with a valid email."; return; }
    if (!D.contact.formEndpoint) { fs.className = "err"; fs.textContent = "The form is not connected yet. Please email me directly."; return; }
    try {
      const r = await fetch(D.contact.formEndpoint, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      f.reset(); fs.className = "ok"; fs.textContent = "Message sent. Thank you!";
    } catch { fs.className = "err"; fs.textContent = "Could not send. Please try again or email me directly."; }
  });

  /* ---------- Project modal ---------- */
  const dlg = $("#dlg");
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-i]");
    if (b) { $(".body", dlg).innerHTML = ProjectDetail(projects[b.dataset.i]); dlg.showModal(); }
    else if (cert) { $(".body", dlg).innerHTML = CertificationDetail(D.certifications[cert.dataset.cert]); dlg.showModal(); }
    else if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
  });

  /* ---------- Scroll spy + reveal ---------- */
  const links = $$("#links a");
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => { const on = a.hash === "#" + e.target.id; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => spy.observe(s));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".rv").forEach(el => reduce ? el.classList.add("in") : io.observe(el));
})();