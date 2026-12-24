/* ============================== DATA MODEL ============================== */

const TZ_OFFSETS = { CST:-6, MST:-7, PST:-8, EST:-5, IST:5.5, PHT:8 };
const TZ_LABELS = { CST:"Central (CST)", MST:"Mountain (MST)", PST:"Pacific (PST)", EST:"Eastern (EST)", IST:"India (IST)", PHT:"Philippines (PHT)" };

const DEFAULT_STATE = {
  agents: {
    lucy:     {name:"Lucy",      group:"core", shift:"A", start:"07:30", end:"16:30", days:[1,2,3,4,5]},
    german:   {name:"Germán",    group:"core", shift:"A", start:"07:30", end:"16:30", days:[1,2,3,4,5]},
    esteban:  {name:"Esteban",   group:"core", shift:"A", start:"07:30", end:"16:30", days:[1,2,3,4,5], weekendNote:"Also covers weekend daytime: Sun 6:00 AM–3:00 PM"},
    aleja:    {name:"Aleja",     group:"core", shift:"Gap+A", start:"06:00", end:"15:00", days:[1,2,3,4,5], note:"Chat coverage limited to 6:00–7:30 AM on 7:30-start weeks, or 6:00–9:00 AM on 9:00-start weeks (replaces Kamal's early window; replaces Jessica in the rotation)."},
    jonathan: {name:"Jonathan",  group:"core", shift:"A", start:"07:30", end:"16:30", days:[1,2,3,4,5]},
    santiago: {name:"Santiago",  group:"core", shift:"B", start:"09:00", end:"18:00", days:[1,2,3,4,5]},
    mariana:  {name:"Mariana",   group:"core", shift:"B", start:"09:00", end:"18:00", days:[1,2,3,4,5]},
    seb:      {name:"Sebastian", group:"core", shift:"B", start:"09:00", end:"18:00", days:[1,2,3,4,5], weekendNote:"Also covers weekend daytime: Sat 10:00 AM–7:00 PM"},
    obed:     {name:"Obed",      group:"core", shift:"B", start:"09:00", end:"18:00", days:[1,2,3,4,5]},
    andres:   {name:"Andres",    group:"core", shift:"B", start:"09:00", end:"18:00", days:[1,2,3,4,5]},
    aaron:    {name:"Aaron",     group:"gap", start:"05:00", end:"14:00", days:[1,2,3,4,5], chatWindow:["05:15","07:30"], note:"Handoff to Shift A at 7:30 AM. Kamal (formerly 3:00–9:00 AM) has been removed from rotation."},
    dante:    {name:"Dante",     group:"gap", start:"09:00", end:"20:00", days:[0,1,2,3], note:"Sun–Wed. Chat coverage roughly Sun 3:00–7:00 PM (handoff Princess/APAC ~7 PM) and Mon ~5:30–7:00 PM (handoff Albert ~7 PM / Karr ~6 PM). Also covers Sun 9:00 AM–8:00 PM weekend daytime."},
  },
  apacAgents: {
    princess:{name:"Princess", note:"Off at 5:00 AM CST, Monday–Friday."},
    ellen:   {name:"Ellen",    note:"Off at 6:00 AM CST, Wednesday–Sunday."},
    karr:    {name:"Karr",     note:"Off at 2:00 AM CST, Monday–Friday."},
  },
  // Explicit dated weeks (source of truth). Auto-generation appends more of these.
  weeks: [
    {weekStart:"2026-07-27", label:"Week 1",  primary:[{agent:"lucy"}], backup1:[{agent:"santiago"}], backup2:[{agent:"andres",window:["16:30","18:00"]}]},
    {weekStart:"2026-08-03", label:"Week 2",  primary:[{agent:"german"}], backup1:[{agent:"mariana"}], backup2:[{agent:"obed",window:["16:30","18:00"]}]},
    {weekStart:"2026-08-10", label:"Week 3",  special:true, notes:"Split week.",
      primary:[{agent:"esteban",days:"M–Th"},{agent:"seb",days:"F"}],
      backup1:[{agent:"seb",days:"Tu–Th"},{agent:"obed",days:"M"},{agent:"andres",days:"F"}],
      backup2:[{agent:"santiago",days:"Tu–Th",window:["16:30","18:00"]},{agent:"german",days:"F",window:["07:30","09:00"]}]},
    {weekStart:"2026-08-17", label:"Week 4",  primary:[{agent:"aleja"}], backup1:[{agent:"obed"}], backup2:[{agent:"santiago",window:["16:30","18:00"]}]},
    {weekStart:"2026-08-24", label:"Week 5",  primary:[{agent:"jonathan"}], backup1:[{agent:"andres"}], backup2:[{agent:"seb",window:["16:30","18:00"]}]},
    {weekStart:"2026-08-31", label:"Week 6",  primary:[{agent:"santiago"}], backup1:[{agent:"lucy"}], backup2:[{agent:"aleja",window:["06:00","09:00"],note:"Early gap coverage — main chat starts 9:00 AM this week"}]},
    {weekStart:"2026-09-07", label:"Week 7",  primary:[{agent:"mariana"}], backup1:[{agent:"german"}], backup2:[{agent:"jonathan",window:["07:30","09:00"]}]},
    {weekStart:"2026-09-14", label:"Week 8",  special:true, notes:"Split week.",
      primary:[{agent:"seb",days:"Tu–F"},{agent:"esteban",days:"M"},{agent:"aleja",days:"M/F"},{agent:"jonathan",days:"M/F"}],
      backup1:[{agent:"esteban",days:"Tu–Th"}],
      backup2:[{agent:"lucy",days:"Tu–F",window:["07:30","09:00"]},{agent:"santiago",days:"M",window:["16:30","18:00"]}]},
    {weekStart:"2026-09-21", label:"Week 9",  primary:[{agent:"obed"}], backup1:[{agent:"aleja",note:"⚠ Aleja's fixed hours (6–3) end before Shift B (9–6) does — no confirmed backup1 owner after 3 PM this week."}], backup2:[{agent:"german",window:["07:30","09:00"]}]},
    {weekStart:"2026-09-28", label:"Week 10", primary:[{agent:"andres"}], backup1:[{agent:"jonathan"}], backup2:[{agent:"esteban",window:["07:30","09:00"]}]},
    {weekStart:"2026-10-05", label:"Cycle 2 · Week 1", cycleReset:true, primary:[{agent:"lucy"}], backup1:[{agent:"santiago"}], backup2:[{agent:"andres",window:["16:30","18:00"]}]},
  ],
  // Abstract 10-week pattern used only for auto-generating future weeks.
  pattern: [
    {primary:[{agent:"lucy"}], backup1:[{agent:"santiago"}], backup2:[{agent:"andres",window:["16:30","18:00"]}]},
    {primary:[{agent:"german"}], backup1:[{agent:"mariana"}], backup2:[{agent:"obed",window:["16:30","18:00"]}]},
    {special:true, notes:"Split week.",
      primary:[{agent:"esteban",days:"M–Th"},{agent:"seb",days:"F"}],
      backup1:[{agent:"seb",days:"Tu–Th"},{agent:"obed",days:"M"},{agent:"andres",days:"F"}],
      backup2:[{agent:"santiago",days:"Tu–Th",window:["16:30","18:00"]},{agent:"german",days:"F",window:["07:30","09:00"]}]},
    {primary:[{agent:"aleja"}], backup1:[{agent:"obed"}], backup2:[{agent:"santiago",window:["16:30","18:00"]}]},
    {primary:[{agent:"jonathan"}], backup1:[{agent:"andres"}], backup2:[{agent:"seb",window:["16:30","18:00"]}]},
    {primary:[{agent:"santiago"}], backup1:[{agent:"lucy"}], backup2:[{agent:"aleja",window:["06:00","09:00"]}]},
    {primary:[{agent:"mariana"}], backup1:[{agent:"german"}], backup2:[{agent:"jonathan",window:["07:30","09:00"]}]},
    {special:true, notes:"Split week.",
      primary:[{agent:"seb",days:"Tu–F"},{agent:"esteban",days:"M"},{agent:"aleja",days:"M/F"},{agent:"jonathan",days:"M/F"}],
      backup1:[{agent:"esteban",days:"Tu–Th"}],
      backup2:[{agent:"lucy",days:"Tu–F",window:["07:30","09:00"]},{agent:"santiago",days:"M",window:["16:30","18:00"]}]},
    {primary:[{agent:"obed"}], backup1:[{agent:"aleja"}], backup2:[{agent:"german",window:["07:30","09:00"]}]},
    {primary:[{agent:"andres"}], backup1:[{agent:"jonathan"}], backup2:[{agent:"esteban",window:["07:30","09:00"]}]},
  ],
  ooo: {}, // { "2026-09-30": ["aaron","lucy"] }
  pin: null,
  scheduleDataVersion: 2, // bump when weeks/pattern corrections need to overwrite saved data
  leaves: [], // { id, agentId, startDate, endDate, reason }
};

