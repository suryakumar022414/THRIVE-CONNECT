
const App = (() => {
  const pageContainer = document.getElementById("pageContainer");
  const titles = {
    overview: "Overview",
    digest: "Monthly Digest",
    requests: "Request Support",
    review: "Facilitator Review",
    mentor: "Mentor Workspace",
    resources: "Resource Library",
    followup: "Follow-up Tracker",
    about: "About & Safety"
  };

  let currentPage = "overview";
  let resourceQuery = "";
  let resourceCategory = "All";

  const $ = (selector, root = document) => root.querySelector(selector);

  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function role() {
    return $("#roleSelect").value;
  }

  function toast(message) {
    const box = $("#toast");
    box.textContent = message;
    box.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => box.classList.remove("show"), 2800);
  }

  function navigate(page) {
    currentPage = titles[page] ? page : "overview";
    render();
    $(".sidebar").classList.remove("open");
    $("#mobileOverlay").classList.remove("show");
  }

  function updateHeader() {
    const name = role() === "young" ? "Alex Morgan" :
      role() === "facilitator" ? "Jordan Lee" : "Taylor Reed";

    const label = role() === "young" ? "Young Person" :
      role() === "facilitator" ? "Facilitator" : "Mentor";

    $("#headerTitle").textContent = titles[currentPage];
    $("#breadcrumbPage").textContent = titles[currentPage];
    $("#profileName").textContent = name;
    $("#profileRole").textContent = label;
    $("#profileAvatar").textContent = name.charAt(0);

    document.querySelectorAll(".nav-link").forEach(button => {
      button.classList.toggle("active", button.dataset.page === currentPage);
    });
  }

  function banner() {
    return `<div class="prototype-banner">
      <i data-lucide="flask-conical"></i>
      Demonstration prototype · All people, records and contributions are simulated
    </div>`;
  }

  function heading(kicker, title, description) {
    return `<div class="page-heading">
      <div class="section-kicker">${escapeHTML(kicker)}</div>
      <h1>${escapeHTML(title)}</h1>
      <p>${escapeHTML(description)}</p>
    </div>`;
  }

  function statusBadge(status) {
    const cls = status === "Approved" ? "status-approved" :
      status === "Not Shared" ? "status-rejected" :
      status === "Shared" ? "status-shared" : "status-pending";

    return `<span class="status ${cls}">${escapeHTML(status)}</span>`;
  }

  function requestCard(item, actions = "") {
    return `<article class="record">
      <div class="record-top">
        <span class="tag">${escapeHTML(item.category)}</span>
        ${statusBadge(item.status)}
      </div>
      <h3>${escapeHTML(item.topic)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <div class="record-meta">${escapeHTML(item.id)} · Submitted ${escapeHTML(item.createdAt)}</div>
      ${item.decisionNote ? `<p class="record-meta">Review note: ${escapeHTML(item.decisionNote)}</p>` : ""}
      ${actions}
    </article>`;
  }

  function overview() {
    const requests = RequestModule.getAll();
    const approved = requests.filter(r => r.status === "Approved").length;
    const pending = requests.filter(r => r.status === "Awaiting Review").length;

    return `${banner()}
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow">YOUR JOURNEY · YOUR FUTURE</div>
          <h1>Your next chapter<br>starts <span>here.</span></h1>
          <p>Discover new opportunities, build meaningful skills and find guidance from people who have walked the path before you.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" data-go="digest">Explore opportunities <i data-lucide="arrow-up-right"></i></button>
            <button class="btn btn-outline" data-go="requests">Find support</button>
          </div>
        </div>
        <div class="hero-art"><i data-lucide="compass"></i></div>
      </section>

      <section class="stats-grid">
        <div class="stat-card"><div class="stat-icon gold-bg"><i data-lucide="briefcase-business"></i></div><div class="stat-label">Opportunities</div><div class="stat-value">08</div><div class="stat-description">Simulated opportunities</div></div>
        <div class="stat-card"><div class="stat-icon blue-bg"><i data-lucide="book-open"></i></div><div class="stat-label">Learning Resources</div><div class="stat-value">${ResourceModule.getAll().length.toString().padStart(2, "0")}</div><div class="stat-description">Trusted sample materials</div></div>
        <div class="stat-card"><div class="stat-icon green-bg"><i data-lucide="shield-check"></i></div><div class="stat-label">Approved Requests</div><div class="stat-value">${approved.toString().padStart(2, "0")}</div><div class="stat-description">Approved for mentor visibility</div></div>
        <div class="stat-card"><div class="stat-icon purple-bg"><i data-lucide="message-circle"></i></div><div class="stat-label">Awaiting Review</div><div class="stat-value">${pending.toString().padStart(2, "0")}</div><div class="stat-description">Pending facilitator review</div></div>
      </section>

      <div class="dashboard-grid">
        <section>
          <div class="section-heading"><div><div class="section-kicker">STAY INFORMED</div><h2>This month's highlights</h2><p>Useful opportunities and learning for your next step.</p></div><button class="text-link" data-go="digest">View all →</button></div>
          <div class="card feature-card">
            <div class="feature-art"><small>FEATURED OPPORTUNITY</small><strong>Learn.<br>Create.<br>Become.</strong></div>
            <div class="feature-info"><span class="tag">Career Development</span><h3>Start your professional journey</h3><p>Explore beginner-friendly career opportunities and discover ways to build your professional profile.</p><button class="text-link" data-go="digest">Explore opportunities →</button></div>
          </div>
          <div class="section-heading" style="margin-top:28px"><div><div class="section-kicker">KEEP LEARNING</div><h2>Explore and grow</h2></div><button class="text-link" data-go="resources">Browse library →</button></div>
          <div class="learning-grid">
            <div class="card learning-card"><div class="stat-icon gold-bg"><i data-lucide="file-user"></i></div><span class="tag">CAREER</span><h3>Build a strong CV</h3><p>Learn how to present your strengths and experience.</p><button class="text-link" data-go="resources">Read guide →</button></div>
            <div class="card learning-card"><div class="stat-icon blue-bg"><i data-lucide="code"></i></div><span class="tag">SKILLS</span><h3>Start learning Python</h3><p>Explore a beginner-friendly programming roadmap.</p><button class="text-link" data-go="resources">Explore guide →</button></div>
          </div>
        </section>
        <aside class="dashboard-aside">
          <div class="section-kicker">COMMUNITY VOICES</div><h2 class="section-title">Words of guidance</h2>
          <div class="card quote-card"><div class="quote-mark">“</div><p>You don't need to have everything figured out. Start with one skill, one opportunity and one step forward.</p><div class="quote-author"><strong>Simulated Alumni Contributor</strong><span>Previous mentoring response</span></div></div>
          <div class="aside-card"><i data-lucide="messages-square"></i><h3>Need a little guidance?</h3><p>Tell us what kind of support you need. A facilitator will review your request first.</p><button class="btn btn-primary" data-go="requests">Request support →</button></div>
        </aside>
      </div>`;
  }

  function digest() {
    const opportunities = [
      ["Entry-Level Internship Preparation","Career","Explore the basics of preparing an application for an entry-level internship.","Career Development"],
      ["Digital Skills Learning Path","Learning","Build digital confidence through structured beginner-friendly practice.","Skills"],
      ["Mock Interview Practice","Mentoring","Practise common interview questions and improve your communication.","Career Development"],
      ["Portfolio Building Workshop","Projects","Learn how to document your projects and present your work.","Skills"]
    ];

    return `${banner()}${heading("MONTHLY DIGEST · DECEMBER 2026","Opportunities for your next chapter","A manageable collection of opportunities, learning resources and alumni contributions. All entries below are simulated sample content.")}
      <div class="notice"><strong>Monthly Digest:</strong> A first point of contact for useful information. You can explore these items without submitting a mentoring request.</div>
      <div class="section-heading"><div><div class="section-kicker">THIS MONTH</div><h2>Featured opportunities</h2></div></div>
      <div class="content-grid">${opportunities.map((o,i)=>`<article class="card"><span class="tag">${escapeHTML(o[1])}</span><h3>${escapeHTML(o[0])}</h3><p>${escapeHTML(o[2])}</p><div class="opportunity-meta">SIMULATED SAMPLE · ${escapeHTML(o[3])}</div></article>`).join("")}</div>
      <div class="section-heading" style="margin-top:20px"><div><div class="section-kicker">LEARN SOMETHING USEFUL</div><h2>Learning resources</h2></div><button class="text-link" data-go="resources">Open library →</button></div>
      <div class="card"><h3>Recommended starting points</h3><p>Explore CV writing, communication, interview preparation and beginner programming guides in the trusted resource repository.</p><button class="btn btn-primary" data-go="resources" style="margin-top:13px">Explore resources →</button></div>
      <div class="section-heading" style="margin-top:20px"><div><div class="section-kicker">COMMUNITY CONTRIBUTION</div><h2>A little advice goes a long way</h2></div></div>
      <div class="card"><p>“Start small. Choose one skill, practise it consistently and ask someone to review your work. Progress becomes easier when you take one step at a time.”</p><div class="opportunity-meta">SIMULATED ALUMNI CONTRIBUTION · Career guidance</div></div>`;
  }

  function requests() {
    if (role() !== "young") {
      return `${banner()}${heading("SUPPORT","Request Support","Switch to the Young Person role to submit a demonstration request.")}<div class="notice">Facilitators review requests. Mentors can only see requests after approval.</div>`;
    }

    const items = RequestModule.getAll();

    return `${banner()}${heading("ASK FOR GUIDANCE","Request Support","Describe one focused need. Only the information needed to route the request is collected.")}
      <div class="notice"><strong>Privacy first:</strong> Do not enter contact details, addresses, health information or other sensitive personal details. Your request is not visible to mentors until a facilitator approves it.</div>
      <div class="card form-card">
        <h3>Tell us what support you need</h3>
        <form id="requestForm">
          <div class="form-group"><label for="requestTopic">Request title</label><input id="requestTopic" name="topic" maxlength="70" placeholder="e.g. Feedback on my CV" required></div>
          <div class="form-group"><label for="requestCategory">Type of support</label><select id="requestCategory" name="category" required><option value="">Choose a category</option><option>Career Advice</option><option>CV Review</option><option>Skills Guidance</option><option>Interview Preparation</option><option>Project Guidance</option></select></div>
          <div class="form-group"><label for="requestDescription">What specific guidance would help?</label><textarea id="requestDescription" name="description" maxlength="500" placeholder="Briefly explain what you need help with..." required></textarea><div class="form-help">Maximum 500 characters. Keep it focused and avoid personal information.</div></div>
          <button class="btn btn-primary" type="submit">Submit for facilitator review →</button>
        </form>
      </div>
      <div class="section-heading" style="margin-top:25px"><div><div class="section-kicker">YOUR SUBMISSIONS</div><h2>Request status</h2></div></div>
      <div class="record-list">${items.length ? items.map(item=>requestCard(item)).join("") : `<div class="empty-state">You have not submitted any requests yet.</div>`}</div>`;
  }

  function review() {
    if (role() !== "facilitator") {
      return `${banner()}${heading("FACILITATOR AREA","Facilitator Review","Switch to the Facilitator role to review simulated requests.")}<div class="notice">This workspace is reserved for facilitator review.</div>`;
    }

    const items = RequestModule.getAll();

    return `${banner()}${heading("MODERATION WORKSPACE","Review help requests","Check whether each request is appropriate and relevant before any mentor can view it.")}
      <div class="notice"><strong>Approval rule:</strong> A request is shared with mentors only after an explicit facilitator approval. Rejected requests remain marked Not Shared.</div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-label">Awaiting Review</div><div class="stat-value">${items.filter(i=>i.status==="Awaiting Review").length}</div></div>
        <div class="stat-card"><div class="stat-label">Approved</div><div class="stat-value">${items.filter(i=>i.status==="Approved").length}</div></div>
        <div class="stat-card"><div class="stat-label">Not Shared</div><div class="stat-value">${items.filter(i=>i.status==="Not Shared").length}</div></div>
        <div class="stat-card"><div class="stat-label">Total Requests</div><div class="stat-value">${items.length}</div></div>
      </div>
      <div class="record-list">${items.length ? items.map(item=>{
        const actions = item.status === "Awaiting Review" ? `<div class="record-actions"><button class="btn btn-success" data-approve="${escapeHTML(item.id)}">Approve & share</button><button class="btn btn-danger" data-reject="${escapeHTML(item.id)}">Reject · Not shared</button></div>` : "";
        return requestCard(item, actions);
      }).join("") : `<div class="empty-state">No requests to review.</div>`}</div>`;
  }

  function mentor() {
    if (role() !== "mentor") {
      return `${banner()}${heading("MENTOR AREA","Mentor Workspace","Switch to the Mentor role to view approved requests.")}<div class="notice">Mentors cannot see requests awaiting review or requests marked Not Shared.</div>`;
    }

    const items = RequestModule.getMentorRequests();

    return `${banner()}${heading("MENTOR WORKSPACE","Approved requests","Only requests explicitly approved by a facilitator are visible here.")}
      <div class="notice"><strong>Controlled sharing:</strong> Unapproved requests are excluded from this workspace. The mentor sees only the request title, category and guidance needed to respond.</div>
      <div class="record-list">${items.length ? items.map(item=>`<article class="record"><div class="record-top"><span class="tag">${escapeHTML(item.category)}</span>${statusBadge("Approved")}</div><h3>${escapeHTML(item.topic)}</h3><p>${escapeHTML(item.description)}</p><div class="record-meta">Reference: ${escapeHTML(item.id)} · Approved for mentor visibility</div><div class="record-actions"><button class="btn btn-primary" data-go="followup">Record mentoring outcome →</button></div></article>`).join("") : `<div class="empty-state">No approved requests are currently available to mentors.</div>`}</div>`;
  }

  function resources() {
    const items = ResourceModule.search(resourceQuery, resourceCategory);

    return `${banner()}${heading("KNOWLEDGE THAT STAYS","Trusted Resource Library","Find useful sample guides, frequently asked questions and previous mentoring responses.")}
      <div class="notice">This sample repository is organisation-controlled. All resources and previous responses are simulated, not verified external advice.</div>
      <div class="filter-row"><input class="search-input" id="resourceSearch" style="max-width:330px" placeholder="Search resources..." value="${escapeHTML(resourceQuery)}"><select id="resourceCategory"><option ${resourceCategory==="All"?"selected":""}>All</option><option ${resourceCategory==="Career"?"selected":""}>Career</option><option ${resourceCategory==="Skills"?"selected":""}>Skills</option><option ${resourceCategory==="Mentoring"?"selected":""}>Mentoring</option></select></div>
      <div class="resource-grid">${items.length ? items.map(item=>`<article class="resource-card"><span class="tag">${escapeHTML(item.category)} · ${escapeHTML(item.type)}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p><div class="resource-content" id="resource-${item.id}" hidden>${escapeHTML(item.content)}<br><br><strong>Source:</strong> ${escapeHTML(item.source)}</div><button class="text-link" data-resource="${item.id}">Read resource →</button></article>`).join("") : `<div class="empty-state">No matching resources found.</div>`}</div>
      <div class="notice" style="margin-top:18px">Organisation control: only authorised facilitators or administrators should add, edit or remove repository content in a production version. This demonstration uses a fixed sample repository.</div>`;
  }

  function followup() {
    const items = FollowupModule.getAll();
    const approved = RequestModule.getMentorRequests();

    return `${banner()}${heading("CLOSE THE LOOP","Mentoring Follow-up","Record a simple outcome and next step without storing sensitive personal details.")}
      <div class="notice"><strong>Information control:</strong> Simulated mentors can record outcomes after mentoring. Facilitators can review the records. The organisation retains control over access and retention in a real implementation.</div>
      ${role() !== "mentor" && role() !== "facilitator" ? `<div class="notice">Switch to the Mentor role to add a mentoring outcome. The Facilitator role can review existing updates.</div>` : ""}
      ${role() === "mentor" ? `<div class="card form-card"><h3>Add a mentoring follow-up</h3><form id="followupForm">
        <div class="form-group"><label for="followRequest">Approved request</label><select id="followRequest" required><option value="">Select an approved request</option>${approved.map(r=>`<option value="${escapeHTML(r.id)}">${escapeHTML(r.topic)} (${escapeHTML(r.id)})</option>`).join("")}</select></div>
        <div class="form-group"><label for="followOutcome">Outcome</label><textarea id="followOutcome" maxlength="300" required placeholder="e.g. Discussed CV structure and identified areas to improve."></textarea></div>
        <div class="form-group"><label for="followNext">Next step</label><input id="followNext" maxlength="200" required placeholder="e.g. Update CV and review the revised version."></div>
        <button class="btn btn-primary" type="submit">Save follow-up</button>
      </form></div>` : ""}
      <div class="section-heading" style="margin-top:22px"><div><div class="section-kicker">RECORDED UPDATES</div><h2>Follow-up history</h2></div></div>
      <div class="record-list">${items.length ? items.map(item=>`<article class="record"><div class="record-top"><span class="tag">${escapeHTML(item.requestId)}</span><span class="status status-approved">Recorded</span></div><h3>Outcome</h3><p>${escapeHTML(item.outcome)}</p><h3 style="margin-top:12px">Next step</h3><p>${escapeHTML(item.nextStep)}</p><div class="record-meta">${escapeHTML(item.date)} · Added by ${escapeHTML(item.addedBy)}</div></article>`).join("") : `<div class="empty-state">No follow-up updates recorded yet.</div>`}</div>`;
  }

  function about() {
    return `${banner()}${heading("OUR COMMITMENT","About & Safety","A support network designed around trust, safeguarding and useful guidance.")}
      <div class="about-list">
        <article class="about-item"><i data-lucide="shield-check"></i><h3>Moderated sharing</h3><p>Every help request starts as Awaiting Review. A facilitator makes an explicit approval decision before a mentor can see it.</p></article>
        <article class="about-item"><i data-lucide="lock"></i><h3>Data minimisation</h3><p>Requests collect only a title, support category and short description. Avoid sensitive personal details.</p></article>
        <article class="about-item"><i data-lucide="book-open"></i><h3>Trusted resources</h3><p>Sample guides and previous responses remain available as a small repository rather than relying on a one-off chat.</p></article>
        <article class="about-item"><i data-lucide="clipboard-check"></i><h3>Useful follow-up</h3><p>Mentoring records capture outcomes and next steps, not private personal histories.</p></article>
      </div>
      <div class="card" style="margin-top:17px"><h3>Prototype limitations</h3><p>This is a local demonstration using fictional data and browser LocalStorage. Role switching is for demonstration only, not secure authentication. It does not contact real mentors, send messages or provide production-grade access controls. A real deployment requires secure accounts, server-side authorisation, safeguarding policies and an organisation-approved data retention process.</p></div>`;
  }

  function render() {
    updateHeader();
    const pages = {
      overview, digest, requests, review, mentor, resources, followup, about
    };
    pageContainer.innerHTML = pages[currentPage]();
    if (window.lucide) lucide.createIcons();
  }

  function bindEvents() {
    document.addEventListener("click", event => {
      const nav = event.target.closest("[data-page]");
      if (nav) {
        navigate(nav.dataset.page);
        return;
      }

      const go = event.target.closest("[data-go]");
      if (go) {
        navigate(go.dataset.go);
        return;
      }

      const approve = event.target.closest("[data-approve]");
      if (approve) {
        const note = prompt("Optional facilitator review note:", "Suitable for sharing with a mentor.");
        if (note === null) return;
        try {
          RequestModule.decide(approve.dataset.approve, "Approved", note);
          toast("Request approved and shared with mentors.");
          render();
        } catch (error) { toast(error.message); }
        return;
      }

      const reject = event.target.closest("[data-reject]");
      if (reject) {
        const note = prompt("Reason for not sharing (avoid sensitive details):", "Not suitable for mentor sharing at this stage.");
        if (note === null) return;
        try {
          RequestModule.decide(reject.dataset.reject, "Not Shared", note);
          toast("Request marked Not Shared.");
          render();
        } catch (error) { toast(error.message); }
        return;
      }

      const resource = event.target.closest("[data-resource]");
      if (resource) {
        const content = $("#resource-" + resource.dataset.resource);
        content.hidden = !content.hidden;
        resource.textContent = content.hidden ? "Read resource →" : "Close resource ↑";
      }
    });

    $("#roleSelect").addEventListener("change", () => {
      navigate(currentPage);
      toast("Demonstration role changed.");
    });

    $("#menuToggle").addEventListener("click", () => {
      $(".sidebar").classList.toggle("open");
      $("#mobileOverlay").classList.toggle("show");
    });

    $("#mobileOverlay").addEventListener("click", () => {
      $(".sidebar").classList.remove("open");
      $("#mobileOverlay").classList.remove("show");
    });

    pageContainer.addEventListener("submit", event => {
      event.preventDefault();

      if (event.target.id === "requestForm") {
        const data = new FormData(event.target);
        const topic = String(data.get("topic") || "").trim();
        const category = String(data.get("category") || "").trim();
        const description = String(data.get("description") || "").trim();

        if (!topic || !category || !description) {
          toast("Please complete all fields.");
          return;
        }

        RequestModule.submit({ topic, category, description });
        toast("Request submitted for facilitator review.");
        render();
      }

      if (event.target.id === "followupForm") {
        const requestId = $("#followRequest").value;
        const outcome = $("#followOutcome").value.trim();
        const nextStep = $("#followNext").value.trim();

        if (!requestId || !outcome || !nextStep) {
          toast("Please complete all follow-up fields.");
          return;
        }

        if (!RequestModule.getMentorRequests().some(r => r.id === requestId)) {
          toast("Only approved requests can receive follow-ups.");
          return;
        }

        FollowupModule.add({
          requestId, outcome, nextStep,
          addedBy: "Simulated Mentor"
        });

        toast("Follow-up successfully recorded.");
        render();
      }
    });

    pageContainer.addEventListener("input", event => {
      if (event.target.id === "resourceSearch") {
        resourceQuery = event.target.value;
        const position = event.target.selectionStart;
        const value = event.target.value;
        const category = resourceCategory;
        pageContainer.innerHTML = resources();
        const input = $("#resourceSearch");
        input.focus();
        input.setSelectionRange(position, position);
        $("#resourceCategory").value = category;
        if (window.lucide) lucide.createIcons();
      }
    });

    pageContainer.addEventListener("change", event => {
      if (event.target.id === "resourceCategory") {
        resourceCategory = event.target.value;
        render();
      }
    });
  }

  function init() {
    RequestModule.seed();
    ResourceModule.seed();
    bindEvents();
    render();
  }

  return { init, navigate };
})();

document.addEventListener("DOMContentLoaded", App.init);
