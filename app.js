const app = document.querySelector('#app');
const modalRoot = document.querySelector('#modal-root');
const toast = document.querySelector('#toast');

const icons = {
  home: '<path d="M3 11.5 12 4l9 7.5V21h-6v-6H9v6H3Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13Z"/><path d="M8 7h8M8 11h7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  mapPin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  arrowLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.7-1.7"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.7 2.2c-.8.43-1.2.8-1.2 1.8M12 17h.01"/>',
  settings: '<path d="M4 6h16M7 12h10M10 18h4"/><circle cx="8" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="12" cy="18" r="2"/>',
  file: '<path d="M6 2h9l5 5v15H6Z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.97.7 2.9a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.93.33 1.9.57 2.9.7A2 2 0 0 1 22 16.92Z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="m3 3 18 18M10.6 10.6A2 2 0 0 0 13.4 13.4M9.9 4.24A9 9 0 0 1 12 4c6.5 0 10 8 10 8a18 18 0 0 1-2.1 3.2M6.6 6.6C3.7 8.5 2 12 2 12s3.5 8 10 8a9 9 0 0 0 4.2-1"/>',
  headset: '<path d="M4 15v-3a8 8 0 0 1 16 0v3M18 19c0 1-1 2-2 2h-3"/><rect x="3" y="14" width="4" height="6" rx="2"/><rect x="17" y="14" width="4" height="6" rx="2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M8 15h8"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
  filter: '<path d="M3 4h18l-7 8v6l-4 2v-8Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.8 1.2 6.9-6.2-3.3L5.8 21 7 14.1 2 9.3l6.9-1Z"/>',
  clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h4"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  logOut: '<path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
  grip: '<path d="M8 6h.01M8 12h.01M8 18h.01M16 6h.01M16 12h.01M16 18h.01"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h2.5A7.5 7.5 0 0 0 22 5.5C19.4 3.2 16 2 12 2Z"/>',
  refresh: '<path d="M20 7h-5V2M4 17h5v5"/><path d="M6.1 8A8 8 0 0 1 20 7M17.9 16A8 8 0 0 1 4 17"/>',
  camera: '<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M8 6l2-3h4l2 3"/><circle cx="12" cy="13.5" r="4"/>',
  message: '<path d="M20 11.5a8 8 0 0 1-8 8c-1.6 0-3.1-.5-4.4-1.3L3 20l1.7-4.5A8 8 0 1 1 20 11.5Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
  photo: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="2"/><path d="m3 17 5-5 4 4 4-6 5 7"/>',
  music: '<path d="M9 18V5l12-2v13M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4Z"/>',
};

const state = {
  role: null,
  screen: 'login',
  pendingNotification: false,
  history: [],
  passwordVisible: false,
  queueMode: 'slots',
  selectedTime: '15:40',
  sequentialJoined: false,
  priorityJoined: false,
  selectedGrade: 5,
  selectedPoints: 78,
  selectedStudentIndex: 0,
  selectedSessionId: 1,
  editingSessionId: null,
  selectedQueueRecord: 'slots',
  exportOpen: false,
  gradesSent: false,
  recommendationsApplied: false,
  selectedLab: 'lr4',
  theme: localStorage.getItem('mai-lab-theme') || 'white',
  queueDraft: {
    subject: 'ТПП',
    work: 'ЛР №6',
    group: 'М8О-401Б-23',
    date: '2026-12-20',
    startTime: '14:30',
    endTime: '16:40',
    publicationMode: 'now',
    publishAt: '2026-12-20T12:00',
    registrationClose: '2026-12-20T14:20',
    slotDuration: 10,
    assessmentType: 'grade',
    criteria: ['Код компилируется', 'Требования выполнены', 'Ответы на вопросы'],
    format: 'offline',
    room: '305',
    meetingLink: 'https://telemost.yandex.ru/mai-lab',
  },
  priorityCriteria: [
    { id: 'debts', label: 'Несданные работы', enabled: true, value: 40 },
    { id: 'submitted', label: 'Количество сданных лабораторных', enabled: true, value: 30 },
    { id: 'average', label: 'Средний балл', enabled: true, value: 20 },
    { id: 'alphabet', label: 'По алфавиту', enabled: true, value: 10 },
  ],
  sessionFilters: { period: 'all', subject: 'all', group: 'all', sort: 'date-desc' },
  studentQueueFilters: { period: 'upcoming', subject: 'all', time: 'all' },
  queue: [
    { name: 'Иванов Иван', status: 'Сдал', processed: true, previousGrades: [['ЛР №4', '5', '12 дек.'], ['ЛР №5', '4', '16 дек.']] },
    { name: 'Борисов Фёдор', status: 'Не сдал', processed: false, previousGrades: [['ЛР №4', '4', '12 дек.'], ['ЛР №5', '4', '16 дек.']] },
    { name: 'Смирнова Анна', status: 'Не сдал', processed: false, previousGrades: [['ЛР №4', '3', '12 дек.'], ['ЛР №5', '4', '16 дек.']] },
    { name: 'Кузнецов Максим', status: 'Не явился', processed: true, previousGrades: [['ЛР №4', '5', '12 дек.'], ['ЛР №5', '5', '16 дек.']] },
  ],
};

const workSuggestions = ['ЛР №1', 'ЛР №2', 'ЛР №3', 'Курсовой проект', 'РГР', 'Сдача'];

const previousPrioritySettings = {
  'М8О-401Б-23|ТПП': { debts: 35, submitted: 40, average: 15, alphabet: 10 },
  'М8О-402Б-23|Численные методы': { debts: 45, submitted: 30, average: 20, alphabet: 5 },
  'М8О-403Б-23|Информационный поиск': { debts: 30, submitted: 45, average: 15, alphabet: 10 },
};

const subjectData = [
  { short: 'ТПП', title: 'Технологии параллельного программирования', done: 4, total: 6, teacher: 'Морозов Александр Юрьевич' },
  { short: 'ЧМ', title: 'Численные методы', done: 7, total: 8 },
  { short: 'ИП', title: 'Информационный поиск', done: 12, total: 15, teacher: 'Кухтичев Антон Алексеевич' },
  { short: 'ЦИД', title: 'Цифровое искусство и дизайн', done: 4, total: 5 },
  { short: 'НЭ', title: 'Нейроэкономика', done: 3, total: 4 },
  { short: 'ОП', title: 'Оптимизация и принятие решений', done: 5, total: 7 },
];

const studentLabResults = {
  lr4: {
    title: 'ЛР №4: матричные операции CUDA',
    grade: '5',
    gradeLabel: 'Отлично',
    teacher: 'Морозов Александр Юрьевич',
    teacherRole: 'Преподаватель ТПП',
    checkedAt: '12 декабря 2026, 15:40',
    files: 'lab4.cu · отчёт.pdf',
    comment: 'Работа выполнена полностью. Корректно организована память CUDA, результаты CPU и GPU совпадают. На защите ответы уверенные.',
    criteria: [
      ['Код компилируется', true],
      ['Требования выполнены', true],
      ['Ответы на вопросы', true],
    ],
  },
  lr5: {
    title: 'ЛР №5: трассировка лучей',
    grade: '4',
    gradeLabel: 'Хорошо',
    teacher: 'Морозов Александр Юрьевич',
    teacherRole: 'Преподаватель ТПП',
    checkedAt: '16 декабря 2026, 14:55',
    files: 'lab5.cu · отчёт.pdf',
    comment: 'Основная часть реализована верно. Следует точнее объяснить обработку отражённых лучей и добавить проверку ошибок CUDA после запуска ядра.',
    criteria: [
      ['Код компилируется', true],
      ['Требования выполнены', true],
      ['Ответы на вопросы', false],
    ],
  },
};

const queueParticipants = [
  { name: 'Борисов Фёдор', time: '14:30' },
  { name: 'Смирнова Анна', time: '14:40' },
  { name: 'Кузнецов Максим', time: '14:50' },
  { name: 'Попова Мария', time: '15:00' },
  { name: 'Соколов Артём', time: '15:10' },
  { name: 'Лебедева Екатерина', time: '15:20' },
  { name: 'Козлов Дмитрий', time: '15:30' },
];

const allTimeSlots = ['14:30', '14:40', '14:50', '15:00', '15:10', '15:20', '15:30', '15:40', '15:50', '16:00', '16:10', '16:20', '16:30'];

const priorityQueueStudents = [
  { name: 'Павлов Михаил', labs: '7 из 8', average: '4,8', score: 91 },
  { name: 'Волков Никита', labs: '7 из 8', average: '4,5', score: 86 },
  { name: 'Соколов Артём', labs: '6 из 8', average: '4,7', score: 81 },
];

const currentPriorityStudent = { name: 'Иванов Иван', labs: '6 из 8', average: '4,4', score: 76, current: true };

const studentQueueRecords = [
  { id: 'slots', subject: 'ТПП', work: 'ЛР №6', date: 'Сегодня, 14:30–16:40', timeGroup: 'today', place: 'ауд. 305', teacher: 'Морозов Александр Юрьевич', type: 'По временным слотам', period: 'upcoming', status: 'Запись открыта', screen: 'queueDetail', icon: 'clock' },
  { id: 'priority', subject: 'Численные методы', work: 'ЛР №8', date: 'Завтра, 10:00–12:20', timeGroup: 'week', place: 'ауд. 412', teacher: 'Орлова Елена Викторовна', type: 'По приоритету', period: 'upcoming', status: 'Запись открыта', screen: 'priorityQueueExample', icon: 'calculator' },
  { id: 'sequential', subject: 'Информационный поиск', work: 'ЛР №13', date: '22 дек., 16:20', timeGroup: 'week', place: 'онлайн', teacher: 'Кухтичев Антон Алексеевич', type: 'По порядку записи', period: 'upcoming', status: 'Запись открыта', screen: 'sequentialQueue', icon: 'list' },
  { id: 'past1', subject: 'ТПП', work: 'ЛР №5', date: '16 дек., 14:30', timeGroup: 'past', place: 'ауд. 305', teacher: 'Морозов Александр Юрьевич', type: 'По временным слотам', period: 'past', status: 'Завершена', screen: 'queueParticipants', icon: 'check' },
  { id: 'past2', subject: 'Информационный поиск', work: 'ЛР №12', date: '12 дек., 16:20', timeGroup: 'past', place: 'онлайн', teacher: 'Кухтичев Антон Алексеевич', type: 'По порядку записи', period: 'past', status: 'Завершена', screen: 'queueParticipants', icon: 'check' },
];

const groupNames = [
  'Иванов Иван', 'Борисов Фёдор', 'Смирнова Анна', 'Кузнецов Максим', 'Попова Мария', 'Соколов Артём',
  'Лебедева Екатерина', 'Козлов Дмитрий', 'Новикова Софья', 'Морозова Полина', 'Волков Никита', 'Соловьёва Дарья',
  'Васильев Кирилл', 'Зайцева Алина', 'Павлов Михаил', 'Семёнова Елена', 'Голубев Андрей', 'Виноградова Ольга',
  'Богданов Роман', 'Воробьёва Ксения', 'Фёдоров Илья', 'Михайлова Юлия', 'Беляев Тимофей', 'Тарасова Виктория',
];