/* ============================== PERSISTENCE ============================== */
const STORAGE_KEY = "wfm_scheduler_v1";
// Read-only viewer mode: used on the public GitHub Pages site (or with ?view=1).
// Viewers always see the published snapshot in schedule.json and can never edit or save.
const VIEW_ONLY = /\.github\.io$/.test(location.hostname) || /[?&]view=1/.test(location.search);
let STATE = null;
function loadState(){
  if(VIEW_ONLY){ STATE = JSON.parse(JSON.stringify(DEFAULT_STATE)); return; }
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw){
      STATE = JSON.parse(raw);
      // Migrate: if the saved schedule predates a correction to the dated weeks/pattern,
      // overwrite just that part (keep agents, OOO history, and PIN as the user set them).
      if((STATE.scheduleDataVersion||0) < DEFAULT_STATE.scheduleDataVersion){
        STATE.weeks = JSON.parse(JSON.stringify(DEFAULT_STATE.weeks));
        STATE.pattern = JSON.parse(JSON.stringify(DEFAULT_STATE.pattern));
        STATE.scheduleDataVersion = DEFAULT_STATE.scheduleDataVersion;
        saveState();
      }
      if(!STATE.leaves) { STATE.leaves = []; saveState(); }
      return;
    }
  }catch(e){}
  STATE = JSON.parse(JSON.stringify(DEFAULT_STATE));
}
function saveState(){ if(VIEW_ONLY) return; localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); }
loadState();

let editMode = false;
let selectedTz = localStorage.getItem("wfm_tz") || "CST";

/* ============================== DATE / TIME HELPERS ============================== */
function pad(n){ return n<10?"0"+n:""+n; }
function hhmmToMin(hhmm){ const [h,m]=hhmm.split(":").map(Number); return h*60+m; }
function minToHHMM(min){ min=((min%1440)+1440)%1440; return pad(Math.floor(min/60))+":"+pad(min%60); }
function fmt12(hhmm){
  let [h,m]=hhmm.split(":").map(Number);
  const ap = h>=12?"PM":"AM"; let h12=h%12; if(h12===0)h12=12;
  return h12+":"+pad(m)+" "+ap;
}
function dateStrToUTCDate(s){ return new Date(s+"T00:00:00Z"); }
function daysBetween(a,b){ return Math.round((b-a)/86400000); }
function addDays(dateStr, n){ const d=dateStrToUTCDate(dateStr); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); }
function todayIsoUTC(){ return new Date().toISOString().slice(0,10); }

// ---- US Daylight Saving Time (2nd Sunday of March – 1st Sunday of November) ----
// Only CST/MST/PST/EST observe this. IST and PHT never shift.
function nthSundayUTC(year, month1to12, n){
  let d = new Date(Date.UTC(year, month1to12-1, 1));
  let count=0;
  while(true){
    if(d.getUTCDay()===0){ count++; if(count===n) return d; }
    d.setUTCDate(d.getUTCDate()+1);
  }
}
function isUSDST(dateIso){
  const d = dateStrToUTCDate(dateIso);
  const year = d.getUTCFullYear();
  const start = nthSundayUTC(year,3,2);   // 2nd Sunday of March
  const end = nthSundayUTC(year,11,1);    // 1st Sunday of November
  return d>=start && d<end;
}
const DST_OBSERVING = {CST:true, MST:true, PST:true, EST:true, IST:false, PHT:false};
// Effective UTC offset for a timezone on a given calendar date (accounts for US DST; IST/PHT are fixed).
function tzOffsetOn(tz, dateIso){
  const base = TZ_OFFSETS[tz];
  if(!DST_OBSERVING[tz]) return base;
  const iso = dateIso || todayIsoUTC();
  return isUSDST(iso) ? base+1 : base;
}
function tzAbbrevOn(tz, dateIso){
  if(!DST_OBSERVING[tz]) return tz;
  const iso = dateIso || todayIsoUTC();
  const daylight = isUSDST(iso);
  const map = { CST:["CST","CDT"], MST:["MST","MDT"], PST:["PST","PDT"], EST:["EST","EDT"] };
  return daylight ? map[tz][1] : map[tz][0];
}
// "Now" as a wall-clock breakdown in CST/CDT (whichever is currently in effect)
function nowInCST(){
  const utcNow = new Date();
  const provisionalIso = utcNow.toISOString().slice(0,10);
  const offset = tzOffsetOn("CST", provisionalIso);
  const shifted = new Date(utcNow.getTime() + offset*3600000);
  return {
    y:shifted.getUTCFullYear(), m:shifted.getUTCMonth(), d:shifted.getUTCDate(),
    dow:shifted.getUTCDay(), hh:shifted.getUTCHours(), mm:shifted.getUTCMinutes(),
    iso: shifted.toISOString().slice(0,10),
    minutes: shifted.getUTCHours()*60+shifted.getUTCMinutes()
  };
}
function nowInTz(tz){
  const utcNow = new Date();
  const provisionalIso = utcNow.toISOString().slice(0,10);
  const offset = tzOffsetOn(tz, provisionalIso);
  const shifted = new Date(utcNow.getTime() + offset*3600000);
  return {
    hh:shifted.getUTCHours(), mm:shifted.getUTCMinutes(),
    dow:shifted.getUTCDay(),
    label: pad(shifted.getUTCHours())+":"+pad(shifted.getUTCMinutes())
  };
}
// Converts a wall-clock HH:MM from one zone to another, DST-aware for the given calendar date
// (defaults to today when no date context applies, e.g. the Roster tab's generic hours).
function convertHHMM(hhmm, fromTz, toTz, dateIso){
  const iso = dateIso || todayIsoUTC();
  const fromOff = tzOffsetOn(fromTz, iso);
  const toOff = tzOffsetOn(toTz, iso);
  const mins = hhmmToMin(hhmm) + (toOff-fromOff)*60;
  return minToHHMM(Math.round(mins));
}

const DOW_LABEL = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
function daysStringIncludes(daysStr, dow){
  // dow: 0=Sun..6=Sat. daysStr examples: "M–Th","Tu–F","M/F","F","M"
  if(!daysStr) return true; // no restriction = all standard week days (handled by caller for weekday range)
  const map = {M:1,Tu:2,W:3,Th:4,F:5,Sa:6,Su:0};
  const s = daysStr.replace(/\s/g,"");
  if(s.includes("/")){
    return s.split("/").some(tok=>map[tok]===dow);
  }
  if(s.includes("–")||s.includes("-")){
    const parts = s.split(/–|-/);
    const startTok=parts[0], endTok=parts[1];
    const order=["Su","M","Tu","W","Th","F","Sa"];
    const oi = k=>order.indexOf(k);
    const startI = oi(startTok), endI = oi(endTok);
    const dowOrderIdx = dow; // Su=0..Sa=6 matches "order" array index
    if(startI<=endI) return dowOrderIdx>=startI && dowOrderIdx<=endI;
    return dowOrderIdx>=startI || dowOrderIdx<=endI;
  }
  return map[s]===dow;
}

/* ============================== ROTATION RESOLUTION ============================== */
function getWeekForDate(iso){
  const weeks = STATE.weeks.slice().sort((a,b)=>a.weekStart<b.weekStart?-1:1);
  let match=null;
  for(const w of weeks){ if(w.weekStart<=iso) match=w; else break; }
  if(!match) return weeks[0];
  // is iso within 7 days of match.weekStart?
  const diff = daysBetween(dateStrToUTCDate(match.weekStart), dateStrToUTCDate(iso));
  if(diff>=7){
    // no explicit week covers this date — synthesize using pattern continuation
    return synthesizeFutureWeek(iso, weeks[weeks.length-1]);
  }
  return match;
}
function synthesizeFutureWeek(iso, lastWeek){
  const stepsAhead = Math.floor(daysBetween(dateStrToUTCDate(lastWeek.weekStart), dateStrToUTCDate(iso))/7);
  const weekStart = addDays(lastWeek.weekStart, stepsAhead*7);
  const patternIdx = stepsAhead % STATE.pattern.length;
  const p = STATE.pattern[patternIdx];
  const label = patternIdx===0 ? "Cycle · Week 1 (auto)" : "Week "+(patternIdx+1)+" (auto)";
  return Object.assign({}, p, {weekStart, label, synthesized:true});
}
function generateMoreWeeks(count){
  const weeks = STATE.weeks.slice().sort((a,b)=>a.weekStart<b.weekStart?-1:1);
  const last = weeks[weeks.length-1];
  const lastAnchorIdx = weeks.findIndex(w=>w.weekStart===last.weekStart);
  // find pattern position of last real week by counting non-unassigned weeks since most recent cycleReset
  let cycleStartIdx = 0;
  for(let i=weeks.length-1;i>=0;i--){ if(weeks[i].cycleReset){ cycleStartIdx=i; break; } }
  const weeksSinceReset = weeks.length-1-cycleStartIdx;
  for(let i=1;i<=count;i++){
    const patternIdx = (weeksSinceReset + i) % STATE.pattern.length;
    const p = STATE.pattern[patternIdx];
    const weekStart = addDays(last.weekStart, i*7);
    const label = patternIdx===0 ? "Cycle · Week 1" : "Week "+(patternIdx+1);
    STATE.weeks.push(Object.assign({}, JSON.parse(JSON.stringify(p)), {weekStart, label, cycleReset:patternIdx===0}));
  }
  saveState();
}

function resolveAgentTimesForWeek(entry){
  // Determine each role's active weekday-hour windows, used for gap math + display
  return entry;
}

