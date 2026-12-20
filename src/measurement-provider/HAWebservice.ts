import { HomeAssistant } from "../util/HomeAssistant";
import { HARequestData } from "./HARequestData";

export class HAWebservice {

    constructor(private readonly hass: HomeAssistant) {
    }

    public getMeasurementData(startTime: Date, endTime: Date, requestData: HARequestData): Promise<any> {
        if (requestData.useStatistics) {
            return this.getStatistics(startTime, endTime, [requestData.entity], requestData.statisticsPeriod!, requestData.statisticsType!);
        }
        return this.getHistory(startTime, endTime, [requestData.entity], requestData.attribute !== undefined);
    }

    /**
     * Returns the state (and attributes) each entity had at the given moment.
     * Used by the play button to show the arrow and corner values of the frame being played.
     */
    public getStatesAt(time: Date, entities: string[]): Promise<Record<string, { state: string; attributes: Record<string, any> }>> {
        if (entities.length === 0) {
            return Promise.resolve({});
        }
        return this.hass.callWS({
            "type": "history/history_during_period",
            "start_time": time,
            "end_time": new Date(time.getTime() + 60000),
            "minimal_response": false,
            "no_attributes": false,
            "include_start_time_state": true,
            "entity_ids": entities
        }).then((result: any) => {
            const states: Record<string, { state: string; attributes: Record<string, any> }> = {};
            for (const entity of entities) {
                const first = result?.[entity]?.[0];
                if (first) {
                    states[entity] = {state: first.s ?? first.state, attributes: first.a ?? first.attributes ?? {}};
                }
            }
            return states;
        });
    }

    private getHistory(startTime: Date, endTime: Date, entities: string[], attributes: boolean): Promise<any> {
        if (entities.length === 0) {
            return Promise.resolve({});
        }
        const historyMessage = {
            "type": "history/history_during_period",
            "start_time": startTime,
            "end_time": endTime,
            "minimal_response": !attributes,
            "no_attributes": !attributes,
            "entity_ids": entities
        }
        return this.hass.callWS(historyMessage);
    }

    private getStatistics(startTime: Date, endTime: Date, entities: string[], period: string, type: string): Promise<any> {
        if (entities.length === 0) {
            return Promise.resolve({});
        }
        const statisticsMessage = {
            "type": "recorder/statistics_during_period",
            "start_time": startTime,
            "end_time": endTime,
            "period": period,
            "statistic_ids": entities,
            "types":[type]
        }
        return this.hass.callWS(statisticsMessage);
    }

}