const teacherSessions = [
  { id: 1, subject: 'ТПП', work: 'ЛР №6', dateLabel: 'Сегодня, 14:30–16:40', timestamp: '2026-12-20T14:30:00', group: 'М8О-401Б-23', room: 'ауд. 305', students: 12, totalStudents: 24, period: 'current', status: 'Идёт сдача', closeAtLabel: 'Сегодня, 14:20', format: 'Очно', queueType: 'По временным слотам', assessmentType: 'grade', criteria: ['Код компилируется', 'Требования выполнены', 'Ответы на вопросы'] },
  { id: 2, subject: 'Численные методы', work: 'ЛР №8', dateLabel: 'Сегодня, 17:10–19:00', timestamp: '2026-12-20T17:10:00', group: 'М8О-402Б-23', room: 'ауд. 412', students: 0, totalStudents: 22, period: 'upcoming', status: 'Предстоит', publishAtLabel: 'Сегодня, 15:00', closeAtLabel: 'Сегодня, 17:00', format: 'Очно', queueType: 'По приоритету', assessmentType: 'points', criteria: ['Правильность решения', 'Точность вычислений', 'Ответы на вопросы'] },
  { id: 3, subject: 'ТПП', work: 'ЛР №7', dateLabel: 'Завтра, 14:30–16:40', timestamp: '2026-12-21T14:30:00', group: 'М8О-401Б-23', room: 'ауд. 305', students: 14, totalStudents: 24, period: 'upcoming', status: 'Запись открыта', closeAtLabel: 'Завтра, 14:20', format: 'Очно', queueType: 'По временным слотам', assessmentType: 'grade', criteria: ['Код компилируется', 'Требования выполнены', 'Ответы на вопросы'] },
  { id: 4, subject: 'Информационный поиск', work: 'ЛР №13', dateLabel: '22 дек., 10:00–12:00', timestamp: '2026-12-22T10:00:00', group: 'М8О-401Б-23', room: 'онлайн', students: 9, totalStudents: 24, period: 'upcoming', status: 'Запись открыта', closeAtLabel: '22 дек., 09:50', format: 'Онлайн', queueType: 'По порядку', assessmentType: 'passfail', criteria: ['Поиск работает', 'Сниппеты построены', 'Тесты пройдены'] },
  { id: 5, subject: 'Численные методы', work: 'ЛР №7', dateLabel: '18 дек., 12:20–14:00', timestamp: '2026-12-18T12:20:00', group: 'М8О-402Б-23', room: 'ауд. 412', students: 11, totalStudents: 22, period: 'past', status: 'Завершена', closeAtLabel: '18 дек., 12:10', format: 'Очно', queueType: 'По приоритету', assessmentType: 'grade', criteria: ['Решение верно', 'Графики построены'] },
  { id: 6, subject: 'ТПП', work: 'ЛР №5', dateLabel: '16 дек., 14:30–16:10', timestamp: '2026-12-16T14:30:00', group: 'М8О-401Б-23', room: 'ауд. 305', students: 16, totalStudents: 24, period: 'past', status: 'Завершена', closeAtLabel: '16 дек., 14:20', format: 'Очно', queueType: 'По временным слотам', assessmentType: 'grade', criteria: ['Код компилируется', 'Требования выполнены'] },
  { id: 7, subject: 'Информационный поиск', work: 'ЛР №12', dateLabel: '12 дек., 16:20–18:00', timestamp: '2026-12-12T16:20:00', group: 'М8О-403Б-23', room: 'онлайн', students: 13, totalStudents: 21, period: 'past', status: 'Завершена', closeAtLabel: '12 дек., 16:10', format: 'Онлайн', queueType: 'По порядку', assessmentType: 'credit', criteria: ['Корпус обработан', 'Поиск работает'] },
];

const gradeSeeds = [
  [5, 4, 5], [4, 4, 5], [3, 4, 4], [5, 5, 5], [4, 5, 4], [3, 3, 4],
  [5, 4, 4], [4, 5, 5], [3, 4, 3], [5, 5, 4], [4, 4, 4], [5, 4, 5],
];

const groupGrades = groupNames.map((name, index) => {
  const labs = gradeSeeds[index % gradeSeeds.length];
  const average = labs.reduce((sum, grade) => sum + grade, 0) / labs.length;
  const recommended = recommendGrade(average);
  return { name, labs: [...labs], average, recommended, final: index % 7 === 0 ? Math.max(2, recommended - 1) : recommended };
});

function recommendGrade(average) {
  if (average >= 4.5) return 5;
  if (average >= 3.5) return 4;
  if (average >= 2.5) return 3;
  return 2;
}

function assessmentLabel(type) {
  return ({
    grade: 'Оценка',
    passfail: 'Сдал / Не сдал',
    credit: 'Зачёт / Не зачёт',
    points: 'Баллы 0–100',
  })[type] || 'Оценка';
}

function selectedTeacherSession() {
  return teacherSessions.find(session => session.id === Number(state.selectedSessionId)) || teacherSessions[0];
}

