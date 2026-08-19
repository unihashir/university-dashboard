export const university = {
  name: "Indus Valley University",
  shortName: "IVU",
  motto: "Ilm · Izzat · Khidmat",
  established: 1987,
  city: "Rawalpindi",
  address: "42-A College Road, Satellite Town, Rawalpindi 46300",
  phone: "+92 51 457 2200",
  registrar: "registrar@ivu.edu.pk",
  admissions: "admissions@ivu.edu.pk",
  portal: "portal@ivu.edu.pk",
  hours: "Monday–Friday, 8:30 a.m. – 4:30 p.m.",
  vc: "Prof. Dr. Khalid Mehmood Ansari",
  students: "12,400",
  faculty: "680",
  programmes: "74",
};

export const announcements = [
  {
    id: "a1",
    category: "Examinations",
    title: "Mid-term seating plan posted for Blocks A and C",
    date: "18 August 2026",
    excerpt:
      "Roll-number lists for the Autumn mid-terms are now on the notice boards outside A-101 and on the examinations page. Check your room before Thursday; a handful of CS sections were moved out of the old science hall.",
    urgent: true,
  },
  {
    id: "a2",
    category: "Registry",
    title: "Course add/drop closes 25 August",
    date: "15 August 2026",
    excerpt:
      "The registry will not process paper forms after 4 p.m. on the 25th. If a section is full, speak to your chair before then — late petitions are only taken for medical cases.",
    urgent: true,
  },
  {
    id: "a3",
    category: "Schedule",
    title: "Thursday labs shifted after the water-main break",
    date: "14 August 2026",
    excerpt:
      "Computer Networks Lab (CS-403L) moves to Lab 6 this week only. Software Engineering studio stays in Lab 3. Custodial staff expect Block B ground floor to reopen Monday.",
    urgent: false,
  },
  {
    id: "a4",
    category: "Campus",
    title: "Convocation 2026: gown measurements this fortnight",
    date: "12 August 2026",
    excerpt:
      "Graduands from Spring 2026 should report to the gymnasium annex between 10 a.m. and 2 p.m. Bring your clearance slip. The ceremony itself is on 7 November in the Jinnah Auditorium.",
    urgent: false,
  },
  {
    id: "a5",
    category: "Library",
    title: "Short loan period during mid-terms",
    date: "11 August 2026",
    excerpt:
      "Reserve texts drop to a 24-hour loan from 20 August to 5 September. Overnight fines remain Rs. 50. The reading room will stay open until 10 p.m. on weeknights.",
    urgent: false,
  },
  {
    id: "a6",
    category: "Public lecture",
    title: "Dr. Rabia Naseer on river-basin computing",
    date: "8 August 2026",
    excerpt:
      "The Faculty of Computing hosts a Thursday talk at 3 p.m. in C-012. Open to all students. Tea afterwards in the staff common room — there is usually cake if you arrive before the engineers do.",
    urgent: false,
  },
];

export const courses = [
  {
    code: "CS-401",
    title: "Compiler Construction",
    credits: 3,
    instructor: "Dr. Ayesha Rahman",
    semester: 7,
    attendance: 91,
  },
  {
    code: "CS-403",
    title: "Computer Networks",
    credits: 3,
    instructor: "Prof. Imran Qureshi",
    semester: 7,
    attendance: 86,
  },
  {
    code: "CS-405",
    title: "Software Engineering",
    credits: 3,
    instructor: "Dr. Hamza Farooq",
    semester: 7,
    attendance: 94,
  },
  {
    code: "CS-407",
    title: "Artificial Intelligence",
    credits: 3,
    instructor: "Dr. Farhan Malik",
    semester: 7,
    attendance: 88,
  },
  {
    code: "MATH-310",
    title: "Numerical Analysis",
    credits: 3,
    instructor: "Dr. Sana Khalid",
    semester: 7,
    attendance: 82,
  },
  {
    code: "HUM-220",
    title: "Pakistan Studies",
    credits: 2,
    instructor: "Ms. Nadia Javed",
    semester: 7,
    attendance: 97,
  },
];

