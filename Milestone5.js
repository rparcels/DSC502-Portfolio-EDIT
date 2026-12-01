const Milestone5 = {
  "$schema": "https://vega.github.io/schema/vega-lite/v6.4.1.json",
  "width": "container",
  "height": "container",
  "autosize": {
     "type": "fit",
     "contains": "padding"
  },
  "config": {
    "padding": 30,
    "view": {
      "continuousHeight": 300,
      "continuousWidth": 300
    }
  },
  "data": {
    "name": "data-2fc259f6bc047584318a7fa0f737ed05"
  },
  "datasets": {
    "data-2fc259f6bc047584318a7fa0f737ed05": [
      {
        "Bucket": "11-50",
        "Period": 1,
        "retention_pct": 100.0
      },
      {
        "Bucket": "11-50",
        "Period": 2,
        "retention_pct": 38.82352941176471
      },
      {
        "Bucket": "11-50",
        "Period": 3,
        "retention_pct": 18.823529411764707
      },
      {
        "Bucket": "11-50",
        "Period": 4,
        "retention_pct": 8.235294117647058
      },
      {
        "Bucket": "11-50",
        "Period": 5,
        "retention_pct": 5.88235294117647
      },
      {
        "Bucket": "11-50",
        "Period": 6,
        "retention_pct": 3.5294117647058822
      },
      {
        "Bucket": "11-50",
        "Period": 7,
        "retention_pct": 2.3529411764705883
      },
      {
        "Bucket": "1-10",
        "Period": 1,
        "retention_pct": 100.0
      },
      {
        "Bucket": "1-10",
        "Period": 2,
        "retention_pct": 35.49618320610687
      },
      {
        "Bucket": "1-10",
        "Period": 3,
        "retention_pct": 15.267175572519085
      },
      {
        "Bucket": "1-10",
        "Period": 4,
        "retention_pct": 7.251908396946565
      },
      {
        "Bucket": "1-10",
        "Period": 5,
        "retention_pct": 2.6717557251908395
      },
      {
        "Bucket": "1-10",
        "Period": 6,
        "retention_pct": 1.1450381679389312
      },
      {
        "Bucket": "1-10",
        "Period": 7,
        "retention_pct": 0.38167938931297707
      },
      {
        "Bucket": "51-99",
        "Period": 1,
        "retention_pct": 100.0
      },
      {
        "Bucket": "51-99",
        "Period": 2,
        "retention_pct": 25.0
      },
      {
        "Bucket": "51-99",
        "Period": 3,
        "retention_pct": 16.666666666666664
      },
      {
        "Bucket": "51-99",
        "Period": 4,
        "retention_pct": 16.666666666666664
      },
      {
        "Bucket": "51-99",
        "Period": 5,
        "retention_pct": 16.666666666666664
      },
      {
        "Bucket": "51-99",
        "Period": 6,
        "retention_pct": 16.666666666666664
      },
      {
        "Bucket": "51-99",
        "Period": 7,
        "retention_pct": 16.666666666666664
      },
      {
        "Bucket": "51-99",
        "Period": 8,
        "retention_pct": 8.333333333333332
      },
      {
        "Bucket": "100+",
        "Period": 1,
        "retention_pct": 100.0
      },
      {
        "Bucket": "100+",
        "Period": 2,
        "retention_pct": 52.94117647058824
      },
      {
        "Bucket": "100+",
        "Period": 3,
        "retention_pct": 41.17647058823529
      },
      {
        "Bucket": "100+",
        "Period": 4,
        "retention_pct": 35.294117647058826
      },
      {
        "Bucket": "100+",
        "Period": 5,
        "retention_pct": 17.647058823529413
      },
      {
        "Bucket": "100+",
        "Period": 6,
        "retention_pct": 5.88235294117647
      }
    ]
  },
  "encoding": {
    "color": {
      "field": "retention_pct",
      "scale": {
        "scheme": "redyellowgreen"
      },
      "title": "Retention %",
      "type": "quantitative"
    },
    "tooltip": [
      {
        "field": "Bucket",
        "type": "nominal"
      },
      {
        "field": "Period",
        "type": "quantitative"
      },
      {
        "field": "retention_pct",
        "format": ".1f",
        "title": "Retention %",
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
      "field": "Period",
      "title": "Renewal Sequence",
      "type": "nominal"
    },
    "y": {
      "axis": {
        "labelAngle": 0,
        "labelFontSize": 16,
        "titleFontSize": 20,
        "titlePadding": 20
      },
      "field": "Bucket",
      "sort": [
        "1-10",
        "11-50",
        "51-99",
        "100+"
      ],
      "title": "Cohort",
      "type": "ordinal"
    }
  },
  "height": 250,
  "mark": {
    "stroke": "white",
    "strokeWidth": 0.5,
    "type": "rect"
  },
  "title": {
    "fontSize": 25,
    "offset": 30,
    "subtitle": "Customers are grouped based on the number of licenses initially allocated. Renewal Sequence indicates the nth renewal opportunity after allocation.",
    "subtitleFontSize": 10,
    "text": "Customer Retention by Initial Allocation Bucket"
  },
  "width": "container",
  "height": "container"
}
vegaEmbed('#MS5', Milestone5, { actions: false, resize: true });
