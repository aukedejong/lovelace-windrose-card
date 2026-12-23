import {
    endOfMonth,
    endOfWeek,
    endOfYear,
    endOfYesterday,
    startOfMonth,
    startOfToday,
    startOfWeek,
    startOfYear,
    startOfYesterday,
    subDays,
    subMonths,
    subWeeks,
    subYears
} from "date-fns";

type WeekStartsOn = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export class PresetPeriodHelper {

    static getPeriod(preset: string, weekStartsOn?: number): [fromDate: Date, toDate: Date] {
        const now = new Date();
        const startOfWeekDay = PresetPeriodHelper.getWeekStartsOn(weekStartsOn);

        switch (preset) {
            case 'today':
                return [startOfToday(), now];
            case 'yesterday':
                return [startOfYesterday(), endOfYesterday()];
            case 'last_7_days':
                return [subDays(now, 7), now];
            case 'last_30_days':
                return [subDays(now, 30), now];
            case 'this_week':
                return [startOfWeek(now, { weekStartsOn: startOfWeekDay }), now];
            case 'last_week': {
                const lastWeek = subWeeks(now, 1);
                return [
                    startOfWeek(lastWeek, { weekStartsOn: startOfWeekDay }),
                    endOfWeek(lastWeek, { weekStartsOn: startOfWeekDay })
                ];
            }
            default:
                return PresetPeriodHelper.getCalendarPeriod(preset, now);
        }
    }

    private static getWeekStartsOn(weekStartsOn: unknown): WeekStartsOn {
        if (weekStartsOn === undefined) {
            return 1;
        }
        if (
            weekStartsOn === null ||
            typeof weekStartsOn !== 'number' ||
            !Number.isInteger(weekStartsOn) ||
            weekStartsOn < 0 ||
            weekStartsOn > 6
        ) {
            throw new Error('Invalid week_starts_on: ' + String(weekStartsOn));
        }
        return weekStartsOn as WeekStartsOn;
    }

    private static getCalendarPeriod(preset: string, now: Date): [fromDate: Date, toDate: Date] {
        switch (preset) {
            case 'this_month':
                return [startOfMonth(now), now];
            case 'last_month': {
                const lastMonth = subMonths(now, 1);
                return [startOfMonth(lastMonth), endOfMonth(lastMonth)];
            }
            case 'last_6_months': {
                const sixMonthsBack = subMonths(now, 6);
                return [startOfMonth(sixMonthsBack), now];
            }
            case 'this_year':
                return [startOfYear(now), now];
            case 'last_year': {
                const lastYearDate = subYears(now, 1);
                return [startOfYear(lastYearDate), endOfYear(lastYearDate)];
            }
            default:
                throw new Error('Invalid preset period: ' + preset);
        }
    }
}