function icon(name, className = '') {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.info}</svg>`;
}

function logo() {
  const source = state.theme === 'white' ? 'assets/mai-logo.svg' : 'assets/mai-logo-white.svg';
  return `<img class="mai-logo" src="${source}" alt="Официальный знак МАИ с самолётом" />`;
}

function appHeader({ back = false, title = 'МАИ.Лаб', avatar = '', action = '' } = {}) {
  return `
    <header class="app-header">
      <div class="header-left">
        ${back ? `<button class="icon-button" type="button" data-action="back" aria-label="Назад">${icon('arrowLeft')}</button>` : logo()}
        <span class="header-title">${title}</span>
      </div>
      <div class="header-actions">
        ${action}
        ${avatar ? `<button class="avatar" type="button" data-action="navigate" data-screen="profile" aria-label="Открыть профиль">${avatar}</button>` : ''}
      </div>
    </header>`;
}

function bottomNav(role, active) {
  const items = role === 'teacher'
    ? [
        ['home', 'Главная', 'teacherHome'],
        ['list', 'Очереди', 'teacherQueues'],
        ['chart', 'Оценки', 'groupResults'],
        ['user', 'Профиль', 'profile'],
      ]
    : [
        ['home', 'Главная', 'studentHome'],
        ['layers', 'Предметы', 'subjects'],
        ['users', 'Очереди', 'studentQueues'],
        ['user', 'Профиль', 'profile'],
      ];

  return `
    <nav class="bottom-nav" aria-label="Основная навигация">
      ${items.map(([iconName, label, screen]) => `
        <button class="nav-item ${active === screen ? 'is-active' : ''}" type="button" data-action="navigate" data-screen="${screen}">
          ${icon(iconName)}<span>${label}</span>
        </button>`).join('')}
    </nav>`;
}

function screen(content, nav = '', className = '') {
  return `<section class="screen ${className}"><div class="screen-scroll">${content}</div>${nav}</section>`;
}

// Демонстрация системного домашнего экрана, вне личных кабинетов МАИ.Лаб.
function renderPhoneHome() {
  const tiles = [
    ['calendar', 'Календарь', 'coral'], ['clock', 'Часы', 'graphite'],
    ['photo', 'Фото', 'violet'], ['camera', 'Камера', 'slate'],
    ['mail', 'Почта', 'azure'], ['mapPin', 'Карты', 'mint'],
    ['edit', 'Заметки', 'amber'], ['music', 'Музыка', 'rose'],
    ['book', 'Книги', 'orange'], ['file', 'Файлы', 'cyan'],
    ['calculator', 'Калькулятор', 'graphite'], ['settings', 'Настройки', 'slate'],
    ['headset', 'Аудио', 'rose'], ['users', 'Контакты', 'mint'], ['download', 'Загрузки', 'azure'],
  ];
  const tile = ([glyph, label, tone]) => `<div class="launcher-tile"><span class="launcher-icon launcher-icon--${tone}">${icon(glyph)}</span><span>${label}</span></div>`;
  return `<section class="phone-launcher" aria-label="Домашний экран смартфона">
    <div class="launcher-apps">
      <button class="launcher-tile launcher-open" type="button" data-action="open-launcher-app" aria-label="Открыть МАИ.Лаб">
        <img class="launcher-icon" src="assets/app-icon-192.png" alt="" /><span>МАИ.Лаб</span>
      </button>
      ${tiles.map(tile).join('')}
    </div>
    <div class="launcher-dock" aria-hidden="true">
      ${[['phone', 'Телефон', 'mint'], ['message', 'Сообщения', 'azure'], ['compass', 'Браузер', 'violet'], ['camera', 'Камера', 'slate']].map(([glyph, label, tone]) => `<span class="launcher-icon launcher-icon--${tone}">${icon(glyph)}</span>`).join('')}
    </div>
    <div class="launcher-home-bar" aria-hidden="true"></div>
  </section>`;
}

function renderLogin() {
  return screen(`
    <div class="login-wrap">
      <div class="login-brand"><img class="app-icon" src="assets/app-icon-192.png" width="68" height="68" alt="Иконка МАИ.Лаб" /><strong>МАИ.Лаб</strong></div>
      <h1>Вход в приложение</h1>
      <p class="login-subtitle">Используйте корпоративную почту МАИ</p>
      <form id="login-form">
        <div class="field">
          <label for="email">Почта МАИ</label>
          <div class="input-wrap">
            <input class="input" id="email" name="email" type="email" value="student@mai.education" autocomplete="username" required />
            <span class="field-action" aria-hidden="true">${icon('mail')}</span>
          </div>
        </div>
        <div class="field">
          <label for="password">Пароль</label>
          <div class="input-wrap">
            <input class="input" id="password" name="password" type="${state.passwordVisible ? 'text' : 'password'}" value="demo1234" autocomplete="current-password" required />
            <button class="field-action" type="button" data-action="toggle-password" aria-label="${state.passwordVisible ? 'Скрыть пароль' : 'Показать пароль'}">
              ${icon(state.passwordVisible ? 'eyeOff' : 'eye')}
            </button>
          </div>
        </div>
        <div class="forgot-row"><button class="text-button" type="button" data-action="forgot">Забыли пароль?</button></div>
        <button class="button button--full" type="submit">Войти</button>
      </form>
      <div class="divider">или</div>
      <button class="button button--secondary button--full" type="button" data-action="max-login">
        <img class="max-login-icon" src="assets/max-logo.svg" width="24" height="24" alt="" aria-hidden="true" /> Войти по номеру через MAX
      </button>
      <p class="login-meta">Роль определяется автоматически по учётной записи</p>
      <button class="text-button support-link" type="button" data-action="support">${icon('headset')} Служба поддержки</button>
    </div>`, '', 'screen--login');
}

function renderStudentHome() {
  const today = studentQueueRecords.filter(record => record.period === 'upcoming' && record.timeGroup === 'today');
  return screen(`
    ${appHeader({ avatar: 'ИИ' })}
    <h1 class="page-title">Добрый вечер,<br />Иван</h1>
    <p class="page-subtitle">М8О-401Б-23</p>
    <article class="card card--blue progress-card">
      <div class="progress-top"><strong>Общий прогресс</strong><b>78%</b></div>
      <div class="progress-track"><div class="progress-fill" style="width:78%"></div></div>
    </article>
    <div class="section-heading"><h2>Сегодня</h2><button class="section-link" type="button" data-action="navigate" data-screen="studentQueues">Все записи</button></div>
    <div class="queue-list home-queue-list">
      ${today.map(queueRecordCard).join('')}
    </div>`, bottomNav('student', 'studentHome'));
}

function subjectCard(subject) {
  const progress = Math.round((subject.done / subject.total) * 100);
  return `
    <button class="card subject-card" type="button" data-action="navigate" data-screen="subjectDetail">
      <span class="event-icon">${icon('book')}</span>
      <span class="subject-copy"><strong>${subject.title}</strong><span>${subject.done} из ${subject.total} работ сдано</span>${subject.teacher ? `<span class="subject-teacher">${subject.teacher}</span>` : ''}</span>
      <span class="subject-progress"><span class="progress-track"><span class="progress-fill" style="display:block;width:${progress}%"></span></span></span>
      ${icon('chevronRight', 'chevron')}
    </button>`;
}

function renderSubjects() {
  return screen(`
    ${appHeader({ title: 'Предметы', avatar: 'ИИ' })}
    <h1 class="page-title">Мои предметы</h1>
    <p class="page-subtitle">Прогресс за текущий семестр</p>
    <div class="semester-summary">
      <span>${icon('book')} Всего предметов</span>
      <strong>${subjectData.length}</strong>
    </div>
    <div class="subject-list">${subjectData.map(subject => subjectCard(subject)).join('')}</div>
    <div class="section-heading"><h2>Сводка</h2></div>
    <div class="stats-grid">
      <div class="stat-card">${icon('check')}<strong>23</strong><span>работы сдано</span></div>
      <div class="stat-card">${icon('clock')}<strong>5</strong><span>ожидают сдачи</span></div>
      <div class="stat-card">${icon('star')}<strong>4,6</strong><span>средний балл</span></div>
    </div>`, bottomNav('student', 'subjects'));
}

function renderSubjectDetail() {
  const labs = [
    { id: 'lr4', name: 'ЛР №4', status: 'Сдано · 5', color: 'green', result: true },
    { id: 'lr5', name: 'ЛР №5', status: 'Сдано · 4', color: 'green', result: true },
    { id: 'lr6', name: 'ЛР №6', status: 'Доступно к сдаче', color: 'blue', screen: 'queueDetail' },
    { id: 'course', name: 'Курсовой проект', status: 'В работе', color: 'orange' },
  ];
  return screen(`
    ${appHeader({ back: true })}
    <h1 class="page-title">Технологии параллельного программирования</h1>
    <p class="page-subtitle">4 из 6 работ сдано · Морозов Александр Юрьевич</p>
    <article class="card progress-card">
      <div class="progress-top"><strong>Прогресс по предмету</strong><b>67%</b></div>
      <div class="progress-track"><div class="progress-fill" style="width:67%;background:var(--green)"></div></div>
    </article>
    <div class="section-heading"><h2>Лабораторные работы</h2></div>
    <div class="subject-list">
      ${labs.map(lab => `
        <button class="card subject-card" type="button" data-action="${lab.result ? 'open-lab' : lab.screen ? 'navigate' : 'placeholder'}" ${lab.result ? `data-lab-id="${lab.id}"` : lab.screen ? `data-screen="${lab.screen}"` : ''}>
          <span class="event-icon">${icon(lab.color === 'green' ? 'check' : lab.color === 'orange' ? 'clock' : 'flask')}</span>
          <span class="subject-copy"><strong>${lab.name}</strong><span>${lab.status}</span></span>
          ${icon('chevronRight', 'chevron')}
        </button>`).join('')}
    </div>
    <div style="margin-top:16px"><button class="button button--full" type="button" data-action="navigate" data-screen="queueDetail">Записаться на сдачу</button></div>`);
}

function renderLabResult() {
  const result = studentLabResults[state.selectedLab] || studentLabResults.lr4;
  return screen(`
    ${appHeader({ back: true, title: 'Результат работы' })}
    <h1 class="page-title">${result.title}</h1>
    <p><span class="status-chip status-chip--green">${icon('check')} Проверено</span></p>
    <article class="card grade-hero">
      <div><span>Оценка преподавателя</span><strong>${result.grade}</strong><small>${result.gradeLabel}</small></div>
      <span class="grade-medal">${icon('star')}</span>
    </article>
    <div class="section-heading"><h2>Преподаватель</h2></div>
    <article class="card teacher-card">
      <span class="avatar teacher-avatar">АЮ</span>
      <span class="teacher-copy"><strong>${result.teacher}</strong><span>${result.teacherRole}</span></span>
    </article>
    <div class="section-heading"><h2>Комментарий</h2></div>
    <article class="card feedback-card">
      ${icon('file')}
      <p>${result.comment}</p>
    </article>
    <div class="section-heading"><h2>Критерии проверки</h2></div>
    <div class="criteria-list">
      ${result.criteria.map(([label, passed]) => `<div class="card criteria-row"><span class="criteria-mark ${passed ? 'is-passed' : 'has-note'}">${passed ? icon('check') : icon('info')}</span><strong>${label}</strong><span>${passed ? 'Выполнено' : 'Есть замечание'}</span></div>`).join('')}
    </div>
    <div class="card details-list lab-meta">
      <div class="detail-row">${icon('calendar')}<span><small>Проверено</small><strong>${result.checkedAt}</strong></span></div>
    </div>`);
}

function queueRecordCard(record) {
  return `
    <button class="card queue-card queue-card--student" type="button" data-action="open-student-record" data-record-id="${record.id}">
      <span class="event-icon">${icon(record.icon)}</span>
      <span class="queue-copy"><strong>${record.subject} · ${record.work}</strong><span>${record.date} · ${record.place}</span><span>${record.teacher}</span><span>${record.type}</span></span>
      <span class="status-chip ${record.period === 'past' ? '' : 'status-chip--green'}">${record.status}</span>
    </button>`;
}

function renderPastQueueDetail() {
  const record = studentQueueRecords.find(item => item.id === state.selectedQueueRecord) || studentQueueRecords.find(item => item.period === 'past');
  return screen(`
    ${appHeader({ back: true, title: 'История записи' })}
    <h1 class="page-title">${record.subject} · ${record.work}</h1>
    <p><span class="status-chip">${icon('check')} Завершена</span></p>
    <div class="card details-list">
      <div class="detail-row">${icon('calendar')}<strong>${record.date}</strong></div>
      <div class="detail-row">${icon(record.place === 'онлайн' ? 'link' : 'mapPin')}<strong>${record.place}</strong></div>
      <div class="detail-row">${icon('user')}<strong>${record.teacher}</strong></div>
      <div class="detail-row">${icon('list')}<strong>${record.type}</strong></div>
    </div>
    <article class="card grade-hero" style="margin-top:12px">
      <div><span>Результат сдачи</span><strong>${record.id === 'past1' ? '4' : '5'}</strong><small>Оценка выставлена</small></div>
      <span class="grade-medal">${icon('star')}</span>
    </article>`);
}

function renderStudentQueues() {
  const { period, subject, time } = state.studentQueueFilters;
  const subjects = [...new Set(studentQueueRecords.map(record => record.subject))].sort((a, b) => a.localeCompare(b, 'ru'));
  const records = studentQueueRecords
    .filter(record => record.period === period)
    .filter(record => subject === 'all' || record.subject === subject)
    .filter(record => time === 'all' || record.timeGroup === time);
  return screen(`
    ${appHeader({ title: 'Очереди', avatar: 'ИИ' })}
    <h1 class="page-title">Мои записи</h1>
    <p class="page-subtitle">Предстоящие и прошедшие сдачи</p>
    <div class="segmented">
      <button class="segment ${period === 'upcoming' ? 'is-active' : ''}" type="button" data-action="student-queue-period" data-value="upcoming">Предстоящие</button>
      <button class="segment ${period === 'past' ? 'is-active' : ''}" type="button" data-action="student-queue-period" data-value="past">Прошедшие</button>
    </div>
    <div class="student-queue-filters">
      <select class="select" data-action="student-queue-filter" data-filter="subject" aria-label="Фильтр по предмету">
        <option value="all">Все предметы</option>
        ${subjects.map(value => `<option value="${value}" ${subject === value ? 'selected' : ''}>${value}</option>`).join('')}
      </select>
      <select class="select" data-action="student-queue-filter" data-filter="time" aria-label="Фильтр по времени">
        <option value="all">Любое время</option>
        <option value="today" ${time === 'today' ? 'selected' : ''}>Сегодня</option>
        <option value="week" ${time === 'week' ? 'selected' : ''}>На этой неделе</option>
      </select>
    </div>
    <div class="results-count">Найдено записей: <strong>${records.length}</strong></div>
    <div class="queue-list">${records.length ? records.map(queueRecordCard).join('') : `<div class="empty-state">${icon('filter')}<strong>Записи не найдены</strong><span>Измените предмет или время.</span></div>`}</div>`, bottomNav('student', 'studentQueues'));
}

function renderQueueDetail() {
  const occupiedTimes = new Set(queueParticipants.map(student => student.time));
  const availableTimes = allTimeSlots.filter(time => !occupiedTimes.has(time));
  return screen(`
    ${appHeader({ back: true })}
    <h1 class="page-title">ЛР №6: CUDA + OpenGL</h1>
    <p><span class="status-chip status-chip--green">${icon('clock')} По временным слотам</span></p>
    <div class="card details-list">
      <div class="detail-row">${icon('calendar')}<strong>Сегодня, 14:30–16:40</strong></div>
      <div class="detail-row">${icon('mapPin')}<strong>ауд. 305</strong></div>
      <div class="detail-row">${icon('users')}<strong>7 человек в очереди</strong></div>
    </div>
    <div style="margin-top:12px"><button class="button button--secondary button--full" type="button" data-action="navigate" data-screen="queueParticipants">${icon('users')} Посмотреть записавшихся — 7</button></div>
    <div class="section-heading"><h2>Выберите свободное время</h2></div>
    <div class="time-grid">
      ${availableTimes.map(time => `<button class="time-chip ${state.selectedTime === time ? 'is-selected' : ''}" type="button" data-action="select-time" data-time="${time}">${time}</button>`).join('')}
    </div>
    <p class="slot-hint">Показаны все свободные слоты по 10 минут.</p>
    <article class="card progress-card" style="margin-top:12px">
      <small style="color:var(--muted)">Выбранное время</small><strong style="display:block;margin-top:6px;font-size:26px">${state.selectedTime}</strong>
    </article>
    <div style="display:grid;gap:8px;margin-top:14px">
      <button class="button button--full" type="button" data-action="join-queue">Записаться</button>
      <button class="button button--quiet button--full" type="button" data-action="reminder">${icon('bell')} Напомнить за 15 минут</button>
    </div>`);
}

function renderQueueParticipants() {
  return screen(`
    ${appHeader({ back: true, title: 'Записавшиеся' })}
    <h1 class="page-title">ТПП · ЛР №6</h1>
    <p class="page-subtitle">Сегодня, 14:30–16:40 · ауд. 305</p>
    <article class="card card--blue participant-summary">
      <span class="event-icon">${icon('users')}</span>
      <span><strong>${queueParticipants.length} студентов</strong><small>По временным слотам</small></span>
      <span class="status-chip status-chip--green">7 из 12 мест</span>
    </article>
    <div class="section-heading"><h2>Порядок сдачи</h2></div>
    <div class="participant-list">
      ${queueParticipants.map((student, index) => `
        <article class="card participant-row">
          <span class="participant-number">${index + 1}</span>
          <span class="participant-copy"><strong>${student.name}</strong><span>М8О-401Б-23</span></span>
          <span class="participant-time">${student.time}</span>
        </article>`).join('')}
    </div>
    <div class="notice notice--info" style="margin-top:12px">${icon('info')}<span>Список обновляется после каждой новой записи или отмены.</span></div>`);
}

function renderPriorityQueueExample() {
  const students = state.priorityJoined
    ? [...priorityQueueStudents, currentPriorityStudent].sort((a, b) => b.score - a.score)
    : priorityQueueStudents;
  const currentPosition = students.findIndex(student => student.current) + 1;
  return screen(`
    ${appHeader({ back: true, title: 'Очередь' })}
    <h1 class="page-title">Численные методы · ЛР №8</h1>
    <p><span class="status-chip">${icon('calculator')} Очередь по приоритету</span></p>
    <div class="card details-list">
      <div class="detail-row">${icon('calendar')}<strong>Завтра, 10:00–12:20</strong></div>
      <div class="detail-row">${icon('mapPin')}<strong>ауд. 412</strong></div>
      <div class="detail-row">${icon('users')}<strong>${students.length} студентов записано</strong></div>
    </div>
    <div class="notice notice--info" style="margin-top:12px">${icon('info')}<span>После записи система рассчитает балл и вставит вас в список среди уже записавшихся студентов.</span></div>
    ${state.priorityJoined ? `<article class="card card--blue position-card priority-position" style="margin-top:12px"><span>Ваше место</span><strong>№${currentPosition}</strong><small>${currentPriorityStudent.score} баллов приоритета</small></article><div style="margin-top:10px"><button class="button button--danger button--full" type="button" data-action="leave-priority">Покинуть очередь</button></div>` : `<div style="margin-top:12px"><button class="button button--full" type="button" data-action="join-priority">Записаться</button></div>`}
    <div class="section-heading"><h2>Как задан приоритет</h2></div>
    <div class="priority-breakdown">
      <div class="card"><span>Сданные лабораторные</span><strong>40%</strong></div>
      <div class="card"><span>Количество долгов</span><strong>30%</strong></div>
      <div class="card"><span>Средний балл</span><strong>20%</strong></div>
      <div class="card"><span>Порядок в списке</span><strong>10%</strong></div>
    </div>
    <p class="priority-caption">Чем выше итоговый балл, тем раньше студент находится в очереди.</p>
    <div class="section-heading"><h2>Порядок студентов</h2></div>
    <div class="participant-list priority-student-list">
      ${students.map((student, index) => `
        <article class="card participant-row priority-student-row ${student.current ? 'is-current' : ''}">
          <span class="participant-number">${index + 1}</span>
          <span class="participant-copy"><strong>${student.name}${student.current ? ' · Вы' : ''}</strong><span>Сдано ${student.labs} · средний ${student.average}</span></span>
          <span class="priority-score"><strong>${student.score}</strong><small>баллов</small></span>
        </article>`).join('')}
    </div>`);
}

function renderSequentialQueue() {
  const people = ['Смирнова Анна', 'Борисов Фёдор', 'Попова Мария'];
  if (state.sequentialJoined) people.push('Иванов Иван');
  return screen(`
    ${appHeader({ back: true, title: 'Очередь' })}
    <h1 class="page-title">Информационный поиск · ЛР №13</h1>
    <p><span class="status-chip">${icon('list')} По порядку записи</span></p>
    <div class="card details-list">
      <div class="detail-row">${icon('calendar')}<strong>22 декабря, 16:20</strong></div>
      <div class="detail-row">${icon('link')}<strong>Онлайн</strong></div>
      <div class="detail-row">${icon('users')}<strong>${people.length} студентов записано</strong></div>
    </div>
    <div class="notice notice--info" style="margin-top:12px">${icon('info')}<span>Каждый новый студент становится последним в очереди.</span></div>
    ${state.sequentialJoined ? `<article class="card card--blue position-card" style="margin-top:12px"><strong>Вы №${people.length}</strong><span>Запись подтверждена</span></article><div style="margin-top:10px"><button class="button button--danger button--full" type="button" data-action="leave-sequential">Покинуть очередь</button></div>` : `<div style="margin-top:12px"><button class="button button--full" type="button" data-action="join-sequential">Записаться</button></div>`}
    <div class="section-heading"><h2>Порядок студентов</h2></div>
    <div class="participant-list">
      ${people.map((name, index) => `<article class="card participant-row ${name === 'Иванов Иван' ? 'is-current' : ''}"><span class="participant-number">${index + 1}</span><span class="participant-copy"><strong>${name}${name === 'Иванов Иван' ? ' · Вы' : ''}</strong><span>М8О-401Б-23</span></span></article>`).join('')}
    </div>`);
}

function renderMyQueue() {
  return screen(`
    ${appHeader({ title: 'МАИ.Лаб', avatar: 'ИИ' })}
    <h1 class="page-title">Запись подтверждена</h1>
    <p class="page-subtitle">ТПП · ЛР №6: CUDA + OpenGL</p>
    <article class="card card--blue position-card"><span>Ваш временной слот</span><strong>${state.selectedTime}</strong><small>Сегодня</small></article>
    <div class="card details-list" style="margin-top:12px">
      <div class="detail-row">${icon('clock')}<strong>${state.selectedTime}–${state.selectedTime === '14:50' ? '15:00' : state.selectedTime === '15:10' ? '15:20' : '15:40'}</strong></div>
      <div class="detail-row">${icon('mapPin')}<strong>ауд. 305</strong></div>
      <div class="detail-row">${icon('user')}<strong>Морозов Александр Юрьевич</strong></div>
    </div>
    <div style="margin-top:10px"><button class="button button--secondary button--full" type="button" data-action="navigate" data-screen="queueParticipants">${icon('users')} Все записавшиеся</button></div>
    <div class="notice" style="margin-top:10px">${icon('info')}<strong>Подойдите к аудитории за 10 минут до выбранного времени</strong></div>
    <div style="display:grid;gap:9px;margin-top:14px">
      <button class="button button--danger button--full" type="button" data-action="leave-queue">Покинуть очередь</button>
    </div>`, bottomNav('student', 'studentQueues'));
}

function renderTeacherHome() {
  return screen(`
    ${appHeader({ avatar: 'АЮ' })}
    <h1 class="page-title">Добрый вечер,<br />Александр Юрьевич</h1>
    <p class="page-subtitle">Преподаватель · МАИ</p>
    <button class="button button--full" type="button" data-action="new-queue">${icon('plus')} Создать очередь</button>
    <div class="section-heading"><h2>Сегодня</h2></div>
    <button class="card event-card" type="button" data-action="open-session-screen" data-session-id="1">
      <span class="event-icon">${icon('calendar')}</span>
      <span class="event-copy"><strong>Сегодня, 14:30</strong><span>ТПП · ЛР №6</span><span>12 студентов</span></span>
      <span class="status-chip status-chip--green">Идёт сдача</span>
    </button>
    <div class="stats-grid">
      <div class="stat-card">${icon('book')}<strong>6</strong><span>предметов</span></div>
      <div class="stat-card">${icon('users')}<strong>84</strong><span>студента</span></div>
      <div class="stat-card">${icon('clipboard')}<strong>27</strong><span>работ проверено</span></div>
    </div>`, bottomNav('teacher', 'teacherHome'));
}

function renderCreateQueue() {
  const draft = state.queueDraft;
  const isEditing = state.editingSessionId !== null;
  const subjects = ['ТПП', 'Численные методы', 'Информационный поиск'];
  const priorityTotal = state.priorityCriteria.reduce((sum, criterion) => sum + (criterion.enabled ? criterion.value : 0), 0);
  return screen(`
    ${appHeader({ back: true })}
    <h1 class="page-title">${isEditing ? 'Редактировать сдачу' : 'Новая очередь'}</h1>
    <p class="page-subtitle">${isEditing ? 'Измените параметры уже созданной записи' : 'Настройте параметры записи на сдачу'}</p>
    <div class="card form-card">
      <label class="form-row form-row--editable">${icon('book')}<span class="form-row-copy"><small>Предмет</small><select class="form-control" data-action="queue-setting" data-setting="subject" aria-label="Предмет">${subjects.map(value => `<option value="${value}" ${draft.subject === value ? 'selected' : ''}>${value}</option>`).join('')}</select></span></label>
      <label class="form-row form-row--editable">${icon('flask')}<span class="form-row-copy"><small>Название работы</small><input class="form-control" type="text" list="work-suggestions" value="${draft.work}" data-action="queue-setting" data-setting="work" aria-label="Название работы" placeholder="Введите название" /><datalist id="work-suggestions">${workSuggestions.map(value => `<option value="${value}"></option>`).join('')}</datalist><span class="form-hint">Введите своё название или выберите предложенный вариант</span></span></label>
      <label class="form-row form-row--editable">${icon('users')}<span class="form-row-copy"><small>Группа</small><select class="form-control" data-action="queue-setting" data-setting="group" aria-label="Группа">${['М8О-401Б-23', 'М8О-402Б-23', 'М8О-403Б-23'].map(value => `<option value="${value}" ${draft.group === value ? 'selected' : ''}>${value}</option>`).join('')}</select></span></label>
      <label class="form-row form-row--editable">${icon('calendar')}<span class="form-row-copy"><small>Дата</small><input class="form-control" type="date" value="${draft.date}" min="2026-12-20" data-action="queue-setting" data-setting="date" aria-label="Дата сдачи" /></span></label>
      <div class="form-row form-row--editable">${icon('clock')}<span class="form-row-copy"><small>Время</small><span class="time-inputs"><label><span>с</span><input class="form-control" type="time" value="${draft.startTime}" data-action="queue-setting" data-setting="startTime" aria-label="Время начала" /></label><label><span>до</span><input class="form-control" type="time" value="${draft.endTime}" data-action="queue-setting" data-setting="endTime" aria-label="Время окончания" /></label></span></span></div>
      <div class="publication-settings">
        <small class="publication-label">Публикация записи</small>
        <div class="segmented publication-tabs">
          <button class="segment ${draft.publicationMode === 'now' ? 'is-active' : ''}" type="button" data-action="publication-mode" data-mode="now">Опубликовать сейчас</button>
          <button class="segment ${draft.publicationMode === 'scheduled' ? 'is-active' : ''}" type="button" data-action="publication-mode" data-mode="scheduled">Автоматически опубликовать</button>
        </div>
        ${draft.publicationMode === 'scheduled' ? `<label class="form-row form-row--editable publication-date">${icon('send')}<span class="form-row-copy"><small>Дата и время публикации</small><input class="form-control" type="datetime-local" value="${draft.publishAt}" data-action="queue-setting" data-setting="publishAt" aria-label="Дата и время автоматической публикации" /></span></label>` : ''}
      </div>
      <label class="form-row form-row--editable">${icon('lock')}<span class="form-row-copy"><small>Автоматически закрыть запись</small><input class="form-control" type="datetime-local" value="${draft.registrationClose}" data-action="queue-setting" data-setting="registrationClose" aria-label="Время закрытия записи" /></span></label>
    </div>
    <div class="section-heading"><h2>Формат сдачи</h2></div>
    <div class="segmented">
      <button class="segment ${draft.format === 'offline' ? 'is-active' : ''}" type="button" data-action="queue-format" data-format="offline">Очно</button>
      <button class="segment ${draft.format === 'online' ? 'is-active' : ''}" type="button" data-action="queue-format" data-format="online">Онлайн</button>
    </div>
    <div class="card form-card format-details">
      ${draft.format === 'offline'
        ? `<label class="form-row form-row--editable">${icon('mapPin')}<span class="form-row-copy"><small>Аудитория</small><input class="form-control" type="text" value="${draft.room}" data-action="queue-setting" data-setting="room" aria-label="Аудитория" /></span></label>`
        : `<label class="form-row form-row--editable">${icon('link')}<span class="form-row-copy"><small>Ссылка на встречу</small><input class="form-control" type="url" value="${draft.meetingLink}" data-action="queue-setting" data-setting="meetingLink" aria-label="Ссылка на встречу" /></span></label>`}
    </div>
    <div class="section-heading"><h2>Тип оценивания</h2></div>
    <label class="card form-row form-row--editable assessment-field">${icon('star')}<span class="form-row-copy"><small>Как оценивать работу</small><select class="form-control" data-action="queue-setting" data-setting="assessmentType" aria-label="Тип оценивания">
      <option value="grade" ${draft.assessmentType === 'grade' ? 'selected' : ''}>Оценка</option>
      <option value="passfail" ${draft.assessmentType === 'passfail' ? 'selected' : ''}>Сдал / Не сдал</option>
      <option value="credit" ${draft.assessmentType === 'credit' ? 'selected' : ''}>Зачёт / Не зачёт</option>
      <option value="points" ${draft.assessmentType === 'points' ? 'selected' : ''}>Баллы 0–100</option>
    </select></span></label>
    <div class="section-heading"><h2>Критерии оценивания</h2></div>
    <div class="criteria-editor">
      ${draft.criteria.map((criterion, index) => `<div class="card criterion-edit-row"><input class="form-control" type="text" value="${criterion}" data-action="criterion-input" data-index="${index}" aria-label="Критерий ${index + 1}" placeholder="Например: код компилируется" /><button class="criterion-remove" type="button" data-action="remove-criterion" data-index="${index}" aria-label="Удалить критерий ${index + 1}">×</button></div>`).join('')}
      <button class="button button--secondary button--full" type="button" data-action="add-criterion">${icon('plus')} Добавить критерий</button>
    </div>
    <div class="section-heading"><h2>Тип очереди</h2></div>
    <div class="segmented segmented--three queue-type-tabs">
      <button class="segment ${state.queueMode === 'slots' ? 'is-active' : ''}" type="button" data-action="queue-mode" data-mode="slots">По слотам</button>
      <button class="segment ${state.queueMode === 'sequential' ? 'is-active' : ''}" type="button" data-action="queue-mode" data-mode="sequential">По порядку</button>
      <button class="segment ${state.queueMode === 'priority' ? 'is-active' : ''}" type="button" data-action="queue-mode" data-mode="priority">По приоритету</button>
    </div>
    ${state.queueMode === 'priority' ? `
      <div class="section-heading"><h2>Приоритет рассчитывается по</h2></div>
      <button class="button button--secondary button--full reuse-button" type="button" data-action="reuse-priority">${icon('refresh')} Как в прошлый раз</button>
      <p class="reuse-hint">Настройки для ${draft.group} · ${draft.subject}</p>
      <div class="priority-list">
        ${state.priorityCriteria.map(criterion => `
          <label class="priority-row ${criterion.enabled ? '' : 'is-disabled'}">
            <input class="priority-checkbox" type="checkbox" data-action="priority-toggle" data-priority-id="${criterion.id}" ${criterion.enabled ? 'checked' : ''} aria-label="Учитывать критерий ${criterion.label}" />
            <span class="priority-label">${criterion.label}</span>
            <input type="range" min="0" max="100" value="${criterion.value}" data-action="priority-range" data-priority-id="${criterion.id}" ${criterion.enabled ? '' : 'disabled'} aria-label="Вес критерия ${criterion.label}" />
            <span class="priority-value" data-priority-value="${criterion.id}">${criterion.value}%</span>
          </label>`).join('')}
      </div>
      <div class="priority-total"><span>Сумма активных весов</span><strong data-priority-total>${priorityTotal}%</strong></div>
      <button class="text-button" type="button" data-action="priority-info">Как считается приоритет?</button>` : state.queueMode === 'slots' ? `
      <div class="notice notice--info" style="margin-top:14px">${icon('info')}<span>Студент выбирает один из свободных временных слотов.</span></div>
      <label class="compact-field"><span>Длительность одного слота</span><span class="duration-input-row"><input class="form-control" type="number" min="1" max="120" step="1" value="${draft.slotDuration}" data-action="queue-setting" data-setting="slotDuration" aria-label="Длительность одного слота в минутах" /><strong>минут</strong></span></label>` : `
      <div class="notice notice--info" style="margin-top:14px">${icon('info')}<span>Каждый записавшийся студент автоматически становится последним в очереди.</span></div>`}
    <div style="margin-top:16px"><button class="button button--full" type="button" data-action="create-queue">${isEditing ? 'Сохранить изменения' : 'Создать очередь'}</button></div>`);
}

function sessionStatusClass(status) {
  if (status === 'Идёт сдача' || status === 'Запись открыта') return 'status-chip--green';
  if (status === 'Предстоит') return 'status-chip--orange';
  return '';
}

function renderTeacherQueues() {
  const { period, subject, group, sort } = state.sessionFilters;
  const subjects = [...new Set(teacherSessions.map(session => session.subject))].sort((a, b) => a.localeCompare(b, 'ru'));
  const groups = [...new Set(teacherSessions.map(session => session.group))].sort((a, b) => a.localeCompare(b, 'ru'));
  const sessions = teacherSessions
    .filter(session => period === 'all' || (period === 'upcoming' ? session.period !== 'past' : session.period === 'past'))
    .filter(session => subject === 'all' || session.subject === subject)
    .filter(session => group === 'all' || session.group === group)
    .sort((a, b) => {
      if (sort === 'date-asc') return a.timestamp.localeCompare(b.timestamp);
      return b.timestamp.localeCompare(a.timestamp);
    });

  return screen(`
    ${appHeader({ title: 'Очереди', avatar: 'АЮ' })}
    <div class="title-action-row">
      <div><h1 class="page-title">Все сдачи</h1><p class="page-subtitle">Прошедшие и предстоящие очереди</p></div>
      <button class="icon-button icon-button--blue" type="button" data-action="new-queue" aria-label="Создать очередь">${icon('plus')}</button>
    </div>
    <div class="segmented segmented--three">
      ${[['all', 'Все'], ['upcoming', 'Предстоящие'], ['past', 'Прошедшие']].map(([value, label]) => `<button class="segment ${period === value ? 'is-active' : ''}" type="button" data-action="session-period" data-value="${value}">${label}</button>`).join('')}
    </div>
    <div class="session-filters">
      <select class="select" data-action="session-filter" data-filter="subject" aria-label="Фильтр по предмету">
        <option value="all">Все предметы</option>
        ${subjects.map(value => `<option value="${value}" ${subject === value ? 'selected' : ''}>${value}</option>`).join('')}
      </select>
      <select class="select" data-action="session-filter" data-filter="group" aria-label="Фильтр по группе">
        <option value="all">Все группы</option>
        ${groups.map(value => `<option value="${value}" ${group === value ? 'selected' : ''}>${value}</option>`).join('')}
      </select>
      <select class="select session-sort" data-action="session-filter" data-filter="sort" aria-label="Сортировка сдач">
        <option value="date-desc" ${sort === 'date-desc' ? 'selected' : ''}>Сначала новые</option>
        <option value="date-asc" ${sort === 'date-asc' ? 'selected' : ''}>Сначала ранние</option>
      </select>
    </div>
    <div class="results-count">Найдено сдач: <strong>${sessions.length}</strong></div>
    <div class="session-list">
      ${sessions.length ? sessions.map(session => `
        <button class="card session-card" type="button" data-action="open-session-screen" data-session-id="${session.id}">
          <span class="session-date">${session.dateLabel}</span>
          <span class="status-chip ${sessionStatusClass(session.status)}">${session.status}</span>
          <span class="session-title"><strong>${session.subject}</strong><span>${session.work}</span></span>
          <span class="session-meta">${icon('users')} ${session.group} · ${session.students} чел.</span>
          <span class="session-meta">${icon('mapPin')} ${session.room}</span>
          ${icon('chevronRight', 'chevron')}
        </button>`).join('') : `<div class="empty-state">${icon('filter')}<strong>Сдачи не найдены</strong><span>Измените фильтры или период.</span></div>`}
    </div>`, bottomNav('teacher', 'teacherQueues'));
}

function queueStatusClass(status) {
  if (status === 'Сдал') return 'status-chip--green';
  if (status === 'Не сдал') return 'status-chip--red';
  if (status === 'Не явился') return 'status-chip--orange';
  return '';
}

function renderTeacherQueue() {
  const session = selectedTeacherSession();
  const isCurrent = session.period === 'current' && session.status !== 'Завершена';
  const canManage = session.status !== 'Завершена';
  return screen(`
    ${appHeader({ back: true, title: 'Сдача' })}
    <h1 class="page-title">${session.subject} · ${session.work}</h1>
    <p><span class="status-chip ${sessionStatusClass(session.status)}">${session.status === 'Идёт сдача' ? icon('play') : icon('calendar')} ${session.status}</span></p>
    <div class="card details-list session-details">
      <div class="detail-row">${icon('users')}<span><small>Группа</small><strong>${session.group}</strong></span></div>
      <div class="detail-row">${icon('calendar')}<span><small>Дата и время</small><strong>${session.dateLabel}</strong></span></div>
      <div class="detail-row">${icon('mapPin')}<span><small>Формат и место</small><strong>${session.format} · ${session.room}</strong></span></div>
      <div class="detail-row">${icon('list')}<span><small>Тип очереди</small><strong>${session.queueType}</strong></span></div>
      <div class="detail-row">${icon('star')}<span><small>Тип оценивания</small><strong>${assessmentLabel(session.assessmentType)}</strong></span></div>
      <div class="detail-row">${icon('lock')}<span><small>Закрытие записи</small><strong>${session.closeAtLabel}</strong></span></div>
    </div>
    <div class="queue-summary queue-summary--counts">
      <div class="summary-pill">${icon('users')} Всего в группе: ${session.totalStudents}</div>
      <div class="summary-pill">${icon('check')} Записалось: ${session.students}</div>
    </div>
    <button class="button button--secondary button--full journal-button" type="button" data-action="navigate" data-screen="groupResults">${icon('clipboard')} Просмотреть журнал группы</button>
    ${isCurrent ? `<div class="section-heading"><h2>Записанные студенты</h2></div>
      <div class="student-list">
        ${state.queue.map((student, index) => `
          <button class="card student-row" type="button" data-action="open-student" data-index="${index}">
            <span class="student-number">${index + 1}</span>
            <span class="student-name">${student.name}</span><span class="status-chip ${queueStatusClass(student.status)}">${student.status}</span>
          </button>`).join('')}
      </div>` : ''}
    <div class="session-actions">
      ${isCurrent ? '<button class="button button--full" type="button" data-action="call-next">Вызвать следующего</button>' : ''}
      ${canManage ? `<button class="button button--secondary button--full" type="button" data-action="edit-session">${icon('edit')} Редактировать запись</button>
      <button class="button button--danger button--full" type="button" data-action="close-session-early">Закрыть преждевременно</button>` : ''}
    </div>
    `, bottomNav('teacher', 'teacherQueues'));
}

function renderStudentGrade() {
  const student = state.queue[state.selectedStudentIndex] || state.queue[0];
  const session = selectedTeacherSession();
  const criteria = session.criteria || state.queueDraft.criteria;
  const assessmentType = session.assessmentType || 'grade';
  const assessmentControls = assessmentType === 'points'
    ? `<label class="points-field"><span>Баллы</span><input class="form-control" type="number" min="0" max="100" value="${state.selectedPoints}" data-action="points-input" aria-label="Баллы от 0 до 100" /><strong>из 100</strong></label>`
    : `<div class="grade-grid">${({ grade: ['2', '3', '4', '5'], passfail: ['Сдал', 'Не сдал'], credit: ['Зачёт', 'Не зачёт'] }[assessmentType] || ['2', '3', '4', '5']).map(value => `<button class="grade-chip ${String(state.selectedGrade) === value ? 'is-selected' : ''}" type="button" data-action="select-grade" data-grade="${value}">${value}</button>`).join('')}</div>`;
  return screen(`
    ${appHeader({ back: true })}
    <h1 class="page-title">${student.name}</h1>
    <p class="page-subtitle">${session.group} · ${session.work}</p>
    <p><span class="status-chip ${queueStatusClass(student.status)}">${student.status}</span></p>
    <div class="section-heading"><h2>Предыдущие оценки</h2></div>
    <div class="previous-grades">
      ${(student.previousGrades || []).map(([work, result, date]) => `<div class="card previous-grade-row"><span><strong>${work}</strong><small>${date}</small></span><b>${result}</b></div>`).join('')}
    </div>
    <div class="section-heading"><h2>Критерии оценивания</h2></div>
    <div class="check-list">
      ${criteria.map((criterion, index) => `<label class="check-row"><input type="checkbox" ${index < 2 ? 'checked' : ''} /> ${criterion}</label>`).join('')}
    </div>
    <div class="section-heading"><h2>${assessmentLabel(assessmentType)}</h2></div>
    ${assessmentControls}
    <div class="field" style="margin-top:14px"><label for="comment">Комментарий студенту</label><textarea class="textarea" id="comment" placeholder="Добавьте комментарий"></textarea></div>
    <div class="notice notice--info">${icon('info')}<span>Оценка за работу сохраняется в приложении. В ведомость отправляются только итоги всей группы.</span></div>
    <div class="student-card-actions">
      <button class="button button--full" type="button" data-action="save-grade">Сохранить результат</button>
      <button class="button button--danger button--full" type="button" data-action="mark-no-show">Не явился</button>
    </div>`);
}

function renderGroupResults() {
  return screen(`
    ${appHeader({ title: 'МАИ.Лаб', avatar: 'АЮ' })}
    <h1 class="page-title">Итоги группы</h1>
    <div class="filter-bar">
      <select class="select" aria-label="Предмет"><option>ТПП</option><option>Численные методы</option></select>
      <select class="select" aria-label="Группа"><option>М8О-401Б-23</option><option>М8О-402Б-23</option></select>
    </div>
    <div class="results-meta">
      <div class="summary-pill">${icon('users')} 24 студента</div>
      <div class="summary-pill">${icon('calendar')} 24 из 24 оценок</div>
    </div>
    <div class="notice ${state.gradesSent ? 'notice--success' : 'notice--success'}">${icon('check')}<strong>${state.gradesSent ? 'Ведомость успешно отправлена' : 'Все итоговые оценки выставлены'}</strong></div>
    <div class="section-heading"><h2>Итоговая таблица</h2></div>
    <div class="grade-table-wrap">
      <table class="grade-table">
        <thead><tr><th>Студент</th><th>ЛР 4</th><th>ЛР 5</th><th>ЛР 6</th><th>Сред.</th><th>Реком.</th><th>Итоговая</th></tr></thead>
        <tbody>
          ${groupGrades.map((student, index) => `
            <tr>
              <td>${student.name}</td>${student.labs.map(grade => `<td>${grade}</td>`).join('')}
              <td>${student.average.toFixed(1).replace('.', ',')}</td>
              <td><span class="recommendation">${student.recommended}</span></td>
              <td><select class="final-select" data-action="final-grade" data-index="${index}" aria-label="Итоговая оценка ${student.name}">
                ${[2, 3, 4, 5].map(grade => `<option value="${grade}" ${student.final === grade ? 'selected' : ''}>${grade}</option>`).join('')}
              </select></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <p class="table-legend">Реком. — расчёт системы · Итоговая — решение преподавателя</p>
    <button class="button button--secondary button--full save-table-button" type="button" data-action="save-results">${icon('check')} Сохранить</button>
    <button class="button button--full apply-recommended-button" type="button" data-action="apply-recommended">${icon('check')} ${state.recommendationsApplied ? 'Рекомендуемые оценки проставлены' : 'Проставить рекомендуемые в итоговые'}</button>
    <div class="button-row button-row--three">
      <button class="button button--secondary" type="button" data-action="filter">${icon('filter')}<span class="visually-hidden">Фильтр</span></button>
      <div class="export-wrap">
        <button class="button button--secondary button--full" type="button" data-action="toggle-export">${icon('download')} Скачать</button>
        ${state.exportOpen ? `<div class="export-menu">
          <button class="export-option" type="button" data-action="export" data-format="Excel (.xlsx)">${icon('file')} Excel (.xlsx)</button>
          <button class="export-option" type="button" data-action="export" data-format="CSV">${icon('file')} CSV</button>
          <button class="export-option" type="button" data-action="export" data-format="PDF">${icon('file')} PDF</button>
        </div>` : ''}
      </div>
      <button class="button button--secondary" type="button" data-action="calculate">${icon('calculator')} Итоги</button>
    </div>
    <div class="notice notice--info" style="margin-top:12px">${icon('info')}<span>Итоговые оценки будут отправлены сразу для всей группы.</span></div>
    <div style="margin-top:12px"><button class="button button--full" type="button" data-action="send-gradebook" ${state.gradesSent ? 'disabled style="opacity:.55;cursor:default"' : ''}>${state.gradesSent ? 'Оценки отправлены' : 'Отправить все оценки в ведомость'}</button></div>`, bottomNav('teacher', 'groupResults'));
}

