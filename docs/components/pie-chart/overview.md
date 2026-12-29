# Pie chart

> Pie charts display data using a circular graph. The length of each slice is proportional to the value it represents. Pie charts are commonly used to visualize the parts of a whole and are particularly useful for comparing the relative sizes of different categories.

# Pie chart - Code

## Basic

### React Examples

#### echarts-pie.tsx
```tsx
import './echarts-pie.scoped.css';

import { useEffect, useState } from 'react';
import { themeSwitcher } from '@siemens/ix';
import {
  getComputedCSSProperty,
  registerTheme,
  resolveEChartThemeName,
} from '@siemens/ix-echarts';
import ReactEcharts from 'echarts-for-react';

import { EChartsOption } from 'echarts';

function useEChartTheme() {
  const [theme, setTheme] = useState(resolveEChartThemeName);

  useEffect(() => {
    const disposer = themeSwitcher.themeChanged.on(() => {
      setTheme(resolveEChartThemeName());
    });

    return () => {
      disposer.dispose();
    };
  }, []);

  return theme;
}

export default function EchartsPie() {
  registerTheme(echarts);

  const theme = useEChartTheme();

  const data = [
    { value: 29.4, name: 'China' },
    { value: 14.3, name: 'U.S' },
    { value: 9.8, name: 'EEA' },
    { value: 6.8, name: 'India' },
    { value: 4.9, name: 'Russia' },
    { value: 3.5, name: 'Japan' },
    { value: 31.5, name: 'Other' },
  ];

  const options: EChartsOption = {
    tooltip: {
      trigger: 'item',
    },
    legend: {
      icon: 'rect',
      bottom: '0',
    },
    series: [
      {
        name: 'CO2 emissions from<',
        type: 'pie',
        radius: '80%',
        data: data,
        label: {
          show: true,
          color: getComputedCSSProperty('--si-sys-color-background-neutral'),
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };

  return (
    <ReactEcharts
      style={{ height: '40rem' }}
      option={options}
      theme={theme}
      className="echarts"
    />
  );
}
```

#### echarts-pie.scoped.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### Angular Examples

#### echarts-pie.ts
```ts
import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  getComputedCSSProperty,
  registerTheme,
  resolveEChartThemeName,
} from '@siemens/ix-echarts';
import { themeSwitcher } from '@siemens/ix';

import { EChartsOption } from 'echarts';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './echarts-pie.html',
  styleUrls: ['./echarts-pie.css'],
})
export default class EchartsPie implements OnDestroy, OnInit {
  theme = resolveEChartThemeName();
  private themeChangeDisposer?: { dispose: () => void };

  data = [
    { value: 29.4, name: 'China' },
    { value: 14.3, name: 'U.S' },
    { value: 9.8, name: 'EEA' },
    { value: 6.8, name: 'India' },
    { value: 4.9, name: 'Russia' },
    { value: 3.5, name: 'Japan' },
    { value: 31.5, name: 'Other' },
  ];

  options: EChartsOption = this.getOptions();

  private getOptions(): EChartsOption {
    return {
      tooltip: {
        trigger: 'item',
      },
      legend: {
        icon: 'rect',
        bottom: '0',
      },
      series: [
        {
          name: 'CO2 emissions from<',
          type: 'pie',
          radius: '80%',
          data: this.data,
          label: {
            show: true,
            color: getComputedCSSProperty('--si-sys-color-background-neutral'),
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
        },
      ],
    };
  }

  ngOnInit() {
    registerTheme(echarts);

    this.themeChangeDisposer = themeSwitcher.themeChanged.on(() => {
      this.theme = resolveEChartThemeName();
      this.options = this.getOptions();
    });
  }

  ngOnDestroy() {
    this.themeChangeDisposer?.dispose();
  }
}
```

#### echarts-pie.html
```html
<div
  echarts
  [options]="options"
  [theme]="theme"
  class="echarts"
></div>
```

#### echarts-pie.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### Angular Standalone Examples

