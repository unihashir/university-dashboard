const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");
const dataFile = path.join(dataDir, "users.json");

function ensureStore() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, "[]", "utf8");
  }
}

function readUsers() {
  ensureStore();
  const raw = fs.readFileSync(dataFile, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  ensureStore();
  fs.writeFileSync(dataFile, JSON.stringify(users, null, 2), "utf8");
}

function findByEmail(email) {
  const needle = String(email || "").trim().toLowerCase();
  return readUsers().find((user) => user.email === needle) || null;
}

function findByStudentId(studentId) {
  const needle = String(studentId || "").trim().toLowerCase();
  return (
    readUsers().find(
      (user) => String(user.studentId).trim().toLowerCase() === needle
    ) || null
  );
}

function findById(id) {
  return readUsers().find((user) => user.id === id) || null;
}

function createUser(user) {
  const users = readUsers();
  users.push(user);
  writeUsers(users);
  return user;
}

module.exports = {
  readUsers,
  writeUsers,
  findByEmail,
  findByStudentId,
  findById,
  createUser,
};