function renderProfile() {
  const teacher = state.role === 'teacher';
  const stats = teacher
    ? [['book', '6', 'Предметов'], ['users', '84', 'Студента'], ['clipboard', '27', 'Проверено работ']]
    : [['clipboard', '78%', 'Прогресс'], ['file', '23', 'Сдано работ'], ['star', '4,6', 'Средний балл']];
  const menu = teacher
    ? [['book', 'Мои дисциплины'], ['settings', 'Настройки оценивания'], ['file', 'Ведомости'], ['palette', 'Тема оформления'], ['bell', 'Уведомления'], ['shield', 'Безопасность']]
    : [['user', 'Личные данные'], ['palette', 'Тема оформления'], ['bell', 'Уведомления'], ['link', 'Связанные сервисы'], ['shield', 'Безопасность'], ['help', 'Помощь']];
  return screen(`
    ${appHeader()}
    <h1 class="page-title">Профиль</h1>
    <div class="profile-head">
      <span class="avatar avatar--large">${teacher ? 'АЮ' : 'ИИ'}</span>
      <div><h1>${teacher ? 'Морозов Александр Юрьевич' : 'Иванов Иван'}</h1><p>${teacher ? 'Преподаватель ТПП · МАИ' : 'Студент · М8О-401Б-23'}</p></div>
    </div>
    <div class="stats-grid">
      ${stats.map(([iconName, value, label]) => `<div class="stat-card">${icon(iconName)}<strong>${value}</strong><span>${label}</span></div>`).join('')}
    </div>
    <div class="card menu-list">
      ${menu.map(([iconName, label]) => {
        const action = label === 'Ведомости' ? 'navigate' : label === 'Тема оформления' ? 'theme-picker' : 'placeholder';
        return `<button class="menu-row" type="button" data-action="${action}" ${label === 'Ведомости' ? 'data-screen="groupResults"' : ''}>${icon(iconName)}<span class="menu-copy"><strong>${label}</strong></span>${icon('chevronRight', 'chevron')}</button>`;
      }).join('')}
    </div>
    <div style="margin-top:14px"><button class="button button--danger button--full" type="button" data-action="logout">${icon('logOut')} Выйти из аккаунта</button></div>`, bottomNav(teacher ? 'teacher' : 'student', 'profile'));
}

