import { ButtonInterface } from "../ButtonInterface";
import { ButtonBaseConfig } from "../ButtonBaseConfig";
import { CardConfigButton } from "../../../card/CardConfigButton";
import { ButtonColors } from "../ButtonColors";
import { ConfigCheckUtils } from "../../ConfigCheckUtils";
import { Period } from "../Period";
import { PeriodCodeHelper } from "../../../util/PeriodCodeHelper";

export class PeriodShiftPlayButton
    implements ButtonInterface {

    public paused: boolean = false;

    constructor(
        public readonly baseConfig: ButtonBaseConfig,
        public stepPeriod: string,
        public windowPeriod: string,
        public readonly delay: number,
        public readonly period: Period | undefined,
        public readonly fromActivePeriod: boolean = false,
        public readonly followHistory: boolean = false) {
        this.autoStep = fromActivePeriod && !stepPeriod;
        this.autoWindow = fromActivePeriod && !windowPeriod;
    }

    private readonly autoStep: boolean;
    private readonly autoWindow: boolean;

    // Active period captured when playback starts (only used with from_active_period)
    private basePeriod: Period | undefined;

    static fromConfig(button: CardConfigButton, defaultColors: ButtonColors): PeriodShiftPlayButton {

        const baseConfig = ButtonBaseConfig.fromConfig(button, defaultColors);
        const fromActivePeriod = button.from_active_period === true;
        const followHistory = button.follow_history === true;
        const period = fromActivePeriod ? undefined : Period.fromConfig(button);
        if (!period && !fromActivePeriod) {
            throw new Error("Period not set for period shift play button.");
        }
        let stepPeriod: string;
        if (PeriodCodeHelper.check('step_period', button.step_period)) {
            stepPeriod = button.step_period;
        } else if (fromActivePeriod) {
            stepPeriod = '';
        } else {
            throw new Error('WindRoseCard: step_period not set');
        }
        let windowPeriod: string = '';
        if (PeriodCodeHelper.check('window_period', button.window_period)) {
            windowPeriod = button.window_period;
        } else if (fromActivePeriod) {
            windowPeriod = '';
        } else {
            throw new Error('WindRoseCard: window_period not set');
        }
        const delay = ConfigCheckUtils.checkNumber("delay", button.delay);

        return new PeriodShiftPlayButton(baseConfig, stepPeriod, windowPeriod, delay, period, fromActivePeriod, followHistory);
    }

    /** End of the whole playback range. */
    getLimitEnd(): Date {
        return this.fromActivePeriod ? this.basePeriod!.endTime : this.period!.endTime;
    }

    getFirstPeriod(activePeriod?: Period): Period {
        let range: Period;
        if (this.fromActivePeriod) {
            // Play over the period currently selected; when resuming a finished play, reuse the original one.
            range = (activePeriod?.type === 'play' && this.basePeriod) ? this.basePeriod : activePeriod!;
            this.basePeriod = range;
        } else {
            range = this.period!;
        }
        if (this.autoStep || this.autoWindow) {
            // Not configured: ~48 frames over the selected period, each window as long as the step
            const minutes = Math.max(4, Math.round((range.endTime.getTime() - range.startTime.getTime()) / 60000));
            if (this.autoStep) this.stepPeriod = `+${Math.max(1, Math.round(minutes / 48))}mi`;
            if (this.autoWindow) this.windowPeriod = this.stepPeriod;
        }
        const endDate = PeriodCodeHelper.move(this.windowPeriod, range.startTime);
        return new Period('play', range.useStatistics, range.statisticsPeriod,
            range.statisticsType, undefined, undefined, undefined, undefined,
            undefined, range.startTime, endDate);
    }

}
