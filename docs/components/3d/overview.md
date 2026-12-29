# 3D chart

> 3D charts are a powerful way to visualize data in three dimensions. They provide a more immersive and interactive experience compared to traditional 2D charts. We typically use 3D charts to represent complex data sets or to visualize data in a more engaging way.

# 3D Chart - Code

The `echarts-gl` package extends ECharts to support 3D visualizations. With this package, you can design a variety of 3D charts, including:

- 3D scatter plots
- 3D bar charts
- 3D surface plots

## Basic

### React Examples

#### echarts-special-3d.tsx
```tsx
import './echarts-special-3d.scoped.css';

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

export default function EchartsSpecial3d() {
  registerTheme(echarts);

  const theme = useEChartTheme();

  function gridConfig() {
    return {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: getComputedCSSProperty('--si-sys-color-border-3'),
        },
      },
      splitLine: {
        lineStyle: {
          color: getComputedCSSProperty('--si-sys-color-background-3'),
        },
      },
      axisLabel: {
        color: getComputedCSSProperty('--si-sys-color-text-primary'),
      },
    };
  }

  const options: EChartsOption = {
    tooltip: {},
    visualMap: {
      show: false,
      dimension: 2,
      min: -1,
      max: 1,
    },
    xAxis3D: gridConfig(),
    yAxis3D: gridConfig(),
    zAxis3D: gridConfig(),
    grid3D: {
      viewControl: {
        projection: 'orthographic',
      },
    },
    series: [
      {
        type: 'surface',
        equation: {
          x: {
            step: 0.05,
          },
          y: {
            step: 0.05,
          },
          z: (x: number, y: number): string | number => {
            if (Math.abs(x) < 0.1 && Math.abs(y) < 0.1) {
              return '-';
            }
            return Math.sin(x * Math.PI) * Math.sin(y * Math.PI);
          },
        },
      } as any,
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

#### echarts-special-3d.scoped.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### Angular Examples

#### echarts-special-3d.ts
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
  templateUrl: './echarts-special-3d.html',
  styleUrls: ['./echarts-special-3d.css'],
})
export default class EchartsSpecial3d implements OnDestroy, OnInit {
  theme = resolveEChartThemeName();
  private themeChangeDisposer?: { dispose: () => void };

  gridConfig() {
    return {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: getComputedCSSProperty('--si-sys-color-border-3'),
        },
      },
      splitLine: {
        lineStyle: {
          color: getComputedCSSProperty('--si-sys-color-background-3'),
        },
      },
      axisLabel: {
        color: getComputedCSSProperty('--si-sys-color-text-primary'),
      },
    };
  }

  options: EChartsOption = this.getOptions();

  private getOptions(): EChartsOption {
    return {
      tooltip: {},
      visualMap: {
        show: false,
        dimension: 2,
        min: -1,
        max: 1,
      },
      xAxis3D: this.gridConfig(),
      yAxis3D: this.gridConfig(),
      zAxis3D: this.gridConfig(),
      grid3D: {
        viewControl: {
          projection: 'orthographic',
        },
      },
      series: [
        {
          type: 'surface',
          equation: {
            x: {
              step: 0.05,
            },
            y: {
              step: 0.05,
            },
            z: (x: number, y: number): string | number => {
              if (Math.abs(x) < 0.1 && Math.abs(y) < 0.1) {
                return '-';
              }
              return Math.sin(x * Math.PI) * Math.sin(y * Math.PI);
            },
          },
        } as any,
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

#### echarts-special-3d.html
```html
<div
  echarts
  [options]="options"
  [theme]="theme"
  class="echarts"
