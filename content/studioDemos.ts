export const demo = {
  typing: 'Typing…',
  send: 'Send test message',
  sample: 'Sample data',
  salesCurve: 'M0 64 L20 57 L40 58 L80 47 L100 55 L120 53 L140 37 L160 39 L180 31 L200 38 L220 35 L240 44 L260 30 L280 23 L300 30 L320 15 L340 31 L360 37 L380 34 L400 22 L420 26 L440 15 L460 24 L480 16 L498 10',
} as const;

export const BRANCH_STOCK_DATA = {
  Dhaka: { skus: '1,248 SKUs', value: '৳42.8L', status: 'Synced · 14s ago' },
  Chattogram: { skus: '842 SKUs', value: '৳24.6L', status: 'Synced · 28s ago' },
  Sylhet: { skus: '519 SKUs', value: '৳16.8L', status: 'Synced · 41s ago' },
} as const;

export const SHOPBOT_PRESETS: Record<string, string> = {
  'Hi! Do you have the black hoodie in size L?':
    'Ji ache! Premium Fleece Black Hoodie, size L, ৳1,490. 6 pcs stock e ache. Dhanmondi te 24h delivery.',
  'Apnader kache blue kurta M size ache?':
    'Ji ache! Blue cotton kurta, size M, ৳1,450. 3 ta stock e ache. Order korte chan?',
};

export const INVENTORY_ROWS = [
  { product: 'Cotton Panjabi, M', branch: 'Dhaka', qty: 412, status: 'OK' },
  { product: 'Rice 25kg bag', branch: 'Ctg', qty: 18, status: 'Low' },
  { product: 'LED Bulb 12W', branch: 'Sylhet', qty: 960, status: 'OK' },
];

export const ERP_FLOW = [
    { title: 'Sale at Branch 04 POS', tag: 'POS' },
    { title: 'Stock updated in warehouse', tag: 'SYNC' },
    { title: 'Ledger & VAT posted', tag: 'ACCOUNTS' },
    { title: 'Head office dashboard live', tag: 'LIVE' },
  ];

export const preview = {
  sample: 'Sample data',
  featuredChat: ['Price of the blue kurti?', '৳1,250, sizes M, L, XL in stock. Should I reserve one for you?', 'হ্যাঁ, L সাইজ'],
  chatTitle: 'Ambriun AI',
  presets: ['Black hoodie', 'Blue kurta'],
  ask: 'Choose a product to ask about',
  lead: 'New lead from WhatsApp, 3 laptops, Dhaka delivery.',
  captured: 'Added to CRM',
  sales: 'Sales overview',
  period: 'This month',
  stock: 'ERP · Stock',
  branch: 'Select branch',
  metrics: [['Revenue', '৳12.4L', '+18.2%'], ['Orders', '1,284', '+9.4%'], ['AI replies', '3,912', '24/7']],
  inventory: 'Inventory',
  all: 'All branches',
  columns: ['Product', 'Branch', 'Qty', 'Status'],
  stats: [['Stock value', '৳84.2L'], ['Low stock', '23 SKUs'], ['Branches', '12']],
  request: 'New PO',
  requested: 'Draft purchase order',
  close: 'Close draft',
  attendance: 'Attendance',
  time: 'Checked in 09:02',
  leave: 'Apply leave',
  applied: 'Leave requested',
  month: 'October payroll',
  run: 'Run payroll',
  finished: 'Payroll calculated',
  reset: 'Reset',
  today: [['Present today', '482 /510'], ['On leave', '17'], ['Net payable', '৳96.8L']],
  requests: ['Leave request · 2 days', 'Overtime · 6h'],
  approve: 'Approve',
  approved: 'Approved',
  days: 'Attendance · last 14 days',
  rate: '94.6%',
  attendanceBars: [84,91,92,86,89,93,86,91,97,88,92,90,95,98],
} as const;
