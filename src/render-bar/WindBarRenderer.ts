import {SpeedRange} from "../speed-range/SpeedRange";
import {WindRoseData} from "../renderer/WindRoseData";
import {SpeedUnit} from "../converter/SpeedUnit";
import {SvgUtil} from "../renderer/SvgUtil";
import {TextAttributes} from "../renderer/TextAttributes";
import {ColorUtil} from "../util/ColorUtil";
import SVG from "@svgdotjs/svg.js";
import {CardConfigWrapper} from "../config/CardConfigWrapper";
import {WindSpeedEntity} from "../config/WindSpeedEntity";
import {CardColors} from "../config/CardColors";
import {SpeedRangeService} from "../speed-range/SpeedRangeService";
import {WindBarRangeCalcUtil} from "./WindBarRangeCalcUtil";
import {SegmentPosition} from "./SegmentPosition";
import {DimensionCalculator} from "../dimensions/DimensionCalculator";
import {Log2} from "../util/Log2";
import {CircleCoordinate} from "../renderer/CircleCoordinate";
import {Coordinate} from "../renderer/Coordinate";
import {BeaufortTranslations} from "../i18n/BeaufortTranslations";
import {SpeedUnits} from "../converter/SpeedUnits";
import {BeaufortPopup} from "./BeaufortPopup";

export class WindBarRenderer {

    private readonly log = new Log2("WindBarRenderer");

    private readonly config: CardConfigWrapper;
    private readonly dimensionCalculator: DimensionCalculator;
    private readonly cardColors: CardColors;
    private readonly windSpeedEntityConfig: WindSpeedEntity;
    private readonly speedRangeService: SpeedRangeService;

    private readonly svgUtil!: SvgUtil;
    private readonly outputSpeedUnitLabel: string;
    private readonly outputSpeedUnit: SpeedUnit;
    private speedRanges: SpeedRange[] = [];
    private readonly barWidth: number;
    private readonly barHeight: number;
    private readonly positionIndex: number;
    private readonly barLabelTextSize: number;
    private readonly barSpeedTextSize: number;
    private windBarGroup!: SVG.G;
    private eventSegmentsGroup!: SVG.G;
    private animationOrigin!: number;

    constructor(config: CardConfigWrapper,
                dimensionCalculator: DimensionCalculator,
                outputSpeedUnit: SpeedUnit,
                speedRangeService: SpeedRangeService,
                positionIndex: number,
                svgUtil: SvgUtil) {

        this.log.method('constructor', config, outputSpeedUnit);
        this.config = config;
        this.cardColors = config.cardColor;
        this.windSpeedEntityConfig = config.windspeedEntities[positionIndex];
        this.barLabelTextSize = this.windSpeedEntityConfig.barLabelTextSize;
        this.barSpeedTextSize = this.windSpeedEntityConfig.barSpeedTextSize;
        this.svgUtil = svgUtil;
        this.outputSpeedUnit = outputSpeedUnit;
        if (this.windSpeedEntityConfig.outputSpeedUnitLabel) {
            this.outputSpeedUnitLabel = this.windSpeedEntityConfig.outputSpeedUnitLabel;
        } else if (this.windSpeedEntityConfig.speedRangeBeaufort) {
            this.outputSpeedUnitLabel = BeaufortTranslations.get(config.language).label;
        } else {
            this.outputSpeedUnitLabel = outputSpeedUnit.name;
        }
        this.speedRangeService = speedRangeService;
        this.positionIndex = positionIndex;
        this.dimensionCalculator = dimensionCalculator;

        this.barWidth = this.dimensionCalculator.barWidth(this.positionIndex);
        this.barHeight = this.dimensionCalculator.barHeight(this.positionIndex);
    }

    animateRemoveGraph(): void {
        if (this.windBarGroup) {
            this.animateBar(false);
        }
    }