function weekMainStartTime(entry){
  // Used to size Aleja's early-gap rule: does the week's primary use Shift A (7:30) or B (9:00)?
  if(!entry || !entry.primary || !entry.primary.length) return "07:30";
  const first = entry.primary[0];
  const ag = STATE.agents[first.agent];
  return ag ? ag.start : "07:30";
}

/* ============================== LEAVE / MEDICAL ABSENCE ENGINE ==============================
   Nothing here mutates STATE.weeks or STATE.pattern — it's a pure, reversible overlay computed
   fresh at render time from STATE.leaves (and, for "Out today" advisories, from STATE.ooo).
   Rule set (confirmed with Omar):
   - Exactly one role absent this week → cascade: promote the role below up one level, then fill
     the new gap by borrowing the promoted person's own Backup 2 (from their own Primary week).
   - Exactly two roles absent this week → full week swap: find the week where the one remaining
     person naturally holds Primary (if the remaining person IS Primary, fall back to the next
     upcoming non-special week instead); swap that week's whole team in, and move this week's
     original trio to that other week instead — so nobody loses their turn, it just moves.
   - All three roles absent → flagged as needing fully manual coverage, no auto-attempt.
   - If a computed substitute or swap target is already affected by another leave/swap, it's
     flagged as a conflict instead of silently double-booking or overwriting.
   - Special/split weeks keep a simplified direct swap only (no cascade, no swap, no payback).
   - Payback (single-role cascade only — a swap already relocates the original trio, which IS
     their payback): once the leave ends, each helper pulled in gets one of their own normal
     weeks handed to the returning agent — the next non-special week where they naturally hold
     that same role.
   - Cross-week notes: wherever a week borrows from, or is swapped with, another week, both
     weeks get an explanatory note — not just the one that changed on the surface.
   - "Out today" (STATE.ooo) is advisory-only for core agents: it never changes who's actually
     covering, but computes and displays what the suggested change WOULD be if it continued.
     "Out rest of week" (STATE.leaves, including the quick toggle) is real and drives the engine.
*/
function weekOverlapsRange(weekStart, rangeStart, rangeEnd){
  const weekEnd = addDays(weekStart,6);
  return weekStart<=rangeEnd && weekEnd>=rangeStart;
}
function findOwnBackup2InPattern(agentId){
  const p = STATE.pattern.find(p=>!p.special && p.primary[0] && p.primary[0].agent===agentId);
  return (p && p.backup2[0]) ? p.backup2[0].agent : null;
}
function getLeavesOverlappingWeek(weekStart){
  return (STATE.leaves||[]).filter(lv=>weekOverlapsRange(weekStart, lv.startDate, lv.endDate));
}
// Scans forward (reusing getWeekForDate's pattern-continuation) for the next non-special week
// where `agent` naturally holds `roleType`, starting strictly after `afterDateIso`.
function findNextNaturalSlot(agent, roleType, afterDateIso){
  let d = addDays(afterDateIso, 1);
  for(let i=0;i<40;i++){
    const w = getWeekForDate(d);
    if(!w.special && w[roleType] && w[roleType][0] && w[roleType][0].agent===agent) return w.weekStart;
    d = addDays(w.weekStart, 7);
  }
  return null;
}
// One absent role: promote the role below up, then source a new Backup 2.
function singleRoleCascade(current, absentRole){
  const helpers=[]; const conflicts=[];
  let result={...current};
  function sourceBackup2(forAgent, usedSet){
    const src = findOwnBackup2InPattern(forAgent);
    if(!src) return {conflict:`No home Backup 2 found for ${agentLabel(forAgent)}.`};
    if(usedSet.has(src)) return {conflict:`${agentLabel(forAgent)}'s usual substitute ${agentLabel(src)} is already working this week.`};
    return {src};
  }
  if(absentRole==="primary"){
    result.primary = current.backup1; result.backup1 = current.backup2;
    helpers.push({agent:result.primary, roleType:"primary"});
    helpers.push({agent:result.backup1, roleType:"backup1"});
    const r = sourceBackup2(result.backup1, new Set([result.primary,result.backup1]));
    if(r.src){ result.backup2=r.src; helpers.push({agent:r.src, roleType:"backup2", sourceAgent:result.backup1}); }
    else { result.backup2=null; conflicts.push(r.conflict); }
  } else if(absentRole==="backup1"){
    result.backup1 = current.backup2;
    helpers.push({agent:result.backup1, roleType:"backup1"});
    const r = sourceBackup2(result.backup1, new Set([current.primary,result.backup1]));
    if(r.src){ result.backup2=r.src; helpers.push({agent:r.src, roleType:"backup2", sourceAgent:result.backup1}); }
    else { result.backup2=null; conflicts.push(r.conflict); }
  } else {
    const r = sourceBackup2(current.backup2, new Set([current.primary,current.backup1]));
    if(r.src){ result.backup2=r.src; helpers.push({agent:r.src, roleType:"backup2", sourceAgent:current.backup2}); }
    else { result.backup2=null; conflicts.push(r.conflict); }
  }
  return {type:"single", effective:result, helpers, conflicts};
}
// Two absent roles: full week swap.
function computeFullWeekSwap(weekEntry, current, absentRoles){
  const remainingRole = ["primary","backup1","backup2"].find(r=>!absentRoles.includes(r));
  const remainingAgent = current[remainingRole];
  let swapTargetStart;
  if(remainingRole==="primary"){
    let d = addDays(weekEntry.weekStart,7);
    for(let i=0;i<10;i++){ const w=getWeekForDate(d); if(!w.special){ swapTargetStart=w.weekStart; break; } d=addDays(w.weekStart,7); }
  } else {
    swapTargetStart = findNextNaturalSlot(remainingAgent, "primary", weekEntry.weekStart);
  }
  if(!swapTargetStart) return {type:"swap_conflict", conflicts:[`Couldn't find a week to swap with for ${agentLabel(remainingAgent)}.`]};
  const targetWeek = getWeekForDate(swapTargetStart);
  if(targetWeek.special || getLeavesOverlappingWeek(swapTargetStart).length){
    return {type:"swap_conflict", conflicts:[`Would need to swap with ${targetWeek.label} (${swapTargetStart}), but that week is unavailable (special, or already affected by another leave/swap) — needs manual resolution.`]};
  }
  const targetCurrent = {primary:targetWeek.primary[0].agent, backup1:targetWeek.backup1[0].agent, backup2:targetWeek.backup2[0].agent};
  return { type:"swap", swapWith:swapTargetStart, targetWeekLabel:targetWeek.label, effective:targetCurrent, reverseEffective:current, conflicts:[] };
}
function computeSubstitutionForWeek(weekEntry, absentSet){
  if(weekEntry.special || !absentSet.size) return null;
  const current = {primary:weekEntry.primary[0].agent, backup1:weekEntry.backup1[0].agent, backup2:weekEntry.backup2[0].agent};
  const absentRoles = ["primary","backup1","backup2"].filter(r=>absentSet.has(current[r]));
  if(absentRoles.length===0) return null;
  if(absentRoles.length===3) return {type:"triple_conflict", conflicts:["All three roles are absent this week — needs fully manual coverage."]};
  if(absentRoles.length===1) return singleRoleCascade(current, absentRoles[0]);
  return computeFullWeekSwap(weekEntry, current, absentRoles);
}
// Simplified handling for special/split weeks: direct per-entry swap only, no cascade/swap/payback.
function computeSpecialWeekAdjustment(weekEntry){
  const leaves = getLeavesOverlappingWeek(weekEntry.weekStart);
  if(!leaves.length) return null;
  const onLeave = new Map(leaves.map(l=>[l.agentId,l]));
  const usedThisWeek = new Set();
  ["primary","backup1","backup2"].forEach(r=> weekEntry[r].forEach(e=>usedThisWeek.add(e.agent)));
  const roles = {};
  let any=false;
  ["primary","backup1","backup2"].forEach(role=>{
    const arr = JSON.parse(JSON.stringify(weekEntry[role]));
    arr.forEach(entry=>{
      if(onLeave.has(entry.agent)){
        const src = findOwnBackup2InPattern(entry.agent);
        if(src && !usedThisWeek.has(src)){
          entry._originalAgent = entry.agent; entry.agent = src;
          entry.note = `Covering for ${agentLabel(entry._originalAgent)} (${onLeave.get(entry._originalAgent).reason}) — split week, simplified swap`;
          usedThisWeek.add(src); any=true;
        } else {
          entry.note = `⚠ ${agentLabel(entry.agent)} is on leave — no automatic substitute available for this split week. Needs manual coverage.`;
          any=true;
        }
      }
    });
    roles[role] = arr;
  });
  if(!any) return null;
  return {primary:roles.primary, backup1:roles.backup1, backup2:roles.backup2, hasLeaveAdjustment:true, conflicts:[], extraNotes:[]};
}
// Builds { weekStart: {primary,backup1,backup2,hasLeaveAdjustment,conflicts,extraNotes} } for every
// week touched by a real leave, a swap partner, or a lending week — covering the whole visible range.
function buildAdjustmentsMap(){
  const map = {};
  function ensure(ws){ if(!map[ws]) map[ws]={primary:null,backup1:null,backup2:null,hasLeaveAdjustment:false,conflicts:[],extraNotes:[]}; return map[ws]; }

  const touchedWeeks = new Set();
  (STATE.leaves||[]).forEach(lv=>{
    let d = lv.startDate;
    for(let i=0;i<20;i++){
      if(d>lv.endDate) break;
      const w = getWeekForDate(d);
      if(weekOverlapsRange(w.weekStart, lv.startDate, lv.endDate)) touchedWeeks.add(w.weekStart);
      d = addDays(w.weekStart,7);
    }
  });

  const paybackQueue = []; // {agent, roleType, afterDate, returningAgent}
  const alreadySwapped = new Set();

  [...touchedWeeks].sort().forEach(weekStart=>{
    if(alreadySwapped.has(weekStart)) return;
    const w = getWeekForDate(weekStart);
    const leaves = getLeavesOverlappingWeek(weekStart);
    if(!leaves.length) return;

    if(w.special){
      const specialAdj = computeSpecialWeekAdjustment(w);
      if(specialAdj) map[weekStart] = specialAdj;
      return;
    }
    const absentSet = new Set(leaves.map(l=>l.agentId));
    const sub = computeSubstitutionForWeek(w, absentSet);
    if(!sub) return;
    const reasonText = leaves.map(l=>`${agentLabel(l.agentId)} (${l.reason})`).join(", ");
    const latestEnd = leaves.reduce((max,l)=> l.endDate>max?l.endDate:max, leaves[0].endDate);

    if(sub.type==="single"){
      const entry = ensure(weekStart);
      entry.conflicts.push(...sub.conflicts);
      ["primary","backup1","backup2"].forEach(role=>{
        const origAgent = w[role][0].agent;
        if(sub.effective[role] && sub.effective[role]!==origAgent){
          entry[role] = {agent:sub.effective[role], note:`Covering for ${reasonText}`};
          entry.hasLeaveAdjustment = true;
        } else if(!sub.effective[role] && absentSet.has(origAgent)){
          entry[role] = {agent:origAgent, note:`⚠ On leave (${reasonText}) — needs manual coverage`, unresolved:true};
          entry.hasLeaveAdjustment = true;
        }
      });
      sub.helpers.forEach(h=>{
        // Payback already gives this helper's own week a note once they're back (searched via
        // their own next natural occurrence of this role) — that note doubles as the "other
        // week" side of this borrowing, so nothing extra is needed here.
        paybackQueue.push({agent:h.agent, roleType:h.roleType, afterDate:latestEnd, returningAgent:leaves[0].agentId});
      });
    } else if(sub.type==="swap"){
      const originEntry = ensure(weekStart);
      const targetEntry = ensure(sub.swapWith);
      ["primary","backup1","backup2"].forEach(role=>{
        originEntry[role] = {agent:sub.effective[role], note:`Whole-week swap with ${sub.targetWeekLabel} — covering for ${reasonText}`};
        targetEntry[role] = {agent:sub.reverseEffective[role], note:`Whole-week swap: ${w.label}'s original team (${weekStart}) moved here due to ${reasonText}`};
      });
      originEntry.hasLeaveAdjustment = true; targetEntry.hasLeaveAdjustment = true;
      alreadySwapped.add(sub.swapWith);
    } else {
      const entry = ensure(weekStart);
      entry.conflicts.push(...sub.conflicts);
      entry.hasLeaveAdjustment = true;
    }
  });

  paybackQueue.forEach(h=>{
    const slot = findNextNaturalSlot(h.agent, h.roleType, h.afterDate);
    if(slot){
      const entry = ensure(slot);
      if(!entry[h.roleType]){
        entry[h.roleType] = {agent:h.returningAgent, note:`Payback: ${agentLabel(h.returningAgent)} covering ${agentLabel(h.agent)}'s usual slot (after ${agentLabel(h.returningAgent)}'s own leave)`};
        entry.hasLeaveAdjustment = true;
      }
    }
  });

  // Advisory-only: "Out today" flags on core agents never change real assignments — they just
  // surface what the suggested change WOULD be, as an FYI note (doesn't set hasLeaveAdjustment).
  Object.keys(STATE.ooo||{}).forEach(dateIso=>{
    (STATE.ooo[dateIso]||[]).forEach(agentId=>{
      if(!STATE.agents[agentId] || STATE.agents[agentId].group!=="core") return;
      const adv = computeAdvisoryForDay(agentId, dateIso);
      if(adv){
        const entry = ensure(adv.weekStart);
        entry.extraNotes.push(adv.text);
      }
    });
  });

  return map;
}
// Looks up a precomputed adjustments map entry and merges it onto the raw week for display.
function getEffectiveWeek(weekEntry, adjMap){
  const adj = (adjMap||{})[weekEntry.weekStart];
  if(!adj) return weekEntry;
  const clone = JSON.parse(JSON.stringify(weekEntry));
  if(weekEntry.special){
    ["primary","backup1","backup2"].forEach(role=>{
      if(adj[role]) clone[role] = adj[role].map(e=>Object.assign({}, e, {fromLeave:true}));
    });
  } else {
    ["primary","backup1","backup2"].forEach(role=>{
      if(adj[role]){
        clone[role] = [{agent:adj[role].agent, window:weekEntry[role][0].window, note:adj[role].note, unresolved:adj[role].unresolved, fromLeave:true}];
      }
    });
  }
  clone._hasLeaveAdjustment = adj.hasLeaveAdjustment;
  clone._conflicts = adj.conflicts||[];
  clone._extraNotes = adj.extraNotes||[];
  return clone;
}
// Advisory-only: what WOULD happen if this single-day "Out today" flag were a full leave.
// Never changes real assignments — purely for the note shown in the calendar.
function computeAdvisoryForDay(agentId, dateIso){
  const w = getWeekForDate(dateIso);
  if(w.special) return null;
  const sub = computeSubstitutionForWeek(w, new Set([agentId]));
  if(!sub) return null;
  if(sub.type==="single"){
    const changes = ["primary","backup1","backup2"]
      .filter(role=> sub.effective[role] && sub.effective[role]!==w[role][0].agent)
      .map(role=>`${agentLabel(sub.effective[role])} → ${role}`);
    return { weekStart:w.weekStart, text:`💡 If ${agentLabel(agentId)}'s absence on ${dateIso} continued for the week: ${changes.join(", ")||"no change needed"}.`, conflicts:sub.conflicts };
  }
  if(sub.type==="swap"){
    return { weekStart:w.weekStart, swapWith:sub.swapWith, text:`💡 If ${agentLabel(agentId)}'s absence on ${dateIso} continued for the week, this would need a full swap with ${sub.targetWeekLabel} (two roles would be out at once).` };
  }
  return { weekStart:w.weekStart, text:`💡 ${agentLabel(agentId)} out on ${dateIso}: ${sub.conflicts.join(" ")}` };
}