#### echarts-pie.ts
```ts
import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';

import {
  getComputedCSSProperty,
  registerTheme,
  resolveEChartThemeName,
} from '@siemens/ix-echarts';
import { themeSwitcher } from '@siemens/ix';

import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-example',
  providers: [provideEchartsCore({ echarts })],
  imports: [NgxEchartsDirective],
  templateUrl: './echarts-pie.html',
  styleUrls: ['./echarts-pie.css'],
})
export default class EchartsPie implements OnDestroy, OnInit {
  theme = resolveEChartThemeName();
  private themeChangeDisposer?: { dispose: () => void };

  data = [
    { value: 29.4, name: 'China' },
    { value: 14.3, name: 'U.S' },
    { value: 9.8, name: 'EEA' },
    { value: 6.8, name: 'India' },
    { value: 4.9, name: 'Russia' },
    { value: 3.5, name: 'Japan' },
    { value: 31.5, name: 'Other' },
  ];

  options: EChartsOption = this.getOptions();

  private getOptions(): EChartsOption {
    return {
      tooltip: {
        trigger: 'item',
      },
      legend: {
        icon: 'rect',
        bottom: '0',
      },
      series: [
        {
          name: 'CO2 emissions from<',
          type: 'pie',
          radius: '80%',
          data: this.data,
          label: {
            show: true,
            color: getComputedCSSProperty('--si-sys-color-background-neutral'),
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
        },
      ],
    };
  }

  ngOnInit() {
    registerTheme(echarts);

    this.themeChangeDisposer = themeSwitcher.themeChanged.on(() => {
      this.theme = resolveEChartThemeName();
      this.options = this.getOptions();
    });
  }

  ngOnDestroy() {
    this.themeChangeDisposer?.dispose();
  }
}
```

#### echarts-pie.html
```html
<div echarts [options]="options" [theme]="theme" class="echarts"></div>
```

#### echarts-pie.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### Vue Examples

#### echarts-pie.vue
```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import {
  getComputedCSSProperty,
  registerTheme,
  resolveEChartThemeName,
} from '@siemens/ix-echarts';
import { themeSwitcher } from '@siemens/ix';
import VueECharts from 'vue-echarts';

import { EChartsOption } from 'echarts';

echarts.use([
  components.TooltipComponent,
  components.LegendComponent,
  components.GridComponent,
  components.MarkLineComponent,
  charts.PieChart,
  renderer.CanvasRenderer,
]);

registerTheme(echarts);

const theme = ref(resolveEChartThemeName());

const data = [
  { value: 29.4, name: 'China' },
  { value: 14.3, name: 'U.S' },
  { value: 9.8, name: 'EEA' },
  { value: 6.8, name: 'India' },
  { value: 4.9, name: 'Russia' },
  { value: 3.5, name: 'Japan' },
  { value: 31.5, name: 'Other' },
];

function getOptions(): EChartsOption {
  return {
    tooltip: {
      trigger: 'item',
    },
    legend: {
      icon: 'rect',
      bottom: '0',
    },
    series: [
      {
        name: 'CO2 emissions from<',
        type: 'pie',
        radius: '80%',
        data: data,
        label: {
          show: true,
          color: getComputedCSSProperty('--si-sys-color-background-neutral'),
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };
}

const options = ref<EChartsOption>(getOptions());

const disposer = themeSwitcher.themeChanged.on(() => {
  theme.value = resolveEChartThemeName();
  options.value = getOptions();
});

onBeforeUnmount(() => {
  disposer.dispose();
});
</script>

<style scoped src="./echarts-pie.css"></style>

<template>
  <VueECharts :theme="theme" :option="options" autoresize></VueECharts>
</template>
```

#### echarts-pie.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### HTML Examples

