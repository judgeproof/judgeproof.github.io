/* Every event the site supports: [id, code, name, group, cluster].
   group: 0 Principles, 1 Individual series, 2 Team decision making, 3 Personal finance, 4 First-year events. */
window.GR_EVENT_LIST = [
  ['pbm', 'PBM', 'Principles of Business Management', 0, 'bm'], ['pen', 'PEN', 'Principles of Entrepreneurship', 0, 'ent'], ['pfn', 'PFN', 'Principles of Finance', 0, 'fin'],
  ['pht', 'PHT', 'Principles of Hospitality & Tourism', 0, 'hosp'], ['pmk', 'PMK', 'Principles of Marketing', 0, 'mkt'],
  ['act', 'ACT', 'Accounting Applications', 1, 'fin'], ['bfs', 'BFS', 'Business Finance', 1, 'fin'],
  ['hrm', 'HRM', 'Human Resources Management', 1, 'bm'], ['ent', 'ENT', 'Entrepreneurship', 1, 'ent'],
  ['hlm', 'HLM', 'Hotel & Lodging Management', 1, 'hosp'], ['qsrm', 'QSRM', 'Quick Serve Restaurant Management', 1, 'hosp'],
  ['rfsm', 'RFSM', 'Restaurant & Food Service Management', 1, 'hosp'], ['aam', 'AAM', 'Apparel & Accessories Marketing', 1, 'mkt'],
  ['asm', 'ASM', 'Automotive Services Marketing', 1, 'mkt'], ['bsm', 'BSM', 'Business Services Marketing', 1, 'mkt'],
  ['fms', 'FMS', 'Food Marketing', 1, 'mkt'], ['mcs', 'MCS', 'Marketing Communications', 1, 'mkt'],
  ['rms', 'RMS', 'Retail Merchandising', 1, 'mkt'], ['sem', 'SEM', 'Sports & Entertainment Marketing', 1, 'mkt'],
  ['bltdm', 'BLTDM', 'Business Law & Ethics', 2, 'bm'], ['btdm', 'BTDM', 'Buying & Merchandising', 2, 'mkt'],
  ['etdm', 'ETDM', 'Entrepreneurship', 2, 'ent'], ['ftdm', 'FTDM', 'Financial Services', 2, 'fin'],
  ['htdm', 'HTDM', 'Hospitality Services', 2, 'hosp'], ['mtdm', 'MTDM', 'Marketing Management', 2, 'mkt'],
  ['stdm', 'STDM', 'Sports & Entertainment Marketing', 2, 'mkt'], ['ttdm', 'TTDM', 'Travel & Tourism', 2, 'hosp'],
  ['pfl', 'PFL', 'Personal Financial Literacy', 3, 'pfl'],
  ['ji', 'JI', 'Job Interview', 4, 'bm'], ['sell', 'SELL', 'Selling', 4, 'mkt']
];
window.GR_EVENT_GROUPS = ['Principles', 'Individual series', 'Team decision making', 'Personal finance', 'First-year events'];