/* ============================== RENDERING ============================== */
const TABS = ["live","calendar","archive","gaps","roster"];
document.querySelectorAll("nav.tabs button").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    document.querySelectorAll("nav.tabs button").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    TABS.forEach(t=>document.getElementById("view-"+t).classList.remove("active"));
    document.getElementById("view-"+btn.dataset.view).classList.add("active");
    if(btn.dataset.view==="calendar") renderCalendar();
    if(btn.dataset.view==="archive") renderArchive();
    if(btn.dataset.view==="gaps") renderGaps();
    if(btn.dataset.view==="roster") renderRoster();
  });
});

function agentLabel(id){
  const a = STATE.agents[id];
  return a ? a.name : id;
}
function isAgentOOOToday(id, iso){
  if((STATE.ooo[iso]||[]).includes(id)) return true;
  return (STATE.leaves||[]).some(lv=> lv.agentId===id && iso>=lv.startDate && iso<=lv.endDate);
}
function isAgentOnShiftNow(agent, cst){
  if(!agent) return false;
  if(!agent.days.includes(cst.dow)) return false;
  const m = cst.minutes;
  return m>=hhmmToMin(agent.start) && m<hhmmToMin(agent.end);
}

function renderClock(){
  const t = nowInTz(selectedTz);
  const abbrev = tzAbbrevOn(selectedTz, todayIsoUTC());
  document.getElementById("clockDisplay").textContent = t.label+" "+abbrev+" · "+DOW_LABEL[t.dow];
}

function tzSelectInit(){
  const sel = document.getElementById("tzSelect");
  sel.innerHTML = Object.keys(TZ_LABELS).map(k=>`<option value="${k}" ${k===selectedTz?'selected':''}>${TZ_LABELS[k]}</option>`).join("");
  sel.addEventListener("change", ()=>{ selectedTz=sel.value; localStorage.setItem("wfm_tz",selectedTz); renderAll(); });
}

