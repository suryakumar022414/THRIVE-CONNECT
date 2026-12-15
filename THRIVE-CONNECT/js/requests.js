
const RequestModule = (() => {
  const KEY = "tc_requests";

  function getAll() {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  }

  function save(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
  }

  function seed() {
    if (localStorage.getItem(KEY) !== null) return;

    save([
      {
        id: "REQ-1001",
        topic: "CV Review",
        category: "Career Advice",
        description: "I would like guidance on improving my CV for an entry-level internship.",
        status: "Approved",
        createdAt: "2026-12-10",
        decisionNote: "Suitable for sharing with a career mentor."
      },
      {
        id: "REQ-1002",
        topic: "Python Learning Roadmap",
        category: "Skills Guidance",
        description: "I need a beginner-friendly roadmap to improve my Python programming skills.",
        status: "Awaiting Review",
        createdAt: "2026-12-12",
        decisionNote: ""
      }
    ]);
  }

  function submit(data) {
    const items = getAll();

    const request = {
      id: "REQ-" + Date.now(),
      topic: data.topic.trim(),
      category: data.category,
      description: data.description.trim(),
      status: "Awaiting Review",
      createdAt: new Date().toISOString().slice(0, 10),
      decisionNote: ""
    };

    items.unshift(request);
    save(items);
    return request;
  }

  function decide(id, decision, note = "") {
    if (!["Approved", "Not Shared"].includes(decision)) {
      throw new Error("Invalid review decision.");
    }

    const items = getAll();
    const request = items.find(item => item.id === id);

    if (!request) throw new Error("Request not found.");

    if (request.status !== "Awaiting Review") {
      throw new Error("This request has already been reviewed.");
    }

    request.status = decision;
    request.decisionNote = note.trim();
    save(items);
    return request;
  }

  function getMentorRequests() {
    return getAll().filter(item => item.status === "Approved");
  }

  return { getAll, seed, submit, decide, getMentorRequests };
})();