function render() {
  document.documentElement.dataset.theme = state.theme;
  document.querySelector('.device').classList.toggle('is-launcher', state.screen === 'phoneHome');
  const renderers = {
    phoneHome: renderPhoneHome,
    login: renderLogin,
    studentHome: renderStudentHome,
    subjects: renderSubjects,
    subjectDetail: renderSubjectDetail,
    labResult: renderLabResult,
    studentQueues: renderStudentQueues,
    pastQueueDetail: renderPastQueueDetail,
    queueDetail: renderQueueDetail,
    queueParticipants: renderQueueParticipants,
    priorityQueueExample: renderPriorityQueueExample,
    sequentialQueue: renderSequentialQueue,
    myQueue: renderMyQueue,
    teacherHome: renderTeacherHome,
    createQueue: renderCreateQueue,
    teacherQueues: renderTeacherQueues,
    teacherQueue: renderTeacherQueue,
    studentGrade: renderStudentGrade,
    groupResults: renderGroupResults,
    profile: renderProfile,
  };
  const renderer = renderers[state.screen] || renderLogin;
  app.innerHTML = renderer();
}

function navigate(screenName, addHistory = true) {
  if (addHistory && state.screen !== screenName) state.history.push(state.screen);
  state.screen = screenName;
  state.exportOpen = false;
  render();
}