function roleRowHTML(roleLabel, entries, cst, iso){
  if(!entries || !entries.length) return `<div class="roleRow"><div class="roleTag">${roleLabel}</div><div class="note">— unassigned —</div></div>`;
  return entries.map(e=>{
    const ag = STATE.agents[e.agent];
    if(!ag) return "";
    const ooo = isAgentOOOToday(e.agent, iso);
    let live=false, windowText="";
    if(e.window){
      windowText = fmt12(convertHHMM(e.window[0],"CST",selectedTz,iso))+"–"+fmt12(convertHHMM(e.window[1],"CST",selectedTz,iso));
      live = isAgentOnShiftNow(ag, cst) && cst.minutes>=hhmmToMin(e.window[0]) && cst.minutes<hhmmToMin(e.window[1]) && !ooo;
    } else {
      live = isAgentOnShiftNow(ag, cst) && !ooo;
      windowText = fmt12(convertHHMM(ag.start,"CST",selectedTz,iso))+"–"+fmt12(convertHHMM(ag.end,"CST",selectedTz,iso));
    }
    const daysNote = e.days ? ` · ${e.days}` : "";
    const pill = ooo ? `<span class="pill ooo">OUT TODAY</span>` : (live?`<span class="pill live">On chat now</span>`:`<span class="pill off">Off shift</span>`);
    // Leave/swap/payback explanations show in the Rotation Calendar tab only, not here.
    const noteLine = (e.note && !e.fromLeave) ? `<div class="note">${e.note}</div>` : "";
    return `<div class="roleRow">
      <div class="roleTag">${roleLabel}</div>
      <div>
        <span class="agentName">${ag.name}</span>${pill}
        <div class="agentMeta">${windowText}${daysNote}</div>
        ${noteLine}
      </div>
    </div>`;
  }).join("");
}

function renderLive(){
  const cst = nowInCST();
  const rawEntry = getWeekForDate(cst.iso);
  const paybackMap = buildAdjustmentsMap();
  const entry = getEffectiveWeek(rawEntry, paybackMap);
  document.getElementById("liveWeekTitle").textContent = "This week's rotation — "+entry.label+" (starts "+entry.weekStart+")";
  let html = "";
  // Leave/conflict/swap explanations live in the Rotation Calendar tab only — Live Status shows
  // just the real-time, effective lineup (who's actually covering right now), no explanatory notes.
  html += roleRowHTML("Primary", entry.primary, cst, cst.iso);
  html += roleRowHTML("Backup 1", entry.backup1, cst, cst.iso);
  html += roleRowHTML("Backup 2", entry.backup2, cst, cst.iso);
  // Aleja's standing early-gap rule, shown even when she's not the nominal role this week
  const alreadyListed = [entry.primary,entry.backup1,entry.backup2].flat().some(e=>e && e.agent==="aleja");
  if(!alreadyListed){
    const mainStart = weekMainStartTime(entry);
    const win = mainStart==="07:30" ? ["06:00","07:30"] : ["06:00","09:00"];
    html += roleRowHTML("Early gap", [{agent:"aleja", window:win, note:"Standing rule: covers 6:00–7:30 AM on 7:30-start weeks, 6:00–9:00 AM on 9:00-start weeks."}], cst, cst.iso);
  }
  if(entry.unassigned){
    html = `<div class="note">This week has no assigned rotation in the source data — see Rotation Calendar tab.</div>`;
  }
  document.getElementById("liveRoles").innerHTML = html;

  // gap coverage agents live view
  let gapHtml = "";
  ["aaron","dante"].forEach(id=>{
    const ag = STATE.agents[id];
    const ooo = isAgentOOOToday(id, cst.iso);
    const onShift = isAgentOnShiftNow(ag, cst) && !ooo;
    const chatOn = ag.chatWindow ? (cst.minutes>=hhmmToMin(ag.chatWindow[0]) && cst.minutes<hhmmToMin(ag.chatWindow[1]) && !ooo) : onShift;
    const pill = ooo? `<span class="pill ooo">OUT TODAY</span>` : (chatOn?`<span class="pill live">On chat now</span>`:`<span class="pill off">Off shift</span>`);
    gapHtml += `<div class="roleRow"><div class="roleTag">Gap</div><div>
      <span class="agentName">${ag.name}</span>${pill}
      <div class="agentMeta">${fmt12(convertHHMM(ag.start,"CST",selectedTz,cst.iso))}–${fmt12(convertHHMM(ag.end,"CST",selectedTz,cst.iso))}${ag.days.length<5?" · "+ag.days.map(d=>DOW_LABEL[d]).join("/"):""}</div>
      <div class="note">${ag.note||""}</div>
    </div></div>`;
  });
  document.getElementById("liveGapAgents").innerHTML = gapHtml;

  // banners
  let banners = "";
  const m = cst.minutes;
  const cstAbbrev = tzAbbrevOn("CST", cst.iso);
  if(m>=180 && m<300){
    banners += `<div class="banner danger">⛔ 3:00–5:00 AM ${cstAbbrev} — structural gap, nobody scheduled (since Kamal was removed).</div>`;
  } else if(m>=300 && m<360){
    const aaronOOO = isAgentOOOToday("aaron", cst.iso);
    banners += aaronOOO
      ? `<div class="banner danger">⛔ 5:00–6:00 AM ${cstAbbrev} — Aaron is marked out today, so this hour has no coverage until Aleja logs on at 6:00 AM.</div>`
      : `<div class="banner warn">⚠ 5:00–6:00 AM ${cstAbbrev} — single point of failure: only Aaron is covering. If he's out, this hour is unstaffed.</div>`;
  }
  document.getElementById("liveBanners").innerHTML = banners;

  // OOO controls — core rotation agents create a week-spanning leave (triggers the full
  // substitution + payback engine); gap-coverage agents stay a simple same-day flag.
  const weekForToggle = getWeekForDate(cst.iso);
  const weekEndForToggle = addDays(weekForToggle.weekStart, 6);
  const hasQuickToggleThisWeek = (id)=> (STATE.leaves||[]).some(l=>l.quickToggle && l.agentId===id && l.weekStart===weekForToggle.weekStart);
  const hasManualLeaveToday = (id)=> (STATE.leaves||[]).some(l=> !l.quickToggle && l.agentId===id && cst.iso>=l.startDate && cst.iso<=l.endDate);

  const coreIds = Object.keys(STATE.agents).filter(id=>STATE.agents[id].group==="core");
  const gapIds = Object.keys(STATE.agents).filter(id=>STATE.agents[id].group==="gap");

  const oooTodaySet = new Set(STATE.ooo[cst.iso]||[]);
  const coreHtml = coreIds.map(id=>{
    if(hasManualLeaveToday(id)){
      return `<div style="margin:4px 12px 8px 0;"><span class="pill ooo">${STATE.agents[id].name}: on leave (see Roster &amp; Settings)</span></div>`;
    }
    const todayChecked = oooTodaySet.has(id) ? "checked":"";
    const weekChecked = hasQuickToggleThisWeek(id) ? "checked":"";
    return `<div style="display:inline-flex; flex-direction:column; gap:2px; margin:4px 20px 8px 0;">
      <strong style="font-size:13px;">${STATE.agents[id].name}</strong>
      <label style="display:inline-flex;align-items:center;gap:5px;font-size:12.5px;">
        <input type="checkbox" data-ooid="${id}" ${todayChecked}> Out today <span class="note">(advisory note only, no change)</span>
      </label>
      <label style="display:inline-flex;align-items:center;gap:5px;font-size:12.5px;">
        <input type="checkbox" data-quickleave="${id}" ${weekChecked}> Out rest of week <span class="note">(auto-covers &amp; pays back)</span>
      </label>
    </div>`;
  }).join("");
  const gapHtml2 = gapIds.map(id=>{
    const oooToday = STATE.ooo[cst.iso]||[];
    const checked = oooToday.includes(id) ? "checked":"";
    return `<label style="display:inline-flex;align-items:center;gap:6px;margin:4px 12px 4px 0;font-size:13px;">
      <input type="checkbox" data-ooid="${id}" ${checked}> ${STATE.agents[id].name} <span class="note">(today only)</span>
    </label>`;
  }).join("");
  document.getElementById("oooControls").innerHTML = coreHtml + `<div style="width:100%;height:1px;"></div>` + gapHtml2;

  document.querySelectorAll('[data-quickleave]').forEach(cb=>{
    cb.addEventListener("change", ()=>{
      const id = cb.dataset.quickleave;
      STATE.leaves = STATE.leaves||[];
      if(cb.checked){
        STATE.leaves.push({id:"quick_"+id+"_"+weekForToggle.weekStart, agentId:id, startDate:cst.iso, endDate:weekEndForToggle, reason:"Out this week", quickToggle:true, weekStart:weekForToggle.weekStart});
      } else {
        STATE.leaves = STATE.leaves.filter(l=> !(l.quickToggle && l.agentId===id && l.weekStart===weekForToggle.weekStart));
      }
      saveState(); renderLive(); renderCalendar(); renderArchive(); renderGaps();
    });
  });
  document.querySelectorAll('[data-ooid]').forEach(cb=>{
    cb.addEventListener("change", ()=>{
      const iso = cst.iso; const id=cb.dataset.ooid;
      STATE.ooo[iso] = STATE.ooo[iso]||[];
      if(cb.checked){ if(!STATE.ooo[iso].includes(id)) STATE.ooo[iso].push(id); }
      else { STATE.ooo[iso] = STATE.ooo[iso].filter(x=>x!==id); }
      saveState(); renderLive(); renderGaps();
    });
  });
}

