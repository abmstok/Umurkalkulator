
import type { AgeResult } from '../types';

export const calculateAgeDetails = (birthDate: Date): AgeResult => {
    const today = new Date();
    const birthTime = birthDate.getTime();
    const todayTime = today.getTime();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    const diff = todayTime - birthTime;
    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = Math.floor(diff / (1000 * 60 * 60));
    const totalMinutes = Math.floor(diff / (1000 * 60));
    const totalSeconds = Math.floor(diff / 1000);

    // Next Birthday Calculation
    let nextBirthdayDate = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthdayDate < today) {
        nextBirthdayDate.setFullYear(today.getFullYear() + 1);
    }
    
    const timeUntilNextBirthday = nextBirthdayDate.getTime() - today.getTime();
    
    let tempDate = new Date(today);
    let nextBdayMonths = 0;
    let nextBdayDays = 0;

    // A simplified approach for countdown
    let tempToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    while(tempToday < nextBirthdayDate) {
      tempDate.setMonth(tempDate.getMonth() + 1, 1); // move to next month
      if (tempDate > nextBirthdayDate) {
        break;
      }
      nextBdayMonths++;
    }
    
    const remainingTime = nextBirthdayDate.getTime() - new Date(today.getFullYear() + (nextBdayMonths > 0 && birthDate.getMonth() < today.getMonth() ? 1: 0), today.getMonth() + nextBdayMonths, 1).getTime();
    const daysInLastPartialMonth = Math.ceil(timeUntilNextBirthday / (1000 * 3600 * 24)) - (nextBdayMonths * 30.4375); // approximate
    nextBdayDays = Math.floor(daysInLastPartialMonth > 0 ? daysInLastPartialMonth : 0);

    const fullDaysUntil = Math.ceil(timeUntilNextBirthday / (1000 * 3600 * 24));
    let m = 0;
    let d = 0;

    let testDate = new Date(today);
    testDate.setDate(testDate.getDate() + fullDaysUntil);
    
    m = testDate.getMonth() - today.getMonth();
    if(m < 0) m += 12;
    if(testDate.getDate() < today.getDate()) m--;

    let monthDiffDate = new Date(today);
    monthDiffDate.setMonth(monthDiffDate.getMonth() + m);
    d = Math.floor((testDate.getTime() - monthDiffDate.getTime()) / (1000 * 3600 * 24));
    if (d >= new Date(today.getFullYear(), today.getMonth() + m, 0).getDate()){
        d=0;
        m++;
    }
    if (m === 12) {
      m = 11;
      d = 29;
    }


    return {
        years,
        months,
        days,
        totalMonths,
        totalWeeks,
        totalDays,
        totalHours,
        totalMinutes,
        totalSeconds,
        nextBirthday: { months: m, days: d },
    };
};