function goBack() {
  const previous = state.history.pop();
  if (previous) {
    state.screen = previous;
  } else {
    state.screen = state.role === 'teacher' ? 'teacherHome' : 'studentHome';
  }
  state.exportOpen = false;
  render();
}

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

let notificationTimer;
function showBookingNotification({ subject = 'ТПП', work = 'ЛР №6', time = 'сегодня, 14:30' } = {}) {
  const root = document.querySelector('#notification-root');
  clearTimeout(notificationTimer);
  root.innerHTML = `<button class="booking-notification" type="button" data-action="open-notification" aria-label="Открыть доступные сдачи">
    <span class="notification-top"><img src="assets/app-icon-192.png" width="28" height="28" alt="" /><strong>МАИ.Лаб</strong><small>сейчас</small></span>
    <strong class="notification-title">Открыта запись на сдачу</strong>
    <span class="notification-message">${subject} · ${work}, ${time}</span>
  </button>`;
  notificationTimer = setTimeout(() => { root.innerHTML = ''; }, 9000);
}

function closeBookingNotification() {
  clearTimeout(notificationTimer);
  document.querySelector('#notification-root').innerHTML = '';
}

function openModal(content) {
  modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal" role="dialog" aria-modal="true"><div class="modal-handle"></div>${content}</div></div>`;
}