function calendarRoleCellHTML(entries, weekStart){
  if(!entries || !entries.length) return "—";
  return entries.map((e,idx)=>{
    const ag = STATE.agents[e.agent];
    if(!ag) return "";
    const time = e.window ? fmt12(convertHHMM(e.window[0],"CST",selectedTz,weekStart))+"–"+fmt12(convertHHMM(e.window[1],"CST",selectedTz,weekStart))
                           : fmt12(convertHHMM(ag.start,"CST",selectedTz,weekStart))+"–"+fmt12(convertHHMM(ag.end,"CST",selectedTz,weekStart));
    const daysNote = e.days?` (${e.days})`:"";
    const noteLine = e.note ? `<div class="note">${e.note}</div>` : "";
    if(editMode){
      return `<div class="weekEditRow">
        <select class="agentsel" data-week="${weekStart}" data-role="${arguments[2]}" data-idx="${idx}">
          ${Object.keys(STATE.agents).map(id=>`<option value="${id}" ${id===e.agent?'selected':''}>${STATE.agents[id].name}</option>`).join("")}
        </select>
        <span class="note mono">${time}</span>
        <button class="small danger" data-remove-role="${weekStart}|${arguments[2]}|${idx}">✕</button>
      </div>`;
    }
    return `<div class="agentchip">${ag.name}${daysNote} <span class="mono" style="color:var(--muted)">${time}</span></div>${noteLine}`;
  }).join("");
}

function isWeekPast(weekStart, todayIso){
  return daysBetween(dateStrToUTCDate(weekStart), dateStrToUTCDate(todayIso)) >= 7;
}
function renderCalendar(){
  document.getElementById("calTzLabel").textContent = TZ_LABELS[selectedTz];
  const cst = nowInCST();
  const currentWeek = getWeekForDate(cst.iso);
  const tbody = document.querySelector("#calendarTable tbody");
  const adjMap = editMode ? null : buildAdjustmentsMap();
  let weeks = STATE.weeks.slice().filter(w=>!isWeekPast(w.weekStart, cst.iso));
  if(adjMap){
    // A swap partner, payback target, or lending week might land beyond what's stored in
    // STATE.weeks — pull those in too (synthesized via the pattern) so the note is visible
    // without needing to "Generate next weeks" first.
    const existingStarts = new Set(weeks.map(w=>w.weekStart));
    Object.keys(adjMap).forEach(ws=>{
      if(!existingStarts.has(ws) && !isWeekPast(ws, cst.iso)){
        weeks.push(getWeekForDate(ws));
        existingStarts.add(ws);
      }
    });
  }
  weeks.sort((a,b)=>a.weekStart<b.weekStart?-1:1);
  const paybackMap = adjMap;
  tbody.innerHTML = weeks.map(w=>{
    const isThis = w.weekStart===currentWeek.weekStart;
    // Edit mode shows & edits the raw template; view mode shows the leave-adjusted lineup.
    const dw = editMode ? w : getEffectiveWeek(w, paybackMap);
    const rowClass = w.unassigned ? "unassigned" : (isThis?"thisweek":"");
    const adjNote = (!editMode && dw._hasLeaveAdjustment) ? `<div class="note">🔁 Adjusted for leave coverage</div>` : "";
    const conflictNote = (!editMode && dw._conflicts && dw._conflicts.length) ? dw._conflicts.map(c=>`<div class="note" style="color:var(--poppy);">⚠ ${c}</div>`).join("") : "";
    const extraNote = (!editMode && dw._extraNotes && dw._extraNotes.length) ? dw._extraNotes.map(n=>`<div class="note" style="color:var(--info-label);">${n}</div>`).join("") : "";
    const notes = [w.notes, w.overrideNote].filter(Boolean).join("<br>");
    return `<tr class="${rowClass}" data-weekstart="${w.weekStart}">
      <td><strong>${w.label}</strong><div class="note">${w.weekStart}</div>${adjNote}</td>
      <td>${calendarRoleCellHTMLwrap(dw.primary,w.weekStart,"primary")}</td>
      <td>${calendarRoleCellHTMLwrap(dw.backup1,w.weekStart,"backup1")}</td>
      <td>${calendarRoleCellHTMLwrap(dw.backup2,w.weekStart,"backup2")}</td>
      <td class="note">${notes||""}${conflictNote}${extraNote}</td>
    </tr>`;
  }).join("");

  if(editMode){
    document.querySelectorAll('#calendarTable select.agentsel').forEach(sel=>{
      sel.addEventListener("change", ()=>{
        const w = STATE.weeks.find(x=>x.weekStart===sel.dataset.week);
        w[sel.dataset.role][Number(sel.dataset.idx)].agent = sel.value;
        saveState(); renderCalendar();
      });
    });
    document.querySelectorAll('[data-remove-role]').forEach(btn=>{
      btn.addEventListener("click", ()=>{
        const [ws,role,idx] = btn.dataset.removeRole.split("|");
        const w = STATE.weeks.find(x=>x.weekStart===ws);
        w[role].splice(Number(idx),1);
        saveState(); renderCalendar();
      });
    });
  }
}
function calendarRoleCellHTMLwrap(entries, weekStart, role){
  return calendarRoleCellHTML.call(null, entries, weekStart, role);
}

/* ---------- Archive (read-only, past weeks) ---------- */
function archiveRoleCellHTML(entries, weekStart){
  if(!entries || !entries.length) return "—";
  return entries.map(e=>{
    const ag = STATE.agents[e.agent];
    if(!ag) return `<span class="agentchip">${e.agent} <span class="note">(removed agent)</span></span>`;
    const time = e.window ? fmt12(convertHHMM(e.window[0],"CST",selectedTz,weekStart))+"–"+fmt12(convertHHMM(e.window[1],"CST",selectedTz,weekStart))
                           : fmt12(convertHHMM(ag.start,"CST",selectedTz,weekStart))+"–"+fmt12(convertHHMM(ag.end,"CST",selectedTz,weekStart));
    const daysNote = e.days?` (${e.days})`:"";
    const noteLine = e.note ? `<div class="note">${e.note}</div>` : "";
    return `<div class="agentchip">${ag.name}${daysNote} <span class="mono" style="color:var(--muted)">${time}</span></div>${noteLine}`;
  }).join("");
}
function renderArchive(){
  const cst = nowInCST();
  const weeks = STATE.weeks.slice().sort((a,b)=>a.weekStart<b.weekStart?1:-1) // most recent first
    .filter(w=>isWeekPast(w.weekStart, cst.iso));
  const q = (document.getElementById("archiveSearch").value||"").toLowerCase().trim();
  const filtered = q ? weeks.filter(w=>{
    const hay = [w.label, w.weekStart, w.notes, w.overrideNote,
      ...(w.primary||[]),(w.backup1||[]),(w.backup2||[])].flat()
      .map(x=> typeof x==="object" ? (STATE.agents[x.agent]?.name||x.agent) : x)
      .filter(Boolean).join(" ").toLowerCase();
    return hay.includes(q);
  }) : weeks;

  document.getElementById("archiveEmptyNote").style.display = filtered.length? "none":"block";
  const paybackMap = buildAdjustmentsMap();
  document.querySelector("#archiveTable tbody").innerHTML = filtered.map(w=>{
    const dw = getEffectiveWeek(w, paybackMap); // archive shows what actually happened, incl. leave coverage
    const adjNote = dw._hasLeaveAdjustment ? `<div class="note">🔁 Adjusted for leave coverage</div>` : "";
    const extraNote = (dw._extraNotes && dw._extraNotes.length) ? dw._extraNotes.map(n=>`<div class="note" style="color:var(--info-label);">${n}</div>`).join("") : "";
    const notes = [w.notes, w.overrideNote].filter(Boolean).join("<br>");
    return `<tr>
      <td><strong>${w.label}</strong><div class="note">${w.weekStart}</div>${adjNote}</td>
      <td>${archiveRoleCellHTML(dw.primary, w.weekStart)}</td>
      <td>${archiveRoleCellHTML(dw.backup1, w.weekStart)}</td>
      <td>${archiveRoleCellHTML(dw.backup2, w.weekStart)}</td>
      <td class="note">${notes||""}${extraNote}</td>
    </tr>`;
  }).join("");
}
document.getElementById("archiveSearch").addEventListener("input", renderArchive);

document.getElementById("genMoreBtn").addEventListener("click", ()=>{
  generateMoreWeeks(10);
  renderCalendar();
});

