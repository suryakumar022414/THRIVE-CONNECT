
const FollowupModule = (() => {
  const KEY = "tc_followups";

  function getAll() {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  }

  function save(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
  }

  function add(data) {
    const items = getAll();

    const record = {
      id: "FU-" + Date.now(),
      requestId: data.requestId,
      outcome: data.outcome.trim(),
      nextStep: data.nextStep.trim(),
      date: new Date().toISOString().slice(0, 10),
      addedBy: data.addedBy
    };

    items.unshift(record);
    save(items);
    return record;
  }

  function getByRequest(requestId) {
    return getAll().filter(item => item.requestId === requestId);
  }

  return { getAll, add, getByRequest };
})();