export const weeklySchedule = [
  {
    day: "Monday",
    slots: [
      {
        course: "Compiler Construction",
        code: "CS-401",
        teacher: "Dr. Ayesha Rahman",
        time: "08:30 – 10:00",
        room: "A-204",
      },
      {
        course: "Computer Networks",
        code: "CS-403",
        teacher: "Prof. Imran Qureshi",
        time: "10:15 – 11:45",
        room: "B-118",
      },
      {
        course: "Numerical Analysis",
        code: "MATH-310",
        teacher: "Dr. Sana Khalid",
        time: "12:30 – 14:00",
        room: "C-012",
      },
    ],
  },
  {
    day: "Tuesday",
    slots: [
      {
        course: "Software Engineering",
        code: "CS-405",
        teacher: "Dr. Hamza Farooq",
        time: "09:00 – 10:30",
        room: "Lab 3",
      },
      {
        course: "Pakistan Studies",
        code: "HUM-220",
        teacher: "Ms. Nadia Javed",
        time: "11:00 – 12:30",
        room: "Auditorium",
      },
      {
        course: "Artificial Intelligence",
        code: "CS-407",
        teacher: "Dr. Farhan Malik",
        time: "14:00 – 15:30",
        room: "A-310",
      },
    ],
  },
  {
    day: "Wednesday",
    slots: [
      {
        course: "Compiler Construction",
        code: "CS-401",
        teacher: "Dr. Ayesha Rahman",
        time: "08:30 – 10:00",
        room: "A-204",
      },
      {
        course: "Computer Networks Lab",
        code: "CS-403L",
        teacher: "Mr. Danish Iqbal",
        time: "10:15 – 13:15",
        room: "Lab 6",
      },
    ],
  },
  {
    day: "Thursday",
    slots: [
      {
        course: "Software Engineering Studio",
        code: "CS-405L",
        teacher: "Dr. Hamza Farooq",
        time: "09:00 – 12:00",
        room: "Lab 3",
      },
      {
        course: "Numerical Analysis",
        code: "MATH-310",
        teacher: "Dr. Sana Khalid",
        time: "13:00 – 14:30",
        room: "C-012",
      },
    ],
  },
  {
    day: "Friday",
    slots: [
      {
        course: "Artificial Intelligence",
        code: "CS-407",
        teacher: "Dr. Farhan Malik",
        time: "08:30 – 10:00",
        room: "A-310",
      },
      {
        course: "Computer Networks",
        code: "CS-403",
        teacher: "Prof. Imran Qureshi",
        time: "10:30 – 12:00",
        room: "B-118",
      },
    ],
  },
];

export const timetableSlots = [
  "08:30",
  "10:00",
  "11:30",
  "13:00",
  "14:30",
];

export const timetable = {
  Monday: {
    "08:30": { code: "CS-401", title: "Compiler Construction", room: "A-204" },
    "10:00": { code: "CS-403", title: "Computer Networks", room: "B-118" },
    "13:00": { code: "MATH-310", title: "Numerical Analysis", room: "C-012" },
  },
  Tuesday: {
    "08:30": { code: "CS-405", title: "Software Engineering", room: "Lab 3" },
    "11:30": { code: "HUM-220", title: "Pakistan Studies", room: "Aud." },
    "14:30": { code: "CS-407", title: "Artificial Intelligence", room: "A-310" },
  },
  Wednesday: {
    "08:30": { code: "CS-401", title: "Compiler Construction", room: "A-204" },
    "10:00": { code: "CS-403L", title: "Networks Lab", room: "Lab 6" },
  },
  Thursday: {
    "08:30": { code: "CS-405L", title: "SE Studio", room: "Lab 3" },
    "13:00": { code: "MATH-310", title: "Numerical Analysis", room: "C-012" },
  },
  Friday: {
    "08:30": { code: "CS-407", title: "Artificial Intelligence", room: "A-310" },
    "10:00": { code: "CS-403", title: "Computer Networks", room: "B-118" },
  },
};

export const faculties = [
  {
    name: "Faculty of Computing",
    dean: "Prof. Dr. Lubna Saeed",
    note: "Computer Science, Software Engineering, Artificial Intelligence, and Information Systems. The old science block still houses the first-year labs.",
  },
  {
    name: "Faculty of Engineering",
    dean: "Prof. Dr. Tariq Jameel",
    note: "Civil, Electrical and Mechanical. The workshops sit behind the clock tower, which is why first-years learn the campus by the sound of the lathes.",
  },
  {
    name: "Faculty of Management Sciences",
    dean: "Dr. Hina Qazi",
    note: "BBA, MBA and Accounting & Finance. Classes share the west wing with the careers office.",
  },
  {
    name: "Faculty of Humanities & Social Sciences",
    dean: "Prof. Samina Bukhari",
    note: "English, Psychology, Media Studies and Pakistan Studies. The department still keeps a wall of student newspapers from 1994 onwards.",
  },
  {
    name: "Faculty of Life Sciences",
    dean: "Prof. Dr. Omar Sheikh",
    note: "Biotechnology, Microbiology and Environmental Science. Greenhouse access is by card after 6 p.m.",
  },
  {
    name: "Faculty of Law",
    dean: "Justice (R) Iftikhar Ahmad",
    note: "LLB (5-year) and LLM. Moot court sits on Saturday mornings in the old senate chamber.",
  },
];

export const gradePoints = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  D: 1.0,
  F: 0.0,
};
