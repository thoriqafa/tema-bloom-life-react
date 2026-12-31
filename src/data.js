// Data contoh untuk preview tema — bukan data asli.
export const MENU = [
  'Overview', 'Wellbeing', 'Calendar', 'Agenda', 'Habits', 'Goals',
  'Bookshelf', 'Journal', 'Budget', 'Photos', 'Self care', 'Body',
  'Home', 'Travel', 'Health', 'Medication', 'Settings',
]

// Menu yang membuka halaman yang sama dengan menu lain
export const MENU_ALIAS = {
  Calendar: 'Agenda',
  Photos: 'HomeBodyPhotos',
  Body: 'HomeBodyPhotos',
  Home: 'HomeBodyPhotos',
}

export const HABITS = [
  { name: 'Morning pages', color: '#f7a8c4', done: true },
  { name: 'Stretch', color: '#ffd9a0', done: true },
  { name: 'Read 10 pages', color: '#b8e6c9', done: true },
  { name: 'No phone 1h', color: '#a8d8f7', done: false },
  { name: 'Gratitude', color: '#d9c2f7', done: true },
  { name: 'Walk outside', color: '#f7c4a8', done: false },
]

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const INITIAL_TASKS = [
  { id: 't1', day: 'Mon', title: 'Dentist 09.00', color: '#d3e7fd', done: false },
  { id: 't2', day: 'Mon', title: 'Buy flowers', color: '#ffd9e8', done: true },
  { id: 't3', day: 'Tue', title: 'Yoga class', color: '#cdeedd', done: false },
  { id: 't4', day: 'Tue', title: 'Call mum', color: '#ffe0cc', done: false },
  { id: 't5', day: 'Wed', title: 'Deep work block', color: '#e6dcfb', done: false },
  { id: 't6', day: 'Thu', title: 'Groceries', color: '#fdeec0', done: false },
  { id: 't7', day: 'Fri', title: 'Date night', color: '#ffd9e8', done: false },
  { id: 't8', day: 'Sat', title: 'Farmers market', color: '#cdeedd', done: false },
  { id: 't9', day: 'Sun', title: 'Slow morning', color: '#d3e7fd', done: false },
]

export const BOOKS = [
  { id: 'b1', title: 'The Creative Act', author: 'Rick Rubin', color: '#f2c94c', page: 95, total: 432 },
  { id: 'b2', title: 'Atomic Habits', author: 'James Clear', color: '#a8d8f7', page: 210, total: 320 },
  { id: 'b3', title: 'The Midnight Library', author: 'Matt Haig', color: '#d9c2f7', page: 0, total: 304 },
  { id: 'b4', title: 'Sapiens', author: 'Yuval Noah Harari', color: '#f7c4a8', page: 140, total: 443 },
  { id: 'b5', title: 'Ikigai', author: 'Héctor García', color: '#b8e6c9', page: 88, total: 208 },
  { id: 'b6', title: 'Deep Work', author: 'Cal Newport', color: '#f7a8c4', page: 0, total: 304 },
  { id: 'b7', title: 'The Alchemist', author: 'Paulo Coelho', color: '#ffd9a0', page: 167, total: 167 },
  { id: 'b8', title: 'Wabi Sabi', author: 'Beth Kempton', color: '#e6dcfb', page: 42, total: 256 },
]

export const BUDGET_CATEGORIES = [
  { name: 'Food', amount: 186.5, color: '#f7a8c4' },
  { name: 'Home', amount: 142.0, color: '#7c5cff' },
  { name: 'Joy', amount: 98.0, color: '#f2c94c' },
  { name: 'Transport', amount: 60.0, color: '#6fd3b5' },
]

export const INITIAL_JARS = [
  { id: 'paris', name: 'My Paris fund', saved: 500, goal: 800, color: '#f7a8c4' },
  { id: 'rainy', name: 'Rainy day', saved: 120, goal: 500, color: '#a8d8f7' },
]

export const MOOD_COLORS = ['#f2edf7', '#ffd9e8', '#fdeec0', '#cdeedd', '#d3e7fd', '#e6dcfb']
export const MOOD_LABELS = ['Empty', 'Tender', 'Bright', 'Calm', 'Deep', 'Dreamy']

export const CHORES = [
  { room: 'Kitchen', tasks: ['Wipe counters', 'Water the basil'] },
  { room: 'Living room', tasks: ['Fold the blanket', 'Dust the shelf'] },
  { room: 'Bathroom', tasks: ['Fresh towels'] },
  { room: 'Bedroom', tasks: ['Change sheets', 'Open windows 10 min'] },
]

export const MOVEMENT = [
  { day: 'Mon', minutes: 25 }, { day: 'Tue', minutes: 40 },
  { day: 'Wed', minutes: 15 }, { day: 'Thu', minutes: 45 },
  { day: 'Fri', minutes: 30 }, { day: 'Sat', minutes: 60 },
  { day: 'Sun', minutes: 20 },
]

export const PHOTOS = [
  'linear-gradient(135deg,#f7a8c4,#c2187a)', 'linear-gradient(135deg,#a8d8f7,#7c5cff)',
  'linear-gradient(135deg,#fdeec0,#f7c4a8)', 'linear-gradient(135deg,#b8e6c9,#6fd3b5)',
  'linear-gradient(135deg,#e6dcfb,#f7a8c4)', 'linear-gradient(135deg,#43102f,#c2187a)',
  'linear-gradient(135deg,#d3e7fd,#b8e6c9)', 'linear-gradient(135deg,#ffe0cc,#ffd9e8)',
]