    drawWindBar(windBarData: WindRoseData, animate: boolean) {
        if (windBarData === undefined) {
            this.log.method('drawWindBar', 'Can\'t draw bar, windRoseData not set.');
            return;
        }
        this.log.method('drawWindBar', 'windBardata', windBarData);
        this.speedRanges = this.speedRangeService.getSpeedRanges();
        const segmentCount = WindBarRangeCalcUtil.determineSegmentCount(windBarData.speedRangePercentages, this.windSpeedEntityConfig.windspeedBarFull);
        let segmentPositions: SegmentPosition[];
        let barStart = this.dimensionCalculator.barStart();
        let barLength = this.dimensionCalculator.barLength();
        const positionMinus = this.config.windspeedBarLocation !== 'bottom';

        if (this.windSpeedEntityConfig.isWindspeedRelativeScale()) {
            segmentPositions = WindBarRangeCalcUtil.calcRelativeSegments(this.speedRanges, barStart, barLength, positionMinus, segmentCount);
        } else if (this.windSpeedEntityConfig.isAbsoluteRenderScale()) {
            segmentPositions = WindBarRangeCalcUtil.calcFixedSizeSegments(this.speedRanges, barStart, barLength, positionMinus, segmentCount);
        } else {
            segmentPositions = WindBarRangeCalcUtil.calcPercentageSegments(this.speedRanges, barStart, barLength, positionMinus, segmentCount, windBarData.speedRangePercentages);
        }

        if (this.windBarGroup) {
            this.windBarGroup.remove();
            this.eventSegmentsGroup.remove();
        }
        this.windBarGroup = this.svgUtil.createGroup();
        this.eventSegmentsGroup = this.svgUtil.createGroup();

        if (this.config.windspeedBarLocation === 'bottom') {
            this.animationOrigin = this.dimensionCalculator.barStartY(this.positionIndex);
            this.drawBarLegendBottom(windBarData.speedRangePercentages, segmentPositions, animate);

        } else if (this.config.windspeedBarLocation === 'right') {
            this.animationOrigin = this.dimensionCalculator.barStartX(this.positionIndex);
            this.drawBarLegendRight(windBarData.speedRangePercentages, segmentPositions, animate);
        }
        if (animate) {
            this.animateBar(true);
        }
    }

    private animateBar(show: boolean) {
        const scale = show ? 1000 : 0.001;
        if (this.config.windspeedBarLocation === 'bottom') {
            this.windBarGroup.animate(300, 0, 'now')
                .scale(1, scale, 0, this.animationOrigin)
                .ease('<');
        } else if (this.config.windspeedBarLocation === 'right') {
            this.windBarGroup.animate(300, 0, 'now')
                .scale(scale, 1, this.animationOrigin, 0)
                .ease('<');
        }
    }