></div>
```

#### echarts-special-3d.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### Angular Standalone Examples

#### echarts-special-3d.ts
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
  templateUrl: './echarts-special-3d.html',
  styleUrls: ['./echarts-special-3d.css'],
})
export default class EchartsSpecial3d implements OnDestroy, OnInit {
  theme = resolveEChartThemeName();
  private themeChangeDisposer?: { dispose: () => void };

  gridConfig() {
    return {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: getComputedCSSProperty('--si-sys-color-border-3'),
        },
      },
      splitLine: {
        lineStyle: {
          color: getComputedCSSProperty('--si-sys-color-background-3'),
        },
      },
      axisLabel: {
        color: getComputedCSSProperty('--si-sys-color-text-primary'),
      },
    };
  }

  options: EChartsOption = this.getOptions();

  private getOptions(): EChartsOption {
    return {
      tooltip: {},
      visualMap: {
        show: false,
        dimension: 2,
        min: -1,
        max: 1,
      },
      xAxis3D: this.gridConfig(),
      yAxis3D: this.gridConfig(),
      zAxis3D: this.gridConfig(),
      grid3D: {
        viewControl: {
          projection: 'orthographic',
        },
      },
      series: [
        {
          type: 'surface',
          equation: {
            x: {
              step: 0.05,
            },
            y: {
              step: 0.05,
            },
            z: (x: number, y: number): string | number => {
              if (Math.abs(x) < 0.1 && Math.abs(y) < 0.1) {
                return '-';
              }
              return Math.sin(x * Math.PI) * Math.sin(y * Math.PI);
            },
          },
        } as any,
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

#### echarts-special-3d.html
```html
<div echarts [options]="options" [theme]="theme" class="echarts"></div>
```

#### echarts-special-3d.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### Vue Examples

#### echarts-special-3d.vue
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
  charts.BarChart,
  renderer.CanvasRenderer,
]);

registerTheme(echarts);

const theme = ref(resolveEChartThemeName());

function gridConfig() {
  return {
    type: 'value',
    axisLine: {
      lineStyle: {
        color: getComputedCSSProperty('--si-sys-color-border-3'),
      },
    },
    splitLine: {
      lineStyle: {
        color: getComputedCSSProperty('--si-sys-color-background-3'),
      },
    },
    axisLabel: {
      color: getComputedCSSProperty('--si-sys-color-text-primary'),
    },
  };
}

function getOptions(): EChartsOption {
  return {
    tooltip: {},
    visualMap: {
      show: false,
      dimension: 2,
      min: -1,
      max: 1,
    },
    xAxis3D: gridConfig(),
    yAxis3D: gridConfig(),
    zAxis3D: gridConfig(),
    grid3D: {
      viewControl: {
        projection: 'orthographic',
      },
    },
    series: [
      {
        type: 'surface',
        equation: {
          x: {
            step: 0.05,
          },
          y: {
            step: 0.05,
          },
          z: (x: number, y: number): string | number => {
            if (Math.abs(x) < 0.1 && Math.abs(y) < 0.1) {
              return '-';
            }
            return Math.sin(x * Math.PI) * Math.sin(y * Math.PI);
          },
        },
      } as any,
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

<style scoped src="./echarts-special-3d.css"></style>

<template>
  <VueECharts :theme="theme" :option="options" autoresize></VueECharts>
</template>
```

#### echarts-special-3d.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

### HTML Examples

#### echarts-special-3d.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ECharts special 3d example</title>
    <link rel="stylesheet" href="./echarts-special-3d.css" />
    
    <script
      src="https://cdn.jsdelivr.net/npm/echarts@5.4.1/dist/echarts.min.js"
      integrity="sha384-lhqcLj8+hkrVGXhwTmMfhPx3TH5lnJCJLfinrfEzp6d2tHTSiwCr6D1e/fMqMaa9"
      crossorigin="anonymous"
    ></script>
    <script
      src="https://cdn.jsdelivr.net/npm/echarts-gl@2.1.0/dist/echarts-gl.min.js"
      integrity="sha384-RSPZ3vSNVFJnUBsUVMnD0qizvywfxO1bcpIeS9dg5sseJ+Daf08BIyMCZMX+rmLl"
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

      function gridConfig() {
        return {
          type: 'value',
          axisLine: {
            lineStyle: {
              color: getComputedCSSProperty('--si-sys-color-border-3'),
            },
          },
          splitLine: {
            lineStyle: {
              color: getComputedCSSProperty('--si-sys-color-background-3'),
            },
          },
          axisLabel: {
            color: getComputedCSSProperty('--si-sys-color-text-primary'),
          },
        };
      }

      function getOptions() {
        return {
          tooltip: {},
          visualMap: {
            show: false,
            dimension: 2,
            min: -1,
            max: 1,
          },
          xAxis3D: gridConfig(),
          yAxis3D: gridConfig(),
          zAxis3D: gridConfig(),
          grid3D: {
            viewControl: {
              projection: 'orthographic',
            },
          },
          series: [
            {
              type: 'surface',
              equation: {
                x: {
                  step: 0.05,
                },
                y: {
                  step: 0.05,
                },
                z: function (x, y) {
                  if (Math.abs(x) < 0.1 && Math.abs(y) < 0.1) {
                    return '-';
                  }
                  return Math.sin(x * Math.PI) * Math.sin(y * Math.PI);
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

#### echarts-special-3d.css
```css
.echarts {
  position: relative;
  width: 100%;
  height: 40rem;
  padding-top: 1rem;
}
```

## 3D-Charting

To use 3D charts, import the `echarts-gl` package into your project:

```typescript
import 'echarts-gl';
```

## Dos and Don’ts

  
    
      Do use with data that's best seen and interpreted in multiple dimensions
    
  
  
    
      Don’t use 3D charts for simple data that can be effectively represented with 2D charts
      Don’t overuse 3D charts as they can make the data harder to interpret
