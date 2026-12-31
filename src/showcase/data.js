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

export const brandScale = [
  ['brand-50', '#faf5fb'], ['brand-100', '#f3e8f5'], ['brand-200', '#e5cdea'], ['brand-300', '#d0a3d9'],
  ['brand-400', '#b471c2'], ['brand-500', '#9649a6'], ['brand-600', '#7c3489'], ['brand-700', '#652a6f'],
  ['brand-800', '#54245c'], ['brand-900', '#471f4e'], ['brand-950', '#2c0f33'],
]
export const neutralScale = [
  ['neutral-50', '#f8f9fb'], ['neutral-100', '#eef0f4'], ['neutral-200', '#dde1e9'], ['neutral-300', '#c3cad6'],
  ['neutral-400', '#98a2b5'], ['neutral-500', '#6f7a8f'], ['neutral-600', '#556075'], ['neutral-700', '#434c5e'],
  ['neutral-800', '#2c3342'], ['neutral-900', '#1b202c'], ['neutral-950', '#11151f'],
]
export const semanticScale = [
  ['success-600', '#0c7f3f'], ['warning-600', '#b96e02'], ['danger-600', '#b42318'], ['info-600', '#175cb3'],
]
