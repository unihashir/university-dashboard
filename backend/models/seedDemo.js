const bcrypt = require("bcryptjs");
const { randomUUID } = require("crypto");
const store = require("./userStore");

const DEMO = {
  fullName: "Hassan Malik",
  email: "student@ivu.edu.pk",
  studentId: "CS-22001",
  semester: "7",
  password: "ivu2026",
};

async function seedDemoUser() {
  const existing = store.findByEmail(DEMO.email);
  const passwordHash = await bcrypt.hash(DEMO.password, 10);
  const users = store.readUsers().filter(
    (user) => user.email !== DEMO.email && user.studentId !== DEMO.studentId
  );

  users.push({
    id: existing?.id || randomUUID(),
    fullName: DEMO.fullName,
    email: DEMO.email,
    studentId: DEMO.studentId,
    semester: DEMO.semester,
    passwordHash,
    createdAt: existing?.createdAt || new Date().toISOString(),
  });

  store.writeUsers(users);
  return DEMO;
}

module.exports = { seedDemoUser, DEMO };