/* ---------- Gap & Risk ---------- */
function renderLeaveOverview(cst){
  const el = document.getElementById("leaveOverview");
  const leaves = (STATE.leaves||[]).slice().sort((a,b)=>a.startDate<b.startDate?-1:1);
  if(!leaves.length){ el.innerHTML = `<p class="note">No leave entries on file. Add one in Roster &amp; Settings, or use the quick toggle on Live Status.</p>`; return; }
  const adjMap = buildAdjustmentsMap();
  el.innerHTML = leaves.map(lv=>{
    const active = cst.iso>=lv.startDate && cst.iso<=lv.endDate;
    const past = cst.iso>lv.endDate;
    const statusPill = active?`<span class="pill live">Active now</span>`:past?`<span class="pill off">Ended</span>`:`<span class="pill warn" style="background:var(--warn-bg);color:var(--warn-label);">Upcoming</span>`;
    // walk the affected weeks using the same adjustments map the calendar uses, so this view
    // always matches what's actually displayed elsewhere
    let d = lv.startDate; const rows=[]; const seen = new Set();
    for(let i=0;i<20;i++){
      if(d>lv.endDate) break;
      const w = getWeekForDate(d);
      if(weekOverlapsRange(w.weekStart, lv.startDate, lv.endDate) && !seen.has(w.weekStart)){
        seen.add(w.weekStart);
        const adj = adjMap[w.weekStart];
        if(w.special){
          rows.push(`<div class="note">${w.weekStart} (${w.label}): split week — simplified direct swap only, no payback.</div>`);
        } else if(adj){
          const changed = ["primary","backup1","backup2"].filter(r=>adj[r]).map(r=>`${agentLabel(adj[r].agent)} → ${r}`);
          if(changed.length) rows.push(`<div class="note">${w.weekStart} (${w.label}): ${changed.join(", ")}</div>`);
          adj.conflicts.forEach(c=> rows.push(`<div class="note" style="color:var(--poppy);">⚠ ${w.weekStart}: ${c}</div>`));
        }
      }
      d = addDays(w.weekStart,7);
    }
    // payback and lending notes attributable to this leave's agent, wherever they land in the map
    const extraRows = Object.entries(adjMap).flatMap(([weekStart,adj])=>{
      const out=[];
      ["primary","backup1","backup2"].forEach(role=>{
        if(adj[role] && adj[role].note && adj[role].note.startsWith("Payback") && adj[role].agent===lv.agentId){
          out.push(`<div class="note">${weekStart}: ${adj[role].note}</div>`);
        }
      });
      return out;
    });
    return `<div class="gapblock" style="border-color:var(--info-border); background:var(--info-bg);">
      <strong>${agentLabel(lv.agentId)} — ${lv.reason}</strong> ${statusPill}
      <div class="note">${lv.startDate} → ${lv.endDate}</div>
      ${rows.join("")}
      ${extraRows.join("")}
    </div>`;
  }).join("");
}
function renderGaps(){
  const cst = nowInCST();
  renderLeaveOverview(cst);
  document.getElementById("structuralGaps").innerHTML = `
    <div class="gapblock">
      <strong>3:00 AM – 5:00 AM CST — unstaffed every day.</strong>
      <div class="note">This window opened up once Kamal (previously 3:00–9:00 AM) was removed. Nobody is currently scheduled here.</div>
    </div>
    <div class="gapblock warn">
      <strong>5:00 AM – 6:00 AM CST — single point of failure.</strong>
      <div class="note">Only Aaron covers this hour. Princess (APAC) hands off right as he logs on, so there's no overlap — but no 3rd person either. If Aaron is out, this hour goes unstaffed until Aleja logs on at 6:00 AM.</div>
    </div>
  `;

  const oooToday = STATE.ooo[cst.iso]||[];
  const entry = getWeekForDate(cst.iso);
  let exposureHtml = "";
  if(oooToday.length===0){
    exposureHtml = `<div class="banner ok">✅ No one marked out today — no additional exposure beyond the structural gaps above.</div>`;
  } else {
    exposureHtml = oooToday.map(id=>{
      const isPrimary = (entry.primary||[]).some(e=>e.agent===id);
      const isB1 = (entry.backup1||[]).some(e=>e.agent===id);
      const isB2 = (entry.backup2||[]).some(e=>e.agent===id);
      let impact = "Not currently in an active rotation role this week — limited direct impact.";
      if(id==="aaron") impact = "Opens the 5:00–6:00 AM CST hour completely (see structural gap above).";
      else if(isPrimary) impact = "Primary for the week — Backup 1 should be notified to step in.";
      else if(isB1) impact = "Backup 1 for the week — only Backup 2 remains if Primary needs relief.";
      else if(isB2) impact = "Backup 2 / early-gap coverage for the week — that window is now unfilled.";
      return `<div class="gapblock"><strong>${agentLabel(id)} is out today.</strong><div class="note">${impact}</div></div>`;
    }).join("");
  }
  document.getElementById("todayExposure").innerHTML = exposureHtml;

  renderCoverageBar(cst, entry);
  renderVolumeChart();
}

function coverageAtMinute(min, entry, iso){
  // returns {count, names[]} of active agents at CST minute `min` today
  const dow = nowInCST().dow;
  let names = [];
  function checkAgent(id, s,e){
    if(isAgentOOOToday(id, iso)) return;
    if(min>=hhmmToMin(s) && min<hhmmToMin(e)) names.push(agentLabel(id));
  }
  // gap coverage
  checkAgent("aaron","05:15","07:30");
  // dante only sun/mon roughly — approximate with sun 15:00-19:00 & mon 17:30-19:00
  if(dow===0) checkAgent("dante","15:00","19:00");
  if(dow===1) checkAgent("dante","17:30","19:00");
  // aleja standing rule
  const mainStart = weekMainStartTime(entry);
  const win = mainStart==="07:30" ? ["06:00","07:30"] : ["06:00","09:00"];
  checkAgent("aleja", win[0], win[1]);
  // rotation roles (use full shift hours, not just windows, for the "who's on chat generally" bar)
  [entry.primary, entry.backup1, entry.backup2].forEach(arr=>{
    (arr||[]).forEach(e=>{
      const ag = STATE.agents[e.agent];
      if(!ag) return;
      if(e.window){ checkAgent(e.agent, e.window[0], e.window[1]); }
      else { checkAgent(e.agent, ag.start, ag.end); }
    });
  });
  names = [...new Set(names)];
  return names;
}

function renderCoverageBar(cst, entry){
  const labelsEl = document.getElementById("timegridLabels");
  labelsEl.innerHTML = [0,4,8,12,16,20,24].map(h=>`<span>${pad(h%24)}:00</span>`).join("");
  const bar = document.getElementById("coverageBar");
  bar.innerHTML = "";
  const totalMin = 1440;
  for(let h=0; h<24; h++){
    const names = coverageAtMinute(h*60+1, entry, cst.iso);
    const left = (h*60/totalMin)*100;
    const width = (60/totalMin)*100;
    let bg = "var(--green)", label="", txt="#fff";
    if(names.length===0){ bg="var(--poppy)"; label="Gap"; }
    else if(names.length===1){ bg="var(--yellow)"; label=names[0]; txt="#0D0D0B"; }
    else { bg="var(--green)"; label=names.length+" covering"; }
    const seg = document.createElement("div");
    seg.className="barseg";
    seg.style.left=left+"%"; seg.style.width=width+"%"; seg.style.background=bg; seg.style.color=txt;
    seg.title = names.join(", ")||"No one scheduled";
    seg.textContent = h%3===0 ? label : "";
    bar.appendChild(seg);
  }
}

let volumeChartInstance=null;
function renderVolumeChart(data){
  const ctx = document.getElementById("volumeChart");
  const hours = Array.from({length:24},(_,i)=>i);
  const values = data || hours.map(()=>null);
  if(volumeChartInstance) volumeChartInstance.destroy();
  volumeChartInstance = new Chart(ctx, {
    type:"bar",
    data:{ labels:hours.map(h=>pad(h)+":00"), datasets:[{label:"Volume", data:values, backgroundColor:hours.map(h=> (h>=3&&h<5)?"#FF5126":(h>=5&&h<6)?"#FFD706":"#008CFF")}]},
    options:{ plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}} }
  });
}
document.getElementById("volumeUpload").addEventListener("change",(ev)=>{
  const file = ev.target.files[0]; if(!file) return;
  Papa.parse(file, { header:true, dynamicTyping:true, complete:(res)=>{
    const byHour = Array(24).fill(0);
    res.data.forEach(row=>{
      const h = row.hour ?? row.Hour;
      const v = row.volume ?? row.Volume;
      if(h!=null && v!=null && h>=0 && h<24) byHour[h]+=Number(v)||0;
    });
    renderVolumeChart(byHour);
  }});
});

