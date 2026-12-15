# Lovelace Windrose card

[![hacs_badge](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/integration)

[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://buymeacoffee.com/aukedejonga)

A Home Assistant Lovelace custom card to show wind speed and direction data in a Windrose diagram.

It's developed for wind data, but it's not limited to wind data only. It is also used for solar winds and lightning data.
Besides history, the card can also show a **forecast**: wind speed and direction values with future timestamps, read from an entity attribute. See [Forecast](#Forecast).
If you miss a feature that would make this card more useful for other use-cases, please submit an issue on GitHub and let me know.

Look here for example configurations with screepcapture: [examples](EXAMPLES.md)

<img alt="Peview bars right" src="https://raw.githubusercontent.com/aukedejong/ha-windrose-card/main/example/windrose-example-bottom.png?raw=true" width="482"/>
<img alt="Peview bars right" src="https://raw.githubusercontent.com/aukedejong/ha-windrose-card/main/example/windrose-play-demo-animated.gif?raw=true" width="482"/>

## Install

### HACS (recommended)

This card is available in [HACS](https://hacs.xyz/) (Home Assistant Community Store).
<small>*HACS is a third party community store and is not included in Home Assistant out of the box.*</small>

### Manual install

1. Download and copy `windrose-card.js` from the [latest release](https://github.com/aukedejong/ha-windrose-card/releases/latest) into your `config/www` directory.

2. Add the resource reference as decribed below.


### CLI install

1. Move into your `config/www` directory.

2. Grab `windrose-card.js`:

  ```
  $ wget https://github.com/aukedejong/lovelace-windrose-card/releases/latest/download/windrose-card.js
  ```

3. Add the resource reference as decribed below.

### Add resource reference

If you configure Lovelace via YAML, add a reference to `windrose-card.js` inside your `configuration.yaml`:

  ```yaml
  resources:
    - url: /local/lovelace-windrose-card/windrose-card.js?v=0.0.1
      type: module
  ```

Else, if you prefer the graphical editor, use the menu to add the resource:

1. Open any lovelace view
2. Select from the three dot menu - "edit dashboard"
3. The three dot menu is then replaced with another one, select the new three-dot menu (and do not select raw configuration editor*,
it will tell you when you try to save it with the resource section, that for adding resources you have to use the three-dot menu choice "Manage Resources" instead).
Select "Manage Resources"
4. Click "Add Resource",
5. Enter this for url: /hacsfiles/lovelace-windrose-card/windrose-card.js
6. Click the check box for "Javascript Module" and
7. Click the word "Create" in the corner to add the entry.

### Example configurations:

- See: [examples](./EXAMPLES.md)


### Card options

| Name                      |                  Type                   | Default | Required | Description                                                                                                                                                                                                            |
|---------------------------|:---------------------------------------:|:-------:|:--------:|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| type                      |                 string                  |         |    x     | `custom:windrose-card`.                                                                                                                                                                                                |
| title                     |                 string                  |         |    -     | The card title.                                                                                                                                                                                                        |
| rose_config               |      [object](#Object-rose_config)      |         |    -     | Rose graph related configuration. All optional.                                                                                                                                                                        |
| wind_direction_entity     | [object](#Object-wind_direction_entity) |         |    x     | The wind direction entity related configuration.                                                                                                                                                                       |
| windspeed_entities        |  [object](#Object-windspeed_entities)   |         |    x     | One are more windspeed entities. Only the first is used for the windrose.                                                                                                                                              |
| refresh_interval          |                 number                  |   300   |    -     | Refresh interval in seconds                                                                                                                                                                                            |
| data_period               |      [object](#Object-data_period)      |         |    -     | Configure what data period to query. See object data_period below. When using an active period_selector buttons, this config is not needed.                                                                            |
| buttons_config            |    [object](#Object-buttons_config)     |         |    -     | Button related configuration.                                                                                                                                                                                          |
| windspeed_bar_location    |                 string                  | bottom  |    -     | Location of the speed bar graph: `bottom`, `right`                                                                                                                                                                     |
| card_width (EXPERIMENTAL) |                 number                  |    4    |    -     | Defines the width of the card in sections layout. Default is 4, max is 16 (I think), full width.                                                                                                                       |
| hide_windspeed_bar        |                 boolean                 |  false  |    -     | Hides all windspeed bars.                                                                                                                                                                                              |
| direction_labels          |   [object](#Object-direction_labels)    |         |    -     | Windrose cardinal direction label configuration. Cardinal_direction_letters configuration is moved into this plus added features. Of this property is defined, the above cardinal_direction_letters config is ignored. |
| compass_direction         |   [object](#Object-compass_direction)   |         |    -     | Configuration for using a compass sensor to rotate the windrose to the correct direction, for use on for example a boat.                                                                                               |
| current_direction         |   [object](#Object-current_direction)   |         |    -     | Shows the last reported wind direction with a red arrow on the wind rose.                                                                                                                                              |
| corner_info               |      [object](#Object-corner_info)      |         |    -     | Configuration for displaying entity states in the corners around the windrose.                                                                                                                                         |
| text_blocks               |      [object](#Object-text_blocks)      |         |    -     | Configuration for displaying text above and below the windrose. It's possible to show interesting values about the dat measurements used by the card.                                                                  |
| actions                   |        [object](#Object-actions)        |         |    -     | Configuration for HA actions, for example to display more-info popups.                                                                                                                                                 |
| matching_strategy         |   [object](#Object-matching_strategy)   |         |    -     | How to match direction and speed measurements.                                                                                                                                                                         |
| colors                    |        [object](#Object-colors)         |         |    -     | Configure colors for different parts of the windrose and windspeedbar. See object Colors.                                                                                                                              |
| disable_animations        |                 boolean                 |  false  |    -     | Disables windrose leave and windbar animation. Current wind direction and speed arrow animation are not disabled.                                                                                                      |
| log_level                 |                 string                  |  WARN   |    -     | Browser console log level, options: NONE, ERROR, WARN, INFO, DEBUG and TRACE                                                                                                                                           |


## Object rose_config

Wind rose graph related configuration.

| Name                                |               Type               |      Default       | Required | Description                                                                                                                                         |
|-------------------------------------|:--------------------------------:|:------------------:|:-------:|-----------------------------------------------------------------------------------------------------------------------------------------------------|
| wind_direction_count                |              string              |         16         |    -    | How many wind direction the windrose can display, min. 4 max. 32                                                                                    |
| background_image                    |              string              |                    |    -    | Displays a square image with the same size and exactly behind the outer circle of the windrose.                                                     |
| rose_opacity                        |              number              |         1          |    -    | Opacity of the fill colors in the rose leaves and center cirlce. Values between 0 and 1. Usefull if you want the background to be visible.          |
| clip_background_image               |             boolean              |       false        |    -    | Clips the background image, removed the part outside the outer circle of the windrose.                                                              |
| circle_legend_text_size             |              number              |         30         |    -    | Text size of the percentage displayed in the windrose.                                                                                              |
| windrose_draw_north_offset          |              number              |         0          |    -    | At what degrees the north direction is drawn. For example, if you want the windrose north orientation the same as your properties north orientation |
| center_calm_percentage (DEPRECATED) |             boolean              |        true        |    -    | This options is replaced by the center_circle object and first_segment_in_leaves boolean. Show the calm speed percentage in the center of windrose. |
| first_segment_in_leaves             |             boolean              |       false        |    -    | When the center circle is used for the calm percentage, the circle is the first segment. Then this percentage should not be in the leaves.          |
| center_circle                       | [object](#Object-center_circle)] | defaults of object |    -    | Configuration related to the center circle, sizes and which value is shown.                                                                         |
| cirlce_count                        |              number              |        auto        |    -    | Number of legend circles in the windrose graph.                                                                                                     |
| outer_circle_percentage             |              number              |        auto        |    -    | Percentage of the outer largest legend circle.                                                                                                      |


### Object center_circle

The center_calm_percentage is replaced by the center_circle object and the first_segment_in_leaves property.

The center_calm_percentage was default true, so the defaults of this object and first_segment_in_leaves result in the same view.
Also, when this object is not configured, the defaults are used. So cards with no specific configuration, will not see a change.


| Name      |               Type               |       Default       | Required | Description                                                                                                                |
|-----------|:--------------------------------:|:-------------------:|:--------:|----------------------------------------------------------------------------------------------------------------------------|
| enabled   |              string              |        true         |    -     | If the center circle is shown.                                                                                             |
| size      |              string              |         60          |    -     | Size of the center circle.                                                                                                 |
| text      |              string              | ${calm-percentage}% |    -     | Text rendered in the center circle. See [here](#How-to-display-specific-values) for available values. HTML is not allowed. |
| text_size |              string              |         40          |    -     | Text size.                                                                                                                 |

```yaml
rose_config:
  center_circle:
    enabled: true
    size: 60
    text: ${calm-percentage}%
    text_size: 40
```

### Object data_period

Only one of the options can be used at the same time.
The statistics related properties overwrite the ones at the entity config level.
The statistics related properties are ignored when `forecast_period` is used.

| Name                                      |                      Type                      | Default | Required | Description                                                                                                                                                                                         |
|-------------------------------------------|:----------------------------------------------:|:-------:|:--------:|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| use_statistics                            |                    boolean                     |  false  |    -     | Use Home Assistant 5 minute statistics data, works only if available for the entities. Can make fetching data faster. This settings overwrite the setting at the direction and speed entity config. |
| statistics_period                         |                     string                     | 5minute |    -     | Statistics period, possible options: 5minute, hour, day, week, month and year. More info about [data retention](#Home-Assistant-data-retention)                                                     |
| statistics_type                           |                     string                     |  mean   |    -     | Statistics type, possible options: min, max and mean. Only used for windspeed data, winddirection data only support mean.                                                                           |
| preset_period                             |                     string                     |         |    -     | Preset periods, see list below this table.                                                                                                                                                          |
| period_back (replaced hours_to_show)      | string [(period code)](#Period-code-explained) |         |    -     | Configure period from moment back in history till now. More info: [Period code explained](#Period-code-explained)                                                                                   |
| from_hour_of_day                          |                     number                     |         |    -     | Show winddata from the configured hours till now. 0 is midnight, so only data of the current day is used. If the set hour is not yet arrived, data from the previous day from that hour is used.    |
| from_period_ago (replaced from_hours_ago) | string [(period code)](#Period-code-explained) |         |    -     | Show winddata from the configured period ago till the to_period_ago value.                                                                                                                          |
| to_period_ago (replace to_hours_ago)      | string [(period code)](#Period-code-explained) |         |    -     | Show winddata from the configured period from the from_period_ago value till this value.                                                                                                            |
| from_date                                 |            string, ISO format date             |         |    -     | Show winddata from the configured date time till the to_date value.                                                                                                                                 |
| to_date                                   |            string, ISO format date             |         |    -     | Show winddata from the configured from_date value till this value.                                                                                                                                  |
| forecast_period                           | string [(period code)](#Period-code-explained) |         |    -     | Show a forecast instead of history: from now till the configured period ahead, for example `+24h`. Must point to the future. Needs [forecast_attribute](#Forecast) on the wind direction and wind speed entities. More info: [Forecast](#Forecast) |

#### List of preset_period options.

- today
- yesterday
- last_7_days
- last_30_days
- this_week
- last_week
- this_month
- last_month
- last_6_months
- this_year
- last_year

### Object buttons_config

Renders buttons with different features.

| Name            |               Type               | Default | Required | Description                                                                      |
|-----------------|:--------------------------------:|:-------:|:--------:|----------------------------------------------------------------------------------|
| location        |              string              |   top   |    -     | Location of the buttons, options: top, bottom, top-below-text, bottom-above-text |
| buttons         |     [object](#Object-button)     |         |    -     | List of the period buttons.                                                      |
| default_colors  | [object](#Object-button_colors)] |   red   |    -     | The text color of the active button.                                             |

#### Object button

Currently this card support 4 types buttons.
More info and possible configuration options below.

#### Button type period_selector
Select a different time period. Uses the same configuration options as the data_period object.
If you have an active button of this type, the data_period object is not needed.
A period_selector button can also use `forecast_period`, for example to switch between history and a forecast. See [Forecast](#Forecast).

| Name                       |              Type               | Default | Required | Description                                                           |
|----------------------------|:-------------------------------:|:-------:|:--------:|-----------------------------------------------------------------------|
| type                       |             string              |         |    x     | Fixed: period_selector                                                |
| button_text                |             string              |         |    x     | Button text.                                                          |
| new_row                    |             boolean             |  false  |    -     | Force this and the next buttons to the next row.                      |
| colors                     | [object](#Object-button_colors) |         |    -     | Button specific colors, overwrite the defaults buttons_config object. |
| active                     |             boolean             |  false  |    -     | If button is active. This is the initial data period.                 |
| The data period properties |                                 |         |    -     | See [object](#Object-data_period)                                     |

```yaml
buttons_config:
  buttons:
    - type: period_selector
      button_text: 100h
      period_back: -100h
```

#### Button type period_shift
Shifts the time period with the set hours. This works for all period types. So if you have period_back set, it moves that period keeping the period length the same.
Pressing again on the period_select button, reset the time period.
It's not possible to shift the time to the future. A forecast period can not be shifted, pressing a shift button while a forecast is shown does nothing.
There are no animations used for the transition.

| Name         |                      Type                      | Default | Required | Description                                                                    |
|--------------|:----------------------------------------------:|:-------:|:--------:|--------------------------------------------------------------------------------|
| type         |                     string                     |         |    x     | Fixed: period_shift                                                            |
| button_text  |                     string                     |         |    x     | Button text.                                                                   |
| colors       |        [object](#Object-button_colors)         |         |    -     | Button specific colors, overwrite the defaults buttons_config object.          |
| shift_period | string [(period code)](#Period-code-explained) |         |    -     | Shift the time period used the retrieve the data forward or backward in time.  |

```yaml
buttons_config:
  buttons:
    - type: period_shift
      button_text: "-1h"
      shift_period: -1h
    - type: period_shift
      button_text: "+1h"
      shift_period: +1h
```

#### Button type period_shift_play (EXPERIMENTAL)
Animate the changes in de the windrose during a time period.
The period configured in the data period properties is the time used for the animation.
The period_hours configures the period use for the windrose.
The step_hours moves the period forward in time, until it reached the and of the configured period.
Forecast periods are not supported by this button.
There are no animations used for the transition.

| Name                       |                      Type                      | Default | Required | Description                                                                      |
|----------------------------|:----------------------------------------------:|:-------:|:--------:|----------------------------------------------------------------------------------|
| type                       |                     string                     |         |    x     | Fixed: period_shift_play                                                         |
| button_text                |                     string                     |         |    x     | Button text.                                                                     |
| colors                     |        [object](#Object-button_colors)         |         |    -     | Button specific colors, overwrite the defaults buttons_config object.            |
| The data period properties |                                                |         |    x     | See [object](#Object-data_period), the time period the anmiation is using.       |
| step_period                | string [(period code)](#Period-code-explained) |         |    x     | Period to move for the next frame.                                               |
| window_period              | string [(period code)](#Period-code-explained) |         |    x     | The window period used for the windrose calculation                              |
| delay                      |                     number                     |         |    x     | Delay between frames, this is without the calculation time needed for the frame. |


```yaml
buttons_config:
  buttons:
    - type: period_shift_play
      preset_period: last_6_months
      button_text: Play
      step_hours: 12
      period_hours: 240
      delay: 50
      use_statistics: true
      statistics_period: hour
 ```

#### Button type windrose_speed_selector
The windrose diagram uses a direction and speed data. Before only the first configured speed sensor was used for the speed data.
Now the windspeed sensor used, can be changed with this button.

In the windspeed_entties configuration, the use_for_windrose property is added, to set the default entity used for the windrose.
There are no animations used for the transition.

| Name                       |              Type               | Default | Required | Description                                                                    |
|----------------------------|:-------------------------------:|:-------:|:--------:|--------------------------------------------------------------------------------|
| type                       |             string              |         |    x     | Fixed: period_shift                                                            |
| button_text                |             string              |         |    x     | Button text.                                                                   |
| colors                     | [object](#Object-button_colors) |         |    -     | Button specific colors, overwrite the defaults buttons_config object.          |
| active                     |             boolean             |  false  |    -     | If button is active. This is the initial speed entity used for the rose graph. |
| windspeed_entity_index     |             number              |         |    x     | Index of windspeed entity to use for the windrose graph. First is index 0.     |

```yaml
buttons_config:
  buttons:
    - type: windrose_speed_selector
      windspeed_entity_index: 0
      active: true
      button_text: Windspeed
    - type: windrose_speed_selector
      windspeed_entity_index: 1
      button_text: Gust
```

### Object button_colors

Can be configured on buttons_config level as default for all buttons.
Can also be configured on button level for specific button colors.

| Name                |              Type               | Default | Required | Description                                   |
|---------------------|:-------------------------------:|:-------:|:--------:|-----------------------------------------------|
| active_color        |             string              |   red   |    -     | The color of the active button.               |
| active_bg_color     |             string              | inherit |    -     | The background color of the active button.    |
| active_border_color |             string              | inherit |    -     | The border color of the active button.        |
| color               |             string              | inherit |    -     | The text color of the inactive buttons.       |
| bg_color            |             string              | inherit |    -     | The background color of the inactive buttons. |
| border_color        |             string              | inherit |    -     | The border color of the inactive buttons.     |

```yaml
buttons_config:
  location: bottom
  default_colors:
    active_color: black
    active_bg_color: yellow
    active_border_color: red
    color: red
    bg_color: inherit
    border_color: gray
  buttons:
    - type: period_shift
      button_text: "-1h"
      hours: -1
      colors:
        color: blue
```

### Period code explained

Old versions, hours_to_show, from_hours_ago and to_hours_ago only supported hours. Now al sorts of periods can be used in combination with each-other.

This code is used by the following property's:

General period definition for
- period_back
- from_period_argo / to_period_ago
Buttons:
- Type: period_shift:
- Config: shift_period
- Type: period_shift_play
- Config: step_period, window_period

| Options     | Example | Description                        |
|-------------|:-------:|------------------------------------|
| -ns / +ns   |  -10s   | 10 seconds before now              |
| -nmi / +nmi |  -10mi  | 10 minutes before now              |
| -nh / +nh   |  -10h   | 10 hours before now                |
| -nd / +nd   |  -10d   | 10 days before now                 |
| -nw / +nw   |   -5w   | 5 week before now                  |
| -nm / +nm   |   -2m   | 2 month before now                 |
| -nq / +nq   |   -1q   | 1 year quater before now           |
| -ny / +ny   |   -1y   | 1 year before now                  |
| Combination | -5w+2d  | 5 weeks before then 2 days forward |


### Home Assistant data retention

The period_back option does not have a limit yet. When set higher then is available in Home Assistant, the card will not show a message.
Home Assistant has a default entity state retention of 10 days. This can be changed in the recorder configuration. See [https://www.home-assistant.io/integrations/recorder/#purge_keep_days](https://www.home-assistant.io/integrations/recorder/#purge_keep_days).

Information about the retrieved entity states, counts, dates can be writen to the browser console (F12).
Set config  log_measurement_counts to true.

```
matching_strategy:
  name: speed-first
  log_measurement_counts: true
```

#### State data
When using entity state data, using an period_back of more then 240 hours (10 days, in reality it's a little bit more) will not give the card more measurements.

#### Statistics data
When using statistics data, the card uses 5 minute period by default. This is short-term statistics and will not contain more then 10 days (default) history.
You can change the default period with the statistics_period config.
Keep in mind that the measurement interval for the direction and speed sensor should not differ very much for the best results.
So, using monthly for the direction sensor and a 5minute period for the speed sensor will not give a graph with useful information I think.

The statistics_type options is only supported by the wind speed sensor. More info [https://www.home-assistant.io/integrations/statistics/](https://www.home-assistant.io/integrations/statistics/).

Info about circular statistics: [https://en.wikipedia.org/wiki/Circular_mean](https://en.wikipedia.org/wiki/Circular_mean).

More info about Home Assistant statistics data: [https://data.home-assistant.io/docs/statistics/](https://data.home-assistant.io/docs/statistics/).

### Forecast

The card can show a forecast in the windrose, based on future values stored in an entity attribute.
A forecast is selected with the `forecast_period` option, for example on a button, so you can switch between history and forecast.

```yaml
buttons_config:
  buttons:
    - type: period_selector
      button_text: Last 24h
      period_back: -24h
      active: true
    - type: period_selector
      button_text: Next 24h
      forecast_period: +24h
```

The period starts now and ends the configured time ahead. `forecast_period` uses the same [period code](#Period-code-explained) as the other period options, but it must point to the future, so use a plus: `+12h`, `+2d`.
Only one period option can be used per period, so `forecast_period` can not be combined with for example `period_back`.

#### Attribute format

Both the wind direction and the wind speed entity need an attribute with a list of timestamped values:

```yaml
Data:
  - datetime: '2026-10-02T11:00:00.000Z'
    value: 7.4
  - datetime: '2026-10-02T12:00:00.000Z'
    value: 9.3
  - datetime: '2026-10-02T13:00:00.000Z'
    value: 9.3
```

- `datetime` is an ISO 8601 date and time. Entries do not have to be sorted.
- `value` is a number. For the wind direction this is a direction in degrees.
- A value is valid from its `datetime` until the next entry. The last entry is assumed to last as long as the previous interval.
- Entries that are not valid, for example with an unparsable `datetime` or a non-numeric speed, are ignored. Set `log_level: INFO` to see which.
- Only entries inside the forecast period are used.

Configure the attribute name on every entity that is used:

```yaml
wind_direction_entity:
  entity: sensor.wind_direction_azimuth
  forecast_attribute: data
windspeed_entities:
  - entity: sensor.wind_speed
    forecast_attribute: data
    speed_unit: kph
```

#### Things to know

- The format follows the approach of the [dwd_weather](https://github.com/FL550/dwd_weather) integration.
- The forecast attribute must be on the same entity as the one used for history. If your forecast lives in a different entity, a template sensor can combine the two: the state carries the measured value, the attribute carries the forecast.
- Set `speed_unit` explicitly. The automatic unit detection uses the unit of measurement of the entity, which does not describe the unit of an attribute list. The speed values are converted and compensated like history values (`output_speed_unit`, `speed_compensation_factor`, ...).
- The forecast is read from the entity when the card refreshes, so it is as fresh as `refresh_interval` and as the entity itself.
- Each forecast entry counts as one measurement with the `direction-first` and `speed-first` strategies, and as the time it is valid with `full-time`. Hourly forecasts therefore give every hour the same weight.
- Forecast periods ignore `use_statistics` and `statistics_period`.

#### Example: a template sensor that builds the attribute

Weather entities do not always provide the forecast as an attribute, current Home Assistant versions use the `weather.get_forecasts` action. A trigger based template sensor can turn that into the format the card expects:

```yaml
template:
  - trigger:
      - trigger: time_pattern
        minutes: "/30"
      - trigger: homeassistant
        event: start
    action:
      - action: weather.get_forecasts
        target:
          entity_id: weather.home
        data:
          type: hourly
        response_variable: forecast
    sensor:
      - name: Wind speed with forecast
        unique_id: wind_speed_with_forecast
        unit_of_measurement: km/h
        state: "{{ state_attr('weather.home', 'wind_speed') }}"
        attributes:
          forecast: >
            {% set ns = namespace(items=[]) %}
            {% for f in forecast['weather.home'].forecast %}
              {% set ns.items = ns.items + [{'datetime': f.datetime, 'value': f.wind_speed}] %}
            {% endfor %}
            {{ ns.items }}
```

Use `f.wind_bearing` for the direction sensor. Adjust names and units to your weather integration.

### Object wind_direction_entity

As of version 1.8.2 the direction unit is determined automatic.
When the state is numeric, a degree value is assumed. When the state is letters, the direction is determined with the letter combination.

| Name                   |  Type   | Default | Required | Description                                                                                                                                                                                                                               |
|------------------------|:-------:|:-------:|:--------:|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| entity                 | string  |         |    x     | Wind direction entity                                                                                                                                                                                                                     |
| attribute              | string  |         |    -     | If used, not the state but the attributes value is displayed.                                                                                                                                                                             |
| use_statistics         | boolean |  false  |    -     | Use Home Assistant 5 minute statistics data, works only if available for this entity. Can make fetching data faster.                                                                                                                      |
| statistics_period      | string  | 5minute |    -     | Statistics period, possible options: 5minute, hour, day, week, month and year. More info about [data retention](#Home-Assistant-data-retention)                                                                                           |
| direction_compensation | number  |    0    |    -     | Compensate the measured direction in degrees.                                                                                                                                                                                             |
| direction_letters      | string  |  NESWX  |    -     | Only used when the state consists of letters. Some weather integrations use language specific letters. With this property you can change the default letters used. See https://en.wikipedia.org/wiki/Points_of_the_compass for more info. |
| forecast_attribute     | string  |         |    -     | Name of the entity attribute that contains the forecast list. Only used with a `forecast_period`, then it is required. See [Forecast](#Forecast). |

### Object windspeed_entities

See [here](#Examples-using-custom-speed-ranges) for some example speed ragne configurations.

| Name                         |                  Type                  |           Default            | Required | Description                                                                                                                                                                                          |
|------------------------------|:--------------------------------------:|:----------------------------:|:--------:|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| entity                       |                 string                 |                              |    x     | Wind speed entity.                                                                                                                                                                                   |
| attribute                    |                 string                 |                              |    -     | If used, not the state but the attributtes value is deplayed.                                                                                                                                        |
| forecast_attribute           |                 string                 |                              |    -     | Name of the entity attribute that contains the forecast list. Only used with a `forecast_period`, then it is required. See [Forecast](#Forecast).                                                    |
| name                         |                 string                 |                              |    -     | Label, displayed with the windspeed bar.                                                                                                                                                             |
| use_statistics               |                boolean                 |            false             |    -     | Use Home Assistant 5 minute statistics data, works only if available for this entity. Can make fetching data faster.                                                                                 |
| statistics_period            |                 string                 |           5minute            |    -     | Statistics period, possible options: 5minute, hour, day, week, month and year. More info about [data retention](#Home-Assistant-data-retention)                                                      |
| statistics_type              |                 string                 |             mean             |    -     | Statistics type, possible options: min, max and mean                                                                                                                                                 |
| use_for_windrose             |                boolean                 |      first entity true       |    -     | If true, this entity's data is used for the windrose graph. Can be changed with button type windrose_speed_selector                                                                                  |
| speed_unit                   |   [string](#Windspeed-unit-options)    |             auto             |    -     | Windspeed unit of measurement, see Windspeed unit options bellow. When the speed_range_beaufort property is not set or set to true, the bars will show Beaufort ranges.                              |
| windspeed_bar_full           |                boolean                 |             true             |    -     | When true, renders all wind ranges, when false, doesn't render the speed range without measurements.                                                                                                 |
| output_speed_unit            |                 string                 |             mps              |    -     | Windspeed unit used on card, see Windspeed unit options bellow.                                                                                                                                      |
| output_speed_unit_label      |                 string                 |                              |    -     | Overwrite the output speed units name, only for display.                                                                                                                                             |
| speed_range_beaufort         |                boolean                 |             true             |    -     | Uses the Beaufort speed ranges. The exact Beaufort ranges depend on the output windspeed unit. Default is true, when you want to show other speed unit on the bar graph, set this property to false. |
| speed_range_step             |                 number                 | depends on output speed unit |    -     | Sets the speed range step to use. Not possible for output speed unit bft (Beaufort) .                                                                                                                |
| speed_range_max              |                 number                 | depends on output speed unit |    -     | Sets the speed range max to use. Not possible for output speed unit bft (Beaufort). For example: step 5, max 20 creates ranges: 0-5, 5-10, 10-15, 15-20, 20-infinity                                 |
| speed_ranges                 |     [object](#Object-speed_ranges)     | depends on output speed unit |    -     | Define custom speedranges and colours.                                                                                                                                                               |
| dynamic_speed_ranges         | [object](#Object-dynamic_speed_ranges) |                              |    -     | Speed range step and max config, depending on the average wind speed                                                                                                                                 |
| current_speed_arrow          |                boolean                 |            false             |    -     | Animates an arrow on the windspeed bar indicating the current wind speed.                                                                                                                            |
| current_speed_arrow_size     |                 number                 |              40              |    -     | Current speed arrow size                                                                                                                                                                             |
| current_speed_arrow_location |                 string                 |        above or left         |    -     | Current speed arrow location, options: above, below, left and right. Options are valid depending on speed bar location.                                                                              |
| bar_render_scale             |    [string](#Render-scale-options)     |      windspeed_relative      |    -     | Segment scales in the windbar, options: absolute, windspeed_relative and percentage_relative.                                                                                                        |
| bar_label_text_size          |                 number                 |              40              |    -     | Bar name en unit text size.                                                                                                                                                                          |
| bar_speed_text_size          |                 number                 |              40              |    -     | Bar speed text size.                                                                                                                                                                                 |
| bar_percentage_text_size     |                 number                 |              40              |    -     | Bar percentage text size.                                                                                                                                                                            |
| speed_compensation_factor    |                 number                 |              1               |    -     | Compensation factor of the windspeed after conversion to the output speed unit.                                                                                                                      |
| speed_compensation_absolute  |                 number                 |              0               |    -     | Increases or decreases the windspeed after conversion to the output speed unit. WHen using both factor and this, this one is first calculated.                                                       |


### Render scale options:

| Name                | Description                                               |                                                                                                                                                                    | Default |
|---------------------|-----------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-------:|
| absolute            | Evenly distributes the segments.                          | <img alt="Pevriew" src="https://raw.githubusercontent.com/aukedejong/ha-windrose-card/main/example/windbar-example-absolute.png?raw=true" width="412"/>            |    | 
| windspeed_relative  | Renders the segments relative to the speedrange size.     | <img alt="Pevriew" src="https://raw.githubusercontent.com/aukedejong/ha-windrose-card/main/example/windbar-example-windspeed-relative.png?raw=true" width="412"/>  | x  | 
| percentage_relative | Renders the segments relative to the percentage measured. | <img alt="Pevriew" src="https://raw.githubusercontent.com/aukedejong/ha-windrose-card/main/example/windbar-example-percentage-relative.png?raw=true" width="412"/> |    | 


### Windspeed unit options:

Default is auto. When no windspeed unit is configured, the unit_of_measurement from Home Assisstant is used.
When using entity attributes, the speed unit will probably not be auto determined. Then you need to add the speed_unit property.

When your windspeed entity uses an unit of measurement not mentioned in the table below, please open an issue in GitHub.

| Name     |    Description     | Input | Output | Recognized HA units of measurements |
|----------|:------------------:|:-----:|:------:|-------------------------------------|
| auto     |     automatic      |   x   |        |                                     |
| Beaufort |      Beaufort      |   x   |        | Beaufort                            |
| mps      | metres per second  |   x   |   x    | mps, m/s                            |
| kph      | kilometer per hour |   x   |   x    | kph, km/h                           |
| mph      |   miles per hour   |   x   |   x    | mps, m/h                            |
| fps      |  feet per second   |   x   |   x    | fps, f/s                            |
| knot     |       knots        |   x   |   x    | knots, kts, knts, kn, knot          |


### Object speed_ranges

| Name       |  Type  | Default | Required | Description                  |
|------------|:------:|:-------:|:--------:|------------------------------|
| from_value | number |         |    x     | Start speed of a speed range |
| color      | string |         |    x     | Color CSS value              |

<details>
<summary>It can be convenient to generate speed_ranges using Python. Credits to @reidprichard</summary>

Just enter in the name of any colormap from [this page](https://matplotlib.org/stable/gallery/color/colormap_reference.html),
along with your desired upper and lower bounds and the increment from one range to the next.

```yaml
windspeed_entities:
  - entity: sensor.wind_speed
    name: Speed
    speed_range_beaufort: false
    speed_ranges:
      - from_value: 0
        color: rgb(0,255,0)
      - from_value: 5
        color: blue
      - from_value: 10
        color: hsl(200, 100%, 60%)
      - from_value: 20
        color: orange
      - from_value: 40
        color: red
```

```python3
from matplotlib import colormaps
MIN_SPEED = 0
MAX_SPEED = 50
SPEED_INCREMENT = 10
COLORMAP_NAME = "YlGnBu" # See https://matplotlib.org/stable/gallery/color/colormap_reference.html
cmap = colormaps[COLORMAP_NAME]
count = (MAX_SPEED-MIN_SPEED)//SPEED_INCREMENT+1
print("speed_ranges:")
for i in range(count):
    f = i/(count-1)
    color_rgba = cmap(f)
    color_scaled = f"rgb({','.join([str(int(n*255)) for n in color_rgba[:3]])})"
    speed = MIN_SPEED + (MAX_SPEED - MIN_SPEED)*f
    print(f'  - from_value: {speed:.1f}\n    color: {color_scaled}')
```
</details>

### Object dynamic_speed_ranges

When using dynamic speed range, speed_range_beaufort should be false.

| Name          |  Type   | Default | Required | Description                                                                                                                                                                      |
|---------------|:-------:|:-------:|:--------:|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| average_above | number  |         |    x     | Average wind speed above or equal this value. Option with 0 is required. Speed defined here should be in the output speed unit. If none is defined, it's meter per second (mps). |
| step          | number  |         |    x     | Range steps to be used if average speed is above configurated value.                                                                                                             |
| max           | number  |         |    x     | Max speed, used to calculate how many steps are used.                                                                                                                            |

```yaml
windspeed_entities:
  - entity: sensor.wind_speed
    name: Speed
    speed_range_beaufort: false
    dynamic_speed_ranges:
      - average_above: 0
        step: 2
        max: 10
      - average_above: 10
        step: 4
        max: 20
      - average_above: 15
        step: 8
        max: 30
```

### Object direction_labels

| Name                                         |  Type   | Default | Required | Description                                                                                                                                                                          |
|----------------------------------------------|:-------:|:-------:|:--------:|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| cardinal_direction_letters                   | number  |  NESW   |          | The property is used to configure what is displayed on the windrose. Only 4 letters allowed. It is not used to parse sensor states. The direction_letters property is used for that. |
| show_cardinal_directions                     | boolean |  true   |          | If true, renders the cardinal direction labels.                                                                                                                                      |
| show_intercardinal_directions                | boolean |  false  |          | If true, renders the intercardinal directions labels.                                                                                                                                |
| show_secondary_intercardinal_directions      | boolean |  false  |          | If true, renders the secondary intercardinal direction labels.                                                                                                                       |
| cardinal_directions_text_size                | number  |   50    |          | Cardinal direction label text size.                                                                                                                                                  |
| intercardinal_directions_text_size           | number  |   40    |          | Intercardinal direction label text size.                                                                                                                                             |
| secondary_intercardinal_directions_text_size | number  |   30    |          | Secondary intercardinal direction label text size.                                                                                                                                   |
| custom_labels                                | object  |         |          | Custom labels, to override auto generated labels base on the cardinal_direction_letters property. More info below.                                                                   |

The 4 letters of cardinal_direction_letters property are used to construct all direction labels.
To use custom labels, add the custom_labels property. See example below.

It's not mandatory to define all custom_labels options.
Just define the ones you want to overwrite with a custom text.

```yaml
direction_labels:
   cardinal_direction_letters: ABCD
   show_cardinal_directions: true
   show_intercardinal_directions: true
   show_secondary_intercardinal_directions: true
   cardinal_directions_text_size: 60
   intercardinal_directions_text_size: 45
   secondary_intercardinal_directions_text_size: 30
   custom_labels:
      n: A
      e: B
      s: C
      w: D
      ne: E
      se: F
      sw: G
      nw: H
      nne: I
      ene: J
      ese: K
      sse: L
      ssw: M
      wsw: N
      wnw: O
      nnw: P
```

### Object current_direction

Shows the current wind direction. The arrow is pointing too where to wind is flowing too.
When the sensor state is not a direction a red center dot is displayed.
Some sensors can have a value like CALM or VRB, indicating there is no direction measured.

| Name                       |  Type   | Default | Required | Description                                                                                                                                     |
|----------------------------|:-------:|:-------:|:--------:|-------------------------------------------------------------------------------------------------------------------------------------------------|
| show_arrow                 | boolean |  false  |    x     | Start speed of a speed range                                                                                                                    |
| arrow_direction            | string  |   in    |          | Direction of the arrow: in = pointing inward (toward the center). out = pointing outward (away from the center)                                 |
| arrow_locatoin             | string  |  from   |          | Location of the arrow: from = wind origin (where the wind comes from), to = wind destination (where the wind blows towards)                     |
| arrow_size                 | number  |   50    |          | Size of the arrow                                                                                                                               |
| center_circle_size         | number  |   30    |          | Size of the center circle, only when not using center_calm_percentage. Then a red circle is displayed around the center percentage.             |
| hide_direction_below_speed | number  |         |          | When current windspeed (output speed unit is used) is equal or below this value, the arrow is hidden and the center red dot or circle is shown. |                                                                                                                                      |


### Object compass_direction

This configuration is only needed if you want the windrose to rotate on a compass entity.
Useful on for example a boat.
You can also make a helper number entity to rotate the windrose on manual input.

| Name        |  Type   | Default | Required | Description                                                   |
|-------------|:-------:|:-------:|:--------:|---------------------------------------------------------------|
| auto_rotate | boolean |         |    x     | Use auto rotation, false to turn off.                         |
| entity      | string  |         |    x     | Compass or other direction entity, needs degrees as unit.     |
| attribute   | string  |         |          | If used, not the state but the attributtes value is deplayed. |
| as_heading  | boolean |  false  |          | Use compass degrees as heading instead of north direction.    |


### Object corner_info

Configuration for displaying information in the corners around the windrose.

| Name         |  Type  | Default | Required | Description                          |
|--------------|:------:|:-------:|:--------:|--------------------------------------|
| top_left     | object |         |          | Configration for top left corner     |
| top_right    | object |         |          | Configration for top right corner    |
| bottom_left  | object |         |          | Configration for bottom left corner  |
| bottom_right | object |         |          | Configration for bottom right corner |

###  Object top_left, top_right, bottom_left and bottom_right

| Name              |  Type  |       Default        | Required | Description                                                                                                                   |
|-------------------|:------:|:--------------------:|:--------:|-------------------------------------------------------------------------------------------------------------------------------|
| label             | string |                      |          | Label                                                                                                                         |
| unit              | string |                      |          | Unit, displayed after the state, without a space. If you need space, add it to the config.                                    |
| color             | string | --primary-text-color |          | Color of the text.                                                                                                            |
| label_text_size   | number |          50          |          | The text size of the label.                                                                                                   |
| value_text_size   | number |          80          |          | The text size of the entity's state.                                                                                          |
| entity            | string |                      |    x     | State of the entity will be displayed                                                                                         |
| attribute         | string |                      |          | If used, not the state but the attributes value is deplayed.                                                                  |
| input_unit        | string |                      |          | Input unit, not automatically determined. See for options [Unit conversion](#Corner-Info-unit-conversion)                     |
| output_unit       | string |                      |          | Output unit                                                                                                                   |
| precision         | string |                      |          | Overwrites (if available) the precision of the entity. For rounding the value, for example after converting to an other unit. |
| direction_letters | string |         NESW         |          | The cardinal direction letters used for winddirection conversion. When using 4 letters, the x directions will not be used.    |

### Corner Info unit conversion

Supported unit types for windspeed sensors:

| Config | Description        |
|--------|--------------------|
| bft    | Beaufort           |
| mps    | Meter per second   |
| kph    | Kilometer per hour |
| mph    | Miles per hour     |
| fps    | Feet per second    |
| knots  | Knots              |

Supported unit types for wind directions sensors:

| Config  | Description                                 |
|---------|---------------------------------------------|
| degrees | Direction in degreees, number from 0 to 359 |
| letters | Cardinal direction letters                  |


The units degrees and letters can only be used in combination with each other.
The card does not check the sensor type you are using. So, converting a light switch from degreees to letters will result in errors in the browsers console.

### Example corner_info yaml
```yaml
corner_info:
  top_left:
    label: Current gust speed
    unit: ' m/s'
    entity: sensor.gorredijk_wind_gust
    label_text_size: 40
    value_text_size: 30
    input_unit: kph
    output_unit: mps
    precision: 2
  top_right:
    label: Wind direction
    unit: °
    color: red
    entity: sensor.gorredijk_wind_direction_azimuth
    input_unit: degrees
    output_unit: letters
    direction_letters: NOZWX
  bottom_left:
    label: Compass
    unit: °
    entity: input_number.compass
```

### Object text_blocks

Configuration for displaying information above and below the windrose.
The buttons can be configured above or below the text.

Specific values can be displayed in the text.


| Name         |  Type  | Default | Required | Description                               |
|--------------|:------:|:-------:|:--------:|-------------------------------------------|
| top          | object |         |          | Configration for text above the windrose. |
| bottom       | object |         |          | Configration for text below the windrose. |


###  Object top and bottom

| Name              |  Type  |       Default        | Required | Description                                             |
|-------------------|:------:|:--------------------:|:--------:|---------------------------------------------------------|
| text              | string |                      |          | Text to show, more info below on how to display values. |
| text_size         | string |                      |          | Text size in css pixels                                 |
| text_color        | string | --primary-text-color |          | Text color, css value                                   |

### How to display specific values

You can use the values in the table below and any Home Assistant entity state or attribute.
The name should be wrapped like this:

Values table below: ```${match-count}```

For entity state: ```${sensor.windspeed}```

For entity attribute: ```${sensor.windspeed.unit_of_measurement}```

Html and styling is supported in the text. A HTML table is used in the example below.
To prevent HA from reformating your config, use |-

```yaml
text_blocks:
   top:
      text: |-
         <table>
             <tr>
                 <td>Direction measure’s:</td>
                 <td>${direction-count}</td>
                 <td>Minimal speed:</td>
                 <td>${min-speed}</td>
             </tr>
             <tr>
                 <td>Speed measure’s.:</td>
                 <td>${speed-1-count}</td>
                 <td>Maximum speed:</td>
                 <td>${max-speed}</td>
             </tr>
             <tr>
                 <td>Match count:</td>
                 <td>${match-count}</td>
                 <td>Average speed:</td>
                 <td>${average-speed}</td>
             </tr>
             <tr>
                 <td>Period hours</td>
                 <td>${period-hours}</td>
                 <td>Calm percentage:</td>
                 <td>${calm-percentage}%</td>
             </tr>
             <tr>
                 <td>Temperature</td>
                 <td>${weather.home.temperature} °C</td>
                 <td>Wind speed</td>
                 <td>${sensor.home_wind_speed} Bft</td>
             </tr>
             <tr>
                 <td>First match time</td><td colspan="2">${date-first-match}, ${time-first-match}</td>
             </tr>
             <tr>
                 <td>Last match time</td><td colspan="2">${date-last-match}, ${time-last-match}</td>
             </tr>
         </table>
```

Available values:

| Name                                                                                          | Description                                                                                                                                         |
|-----------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------|
| start-time<br/>start-date                                                                     | Start date and time 0f the active period, taking into account changes with the time_shift button.                                                   |
| end-time<br/>end-date                                                                         | End date and time 0f the active period, taking into account changes with the time_shift button.                                                     |
| date-first-direction<br/>time-first-direction<br/>date-last-direction<br/>time-last-direction | Date and time of the first and last direction measurements.                                                                                         |
| direction-count                                                                               | Amount of measurement used by the windrose.                                                                                                         |
| date-first-speed-x</br>time-first-speed-x<br/>date-last-speed-x<br/>time-last-speed-x         | Date and time of the first and last speed measurements. The x should be the index of the windspeed sensor. Index meaning 0 for the first.           | 
| speed-x-count                                                                                 | Amount of measurements used by the windrose. The x should be the index of the windspeed sensor. Index meaning 0 for the first.                      |
| date-first-match<br/>time-first-match<br/>date-last-matc<br/>time-last-match                  | Date and time of the first and last matched direction and speed measurements.<br/>These times should be close to the configured or selected period. |
| match-count                                                                                   | Amount of matches between direction and speed measurements. These values are used in the calculations for the windrose.                             |
| period-minutes                                                                                | Amount of minutes in the selected period.                                                                                                           |                                                                                                                |
| period-hours                                                                                  | Amount of hours in the selected period.                                                                                                             | 
| match-period-minutes                                                                          | Amount of minutes between the first and last matched measurements. This should be close to the configured or selected period.                       |                                                                                                                |
| match-period-hours                                                                            | Amount of hours between the first and last matched measuremetns.                                                                                    | 
| min-speed<br/>max-speed<br/>average-speed                                                     | Wind speed statistics. The first wind speed sensor is used. The first is also used for the windrose.                                                | 
| calm-percentage                                                                               | Percentage of matched measurements in the first speed range. Usually this is the speed range with calm windspeeds.                                  |
| median-speed                                                                                  | Median windspeed (50th percentile)                                                                                                                  |
| q1-speed                                                                                      | Interquartile range (25th percentile)                                                                                                               |
| q3-speed                                                                                      | Interquartile range (75th percentile)                                                                                                               |
| iqr-range                                                                                     | Interquartile range (25th to 75th percentile) - excludes outliers                                                                                   |
| p90-speed                                                                                     | 90th percentile for gusts (excludes the highest 10% outliers)                                                                                       |
| wind-description                                                                              | Weather-style description using IQR                                                                                                                 |

When a forecast period is shown, `start-time`, `start-date`, `end-time` and `end-date` show the period from now till the end of the forecast period.

### Example text-blocks yaml

<img alt="Text block pevriew" src="https://raw.githubusercontent.com/aukedejong/ha-windrose-card/main/example/text-block-example.png?raw=true" width="412"/>


```yaml
text_blocks:
  top:
    text: |-
       <table>
           <tr>
               <td>Direction measure’s:</td>
               <td>${direction-count}</td>
               <td>Minimal speed:</td>
               <td>${min-speed}</td>
           </tr>
           <tr>
               <td>Speed measure’s.:</td>
               <td>${speed-1-count}</td>
               <td>Maximum speed:</td>
               <td>${max-speed}</td>
           </tr>
           <tr>
               <td>Match count:</td>
               <td>${match-count}</td>
               <td>Average speed:</td>
               <td>${average-speed}</td>
           </tr>
           <tr>
               <td colspan="2">First direction time</td><td>${date-first-direction}, ${time-first-direction}</td>
           </tr>
           <tr>
               <td colspan="2">First speed time</td><td>${date-first-speed-0}, ${time-first-speed-0}</td>
           </tr>
       </table>
```

### Object actions

The hold, tap and double-tap actions described in the Home Assistant documentation are supported. See link:
[Home Assistant action documentation](https://www.home-assistant.io/dashboards/actions/)

See example yaml below on how to use.
Btw, you can only configure actions for the first 2 speed bars.

| Name         |  Type  | Default | Required | Description                          |
|--------------|:------:|:-------:|:--------:|--------------------------------------|
| top_left     | object |         |          | Configration for top left corner     |
| top_right    | object |         |          | Configration for top right corner    |
| bottom_left  | object |         |          | Configration for bottom left corner  |
| bottom_right | object |         |          | Configration for bottom right corner |
| windrose     | object |         |          | Configration for the windrose        |
| speed_bar_1  | object |         |          | Configration for the first speedbar  |
| speed_bar_2  | object |         |          | Configration for the second speedbar |


Examples:
- **top_right**: toggle light
- **windrose**: navigate to an other page within Home Assitant.
- **buttom_left**: open an url in an other browser tab.
- **others**: show popup with more info about the entity.

### Example actions yaml
```yaml
actions:
  top_left:
    tap_action:
      entity: weather.home
      action: more-info
    hold_action:
       entity: weather.holiday_home
       action: more-info
  top_right:
    double_tap_action:
      entity: switch.light
      action: toggle
  windrose:
    tap_action:
      action: navigate
      navigation_path: /lovelace/floorplan
  bottom_right:
    tap_action:
      entity: sensor.wind_direction
      action: more-info
  bottom_left:
    tap_action:
      action: url
      url_path: https://www.home-assistant.io
  speed_bar_1:
    tap_action:
      entity: sensor.wind_speed
      action: more-info
  speed_bar_2:
    tap_action:
      entity: sensor.wind_gust
      action: more-info
```


### Object matching_strategy

| Name                   |  Type   | Default | Required | Description                                                                                                                                                         |
|------------------------|:-------:|:-------:|:--------:|---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| name                   | string  |         |    -     | How to match direction and speed measurements. Find a speed with each direction or a direction with each speed measurement. More info below.                        |
| time_interval          | number  |   60    |    -     | Time interval in seconds. Only used by the time-frame matching strategy. More info below.                                                                           |
| log_measurement_counts | boolean |  false  |    -     | When set to true, will log measurement and match counts to the browsers console. Can be useful to check the data where the graph is based on. Example output below. |

The matching strategies can result in a different graph, depending on your sensors. How many state updates they get.

#### Direction first

Config value: 'direction-first'

Every direction state during the configuration time frame is used for the graph. The algorithm searches for the last speed state at the time of the direction state measurment.
It's possible not all speed state are used in the graph.

#### Speed first

Config value: 'speed-first'

Every speed state during the configuration time frame is used for the graph. The algorithm searches for the last direction state at the time of the direction state measurement.
It's possible not all direction states are used in the graph.

It's probably best to choose the sensor that reports the most updates as first.

#### Time frame

Config value: 'time-frame'

Extra config: 'time-interval'

Time is leading. For every moment back in time (default every 60 seocnds) the direction and speed states are determined.
For data sources that only update state changes, this should result in a better graph.

For the first two strategies, a percentage in the graph is a percentage of the measurement count not a percentage of time.

### Full time

Config value: 'full-time'

For every speed measurement the wind direction at that timestamp is determined.
The same is done for every direction measurement.
Then for every measurement combination the amount of seconds that combination was active is determined.
With that data the wind rose percentages are calculated.

I think this strategy results in the best graph, but it possibly takes to much CPU power to calculate on some devices.

#### Example console output, when log_measurement_counts is set to true
```
Measurements:
Directions: 1213 - 20/01/2025, 18:18:01 - 30/01/2025, 18:11:37
Speed:      964 - 20/01/2025, 18:18:01 - 30/01/2025, 18:01:37
Matches:    1213 - min: 0 - max: 67.3 - average: 24.972333 - strategy: direction-first
```

### Strategies and forecasts

Forecasts work with `direction-first`, `speed-first` and `full-time`.
The `time-frame` strategy always counts back from the current time, so it can not be used with a forecast period. The card shows a configuration error when you combine them.

### Object colors
For some values the theme variable --primary-text-color is used. This is needed if HA switches theme and light/dark mode.
CSS color values are allowed.

| Name                                          |  Type  |       Default        | Required | Description                                                                                     |
|-----------------------------------------------|:------:|:--------------------:|:--------:|:------------------------------------------------------------------------------------------------|
| rose_lines                                    | string |  rgb(160, 160, 160)  |          | Circles, borders and the cross color                                                            |
| rose_direction_letters (DEPRECATED)           | string | --primary-text-color |          | Direction labels colors                                                                         |
| rose_cardinal_direction_labels                | string | --primary-text-color |          | Cardinal direction labels color                                                                 |
| rose_intercardinal_direction_labels           | string | --primary-text-color |          | Intercardinal direction labels color                                                            |
| rose_secondary_intercardinal_direction_labels | string | --primary-text-color |          | Secondary intercardinal direction labels color                                                  |
| rose_center_percentage                        | string |         auto         |          | Center circle text color. Auto means black or white depending on background color.              |
| rose_center_background                        | string |         auto         |          | Center circle background. Auto means the same as the background color of the first bar segment. |
| rose_percentages                              | string |         auto         |          | Percentage legend color. Auto means using browsers css mix-blend-mode option.                   |
| rose_current_direction_arrow                  | string |         red          |          | Current direction arrow color                                                                   |
| bar_border                                    | string |  rgb(160, 160, 160)  |          | Bar border color                                                                                |
| bar_unit_name                                 | string | --primary-text-color |          | Unit name color                                                                                 |
| bar_name                                      | string | --primary-text-color |          | Entity name color                                                                               |
| bar_unit_values                               | string | --primary-text-color |          | Unit value color                                                                                |
| bar_percentages                               | string |         auto         |          | Percentage color. Auto means black or white depending on background color.                      |
_
### Example colors yaml
```yaml
colors:
  rose_lines: 'rgb(0,255,0)'
  rose_cardinal_direction_labels: 'green'
  rose_intercardinal_direction_labels: 'purple'
  rose_secondary_intercardinal_direction_labels: 'yellow'
  rose_center_percentage: 'red'
  rose_percentages: 'blue'
  rose_current_direction_arrow: 'purple'
  bar_border: 'hsl(200, 100%, 60%)'
  bar_unit_name: 'purple'
  bar_name: 'yellow'
  bar_unit_values: 'blue'
  bar_percentages: 'orange'
```

## Examples using custom speed ranges

### Custom fixed length speed ranges:

Uses speed_range_step and speed_range_max.

<img alt="Pevriew" src="https://raw.githubusercontent.com/aukedejong/ha-windrose-card/main/example/speedbar_step_5_max_25.png?raw=true" width="415"/>

```yaml
type: custom:windrose-card
title: Wind direction
data_period:
  period_back: -24h
wind_direction_entity:
  entity: sensor.wind_direction
windspeed_entities:
  - entity: sensor.wind_speed
    name: Average
    windspeed_bar_full: true
    speed_range_beaufort: false
    output_speed_unit: mps
    speed_range_step: 5
    speed_range_max: 25
```

### When you want full control

Uses speed_ranges configuration, custom ranges and colors.

Always make sure there is a speedrange starting from 0, otherwise you get this error:

```Speed is not in a speedrange: 0.6 unit: mps```

<img alt="Pevriew" src="https://raw.githubusercontent.com/aukedejong/ha-windrose-card/main/example/speedbar_speed_ranges_custom.png?raw=true" width="412"/>

```yaml
type: custom:windrose-card
title: Wind direction
data_period:
  period_back: -24h
wind_direction_entity:
  entity: sensor.wind_direction
windspeed_entities:
  - entity: sensor.wind_speed
    name: Average
    windspeed_bar_full: true
    output_speed_unit: mps
    speed_range_beaufort: false
    speed_ranges:
      - from_value: 0
        color: rgb(0,255,0)
      - from_value: 5
        color: yellow
      - from_value: 10
        color: hsl(200, 100%, 60%)
      - from_value: 20
        color: orange
      - from_value: 40
        color: red
```

## Getting errors?
Make sure you have `javascript_version: latest` in your `configuration.yaml` under `frontend:`.

Make sure you have the latest versions of `windrose-card.js`.

If you have issues after updating the card, try clearing your browser cache.

If you have issues displaying the card in older browsers, try changing `type: module` to `type: js` at the card reference in `ui-lovelace.yaml`.

## License
This project is under the MIT license.
