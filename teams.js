// =============================================================================
//  teams.js  —  Team Member Configuration
// =============================================================================
//
//  Edit THIS FILE to manage team members. You never need to touch dashboard.html.
//
//  HOW TO:
//  ┌─ Add a member    → add their work email inside the correct team's [ ] list
//  ├─ Remove a member → delete their email line
//  ├─ Rename a team   → change the "label" value (the name shown in the dropdown)
//  └─ Add a new team  → copy any existing team block below, give it a new key
//                       (lowercase, no spaces) and update label + members.
//
//  Rules:
//  • Each email must be wrapped in single quotes: 'name@aqore.com'
//  • Separate entries with a comma (a trailing comma on the last item is fine)
//  • The key (e.g. techonboarding) is internal — keep it lowercase, no spaces
//
// =============================================================================

const TEAMS = {

  techonboarding: {
    label: 'Tech Onboarding',
    members: [
      'ankita.bajracharya@aqore.com',
      'sharad.kafle@aqore.com',
      'digdarshan.pandit@aqore.com',
      'kenish.maharjan@aqore.com',
      'manoj.chettri@aqore.com',
      'santoshi.chaulagain@aqore.com',
    ]
  },

  pc: {
    label: 'PC Team',
    members: [
      'utsaw.siwakoti@aqore.com',
      'rabin.tandukar@aqore.com',
      'sakar.bajimaya@aqore.com',
      'gazal.giri@aqore.com',
      'digbijit.pandit@aqore.com',
    ]
  },

  migration: {
    label: 'Migration Team',
    members: [
      'ojesh.shrestha@aqore.com',
      'anjal.pandey@aqore.com',
      'swochchhal.shrestha@aqore.com',
      'anuska.dangal@aqore.com',
      'sanjana.dangol@aqore.com',
      'pritesh.shrestha@aqore.com',
    ]
  },

  // ── ADD A NEW TEAM ────────────────────────────────────────────────────────
  // Uncomment the block below, fill in the details, and save.
  // The new team will automatically appear in the dropdown — no other changes needed.
  //
  // newteam: {
  //   label: 'Your Team Name',       ← name shown in the dropdown
  //   members: [
  //     'person1@aqore.com',
  //     'person2@aqore.com',
  //   ]
  // },

};
