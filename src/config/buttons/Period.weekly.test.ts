import {afterEach, beforeEach, describe, expect, jest, test} from '@jest/globals';
import {CardConfigDataPeriod} from '../../card/CardConfigDataPeriod';
import {Period} from './Period';

type DateArgs = [number, number, number, number, number, number, number];
const toDate = (a: DateArgs): Date => new Date(a[0], a[1], a[2], a[3], a[4], a[5], a[6]);
const makePeriod = (config: Record<string, unknown>): Period => Period.fromConfig(config as unknown as CardConfigDataPeriod)!;

describe('Period weekly week_starts_on', () => {
    beforeEach(() => jest.useFakeTimers().setSystemTime(new Date(2025, 0, 5, 14, 30, 0, 0)));
    afterEach(() => { jest.useRealTimers(); });

    test.each<[string, string, number | undefined, DateArgs, DateArgs]>([
        ['missing default', 'this_week', undefined, [2024, 11, 30, 0, 0, 0, 0], [2025, 0, 5, 14, 30, 0, 0]],
        ['missing default', 'last_week', undefined, [2024, 11, 23, 0, 0, 0, 0], [2024, 11, 29, 23, 59, 59, 999]],
        ['Monday', 'this_week', 1, [2024, 11, 30, 0, 0, 0, 0], [2025, 0, 5, 14, 30, 0, 0]],
        ['Monday', 'last_week', 1, [2024, 11, 23, 0, 0, 0, 0], [2024, 11, 29, 23, 59, 59, 999]],
        ['Sunday', 'this_week', 0, [2025, 0, 5, 0, 0, 0, 0], [2025, 0, 5, 14, 30, 0, 0]],
        ['Sunday', 'last_week', 0, [2024, 11, 29, 0, 0, 0, 0], [2025, 0, 4, 23, 59, 59, 999]],
        ['Saturday', 'this_week', 6, [2025, 0, 4, 0, 0, 0, 0], [2025, 0, 5, 14, 30, 0, 0]],
        ['Saturday', 'last_week', 6, [2024, 11, 28, 0, 0, 0, 0], [2025, 0, 3, 23, 59, 59, 999]],
    ])('%s %s', (_, preset, weekStartsOn, start, end) => {
        const period = makePeriod(weekStartsOn === undefined ? {preset_period: preset} : {preset_period: preset, week_starts_on: weekStartsOn});
        expect(period.startTime).toEqual(toDate(start));
        expect(period.endTime).toEqual(toDate(end));
    });

    test('clone preserves week_starts_on on recalculateTimeRange', () => {
        const cloned = makePeriod({preset_period: 'this_week', week_starts_on: 0}).clone();
        jest.setSystemTime(new Date(2025, 0, 12, 9, 15, 0, 0));
        cloned.recalculateTimeRange();
        expect(cloned.startTime).toEqual(new Date(2025, 0, 12, 0, 0, 0, 0));
        expect(cloned.endTime).toEqual(new Date(2025, 0, 12, 9, 15, 0, 0));
    });

    test.each<unknown>([-1, 7, 1.5, 'monday', NaN])('rejects invalid week_starts_on %p', (weekStartsOn) => {
        expect(() => makePeriod({preset_period: 'this_week', week_starts_on: weekStartsOn})).toThrow();
    });
});