function closeModal() {
  modalRoot.innerHTML = '';
}

function openThemePicker() {
  const themes = [
    { id: 'blue', name: 'Синяя', color: '#0271FF', note: 'Белый знак на фирменном синем', logo: 'assets/mai-logo-white.svg' },
    { id: 'white', name: 'Белая', color: '#FFFFFF', note: 'Синий знак на белом фоне', logo: 'assets/mai-logo.svg' },
    { id: 'dark', name: 'Графитовая', color: '#232323', note: 'Белый знак на графитовом фоне', logo: 'assets/mai-logo-white.svg' },
  ];
  openModal(`
    <div class="modal-icon">${icon('palette')}</div>
    <h2>Тема оформления</h2>
    <p>Официальные сочетания цветов МАИ: синий, белый и графитовый.</p>
    <div class="theme-grid">
      ${themes.map(theme => `<button class="theme-option ${state.theme === theme.id ? 'is-selected' : ''}" type="button" data-action="set-theme" data-theme="${theme.id}"><span class="theme-swatch theme-swatch--${theme.id}" style="--swatch:${theme.color}"><img src="${theme.logo}" alt="" />${state.theme === theme.id ? icon('check', 'theme-check') : ''}</span><span><strong>${theme.name}</strong><small>${theme.note} · ${theme.color}</small></span></button>`).join('')}
    </div>
    <div class="modal-actions"><button class="button button--secondary button--full" style="grid-column:1/-1" type="button" data-action="close-modal">Закрыть</button></div>`);
}

function rebalancePriorities(changedId, requestedValue) {
  const active = state.priorityCriteria.filter(criterion => criterion.enabled);
  const changed = active.find(criterion => criterion.id === changedId);
  if (!changed || active.length === 0) return;
  if (active.length === 1) {
    changed.value = 100;
    return;
  }

  const nextValue = Math.max(0, Math.min(100, Math.round(requestedValue)));
  changed.value = nextValue;
  const others = active.filter(criterion => criterion.id !== changedId);
  const remainder = 100 - nextValue;
  const previousTotal = others.reduce((sum, criterion) => sum + criterion.value, 0);
  let allocated = 0;
  others.forEach((criterion, index) => {
    const value = index === others.length - 1
      ? remainder - allocated
      : Math.round(remainder * (previousTotal > 0 ? criterion.value / previousTotal : 1 / others.length));
    criterion.value = Math.max(0, value);
    allocated += criterion.value;
  });
}

function normalizePriorities() {
  const active = state.priorityCriteria.filter(criterion => criterion.enabled);
  if (!active.length) return;
  if (active.length === 1) {
    active[0].value = 100;
    return;
  }
  const total = active.reduce((sum, criterion) => sum + criterion.value, 0);
  let allocated = 0;
  active.forEach((criterion, index) => {
    const value = index === active.length - 1
      ? 100 - allocated
      : Math.round(100 * (total > 0 ? criterion.value / total : 1 / active.length));
    criterion.value = Math.max(0, value);
    allocated += criterion.value;
  });
}

function syncPriorityControls() {
  state.priorityCriteria.forEach(criterion => {
    const slider = document.querySelector(`[data-action="priority-range"][data-priority-id="${criterion.id}"]`);
    const value = document.querySelector(`[data-priority-value="${criterion.id}"]`);
    if (slider) slider.value = criterion.value;
    if (value) value.textContent = `${criterion.value}%`;
  });
  const total = state.priorityCriteria.reduce((sum, criterion) => sum + (criterion.enabled ? criterion.value : 0), 0);
  const totalNode = document.querySelector('[data-priority-total]');
  if (totalNode) totalNode.textContent = `${total}%`;
}

function applyPreviousPrioritySettings() {
  const key = `${state.queueDraft.group}|${state.queueDraft.subject}`;
  const preset = previousPrioritySettings[key];
  if (!preset) {
    showToast('Для этой группы и предмета прошлых настроек нет');
    return;
  }
  state.priorityCriteria.forEach(criterion => {
    criterion.enabled = true;
    criterion.value = preset[criterion.id] ?? 0;
  });
  render();
  showToast('Настройки прошлой очереди применены');
}

function openMaxLogin() {
  openModal(`
    <div class="modal-icon">${icon('phone')}</div>
    <h2>Вход через MAX</h2>
    <p>Введите номер, привязанный к вашей учётной записи МАИ. Код подтверждения придёт в MAX.</p>
    <form id="max-form">
      <div class="field"><label for="phone">Номер телефона</label><input class="input" id="phone" type="tel" value="+7 999 123-45-67" required /></div>
      <div class="modal-actions"><button class="button button--secondary" type="button" data-action="close-modal">Отмена</button><button class="button" type="submit">Получить код</button></div>
    </form>`);
}

function openPriorityInfo() {
  const criterion = Object.fromEntries(state.priorityCriteria.map(item => [item.id, item]));
  const score = Math.round(
    criterion.debts.value * 0.8
    + criterion.submitted.value * 0.9
    + criterion.average.value * 0.6
    + criterion.alphabet.value * 0.7,
  );
  openModal(`
    <div class="modal-icon">${icon('calculator')}</div>
    <h2>Как считается приоритет</h2>
    <p>Сначала система переводит каждый выбранный показатель в шкалу от 0 до 100, затем умножает его на заданный вес. Чем выше итоговый балл, тем раньше студент попадает в очередь.</p>
    <div class="priority-explanation">
      <div><strong>D · Несданные работы</strong><span>Чем больше долгов, тем выше значение D.</span></div>
      <div><strong>S · Сданные лабораторные</strong><span>Чем больше работ уже сдано, тем выше значение S и место в очереди.</span></div>
      <div><strong>G · Средний балл</strong><span>Чем ниже текущий средний балл, тем выше приоритет поддержки.</span></div>
      <div><strong>A · По алфавиту</strong><span>Учитывается позиция фамилии в списке группы.</span></div>
    </div>
    <div class="notice notice--info"><strong>P = ${criterion.debts.value}% × D + ${criterion.submitted.value}% × S + ${criterion.average.value}% × G + ${criterion.alphabet.value}% × A</strong></div>
    <div class="priority-example"><strong>Например</strong><span>Если D = 80, S = 90, G = 60, A = 70, то при текущих весах приоритет равен ${score} из 100.</span></div>
    <p class="modal-note">Отключённый чекбокс исключает критерий. Оставшиеся веса автоматически перераспределяются до 100%. При одинаковом результате система сохраняет порядок студентов в официальном списке группы.</p>
    <div class="modal-actions"><button class="button button--full" style="grid-column:1/-1" type="button" data-action="close-modal">Понятно</button></div>`);
}

function beginSessionEdit() {
  const session = selectedTeacherSession();
  const times = session.dateLabel.match(/\d{1,2}:\d{2}/g) || [];
  const closeTime = (session.closeAtLabel.match(/\d{1,2}:\d{2}$/) || [])[0] || '14:20';
  state.editingSessionId = session.id;
  state.queueDraft.subject = session.subject;
  state.queueDraft.work = session.work;
  state.queueDraft.group = session.group;
  state.queueDraft.date = session.timestamp.slice(0, 10);
  state.queueDraft.startTime = times[0] || session.timestamp.slice(11, 16);
  state.queueDraft.endTime = times[1] || '16:40';
  state.queueDraft.registrationClose = `${session.timestamp.slice(0, 10)}T${closeTime}`;
  state.queueDraft.format = session.format === 'Онлайн' ? 'online' : 'offline';
  state.queueDraft.room = session.room.replace('ауд. ', '');
  state.queueDraft.assessmentType = session.assessmentType;
  state.queueDraft.criteria = [...session.criteria];
  state.queueMode = session.queueType.includes('слот') ? 'slots' : session.queueType.includes('приоритет') ? 'priority' : 'sequential';
  navigate('createQueue');
}

function openEarlyCloseConfirm() {
  const session = selectedTeacherSession();
  openModal(`
    <div class="modal-icon">${icon('lock')}</div>
    <h2>Закрыть запись преждевременно?</h2>
    <p>Новые студенты больше не смогут записаться на ${session.subject} · ${session.work}. Уже записанные останутся в списке.</p>
    <div class="modal-actions"><button class="button button--secondary" type="button" data-action="close-modal">Отмена</button><button class="button button--danger" type="button" data-action="confirm-close-session">Закрыть запись</button></div>`);
}

function openGradebookConfirm() {
  openModal(`
    <div class="modal-icon">${icon('send')}</div>
    <h2>Отправить оценки?</h2>
    <p>В ведомость будут отправлены итоговые оценки всех 24 студентов группы М8О-401Б-23. После отправки изменения потребуют отдельного подтверждения.</p>
    <div class="notice notice--success">${icon('check')} Все итоговые оценки заполнены</div>
    <div class="modal-actions"><button class="button button--secondary" type="button" data-action="close-modal">Отмена</button><button class="button" type="button" data-action="confirm-gradebook">Отправить</button></div>`);
}

function exportTable(format) {
  state.exportOpen = false;
  if (format === 'CSV') {
    const rows = [['Студент', 'ЛР 4', 'ЛР 5', 'ЛР 6', 'Средний балл', 'Рекомендуемая', 'Итоговая']];
    groupGrades.forEach(student => rows.push([
      student.name, ...student.labs, student.average.toFixed(1).replace('.', ','), student.recommended, student.final,
    ]));
    const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(';')).join('\n');
    const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'itogi_M8O-401B-23.csv';
    link.click();
    URL.revokeObjectURL(url);
  } else if (format === 'PDF') {
    window.print();
  }
  render();
  showToast(format === 'Excel (.xlsx)' ? 'Выгрузка Excel подготовлена в демо-режиме' : `Таблица выгружена: ${format}`);
}

