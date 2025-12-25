
import { HabitLog } from '../types';

export const calculateStreak = (habitId: string, logs: HabitLog[]): { current: number; best: number } => {
  const habitLogs = logs
    .filter(l => l.habitId === habitId && l.value > 0)
    .map(l => l.date)
    .sort()
    .reverse();

  if (habitLogs.length === 0) return { current: 0, best: 0 };

  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  let currentStreak = 0;
  let bestStreak = 0;
  let tempStreak = 0;

  // Check if current streak is still active (today or yesterday)
  const lastLogDate = habitLogs[0];
  const isActive = lastLogDate === today || lastLogDate === yesterday;

  if (isActive) {
    let checkDate = new Date(lastLogDate);
    for (let i = 0; i < habitLogs.length; i++) {
        const logDate = habitLogs[i];
        const expectedDateStr = checkDate.toISOString().split('T')[0];
        
        if (logDate === expectedDateStr) {
            currentStreak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }
  }

  // Calculate best streak
  const sortedLogs = [...habitLogs].reverse();
  if (sortedLogs.length > 0) {
      let checkDate = new Date(sortedLogs[0]);
      for (const logDate of sortedLogs) {
          if (logDate === checkDate.toISOString().split('T')[0]) {
              tempStreak++;
              bestStreak = Math.max(bestStreak, tempStreak);
          } else {
              tempStreak = 1;
          }
          checkDate = new Date(logDate);
          checkDate.setDate(checkDate.getDate() + 1);
      }
  }

  return { current: currentStreak, best: bestStreak };
};