#### echarts-pie.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ECharts pie example</title>
    <link rel="stylesheet" href="./echarts-pie.css" />
    
    <script
      src="https://cdn.jsdelivr.net/npm/echarts@5.4.1/dist/echarts.min.js"
      integrity="sha384-lhqcLj8+hkrVGXhwTmMfhPx3TH5lnJCJLfinrfEzp6d2tHTSiwCr6D1e/fMqMaa9"
      crossorigin="anonymous"
    ></script>
    
  </head>
  <body>
    <div id="main" class="echarts"></div>
    <script type="module" src="./init.js"></script>

    <script type="module">
      import {
        getComputedCSSProperty,
        registerTheme,
        resolveEChartThemeName,
      } from '@siemens/ix-echarts';
      import { themeSwitcher } from '@siemens/ix';

      // Wait for init.js to complete (including theme CSS loading)
      await globalThis.ixInitPromise;

      function initChart(options) {
        const theme = resolveEChartThemeName();
        var myChart = echarts.init(document.querySelector('#main'), theme);
        myChart.setOption(options);

        return myChart;
      }

      const data = [
        { value: 29.4, name: 'China' },
        { value: 14.3, name: 'U.S' },
        { value: 9.8, name: 'EEA' },
        { value: 6.8, name: 'India' },
        { value: 4.9, name: 'Russia' },
        { value: 3.5, name: 'Japan' },
        { value: 31.5, name: 'Other' },
      ];

      function getOptions() {
        return {
          tooltip: {
            trigger: 'item',
          },
          legend: {
            icon: 'rect',
            bottom: 0,
          },
          series: [
            {
              name: 'CO2 emissions from<',
              type: 'pie',
              radius: '80%',
              data: data,
              label: {
                show: true,
                color: getComputedCSSProperty(
                  '--si-sys-color-background-neutral'
                ),
              },
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: 'rgba(0, 0, 0, 0.5)',
                },
              },
            },
          ],
        };
      }

      // providing echarts is in this case optional
      registerTheme(echarts);

      var myChart = initChart(getOptions());

      const disposer = themeSwitcher.themeChanged.on(() => {
        myChart.dispose();
        myChart = initChart(getOptions());
      });

      window.onresize = function () {
        myChart.resize();
      };

      window.addEventListener('unload', () => {
        disposer.dispose();
      });
    </script>
  </body>
</html>
```

#### echarts-pie.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

## Donut charts

Donut charts are a variation of pie charts that have a hole in the center. Donut charts are often used to display the same information as a pie chart, but additional information can be displayed in the center of the chart.

### React Examples

#### echarts-circle.tsx
```tsx
import './echarts-circle.scoped.css';

import { useEffect, useState } from 'react';
import { themeSwitcher } from '@siemens/ix';
import {
  getComputedCSSProperty,
  registerTheme,
  resolveEChartThemeName,
} from '@siemens/ix-echarts';
import ReactEcharts from 'echarts-for-react';

import { EChartsOption } from 'echarts';

function useEChartTheme() {
  const [theme, setTheme] = useState(resolveEChartThemeName);

  useEffect(() => {
    const disposer = themeSwitcher.themeChanged.on(() => {
      setTheme(resolveEChartThemeName());
    });

    return () => {
      disposer.dispose();
    };
  }, []);

  return theme;
}

export default function EchartsCircle() {
  registerTheme(echarts);

  const theme = useEChartTheme();

  const data = [
    { value: 72.17, name: 'Windows' },
    { value: 15.42, name: 'macOS' },
    { value: 4.03, name: 'Linux' },
    { value: 2.27, name: 'Chrome OS' },
    { value: 6.11, name: 'Other' },
  ];

  const options: EChartsOption = {
    tooltip: {
      trigger: 'item',
    },
    legend: {
      icon: 'rect',
      bottom: '0',
    },
    series: [
      {
        bottom: 16,
        name: 'OS Share',
        type: 'pie',
        radius: ['60%', '90%'],
        label: {
          show: true,
          color: getComputedCSSProperty('--si-sys-color-background-neutral'),
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 25,
            fontWeight: 'bold',
          },
        },
        labelLine: {
          show: true,
        },
        data: data,
      },
    ],
  };

  return (
    <ReactEcharts
      style={{ height: '40rem' }}
      option={options}
      theme={theme}
      className="echarts"
    />
  );
}
```

#### echarts-circle.scoped.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### Angular Examples

#### echarts-circle.ts
```ts
import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  getComputedCSSProperty,
  registerTheme,
  resolveEChartThemeName,
} from '@siemens/ix-echarts';
import { themeSwitcher } from '@siemens/ix';

