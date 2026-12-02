const Milestone5_Pareto = {
  "$schema": "https://vega.github.io/schema/vega-lite/v6.4.1.json",
  "config": {
    "view": {
      "continuousHeight": 300,
      "continuousWidth": 300
    }
  },
  "data": {
    "name": "data-65d5cfb4229ad1a7b7bd61fded53f488"
  },
  "datasets": {
    "data-65d5cfb4229ad1a7b7bd61fded53f488": [
      {
        "Category": "Period 1",
        "Count": 5591,
        "cumulative_percentage": 53.82689900837585,
        "cumulative_sum": 5591
      },
      {
        "Category": "Period 4",
        "Count": 1618,
        "cumulative_percentage": 69.40406277077116,
        "cumulative_sum": 7209
      },
      {
        "Category": "Period 3",
        "Count": 1154,
        "cumulative_percentage": 80.51410416867238,
        "cumulative_sum": 8363
      },
      {
        "Category": "Period 2",
        "Count": 835,
        "cumulative_percentage": 88.55299894098391,
        "cumulative_sum": 9198
      },
      {
        "Category": "Period 5",
        "Count": 818,
        "cumulative_percentage": 96.42822759218254,
        "cumulative_sum": 10016
      },
      {
        "Category": "Period 6",
        "Count": 160,
        "cumulative_percentage": 97.96861461442188,
        "cumulative_sum": 10176
      },
      {
        "Category": "Period 7",
        "Count": 112,
        "cumulative_percentage": 99.04688552998941,
        "cumulative_sum": 10288
      },
      {
        "Category": "Period 8",
        "Count": 99,
        "cumulative_percentage": 100.0,
        "cumulative_sum": 10387
      }
    ]
  },
  "height": 600,
  "layer": [
    {
      "encoding": {
        "tooltip": [
          {
            "field": "Count",
            "title": "Units",
            "type": "quantitative"
          }
        ],
        "x": {
          "axis": {
            "labelAngle": 0,
            "labelFontSize": 16,
            "titleFontSize": 20,
            "titlePadding": 20
          },
          "field": "Category",
          "sort": [
            "Period 1",
            "Period 4",
            "Period 3",
            "Period 2",
            "Period 5",
            "Period 6",
            "Period 7",
            "Period 8"
          ],
          "title": "Renewal Period",
          "type": "ordinal"
        },
        "y": {
          "axis": {
            "labelAngle": 0,
            "labelFontSize": 16,
            "titleFontSize": 20,
            "titlePadding": 20
          },
          "field": "Count",
          "title": "Units Renewed",
          "type": "quantitative"
        }
      },
      "mark": {
        "color": "#bb1f32",
        "type": "bar"
      }
    },
    {
      "encoding": {
        "x": {
          "axis": {
            "labelAngle": 0,
            "labelFontSize": 16,
            "titleFontSize": 20,
            "titlePadding": 20
          },
          "field": "Category",
          "sort": [
            "Period 1",
            "Period 4",
            "Period 3",
            "Period 2",
            "Period 5",
            "Period 6",
            "Period 7",
            "Period 8"
          ],
          "title": "Renewal Period",
          "type": "ordinal"
        },
        "y": {
          "axis": {
            "labelAlign": "left",
            "labelAngle": 0,
            "labelFontSize": 16,
            "labelPadding": 5,
            "titleFontSize": 20,
            "titlePadding": 20
          },
          "field": "cumulative_percentage",
          "scale": {
            "domain": [
              0,
              100
            ]
          },
          "title": "Cumulative Percentage (%)",
          "type": "quantitative"
        }
      },
      "mark": {
        "color": "#FFDD00",
        "point": true,
        "strokeWidth": 3,
        "type": "line"
      }
    },
    {
      "encoding": {
        "tooltip": [
          {
            "field": "cumulative_percentage",
            "format": ".1f",
            "title": "Cumulative Percentage",
            "type": "quantitative"
          }
        ],
        "x": {
          "axis": {
            "labelAngle": 0,
            "labelFontSize": 16,
            "titleFontSize": 20,
            "titlePadding": 20
          },
          "field": "Category",
          "sort": [
            "Period 1",
            "Period 4",
            "Period 3",
            "Period 2",
            "Period 5",
            "Period 6",
            "Period 7",
            "Period 8"
          ],
          "title": "Renewal Period",
          "type": "ordinal"
        },
        "y": {
          "axis": null,
          "field": "cumulative_percentage",
          "scale": {
            "domain": [
              0,
              100
            ]
          },
          "title": null,
          "type": "quantitative"
        }
      },
      "mark": {
        "color": "#000000",
        "size": 100,
        "type": "circle"
      }
    }
  ],
  "resolve": {
    "scale": {
      "y": "independent"
    }
  },
  "title": {
    "fontSize": 30,
    "offset": 20,
    "subtitle": [
      "Number of units grouped by the total renewal periods reached"
    ],
    "subtitleFontSize": 12,
    "subtitlePadding": 10,
    "text": "Renewal Periods Reached"
  },
  "width": "container"
}
vegaEmbed('#MS5_Pareto', Milestone5_Pareto, { actions: false, resize: true });