document.addEventListener('click', event => {
  if (event.target.closest('[data-demo-notification]')) {
    closeModal();
    state.role = null;
    state.pendingNotification = false;
    state.history = [];
    state.screen = 'phoneHome';
    render();
    showBookingNotification();
    return;
  }
  const demoButton = event.target.closest('[data-demo-role]');
  if (demoButton) {
    closeBookingNotification();
    state.pendingNotification = false;
    const role = demoButton.dataset.demoRole;
    closeModal();
    state.history = [];
    if (role === 'login') {
      state.role = null;
      state.screen = 'login';
    } else {
      state.role = role;
      state.screen = role === 'teacher' ? 'teacherHome' : 'studentHome';
    }
    render();
    return;
  }

  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  if (action === 'open-notification') {
    closeBookingNotification();
    if (state.role === 'student') {
      navigate('studentQueues');
    } else {
      state.pendingNotification = true;
      state.role = null;
      state.history = [];
      state.screen = 'login';
      render();
    }
    return;
  }

  if (action === 'open-launcher-app') {
    closeBookingNotification();
    state.pendingNotification = false;
    state.role = null;
    state.history = [];
    state.screen = 'login';
    render();
    return;
  }

  if (action === 'close-modal' && target.classList.contains('modal-backdrop') && event.target !== target) return;

  if (action === 'navigate') navigate(target.dataset.screen);
  if (action === 'back') goBack();
  if (action === 'toggle-password') { state.passwordVisible = !state.passwordVisible; render(); }
  if (action === 'forgot') showToast('Инструкция отправлена на резервную почту');
  if (action === 'support') showToast('Открыта форма обращения в поддержку');
  if (action === 'max-login') openMaxLogin();
  if (action === 'theme-picker') openThemePicker();
  if (action === 'set-theme') {
    state.theme = target.dataset.theme;
    localStorage.setItem('mai-lab-theme', state.theme);
    closeModal();
    render();
    showToast('Тема оформления изменена');
  }
  if (action === 'close-modal') closeModal();
  if (action === 'placeholder') showToast('Раздел доступен в полной версии приложения');
  if (action === 'open-lab') {
    state.selectedLab = target.dataset.labId;
    navigate('labResult');
  }
  if (action === 'open-student-record') {
    const record = studentQueueRecords.find(item => item.id === target.dataset.recordId);
    if (record) {
      state.selectedQueueRecord = record.id;
      navigate(record.period === 'past' ? 'pastQueueDetail' : record.screen);
    }
  }
  if (action === 'new-queue') {
    state.editingSessionId = null;
    navigate('createQueue');
  }
  if (action === 'open-session-screen') {
    state.selectedSessionId = Number(target.dataset.sessionId);
    navigate('teacherQueue');
  }
  if (action === 'queue-mode') { state.queueMode = target.dataset.mode; render(); }
  if (action === 'queue-format') { state.queueDraft.format = target.dataset.format; render(); }
  if (action === 'publication-mode') { state.queueDraft.publicationMode = target.dataset.mode; render(); }
  if (action === 'add-criterion') {
    state.queueDraft.criteria.push('Новый критерий');
    render();
  }
  if (action === 'remove-criterion') {
    if (state.queueDraft.criteria.length === 1) showToast('Оставьте хотя бы один критерий');
    else {
      state.queueDraft.criteria.splice(Number(target.dataset.index), 1);
      render();
    }
  }
  if (action === 'priority-info') openPriorityInfo();
  if (action === 'reuse-priority') applyPreviousPrioritySettings();
  if (action === 'session-period') {
    state.sessionFilters.period = target.dataset.value;
    render();
  }
  if (action === 'student-queue-period') {
    state.studentQueueFilters.period = target.dataset.value;
    state.studentQueueFilters.time = 'all';
    render();
  }
  if (action === 'edit-session') beginSessionEdit();
  if (action === 'close-session-early') openEarlyCloseConfirm();
  if (action === 'confirm-close-session') {
    const session = selectedTeacherSession();
    session.status = 'Завершена';
    session.period = 'past';
    closeModal();
    render();
    showToast('Запись закрыта преждевременно');
  }
  if (action === 'select-time') { state.selectedTime = target.dataset.time; render(); }
  if (action === 'join-queue') { navigate('myQueue'); showToast(`Вы записаны на ${state.selectedTime}`); }
  if (action === 'join-priority') { state.priorityJoined = true; render(); showToast('Вы добавлены в очередь по приоритету'); }
  if (action === 'join-sequential') { state.sequentialJoined = true; render(); showToast('Вы добавлены в конец очереди'); }
  if (action === 'leave-priority') { state.priorityJoined = false; render(); showToast('Вы покинули очередь'); }
  if (action === 'leave-sequential') { state.sequentialJoined = false; render(); showToast('Вы покинули очередь'); }
  if (action === 'reminder') showToast('Напоминание включено');
  if (action === 'leave-queue') { navigate('studentQueues'); showToast('Вы покинули очередь'); }
  if (action === 'create-queue') {
    if (state.editingSessionId !== null) {
      const session = teacherSessions.find(item => item.id === state.editingSessionId);
      if (session) {
        const draft = state.queueDraft;
        const datePrefix = draft.date === '2026-12-20' ? 'Сегодня' : draft.date === '2026-12-21' ? 'Завтра' : draft.date;
        session.subject = draft.subject;
        session.work = draft.work;
        session.group = draft.group;
        session.timestamp = `${draft.date}T${draft.startTime}:00`;
        session.dateLabel = `${datePrefix}, ${draft.startTime}–${draft.endTime}`;
        session.closeAtLabel = `${datePrefix}, ${draft.registrationClose.slice(11, 16)}`;
        session.format = draft.format === 'online' ? 'Онлайн' : 'Очно';
        session.room = draft.format === 'online' ? 'онлайн' : `ауд. ${draft.room}`;
        session.queueType = state.queueMode === 'slots' ? 'По временным слотам' : state.queueMode === 'priority' ? 'По приоритету' : 'По порядку';
        session.assessmentType = draft.assessmentType;
        session.criteria = [...draft.criteria];
        state.selectedSessionId = session.id;
      }
      state.editingSessionId = null;
      navigate('teacherQueue');
      showToast('Изменения сохранены');
    } else {
      state.selectedSessionId = 1;
      navigate('teacherQueue');
      showToast('Очередь создана');
    }
  }
  if (action === 'call-next') {
    const nextIndex = state.queue.findIndex(student => !student.processed);
    if (nextIndex >= 0) {
      state.selectedStudentIndex = nextIndex;
      navigate('studentGrade');
      showToast(`Открыта карточка: ${state.queue[nextIndex].name}`);
    } else {
      showToast('Нет студентов без результата');
    }
  }
  if (action === 'open-student') {
    state.selectedStudentIndex = Number(target.dataset.index);
    navigate('studentGrade');
  }
  if (action === 'select-grade') { state.selectedGrade = target.dataset.grade; render(); }
  if (action === 'save-grade') {
    const student = state.queue[state.selectedStudentIndex];
    const assessmentType = selectedTeacherSession().assessmentType;
    const passed = assessmentType === 'points'
      ? state.selectedPoints >= 60
      : assessmentType === 'grade'
        ? Number(state.selectedGrade) >= 3
        : ['Сдал', 'Зачёт'].includes(String(state.selectedGrade));
    if (student) {
      student.status = passed ? 'Сдал' : 'Не сдал';
      student.processed = true;
    }
    goBack();
    showToast('Результат сохранён');
  }
  if (action === 'save-results') showToast('Итоговая таблица сохранена');
  if (action === 'mark-no-show') {
    const student = state.queue[state.selectedStudentIndex];
    if (student) {
      student.status = 'Не явился';
      student.processed = true;
    }
    goBack();
    showToast(`${student?.name || 'Студент'} пропущен`);
  }
  if (action === 'toggle-export') { state.exportOpen = !state.exportOpen; render(); }
  if (action === 'export') exportTable(target.dataset.format);
  if (action === 'filter') showToast('Фильтр по студентам открыт');
  if (action === 'calculate') {
    groupGrades.forEach(student => {
      student.average = student.labs.reduce((sum, grade) => sum + grade, 0) / student.labs.length;
      student.recommended = recommendGrade(student.average);
    });
    render();
    showToast('Рекомендуемые оценки пересчитаны');
  }
  if (action === 'apply-recommended') {
    groupGrades.forEach(student => { student.final = student.recommended; });
    state.recommendationsApplied = true;
    render();
    showToast('Рекомендуемые оценки перенесены в итоговые');
  }
  if (action === 'send-gradebook') openGradebookConfirm();
  if (action === 'confirm-gradebook') {
    state.gradesSent = true;
    closeModal();
    render();
    showToast('Итоговые оценки отправлены в ведомость');
  }
  if (action === 'logout') {
    state.role = null;
    state.screen = 'login';
    state.history = [];
    render();
    showToast('Вы вышли из аккаунта');
  }
});

document.addEventListener('submit', event => {
  if (event.target.id === 'login-form') {
    event.preventDefault();
    const data = new FormData(event.target);
    const email = String(data.get('email') || '').trim().toLowerCase();
    state.role = /teacher|prepod|lecturer|varakina/.test(email) ? 'teacher' : 'student';
    state.screen = state.role === 'teacher' ? 'teacherHome' : state.pendingNotification ? 'studentQueues' : 'studentHome';
    state.pendingNotification = false;
    state.history = [];
    render();
    showToast(state.role === 'teacher' ? 'Вход выполнен как преподаватель' : 'Вход выполнен как студент');
  }

  if (event.target.id === 'max-form') {
    event.preventDefault();
    closeModal();
    state.role = 'student';
    state.screen = state.pendingNotification ? 'studentQueues' : 'studentHome';
    state.pendingNotification = false;
    state.history = [];
    render();
    showToast('Номер подтверждён через MAX');
  }
});

document.addEventListener('change', event => {
  const priorityToggle = event.target.closest('[data-action="priority-toggle"]');
  if (priorityToggle) {
    const criterion = state.priorityCriteria.find(item => item.id === priorityToggle.dataset.priorityId);
    if (!criterion) return;
    const activeCount = state.priorityCriteria.filter(item => item.enabled).length;
    if (!priorityToggle.checked && activeCount === 1) {
      priorityToggle.checked = true;
      showToast('Оставьте хотя бы один критерий');
      return;
    }
    criterion.enabled = priorityToggle.checked;
    criterion.value = criterion.enabled ? 10 : 0;
    if (criterion.enabled) rebalancePriorities(criterion.id, 10);
    else normalizePriorities();
    render();
    return;
  }

  const sessionFilter = event.target.closest('[data-action="session-filter"]');
  if (sessionFilter) {
    state.sessionFilters[sessionFilter.dataset.filter] = sessionFilter.value;
    render();
    return;
  }

  const studentQueueFilter = event.target.closest('[data-action="student-queue-filter"]');
  if (studentQueueFilter) {
    state.studentQueueFilters[studentQueueFilter.dataset.filter] = studentQueueFilter.value;
    render();
    return;
  }

  const queueSetting = event.target.closest('[data-action="queue-setting"]');
  if (queueSetting) {
    const setting = queueSetting.dataset.setting;
    state.queueDraft[setting] = queueSetting.value;
    render();
    return;
  }

  const criterionInput = event.target.closest('[data-action="criterion-input"]');
  if (criterionInput) {
    state.queueDraft.criteria[Number(criterionInput.dataset.index)] = criterionInput.value.trim() || 'Без названия';
    return;
  }

  const select = event.target.closest('[data-action="final-grade"]');
  if (!select) return;
  const index = Number(select.dataset.index);
  groupGrades[index].final = Number(select.value);
  state.recommendationsApplied = false;
  showToast(`Итоговая оценка ${groupGrades[index].name} изменена`);
});

document.addEventListener('input', event => {
  const pointsInput = event.target.closest('[data-action="points-input"]');
  if (pointsInput) {
    state.selectedPoints = Math.max(0, Math.min(100, Number(pointsInput.value) || 0));
    return;
  }
  const slider = event.target.closest('[data-action="priority-range"]');
  if (!slider) return;
  rebalancePriorities(slider.dataset.priorityId, Number(slider.value));
  syncPriorityControls();
});

render();