import { EChartsOption } from 'echarts';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './echarts-circle.html',
  styleUrls: ['./echarts-circle.css'],
})
export default class EchartsCircle implements OnDestroy, OnInit {
  theme = resolveEChartThemeName();
  private themeChangeDisposer?: { dispose: () => void };

  data = [
    { value: 72.17, name: 'Windows' },
    { value: 15.42, name: 'macOS' },
    { value: 4.03, name: 'Linux' },
    { value: 2.27, name: 'Chrome OS' },
    { value: 6.11, name: 'Other' },
  ];

  options: EChartsOption = this.getOptions();

  private getOptions(): EChartsOption {
    return {
      tooltip: {
        trigger: 'item',
      },
      legend: {
        icon: 'rect',
        bottom: '0',
      },
      series: [
        {
          bottom: 16,
          name: 'OS Share',
          type: 'pie',
          radius: ['60%', '90%'],
          label: {
            show: true,
            color: getComputedCSSProperty('--si-sys-color-background-neutral'),
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 25,
              fontWeight: 'bold',
            },
          },
          labelLine: {
            show: true,
          },
          data: this.data,
        },
      ],
    };
  }

  ngOnInit() {
    registerTheme(echarts);

    this.themeChangeDisposer = themeSwitcher.themeChanged.on(() => {
      this.theme = resolveEChartThemeName();
      this.options = this.getOptions();
    });
  }

  ngOnDestroy() {
    this.themeChangeDisposer?.dispose();
  }
}
```

#### echarts-circle.html
```html
<div
  echarts
  [options]="options"
  [theme]="theme"
  class="echarts"
></div>
```

#### echarts-circle.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### Angular Standalone Examples

#### echarts-circle.ts
```ts
import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';

import {
  getComputedCSSProperty,
  registerTheme,
  resolveEChartThemeName,
} from '@siemens/ix-echarts';
import { themeSwitcher } from '@siemens/ix';

import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-example',
  providers: [provideEchartsCore({ echarts })],
  imports: [NgxEchartsDirective],
  templateUrl: './echarts-circle.html',
  styleUrls: ['./echarts-circle.css'],
})
export default class EchartsCircle implements OnDestroy, OnInit {
  theme = resolveEChartThemeName();
  private themeChangeDisposer?: { dispose: () => void };

  data = [
    { value: 72.17, name: 'Windows' },
    { value: 15.42, name: 'macOS' },
    { value: 4.03, name: 'Linux' },
    { value: 2.27, name: 'Chrome OS' },
    { value: 6.11, name: 'Other' },
  ];

  options: EChartsOption = this.getOptions();

  private getOptions(): EChartsOption {
    return {
      tooltip: {
        trigger: 'item',
      },
      legend: {
        icon: 'rect',
        bottom: '0',
      },
      series: [
        {
          bottom: 16,
          name: 'OS Share',
          type: 'pie',
          radius: ['60%', '90%'],
          label: {
            show: true,
            color: getComputedCSSProperty('--si-sys-color-background-neutral'),
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 25,
              fontWeight: 'bold',
            },
          },
          labelLine: {
            show: true,
          },
          data: this.data,
        },
      ],
    };
  }

  ngOnInit() {
    registerTheme(echarts);

    this.themeChangeDisposer = themeSwitcher.themeChanged.on(() => {
      this.theme = resolveEChartThemeName();
      this.options = this.getOptions();
    });
  }

  ngOnDestroy() {
    this.themeChangeDisposer?.dispose();
  }
}
```

#### echarts-circle.html
```html
<div echarts [options]="options" [theme]="theme" class="echarts"></div>
```

#### echarts-circle.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### Vue Examples

#### echarts-circle.vue
```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import {
  getComputedCSSProperty,
  registerTheme,
  resolveEChartThemeName,
} from '@siemens/ix-echarts';
import { themeSwitcher } from '@siemens/ix';
import VueECharts from 'vue-echarts';

