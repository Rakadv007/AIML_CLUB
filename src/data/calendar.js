/* ---------- Club calendar ----------
   Each entry starts a run of days that lasts until the next entry.
   Four letters = 1st year, 2nd Regular, 3rd/4th year, 2nd PBL.
   F free, H holiday/end-sem/break, L lab exam, S sem-in/mid-term. */
export const RUNS = `2026-12-01:FHHF 2026-12-14:FHHS 2026-12-17:SHHS 2026-12-20:SHHF 2026-12-22:SFFF
2026-12-24:FFFF 2027-01-11:HHHH 2027-01-17:FFFF 2027-01-18:LFFL 2027-01-24:FFFF
2027-01-26:HHHH 2027-01-27:FFFF 2027-02-01:HSFH 2027-02-04:HFFH 2027-02-08:HFSH
2027-02-09:FFSF 2027-02-14:FFFF 2027-03-06:HHHH 2027-03-07:FFFF 2027-03-10:HHHH
2027-03-11:FSFF 2027-03-14:FFFF 2027-03-15:FFLF 2027-03-21:FFFF 2027-03-22:SLFS
2027-03-26:HHHH 2027-03-27:SLFS 2027-03-28:FFFF 2027-04-07:HHHH 2027-04-08:FFFF
2027-04-12:FHSF 2027-04-14:HHHH 2027-04-16:FHSF 2027-04-18:FHFF 2027-04-19:LHHL
2027-04-25:FHHF 2027-05-02:FHHH 2027-05-03:HHHH 2027-05-31:FFFF 2027-06-14:FSSF
2027-06-16:FFFF 2027-06-18:SLLS 2027-06-20:FFFF 2027-06-29:LFFL 2027-07-01:FFFF
2027-07-05:FSSF 2027-07-07:FFFF 2027-07-08:HHHH 2027-07-13:FFFF 2027-08-13:HHHH
2027-08-14:FFFF 2027-08-15:HHHH 2027-08-16:FFFF 2027-08-24:HHHH 2027-08-25:FFFF
2027-09-04:HHHH 2027-09-05:FFFF 2027-10-02:HHHH 2027-10-03:FFFF 2027-10-04:HHHH
2027-10-10:FFFF 2027-10-29:HHHH 2027-10-31:FFFF 2027-12-25:HHHH 2027-12-26:FFFF`
export const END = '2027-12-31'

// Holiday names. "|6" means the holiday runs for 6 days.
export const HOL = {
  '2027-01-11': 'Pongal|6',
  '2027-01-26': 'Republic Day (social service)',
  '2027-03-06': 'Maha Sivarathri',
  '2027-03-10': 'Ramzan',
  '2027-03-26': 'Good Friday (optional)',
  '2027-04-07': 'Ugadi',
  '2027-04-14': 'Ambedkar Jayanthi',
  '2027-04-15': 'Sri Ramanavami',
  '2027-05-17': 'Bakrid (optional)',
  '2027-08-13': 'Varalakshmi Vratham',
  '2027-08-15': 'Independence Day (social service)',
  '2027-08-24': 'Krishnashtami',
  '2027-09-04': 'Vinayaka Chavithi',
  '2027-10-02': 'Gandhi Jayanthi (social service)',
  '2027-10-04': 'Dussehra|6',
  '2027-10-29': 'Deepavali',
  '2027-10-30': 'Day after Deepavali (tentative)',
  '2027-12-25': 'Christmas',
}
// The four groups: [short label, full name]
export const GR = [
  ['1st', '1st year'],
  ['2R', '2nd year Regular'],
  ['3/4', '3rd and 4th year'],
  ['2P', '2nd year PBL'],
]
export const ST = { F: 'Free', H: 'Holiday, end-sem or break', L: 'Lab exam', S: 'Sem-in or mid-term' }
export const CO = { F: '#f8f1e2', H: 'var(--H)', L: 'var(--L)', S: 'var(--S)' }