    private drawBarLegendBottom(percentages: number[], segmentPositions: SegmentPosition[], animate: boolean) {
        const y = this.dimensionCalculator.barStartY(this.positionIndex);
        const y2 = y + this.barHeight;
        const labelUnitY = this.dimensionCalculator.barLabelY(this.positionIndex)
        const percLabelY = this.dimensionCalculator.barPercLabelY(this.positionIndex)
        const speedLabelY = this.dimensionCalculator.barSpeedLabelY(this.positionIndex);
        const startX = segmentPositions[0].start;
        const endX = startX + this.dimensionCalculator.barLength();

        //Bar label
        const barLabel = this.svgUtil.drawText2(segmentPositions[0].start, labelUnitY, this.windSpeedEntityConfig.name,
            TextAttributes.windBarAttribute(this.cardColors.barName, this.barLabelTextSize,
                "auto", "start"));
        this.windBarGroup.add(barLabel);

        segmentPositions.forEach((segmentPosition, index) => {

            //Bar
            const segment = this.svgUtil.drawPathRect(segmentPosition.start, y, segmentPosition.end, y2);
            segment.attr({ fill: this.speedRanges[index].color, stroke: this.config.cardColor.barBorder});
            this.windBarGroup.add(segment);

            //Tooltip
            let renderTooltip = false;
            const percText = `${Math.round(percentages[index])}%`;
            const percentageTextColor = this.getPercentageTextColor(this.cardColors.barPercentages, this.speedRanges[index].color);
            const percLength = this.svgUtil.getTextLength(percText, this.windSpeedEntityConfig.barPercentageTextSize)
            const percTooltip = percentages[index] > 0 && segmentPosition.length < percLength;
            if (percTooltip || this.windSpeedEntityConfig.speedRangeBeaufort) {
                const tooltipText = this.createTooltipText(index, percText);
                const tooltipLength = this.svgUtil.getTextLength(tooltipText, this.windSpeedEntityConfig.barPercentageTextSize);
                let tooltipCenter = this.determineTooltipPositionBottomBar(startX, endX, (tooltipLength + 20) / 2, segmentPosition.center);
                const tooltip = this.svgUtil.drawTooltip(tooltipCenter, y - ((this.windSpeedEntityConfig.barPercentageTextSize + 10) / 2) - 10, tooltipLength + 20, tooltipText, this.speedRanges[index].color, percentageTextColor, this.windSpeedEntityConfig.barPercentageTextSize);
                this.setTooltipEvents(segment, tooltip);
                this.eventSegmentsGroup.add(segment);
                if (percTooltip) {
                    const dot = this.svgUtil.drawCircle(new CircleCoordinate(new Coordinate(segmentPosition.center, percLabelY - 2), 4))
                        .attr({ 'pointer-events': 'none', fill: percentageTextColor });
                    this.eventSegmentsGroup.add(dot);
                    renderTooltip = true;
                }
            }

            //Speed labels
            if (this.windSpeedEntityConfig.speedRangeBeaufort) {
                const label = this.svgUtil.drawText2(segmentPosition.center, speedLabelY, index + '', TextAttributes.windBarAttribute(this.cardColors.barUnitValues, this.barSpeedTextSize, "hanging", "middle"));
                this.windBarGroup.add(label);
            } else {
                let align = 'middle';
                if (index === 0) {
                    align = 'start';
                }
                const label = this.svgUtil.drawText2(segmentPosition.start, speedLabelY, Math.round(segmentPosition.minSpeed) + '', TextAttributes.windBarAttribute(this.cardColors.barUnitValues, this.barSpeedTextSize, "hanging", align));
                this.windBarGroup.add(label);
            }

            //Percentages
            if (percentages[index] > 0 && !renderTooltip) {
                const perc = this.svgUtil.drawText2(segmentPosition.center, percLabelY, percText, TextAttributes.windBarAttribute(percentageTextColor, this.windSpeedEntityConfig.barPercentageTextSize, "middle", "middle"));
                this.windBarGroup.add(perc);
            }
        });
        this.windBarGroup.add(this.eventSegmentsGroup);

        //Last label if needed
        const lastSegment = segmentPositions[segmentPositions.length - 1];
        if (!this.windSpeedEntityConfig.speedRangeBeaufort && lastSegment.showLastLabel) {
            const label = this.svgUtil.drawText2(lastSegment.end, speedLabelY, Math.round(lastSegment.maxSpeed) + '', TextAttributes.windBarAttribute(this.cardColors.barUnitValues, this.barSpeedTextSize, "hanging", "end"));
            this.windBarGroup.add(label);
        }
        //Unit label
        const unitLabel = this.drawMultilineText(lastSegment.end, labelUnitY, this.outputSpeedUnitLabel, TextAttributes.windBarAttribute(this.cardColors.barUnitName, this.barLabelTextSize, "auto", "end"));
        this.windBarGroup.add(unitLabel);

        if (animate) {
            this.windBarGroup.scale(1, 0.001, 0, this.animationOrigin);
        }
    }

    private determineTooltipPositionBottomBar(barStart: number, barEnd: number, offset: number, center: number) {
        if (center < barStart + offset) {
            return barStart + offset;
        } else if (center > barEnd - offset) {
            return barEnd - offset;
        }
        return center;
    }

