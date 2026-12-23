const seed = [
  ['Login button does nothing on Safari', 'high', 'open', 'Ayesha', 1],
  ['App crashes when uploading a large file', 'critical', 'in-progress', 'Bilal', 1],
  ['Typo on the registration page', 'low', 'resolved', 'Hamza', 1],
  ['Password reset email is not sent', 'high', 'open', '', 1],
  ['Dashboard chart overlaps on mobile', 'medium', 'open', 'Sara', 2],
  ['Search ignores capital letters wrongly', 'medium', 'in-progress', 'Ali', 2],
];

/** In-memory data store. Data resets when the server restarts. */
export function createStore() {
  let bugs = seed.map(([title, severity, status, assignee, sprint], i) => ({
    id: String(i + 1),
    title,
    description: '',
    severity,
    status,
    assignee,
    sprint,
    createdAt: new Date().toISOString(),
  }));
  let nextId = bugs.length + 1;

  return {
    list: () => bugs,
    get: (id) => bugs.find((bug) => bug.id === id),
    create(data) {
      const bug = { ...data, id: String(nextId++), createdAt: new Date().toISOString() };
      bugs.push(bug);
      return bug;
    },
    update(id, changes) {
      const bug = this.get(id);
      return bug && Object.assign(bug, changes);
    },
    remove(id) {
      const before = bugs.length;
      bugs = bugs.filter((bug) => bug.id !== id);
      return bugs.length < before;
    },
  };
}