import { EChartsOption } from 'echarts';

echarts.use([
  components.TooltipComponent,
  components.LegendComponent,
  components.GridComponent,
  components.MarkLineComponent,
  charts.PieChart,
  renderer.CanvasRenderer,
]);

registerTheme(echarts);

const theme = ref(resolveEChartThemeName());

const data = [
  { value: 72.17, name: 'Windows' },
  { value: 15.42, name: 'macOS' },
  { value: 4.03, name: 'Linux' },
  { value: 2.27, name: 'Chrome OS' },
  { value: 6.11, name: 'Other' },
];

function getOptions(): EChartsOption {
  return {
    tooltip: {
      trigger: 'item',
    },
    legend: {
      icon: 'rect',
      bottom: '0',
    },
    series: [
      {
        bottom: 16,
        name: 'OS Share',
        type: 'pie',
        radius: ['60%', '90%'],
        label: {
          show: true,
          color: getComputedCSSProperty('--si-sys-color-background-neutral'),
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 25,
            fontWeight: 'bold',
          },
        },
        labelLine: {
          show: true,
        },
        data: data,
      },
    ],
  };
}

const options = ref<EChartsOption>(getOptions());

const disposer = themeSwitcher.themeChanged.on(() => {
  theme.value = resolveEChartThemeName();
  options.value = getOptions();
});

onBeforeUnmount(() => {
  disposer.dispose();
});
</script>

<style scoped src="./echarts-circle.css"></style>

<template>
  <VueECharts :theme="theme" :option="options" autoresize></VueECharts>
</template>
```

#### echarts-circle.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### HTML Examples

#### echarts-circle.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ECharts circle example</title>
    <link rel="stylesheet" href="./echarts-circle.css" />
    
    <script
      src="https://cdn.jsdelivr.net/npm/echarts@5.4.1/dist/echarts.min.js"
      integrity="sha384-lhqcLj8+hkrVGXhwTmMfhPx3TH5lnJCJLfinrfEzp6d2tHTSiwCr6D1e/fMqMaa9"
      crossorigin="anonymous"
    ></script>
    
  </head>
  <body>
    <div id="main" class="echarts"></div>
    <script type="module" src="./init.js"></script>

    <script type="module">
      import {
        getComputedCSSProperty,
        registerTheme,
        resolveEChartThemeName,
      } from '@siemens/ix-echarts';
      import { themeSwitcher } from '@siemens/ix';

      // Wait for init.js to complete (including theme CSS loading)
      await globalThis.ixInitPromise;

      function initChart(options) {
        const theme = resolveEChartThemeName();
        var myChart = echarts.init(document.querySelector('#main'), theme);
        myChart.setOption(options);

        return myChart;
      }

      const data = [
        { value: 72.17, name: 'Windows' },
        { value: 15.42, name: 'macOS' },
        { value: 4.03, name: 'Linux' },
        { value: 2.27, name: 'Chrome OS' },
        { value: 6.11, name: 'Other' },
      ];

      function getOptions() {
        return {
          tooltip: {
            trigger: 'item',
          },
          legend: {
            icon: 'rect',
            bottom: 0,
          },
          series: [
            {
              bottom: 16,
              name: 'OS Share',
              type: 'pie',
              radius: ['60%', '90%'],
              label: {
                show: true,
                color: getComputedCSSProperty(
                  '--si-sys-color-background-neutral'
                ),
              },
              emphasis: {
                label: {
                  show: true,
                  fontSize: 25,
                  fontWeight: 'bold',
                },
              },
              labelLine: {
                show: true,
              },
              data: data,
            },
          ],
        };
      }

      // providing echarts is in this case optional
      registerTheme(echarts);

      var myChart = initChart(getOptions());

      const disposer = themeSwitcher.themeChanged.on(() => {
        myChart.dispose();
        myChart = initChart(getOptions());
      });

      window.onresize = function () {
        myChart.resize();
      };

      window.addEventListener('unload', () => {
        disposer.dispose();
      });
    </script>
  </body>
</html>
```

#### echarts-circle.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```
