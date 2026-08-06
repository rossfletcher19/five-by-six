import { ANSWERS } from "../data/answers";

export function getDailyWord(): string {
  // build both timestamps from UTC calendar dates so the difference is always
  // an exact multiple of one day — no timezone offset, no DST drift.
  const start = Date.UTC(2025, 0, 1); // epoch — day 0 (months are 0-indexed)
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const dayIndex = Math.floor((today - start) / 86400000);
  // 86400000 = ms in one day. % wraps once we exhaust the list, so it never runs out.

  // logs to show answer for testing
  // console.log("dayIndex", dayIndex);
  // console.log(ANSWERS[dayIndex % ANSWERS.length].toUpperCase());

  return ANSWERS[dayIndex % ANSWERS.length].toUpperCase();
}