/* ---------- Roster ---------- */
function renderRoster(){
  const core = Object.entries(STATE.agents).filter(([id,a])=>a.group==="core");
  document.querySelector("#rosterTable tbody").innerHTML = core.map(([id,a])=>{
    if(editMode){
      return `<tr>
        <td><input type="text" value="${a.name}" data-field="name" data-agent="${id}"></td>
        <td><input type="text" value="${a.shift}" data-field="shift" data-agent="${id}" style="width:60px;"></td>
        <td style="display:flex;gap:4px;"><input type="time" value="${a.start}" data-field="start" data-agent="${id}"><input type="time" value="${a.end}" data-field="end" data-agent="${id}"></td>
        <td><input type="text" value="${a.days.map(d=>DOW_LABEL[d]).join(',')}" data-field="daysraw" data-agent="${id}" style="width:110px;"></td>
        <td><button class="small danger" data-remove-agent="${id}">Remove</button></td>
      </tr>`;
    }
    return `<tr>
      <td><strong>${a.name}</strong>${a.note?`<div class="note">${a.note}</div>`:""}${a.weekendNote?`<div class="note">${a.weekendNote}</div>`:""}</td>
      <td>${a.shift}</td>
      <td>${fmt12(convertHHMM(a.start,"CST",selectedTz))}–${fmt12(convertHHMM(a.end,"CST",selectedTz))}</td>
      <td>${a.days.map(d=>DOW_LABEL[d]).join(", ")}</td>
      <td></td>
    </tr>`;
  }).join("");

  if(editMode){
    document.querySelectorAll("#rosterTable [data-field]").forEach(inp=>{
      inp.addEventListener("change", ()=>{
        const id = inp.dataset.agent, field=inp.dataset.field;
        if(field==="daysraw"){
          const map={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
          STATE.agents[id].days = inp.value.split(",").map(s=>s.trim()).map(s=>map[s]).filter(x=>x!==undefined);
        } else {
          STATE.agents[id][field]=inp.value;
        }
        saveState();
      });
    });
    document.querySelectorAll("[data-remove-agent]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        if(confirm("Remove this agent from the roster? This won't remove them from past rotation weeks.")){
          delete STATE.agents[btn.dataset.removeAgent]; saveState(); renderRoster();
        }
      });
    });
    document.getElementById("addAgentRow").innerHTML = `<button class="secondary small" id="addAgentBtn">+ Add agent</button>`;
    document.getElementById("addAgentBtn").addEventListener("click", ()=>{
      const id = "agent_"+Date.now();
      STATE.agents[id] = {name:"New Agent", group:"core", shift:"A", start:"07:30", end:"16:30", days:[1,2,3,4,5]};
      saveState(); renderRoster();
    });
  } else {
    document.getElementById("addAgentRow").innerHTML = "";
  }

  const gapAgents = Object.entries(STATE.agents).filter(([id,a])=>a.group==="gap");
  document.querySelector("#gapRosterTable tbody").innerHTML = gapAgents.map(([id,a])=>`
    <tr>
      <td><strong>${a.name}</strong></td>
      <td>${fmt12(convertHHMM(a.start,"CST",selectedTz))}–${fmt12(convertHHMM(a.end,"CST",selectedTz))} ${a.days.length<5?"("+a.days.map(d=>DOW_LABEL[d]).join("/")+")":"M–F"}</td>
      <td>${a.chatWindow? fmt12(convertHHMM(a.chatWindow[0],"CST",selectedTz))+"–"+fmt12(convertHHMM(a.chatWindow[1],"CST",selectedTz)) : "—"}</td>
      <td class="note">${a.note||""}</td>
    </tr>`).join("");

  document.getElementById("apacTable").innerHTML = Object.values(STATE.apacAgents).map(a=>`<tr><td><strong>${a.name}</strong></td><td class="note">${a.note}</td></tr>`).join("");

  renderPinSetting();
  renderLeaveSection();
}

function renderLeaveSection(){
  const formEl = document.getElementById("leaveForm");
  formEl.innerHTML = `
    <div style="display:grid; grid-template-columns:1fr 1fr 1fr 1.4fr auto; gap:8px; align-items:end;">
      <div><label class="note">Agent</label>
        <select id="leaveAgentSel" class="agentsel" style="width:100%;">
          ${Object.keys(STATE.agents).map(id=>`<option value="${id}">${STATE.agents[id].name}</option>`).join("")}
        </select>
      </div>
      <div><label class="note">Start date</label><input type="date" id="leaveStart"></div>
      <div><label class="note">End date</label><input type="date" id="leaveEnd"></div>
      <div><label class="note">Reason</label><input type="text" id="leaveReason" placeholder="Medical leave"></div>
      <button class="primary small" id="addLeaveBtn" style="height:34px;">Add</button>
    </div>
  `;
  document.getElementById("addLeaveBtn").addEventListener("click", ()=>{
    const agentId = document.getElementById("leaveAgentSel").value;
    const start = document.getElementById("leaveStart").value;
    const end = document.getElementById("leaveEnd").value;
    const reason = document.getElementById("leaveReason").value.trim() || "Medical leave";
    if(!start || !end){ alert("Pick a start and end date."); return; }
    if(end<start){ alert("End date can't be before the start date."); return; }
    STATE.leaves = STATE.leaves||[];
    STATE.leaves.push({id:"leave_"+Date.now(), agentId, startDate:start, endDate:end, reason});
    saveState();
    renderLeaveSection(); renderLive(); renderCalendar(); renderArchive();
  });

  const tbody = document.querySelector("#leaveTable tbody");
  const leaves = (STATE.leaves||[]).slice().sort((a,b)=> a.startDate<b.startDate?-1:1);
  document.getElementById("leaveEmptyNote").style.display = leaves.length?"none":"block";
  tbody.innerHTML = leaves.map(lv=>`
    <tr>
      <td><strong>${agentLabel(lv.agentId)}</strong></td>
      <td>${lv.startDate} → ${lv.endDate}</td>
      <td>${lv.reason}</td>
      <td><button class="small danger" data-remove-leave="${lv.id}">Remove</button></td>
    </tr>`).join("");
  document.querySelectorAll("[data-remove-leave]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      STATE.leaves = STATE.leaves.filter(l=>l.id!==btn.dataset.removeLeave);
      saveState();
      renderLeaveSection(); renderLive(); renderCalendar(); renderArchive();
    });
  });
}
function renderPinSetting(){
  const area = document.getElementById("pinSettingArea");
  if(!editMode){
    area.innerHTML = `<p class="note">Unlock Edit mode to change the PIN.</p>`;
    return;
  }
  area.innerHTML = `
    <div class="fieldrow"><label>New PIN</label><input type="text" id="newPinInput" placeholder="${STATE.pin?'PIN is set':'Set a PIN, e.g. 4 digits'}"></div>
    <button class="secondary small" id="savePinBtn">Save PIN</button>
  `;
  document.getElementById("savePinBtn").addEventListener("click", ()=>{
    const v = document.getElementById("newPinInput").value.trim();
    if(v){ STATE.pin=v; saveState(); alert("PIN updated."); }
  });
}

/* ---------- Export / Import ---------- */
document.getElementById("exportBtn").addEventListener("click", ()=>{
  const blob = new Blob([JSON.stringify(STATE,null,2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href=url; a.download="wfm_schedule_backup.json"; a.click();
});
document.getElementById("importBtn").addEventListener("click", ()=> document.getElementById("importFile").click());
document.getElementById("importFile").addEventListener("change",(ev)=>{
  const file = ev.target.files[0]; if(!file) return;
  const reader = new FileReader();
  reader.onload = ()=>{
    try{ STATE = JSON.parse(reader.result); saveState(); renderAll(); alert("Schedule restored."); }
    catch(e){ alert("Couldn't read that file — is it a valid export from this tool?"); }
  };
  reader.readAsText(file);
});

/* ---------- Edit mode / PIN modal ---------- */
const editBtn = document.getElementById("editModeBtn");
const pinModalBg = document.getElementById("pinModalBg");

function updateLockedTabs(){
  document.querySelectorAll("nav.tabs button.locked-tab").forEach(btn=>{
    btn.style.display = editMode ? "" : "none";
  });
  // If a hidden tab was active when locking, fall back to Live status.
  if(!editMode){
    const activeBtn = document.querySelector("nav.tabs button.active");
    if(activeBtn && activeBtn.classList.contains("locked-tab")){
      document.querySelectorAll("nav.tabs button").forEach(b=>b.classList.remove("active"));
      document.querySelector('nav.tabs button[data-view="live"]').classList.add("active");
      TABS.forEach(t=>document.getElementById("view-"+t).classList.remove("active"));
      document.getElementById("view-live").classList.add("active");
    }
  }
}

editBtn.addEventListener("click", ()=>{
  if(editMode){ editMode=false; editBtn.classList.remove("on"); editBtn.textContent="Edit mode"; updateLockedTabs(); renderAll(); return; }
  if(!STATE.pin){
    STATE.pin = prompt("No PIN is set yet. Choose one now (you can change it later in Roster & Settings):") || "0000";
    saveState();
    editMode=true; editBtn.classList.add("on"); editBtn.textContent="Editing (unlocked)"; updateLockedTabs(); renderAll();
    return;
  }
  pinModalBg.classList.add("show");
  document.getElementById("pinInput").value=""; document.getElementById("pinError").textContent="";
  document.getElementById("pinInput").focus();
});
document.getElementById("pinCancel").addEventListener("click", ()=> pinModalBg.classList.remove("show"));
document.getElementById("pinSubmit").addEventListener("click", ()=>{
  if(document.getElementById("pinInput").value===STATE.pin){
    editMode=true; editBtn.classList.add("on"); editBtn.textContent="Editing (unlocked)";
    pinModalBg.classList.remove("show"); updateLockedTabs(); renderAll();
  } else {
    document.getElementById("pinError").textContent="Incorrect PIN.";
  }
});

/* ---------- Boot ---------- */
function renderAll(){
  renderClock();
  renderLive();
  if(document.getElementById("view-calendar").classList.contains("active")) renderCalendar();
  if(document.getElementById("view-archive").classList.contains("active")) renderArchive();
  if(document.getElementById("view-gaps").classList.contains("active")) renderGaps();
  if(document.getElementById("view-roster").classList.contains("active")) renderRoster();
}
tzSelectInit();
updateLockedTabs();
renderAll();
if(VIEW_ONLY){
  // Hide editing controls and load the published schedule snapshot.
  document.getElementById("editModeBtn").style.display = "none";
  fetch("schedule.json", {cache:"no-store"})
    .then(r => r.ok ? r.json() : null)
    .then(j => { if(j){ STATE = j; if(!STATE.leaves) STATE.leaves = []; renderAll(); } })
    .catch(()=>{});
}
setInterval(()=>{ renderClock(); renderLive(); if(document.getElementById("view-gaps").classList.contains("active")) renderGaps(); }, 30000);
