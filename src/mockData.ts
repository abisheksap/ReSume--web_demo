import { DesktopSession, OpenApp, ChromeWindow } from './types';

const generateId = () => Math.random().toString(36).substring(2, 15);

const sampleApps: OpenApp[] = [
  { id: generateId(), name: 'Google Chrome', icon: '🌐', windowTitle: 'Google Chrome', category: 'browser' },
  { id: generateId(), name: 'VS Code', icon: '💻', windowTitle: 'project - Visual Studio Code', filePath: 'C:\\Users\\Dev\\project', category: 'development' },
  { id: generateId(), name: 'Slack', icon: '💬', windowTitle: 'Slack - Team Workspace', category: 'communication' },
  { id: generateId(), name: 'Spotify', icon: '🎵', windowTitle: 'Spotify - Music Player', category: 'media' },
  { id: generateId(), name: 'File Explorer', icon: '📁', windowTitle: 'Documents', filePath: 'C:\\Users\\Dev\\Documents', category: 'system' },
  { id: generateId(), name: 'Microsoft Word', icon: '📝', windowTitle: 'Report.docx - Word', filePath: 'C:\\Users\\Dev\\Documents\\Report.docx', category: 'productivity' },
  { id: generateId(), name: 'Discord', icon: '🎮', windowTitle: 'Discord', category: 'communication' },
  { id: generateId(), name: 'Notion', icon: '📋', windowTitle: 'Notion - Workspace', category: 'productivity' },
  { id: generateId(), name: 'Terminal', icon: '⬛', windowTitle: 'Windows Terminal', category: 'development' },
  { id: generateId(), name: 'Figma', icon: '🎨', windowTitle: 'Figma - Design', category: 'development' },
  { id: generateId(), name: 'Postman', icon: '📮', windowTitle: 'Postman - API Testing', category: 'development' },
  { id: generateId(), name: 'Outlook', icon: '📧', windowTitle: 'Outlook - Email', category: 'communication' },
  { id: generateId(), name: 'Notepad++', icon: '📄', windowTitle: 'config.json - Notepad++', filePath: 'C:\\config.json', category: 'editor' },
  { id: generateId(), name: 'OBS Studio', icon: '📹', windowTitle: 'OBS Studio', category: 'media' },
  { id: generateId(), name: 'Teams', icon: '👥', windowTitle: 'Microsoft Teams', category: 'communication' },
  { id: generateId(), name: 'Docker Desktop', icon: '🐳', windowTitle: 'Docker Desktop', category: 'development' },
  { id: generateId(), name: 'Excel', icon: '📊', windowTitle: 'Budget.xlsx - Excel', filePath: 'C:\\Users\\Dev\\Budget.xlsx', category: 'productivity' },
  { id: generateId(), name: 'PowerPoint', icon: '📽️', windowTitle: 'Presentation.pptx', filePath: 'C:\\Users\\Dev\\Presentation.pptx', category: 'productivity' },
];

const sampleChromeWindows: ChromeWindow[] = [
  {
    id: generateId(),
    tabs: [
      { id: generateId(), title: 'GitHub - Dashboard', url: 'https://github.com', pinned: true },
      { id: generateId(), title: 'Stack Overflow - React Hooks', url: 'https://stackoverflow.com/questions/react-hooks' },
      { id: generateId(), title: 'MDN Web Docs - JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
      { id: generateId(), title: 'npm - tailwindcss', url: 'https://www.npmjs.com/package/tailwindcss' },
      { id: generateId(), title: 'Vercel Dashboard', url: 'https://vercel.com/dashboard', pinned: true },
    ],
  },
  {
    id: generateId(),
    tabs: [
      { id: generateId(), title: 'YouTube - Coding Tutorial', url: 'https://youtube.com/watch?v=abc123' },
      { id: generateId(), title: 'Twitter / X', url: 'https://x.com/home', pinned: true },
      { id: generateId(), title: 'Reddit - r/programming', url: 'https://reddit.com/r/programming' },
    ],
  },
  {
    id: generateId(),
    tabs: [
      { id: generateId(), title: 'Gmail - Inbox', url: 'https://mail.google.com', pinned: true },
      { id: generateId(), title: 'Google Calendar', url: 'https://calendar.google.com' },
      { id: generateId(), title: 'Google Drive', url: 'https://drive.google.com' },
      { id: generateId(), title: 'Amazon - Shopping', url: 'https://amazon.com' },
      { id: generateId(), title: 'ChatGPT', url: 'https://chat.openai.com' },
      { id: generateId(), title: 'Figma - Design System', url: 'https://figma.com/file/xyz' },
      { id: generateId(), title: 'Jira Board', url: 'https://myteam.atlassian.net/jira' },
    ],
  },
];

function pickRandom<T>(arr: T[], min: number, max: number): T[] {
  const count = Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function pickRandomWindows(): ChromeWindow[] {
  const count = Math.floor(Math.random() * 3) + 1;
  return sampleChromeWindows.slice(0, count).map(w => ({
    ...w,
    id: generateId(),
    tabs: w.tabs.slice(0, Math.floor(Math.random() * w.tabs.length) + 2).map(t => ({ ...t, id: generateId() })),
  }));
}

const sessionNames = [
  'Morning Work Session',
  'Deep Focus Mode',
  'Meeting Prep',
  'End of Day Snapshot',
  'Research & Learning',
  'Design Sprint',
  'Code Review Session',
  'Client Presentation Prep',
  'Bug Fixing Marathon',
  'Quick Break Save',
  'Project Planning',
  'Documentation Writing',
  'Pre-Shutdown Save',
  'Weekend Project',
  'Debug Session',
];

const tagOptions = ['work', 'personal', 'project-alpha', 'urgent', 'research', 'design', 'coding', 'meeting', 'review', 'planning'];

export function generateMockSessions(): DesktopSession[] {
  const sessions: DesktopSession[] = [];
  const now = Date.now();

  for (let i = 0; i < 12; i++) {
    const hoursAgo = Math.floor(Math.random() * 720); // up to 30 days
    sessions.push({
      id: generateId(),
      name: sessionNames[i % sessionNames.length],
      timestamp: now - hoursAgo * 60 * 60 * 1000,
      apps: pickRandom(sampleApps, 3, 8).map(a => ({ ...a, id: generateId() })),
      chromeWindows: pickRandomWindows(),
      notes: i % 3 === 0 ? 'Important session - had critical work open' : undefined,
      tags: pickRandom(tagOptions, 1, 3),
      isFavorite: i % 4 === 0,
      isAutoSave: i % 2 === 0,
    });
  }

  return sessions.sort((a, b) => b.timestamp - a.timestamp);
}

export function createNewSession(name: string, isAutoSave: boolean = false): DesktopSession {
  return {
    id: generateId(),
    name,
    timestamp: Date.now(),
    apps: pickRandom(sampleApps, 4, 10).map(a => ({ ...a, id: generateId() })),
    chromeWindows: pickRandomWindows(),
    tags: [],
    isFavorite: false,
    isAutoSave,
  };
}
