/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR COUNTDOWNS
 * ─────────────────────────────────────────────────────────────
 *  Add, edit or remove objects in this array — that's it.
 *
 *  Fields:
 *    title   (required) Name of the event.
 *    date    (required) Target date/time, ISO format: "YYYY-MM-DDTHH:mm".
 *                       Without a time it counts down to midnight (local time).
 *    emoji   (optional) Shown as the card icon.
 *    note    (optional) A short subtitle.
 *    color   (optional) Accent colour, any CSS colour. Defaults to violet.
 *    start   (optional) When the wait began; enables the progress bar.
 *
 *  Countdowns are sorted automatically: upcoming first (soonest on top),
 *  finished ones at the end.
 * ─────────────────────────────────────────────────────────────
 */
const COUNTDOWNS = [
  {
    title: "Christmas",
    date: "2026-12-25",
    emoji: "🎄",
    note: "Lights, family & far too much food",
    color: "#ff5e7e",
    start: "2026-12-01",
  },
  {
    title: "New Year 2027",
    date: "2027-01-01T00:00",
    emoji: "🎆",
    note: "Midnight fireworks",
    color: "#ffc857",
    start: "2026-01-01",
  },
  {
    title: "Valentine's Day",
    date: "2027-02-14",
    emoji: "💌",
    color: "#ff7ac6",
  },
  {
    title: "First day of summer",
    date: "2027-06-21",
    emoji: "☀️",
    note: "Longest day of the year",
    color: "#3ee6c1",
  },
];
