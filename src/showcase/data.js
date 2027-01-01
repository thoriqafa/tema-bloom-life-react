export const employees = [
  { id: 1, name: 'Ayu Lestari', role: 'Product Manager', department: 'Product', status: 'Aktif', salary: 18500000 },
  { id: 2, name: 'Bima Pratama', role: 'Senior Engineer', department: 'Engineering', status: 'Aktif', salary: 24000000 },
  { id: 3, name: 'Citra Dewi', role: 'UI Designer', department: 'Design', status: 'Cuti', salary: 15250000 },
  { id: 4, name: 'Dimas Saputra', role: 'Data Analyst', department: 'Data', status: 'Aktif', salary: 16750000 },
  { id: 5, name: 'Eka Wulandari', role: 'HR Specialist', department: 'People', status: 'Aktif', salary: 13900000 },
  { id: 6, name: 'Fajar Nugroho', role: 'QA Engineer', department: 'Engineering', status: 'Probation', salary: 12400000 },
  { id: 7, name: 'Gita Maharani', role: 'Finance Lead', department: 'Finance', status: 'Aktif', salary: 21800000 },
  { id: 8, name: 'Hadi Kurniawan', role: 'DevOps Engineer', department: 'Engineering', status: 'Aktif', salary: 22600000 },
  { id: 9, name: 'Intan Permata', role: 'Content Strategist', department: 'Marketing', status: 'Cuti', salary: 13100000 },
  { id: 10, name: 'Joko Santoso', role: 'Support Lead', department: 'Operations', status: 'Aktif', salary: 14800000 },
  { id: 11, name: 'Kirana Ayu', role: 'Frontend Engineer', department: 'Engineering', status: 'Aktif', salary: 19900000 },
  { id: 12, name: 'Lukman Hakim', role: 'Backend Engineer', department: 'Engineering', status: 'Probation', salary: 17300000 },
]

export const statusTone = { Aktif: 'success', Cuti: 'warning', Probation: 'info' }
export const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID')

export const nocturneScale = [
  ['ink', '#070b0a'], ['bone', '#eef2ea'], ['chlorophyll', '#b8e62e'],
  ['aurora', '#2ee6a8'], ['ultraviolet', '#8b7bff'], ['amber', '#ffb224'],
]
export const brandScale = [
  ['brand-50', '#e9fdf4'], ['brand-100', '#d2fae8'], ['brand-200', '#a7f3d5'], ['brand-300', '#6ee9bc'],
  ['brand-400', '#2ee6a8'], ['brand-500', '#14c98d'], ['brand-600', '#0c9a6c'], ['brand-700', '#0a7a56'],
  ['brand-800', '#0a5c42'], ['brand-900', '#083d2d'], ['brand-950', '#052219'],
]
export const neutralScale = [
  ['neutral-50', '#f1f0e8'], ['neutral-100', '#e9e7db'], ['neutral-200', '#d8dcd0'], ['neutral-300', '#b9c4b6'],
  ['neutral-400', '#84968b'], ['neutral-500', '#5f7268'], ['neutral-600', '#4c5f55'], ['neutral-700', '#33453b'],
  ['neutral-800', '#1c2a23'], ['neutral-900', '#101814'], ['neutral-950', '#070b0a'],
]
export const semanticScale = [
  ['success-600', '#0c9a6c'], ['warning-600', '#c77f02'], ['danger-600', '#c62f35'], ['info-600', '#6f5df0'],
]
