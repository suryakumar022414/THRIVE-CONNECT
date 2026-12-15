
const ResourceModule = (() => {
  const KEY = "tc_resources";

  const defaults = [
    {
      id: 1,
      title: "How to Build a Strong CV",
      category: "Career",
      type: "Practical Guide",
      description: "A beginner-friendly guide to presenting your education, skills and projects.",
      content: "1. Start with clear contact information. 2. Add a short professional summary. 3. List your education. 4. Highlight technical and soft skills. 5. Include projects and achievements. 6. Keep formatting consistent. 7. Proofread before applying.",
      source: "Simulated organisation resource"
    },
    {
      id: 2,
      title: "Beginner Python Roadmap",
      category: "Skills",
      type: "Learning Guide",
      description: "A simple learning path for someone starting programming.",
      content: "Start with variables, data types and operators. Learn conditions and loops. Practise functions and lists. Explore dictionaries and file handling. Build small projects such as a calculator or quiz. Review your code regularly.",
      source: "Simulated learning resource"
    },
    {
      id: 3,
      title: "Preparing for an Interview",
      category: "Career",
      type: "Practical Guide",
      description: "Simple ways to prepare and communicate confidently.",
      content: "Research the organisation. Understand the role. Practise introducing yourself. Prepare examples of your projects. Listen carefully to questions. Ask relevant questions at the end. Reflect on the experience afterwards.",
      source: "Simulated organisation resource"
    },
    {
      id: 4,
      title: "How to Find a Mentor",
      category: "Mentoring",
      type: "FAQ",
      description: "Understand how to request and receive mentoring support.",
      content: "Submit one specific request through the support page. A facilitator reviews it. Only approved requests are shared with an appropriate mentor. Mentoring outcomes can be recorded as simple next steps.",
      source: "Simulated FAQ"
    },
    {
      id: 5,
      title: "Building Communication Skills",
      category: "Skills",
      type: "Practical Guide",
      description: "Small habits that help improve communication.",
      content: "Practise speaking regularly. Listen without interrupting. Organise your thoughts before speaking. Ask clear questions. Seek constructive feedback. Reflect on one improvement after every conversation.",
      source: "Simulated learning resource"
    },
    {
      id: 6,
      title: "Alumni Advice: Starting Small",
      category: "Mentoring",
      type: "Previous Mentoring Response",
      description: "A fictional mentoring response about taking the first step.",
      content: "You do not need to know your entire career path immediately. Choose one useful skill, practise it consistently and build a small project. Ask for feedback and improve gradually.",
      source: "Simulated alumni response"
    }
  ];

  function getAll() {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : defaults;
  }

  function seed() {
    if (!localStorage.getItem(KEY)) {
      localStorage.setItem(KEY, JSON.stringify(defaults));
    }
  }

  function search(query = "", category = "All") {
    return getAll().filter(item => {
      const matchesCategory = category === "All" || item.category === category;
      const text = `${item.title} ${item.description} ${item.content} ${item.type}`.toLowerCase();
      return matchesCategory && text.includes(query.toLowerCase());
    });
  }

  return { getAll, seed, search };
})();