    private drawBarLegendRight(percentages: number[], segmentPositions: SegmentPosition[], animate: boolean) {
        const x = this.dimensionCalculator.barStartX(this.positionIndex);
        const x2 = x + this.barWidth;
        const labelX = this.dimensionCalculator.barLabelX(this.positionIndex);
        const barCenterX = this.dimensionCalculator.barPercLabelX(this.positionIndex);
        const speedLabelX = this.dimensionCalculator.barSpeedLabelX(this.positionIndex);
        const startY = segmentPositions[0].start;
        const endY = startY - this.dimensionCalculator.barLength();

        //Bar label
        var barLabel = this.svgUtil.drawText2(labelX, segmentPositions[0].start, this.windSpeedEntityConfig.name, TextAttributes.windBarAttribute(this.cardColors.barName, this.barLabelTextSize, "auto", "left"))
        barLabel.rotate(270, labelX, segmentPositions[0].start);
        this.windBarGroup.add(barLabel);

        segmentPositions.forEach((segmentPosition, index) => {

            //Bar
            const segment = this.svgUtil.drawPathRect(x, segmentPosition.start, x2, segmentPosition.end);
            segment.attr({ fill: this.speedRanges[index].color, stroke: this.config.cardColor.barBorder});
            this.windBarGroup.add(segment);

            //Tooltip
            let renderTooltip = false;
            const percText = `${Math.round(percentages[index])}%`;
            const percentageTextColor = this.getPercentageTextColor(this.cardColors.barPercentages, this.speedRanges[index].color);
            const percLength = this.svgUtil.getTextLength(percText, this.windSpeedEntityConfig.barPercentageTextSize);

            // The percentage is shown in a tooltip only when the segment is too short to show it as text.
            const percTooltip = percentages[index] > 0 && segmentPosition.length > -this.windSpeedEntityConfig.barPercentageTextSize;
            if (percTooltip || this.windSpeedEntityConfig.speedRangeBeaufort) {

                const beaufort = this.windSpeedEntityConfig.speedRangeBeaufort;
                const tooltipText = this.createTooltipText(index, percText);
                const tooltipLength = beaufort ? this.svgUtil.getTextLength(tooltipText, this.windSpeedEntityConfig.barPercentageTextSize) : percLength;
                const tooltipCenter = this.determineTooltipPositionRightBar(startY, endY, (this.windSpeedEntityConfig.barPercentageTextSize + 10) / 2, segmentPosition.center);
                // Beaufort tooltips are longer, so right align them against the bar.
                const tooltipX = beaufort ? x - 10 - ((tooltipLength + 10) / 2) : x - ((percLength / 2) + 20);
                const tooltip = this.svgUtil.drawTooltip(tooltipX, tooltipCenter, tooltipLength + 10, tooltipText, this.speedRanges[index].color, percentageTextColor, this.windSpeedEntityConfig.barPercentageTextSize);
                this.setTooltipEvents(segment, tooltip);
                this.makeBeaufortClickable(segment, index);
                this.eventSegmentsGroup.add(segment);
                if (percTooltip) {
                    const dot = this.svgUtil.drawCircle(new CircleCoordinate(new Coordinate(barCenterX, segmentPosition.center), 4))
                        .attr({ 'pointer-events': 'none', fill: percentageTextColor });
                    this.eventSegmentsGroup.add(dot);
                    renderTooltip = true;
                }
            }

            //Speed labels
            if (this.windSpeedEntityConfig.speedRangeBeaufort) {
                const label = this.svgUtil.drawText2(speedLabelX, segmentPosition.center, index + '', TextAttributes.windBarAttribute(this.cardColors.barUnitValues, this.barSpeedTextSize, "middle", "left"));
                this.windBarGroup.add(label);
            } else {
                let baseline = 'middle';
                if (index === 0) {
                    baseline = 'start';
                }
                const label = this.svgUtil.drawText2(speedLabelX, segmentPosition.start, Math.round(segmentPosition.minSpeed) + '', TextAttributes.windBarAttribute(this.cardColors.barUnitValues, this.barSpeedTextSize, baseline, "left"));
                this.windBarGroup.add(label);
            }

            //Percentages
            if (percentages[index] > 0 && !renderTooltip) {
                let percentage = Math.round(percentages[index]);
                let percFontSize = percentage === 100 ? this.windSpeedEntityConfig.barPercentageTextSize * 0.8 : this.windSpeedEntityConfig.barPercentageTextSize
                let percentageTextColor = this.getPercentageTextColor(this.cardColors.barPercentages, this.speedRanges[index].color);
                const perc = this.svgUtil.drawText2(barCenterX, segmentPosition.center + 5, `${percentage}%`, TextAttributes.windBarAttribute(percentageTextColor, percFontSize, "middle", "middle"));
                this.windBarGroup.add(perc);
            }

        });
        this.windBarGroup.add(this.eventSegmentsGroup);
        const lastSegment = segmentPositions[segmentPositions.length - 1];
        //Last label if needed
        if (!this.windSpeedEntityConfig.speedRangeBeaufort && lastSegment.showLastLabel) {
            const label = this.svgUtil.drawText2(speedLabelX, lastSegment.end, Math.round(lastSegment.maxSpeed) + '', TextAttributes.windBarAttribute(this.cardColors.barUnitValues, this.barSpeedTextSize, "hanging", "left"))
            this.windBarGroup.add(label);
        }

        //Unit label
        const unitLabel = this.drawMultilineText(barCenterX, lastSegment.end - 15, this.outputSpeedUnitLabel, TextAttributes.windBarAttribute(this.cardColors.barUnitName, this.barLabelTextSize, "auto", "middle"))
        this.windBarGroup.add(unitLabel);

        if (animate) {
            this.windBarGroup.scale(0.001, 1, this.animationOrigin, 0);
        }
    }

