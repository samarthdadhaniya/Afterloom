export const CARDS = {
  fin: [
    { type:'fin', icon:'🏦', ic:'ic-fin', name:'HDFC Bank — Savings', detail:'A/C ●●●● 4821 · ₹2,34,510 balance · Mumbai, Bandra branch', status:'active', sl:'Active', primary:'Freeze & transfer', secondary:'Details' },
    { type:'fin', icon:'📈', ic:'ic-fin', name:'Zerodha Demat', detail:'Client ID: RK●●●21 · Holdings ₹18,42,000 · 12 equity positions', status:'active', sl:'Active', primary:'Transmission request', secondary:'Holdings' },
    { type:'fin', icon:'🏦', ic:'ic-fin', name:'SBI Fixed Deposit', detail:'₹5,00,000 · FD No: SBI●●●●41 · Matures Mar 2026', status:'active', sl:'Active', primary:'Claim FD', secondary:'Details' },
    { type:'fin', icon:'🛡️', ic:'ic-fin', name:'LIC Policy #892341', detail:'Sum assured ₹25,00,000 · Premium paid till 2024', status:'inprog', sl:'Claim filed', primary:null, secondary:'Track status' },
  ],
  gov: [
    { type:'gov', icon:'🟢', ic:'ic-gov', name:'EPFO — Provident Fund', detail:'UAN: 1009●●●●●● · Balance ₹8,21,400 · Employer: Tata Consultancy', status:'pending', sl:'Pending', primary:'File Form 20', secondary:'Details' },
    { type:'gov', icon:'📊', ic:'ic-gov', name:'Income Tax (PAN)', detail:'ABCDE1234F · Last ITR: AY 2023–24 · Refund ₹18,200 pending', status:'inprog', sl:'Processing', primary:null, secondary:'Check refund' },
    { type:'gov', icon:'🆔', ic:'ic-gov', name:'Aadhaar — UIDAI', detail:'4821 ●●●● 9012 · Linked mobile flagged inactive', status:'done', sl:'Flagged', primary:null, secondary:null },
    { type:'gov', icon:'🗳️', ic:'ic-gov', name:'Voter ID — ECI', detail:'MH/20/199/●●42 · Constituency: Mumbai North-West', status:'pending', sl:'Pending', primary:'Request deletion', secondary:'Details' },
  ],
  doc: [
    { type:'doc', icon:'🪪', ic:'ic-doc', name:'PAN Card', detail:'ABCDE1234F · Issued 2008 · Retrieved from DigiLocker', status:'done', sl:'Retrieved', primary:null, secondary:null },
    { type:'doc', icon:'🚗', ic:'ic-doc', name:'Driving Licence', detail:'MH02 20●●●●34 · Expires 2031 · RTO Mumbai Central', status:'active', sl:'Active', primary:'Request cancellation', secondary:'Details' },
    { type:'doc', icon:'🛂', ic:'ic-doc', name:'Passport', detail:'R●●●●●●8 · Expires Sep 2026 · Ministry of External Affairs', status:'active', sl:'Active', primary:'Cancel passport', secondary:'Details' },
    { type:'doc', icon:'📜', ic:'ic-doc', name:'Will & Testament', detail:'Registered Feb 2022 · Sub-Registrar, Bandra · Probate ready', status:'done', sl:'Retrieved', primary:'Initiate probate', secondary:'View will' },
  ],
  prop: [
    { type:'prop', icon:'🏠', ic:'ic-prop', name:'3BHK — Bandra West', detail:'Survey 124/A · 1,200 sq ft · Stamp value ₹1.8Cr · MahaRERA reg.', status:'pending', sl:'Pending', primary:'Begin mutation', secondary:'Records' },
    { type:'prop', icon:'🌾', ic:'ic-prop', name:'Agricultural Land, Nashik', detail:'Gut No. 88/3 · 2.5 acres · Circle rate ₹12,000/acre', status:'pending', sl:'Pending', primary:'Begin mutation', secondary:'7/12 extract' },
  ],
  sub: [
    { type:'sub', icon:'🎬', ic:'ic-sub', name:'Netflix', detail:'Premium 4K · ₹649/month · Auto-renew enabled · CC: ●●●● 4821', status:'inprog', sl:'Cancelling', primary:null, secondary:'Track' },
    { type:'sub', icon:'🎵', ic:'ic-sub', name:'Spotify', detail:'Individual plan · ₹119/month · Email: rajesh●●●●@gmail.com', status:'done', sl:'Cancelled', primary:null, secondary:null },
    { type:'sub', icon:'📦', ic:'ic-sub', name:'Amazon Prime', detail:'Annual ₹1,499 · Renews Dec 2024 · Prime Video + delivery', status:'active', sl:'Active', primary:'Cancel now', secondary:'Details' },
    { type:'sub', icon:'📱', ic:'ic-sub', name:'Jio Postpaid — ●●●● 4821', detail:'₹999/month · 5G plan · IMEI linked device detected', status:'pending', sl:'Pending', primary:'Deactivate SIM', secondary:'Details' },
    { type:'sub', icon:'🌐', ic:'ic-sub', name:'JioFiber — Home Broadband', detail:'₹1,299/month · 300Mbps plan · Bandra West address', status:'pending', sl:'Pending', primary:'Deactivate connection', secondary:'Details' },
    { type:'sub', icon:'🏥', ic:'ic-sub', name:'Bajaj Health EMI Card', detail:'Outstanding ₹48,000 · EMI ₹3,200/month · 15 months remaining', status:'active', sl:'Active', primary:'Notify Bajaj Finance', secondary:'Statement' },
  ]
};

export const TIMELINE_DATA = [
  { type:'success', icon:'✓', title:'Aadhaar flagged as inactive — UIDAI confirmed', sub:'Auto-completed · 2 min ago' },
  { type:'success', icon:'✓', title:'Spotify subscription cancelled successfully', sub:'Cancellation ref: SP–INV–20240841 · 5 min ago' },
  { type:'success', icon:'✓', title:'LIC claim Form 3825A submitted', sub:'Claim ID: LIC/MUM/2024/44821 · 12 min ago' },
  { type:'pending', icon:'⏳', title:'HDFC account freeze — awaiting branch manager sign-off', sub:'Ref: HDFC/BRN/EST/2024 · In progress' },
  { type:'info', icon:'📤', title:'EPFO Form 20 submitted — under review', sub:'UAN 100948●● · 3–5 business days expected' },
];
export const SOURCES = [
  { icon:'🔵', label:'DigiLocker — Aadhaar, PAN, licences', delay:500 },
  { icon:'🟢', label:'EPFO — Provident Fund (UAN lookup)', delay:1200 },
  { icon:'📊', label:'CDSL/NSDL — Demat account registry', delay:2000 },
  { icon:'🧾', label:'Income Tax portal — PAN & ITR status', delay:2700 },
  { icon:'🏦', label:'Account Aggregator — bank accounts', delay:3400 },
  { icon:'🏠', label:'MahaRERA — property & land records', delay:4100 },
  { icon:'📧', label:'Subscription scan — email-linked services', delay:4800 },
  { icon:'🛡️', label:'Insurance — LIC, HDFC Life policies', delay:5500 },
];