    /**
     * Draws text that may contain line breaks (\n). The last line is drawn at y, the other lines above it.
     */
    private drawMultilineText(x: number, y: number, text: string, attributes: TextAttributes): SVG.G {
        const lines = text.split('\n');
        const lineHeight = this.barLabelTextSize * 1.15;
        const group = this.svgUtil.createGroup();
        lines.forEach((line, i) => {
            group.add(this.svgUtil.drawText2(x, y - (lines.length - 1 - i) * lineHeight, line, attributes));
        });
        return group;
    }

    /**
     * Opens the Beaufort description popup when a segment is clicked.
     */
    private makeBeaufortClickable(segment: SVG.Element, index: number): void {
        if (!this.windSpeedEntityConfig.speedRangeBeaufort) {
            return;
        }
        segment.css('cursor', 'pointer');
        segment.click(() => {
            const speedText = this.formatSpeedRange(this.speedRanges[index]);
            BeaufortPopup.show(segment.node, index, this.speedRanges[index].color, this.config.language, speedText);
        });
    }

    /**
     * Text for the segment tooltip. For Beaufort ranges: index, name, speed range and percentage.
     */
    private createTooltipText(index: number, percText: string): string {
        if (!this.windSpeedEntityConfig.speedRangeBeaufort) {
            return percText;
        }
        const names = BeaufortTranslations.get(this.config.language).names;
        const parts = [index + '', names[index] ?? ''];
        const range = this.formatSpeedRange(this.speedRanges[index]);
        if (range) {
            parts.push(range);
        }
        parts.push(percText);
        return parts.filter(part => part !== '').join(' \u00b7 ');
    }

    private formatSpeedRange(speedRange: SpeedRange): string {
        if (this.outputSpeedUnit === SpeedUnits.bft) {
            return '';
        }
        const unit = this.outputSpeedUnit.name;
        const integers = Number.isInteger(speedRange.minSpeed) && Number.isInteger(speedRange.maxSpeed);
        if (speedRange.maxSpeed === -1) {
            return `${speedRange.minSpeed}+ ${unit}`;
        } else if (integers) {
            return `${speedRange.minSpeed}\u2013${speedRange.maxSpeed - 1} ${unit}`;
        }
        return `${speedRange.minSpeed}\u2013${speedRange.maxSpeed} ${unit}`;
    }

    moveEventSegmentsToFront() {
        this.eventSegmentsGroup.front();
    }

    private determineTooltipPositionRightBar(barStart: number, barEnd: number, offset: number, center: number) {
        if (center > barStart - offset) {
            return barStart - offset;
        } else if (center < barEnd + offset) {
            return barEnd + offset;
        }
        return center;
    }

    private getPercentageTextColor(configColor: string, backgroundColor: string) {
        if (configColor === 'auto') {
             return ColorUtil.getTextColorBasedOnBackground(backgroundColor);
        }
        return configColor;
    }

    private setTooltipEvents(segment: SVG.Element, tooltip: SVG.G): void {
        segment.mouseover(() => { tooltip.front(); tooltip.show() });
        segment.mouseout(() => tooltip.hide());
        segment.touchmove(() => { tooltip.front(); tooltip.show() });
        segment.touchleave(() => tooltip.hide());
    }

}
