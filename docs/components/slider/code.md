# Slider - Code

> Code examples and API documentation for the ix-slider

# Slider - Code

## Basic

### React Examples

#### slider.tsx
```tsx
import { IxSlider } from '@siemens/ix-react';
import './slider.scoped.css';

export default () => {
  return (
    <div className="slider-container">
      <IxSlider value={25}>
        <span slot="label-start">0</span>
        <span slot="label-end">100</span>
      </IxSlider>

      <IxSlider min={0} max={50} step={10} value={10}>
        <span slot="label-start">0</span>
        <span slot="label-end">50</span>
      </IxSlider>
    </div>
  );
};
```

#### slider.scoped.css
```css
.slider-container {
  padding: 0.5rem;
}
```

### Angular Examples

#### slider.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './slider.html',
  styleUrls: ['./slider.css'],
})
export default class Slider {}
```

#### slider.html
```html
<div class="slider-container">
  <ix-slider value="25">
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </ix-slider>

  <ix-slider min="0" max="50" step="10" value="10">
    <span slot="label-start">0</span>
    <span slot="label-end">50</span>
  </ix-slider>
</div>
```

#### slider.css
```css
.slider-container {
  padding: 0.5rem;
}
```

### Angular Standalone Examples

#### slider.ts
```ts
import { Component } from '@angular/core';
import { IxSlider } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxSlider],
  templateUrl: './slider.html',
  styleUrls: ['./slider.css'],
})
export default class Slider {}
```

#### slider.html
```html
<div class="slider-container">
  <ix-slider value="25">
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </ix-slider>

  <ix-slider min="0" max="50" step="10" value="10">
    <span slot="label-start">0</span>
    <span slot="label-end">50</span>
  </ix-slider>
</div>
```

#### slider.css
```css
.slider-container {
  padding: 0.5rem;
}
```

### Vue Examples

#### slider.vue
```vue
<script setup lang="ts">
import { IxSlider } from '@siemens/ix-vue';
</script>

<style scoped src="./slider.css"></style>

<template>
  <div class="slider-container">
    <IxSlider :value="25">
      <span slot="label-start">0</span>
      <span slot="label-end">100</span>
    </IxSlider>

    <IxSlider :min="0" :max="50" :step="10" :value="10">
      <span slot="label-start">0</span>
      <span slot="label-end">50</span>
    </IxSlider>
  </div>
</template>
```

#### slider.css
```css
.slider-container {
  padding: 0.5rem;
}
```

### HTML Examples

#### slider.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Slider example</title>
    <link rel="stylesheet" href="./slider.css" />
  </head>
  <body>
    <div class="slider-container">
      <ix-slider value="25">
        <span slot="label-start">0</span>
        <span slot="label-end">100</span>
      </ix-slider>

      <ix-slider min="0" max="50" step="10" value="10">
        <span slot="label-start">0</span>
        <span slot="label-end">50</span>
      </ix-slider>
    </div>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

#### slider.css
```css
.slider-container {
  padding: 0.5rem;
}
```

## Marker

### React Examples

#### slider-marker.tsx
```tsx
import { IxSlider } from '@siemens/ix-react';

export default () => {
  return (
    <>
      <IxSlider marker={[0, 25, 50, 75, 100]}>
        <span slot="label-start">0</span>
        <span slot="label-end">100</span>
      </IxSlider>

      <IxSlider min={0} max={50} step={10} marker={[0, 10, 20, 30, 40, 50]}>
        <span slot="label-start">0</span>
        <span slot="label-end">50</span>
      </IxSlider>
    </>
  );
};
```

### Angular Examples

#### slider-marker.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './slider-marker.html',
})
export default class SliderMarker {}
```

#### slider-marker.html
```html
<ix-slider value="25" [marker]="[0, 25, 50, 75, 100]">
  <span slot="label-start">0</span>
  <span slot="label-end">100</span>
</ix-slider>

<ix-slider
  min="0"
  max="50"
  step="10"
  value="10"
  marker="[0, 10, 20, 30, 40, 50]"
>
  <span slot="label-start">0</span>
  <span slot="label-end">50</span>
</ix-slider>
```

### Angular Standalone Examples

#### slider-marker.ts
```ts
import { Component } from '@angular/core';
import { IxSlider } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxSlider],
  templateUrl: './slider-marker.html',
})
export default class SliderMarker {}
```

#### slider-marker.html
```html
<ix-slider value="25" [marker]="[0, 25, 50, 75, 100]">
  <span slot="label-start">0</span>
  <span slot="label-end">100</span>
</ix-slider>

<ix-slider
  min="0"
  max="50"
  step="10"
  value="10"
  marker="[0, 10, 20, 30, 40, 50]"
>
  <span slot="label-start">0</span>
  <span slot="label-end">50</span>
</ix-slider>
```

### Vue Examples

#### slider-marker.vue
```vue
<script setup lang="ts">
import { IxSlider } from '@siemens/ix-vue';
</script>

<template>
  <IxSlider :marker="[0, 25, 50, 75, 100]">
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </IxSlider>

  <IxSlider :min="0" :max="50" :step="10" :marker="[0, 10, 20, 30, 40, 50]">
    <span slot="label-start">0</span>
    <span slot="label-end">50</span>
  </IxSlider>
</template>
```

### HTML Examples

#### slider-marker.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Slider marker example</title>
  </head>
  <body>
    <ix-slider value="25">
      <span slot="label-start">0</span>
      <span slot="label-end">100</span>
    </ix-slider>

    <ix-slider min="0" max="50" step="10" value="10">
      <span slot="label-start">0</span>
      <span slot="label-end">50</span>
    </ix-slider>

    <script type="module">
      (async () => {
        await window.customElements.whenDefined('ix-slider');

        const slider = document.querySelector('ix-slider:nth-child(1)');
        slider.marker = [0, 25, 50, 75, 100];

        const slider2 = document.querySelector('ix-slider:nth-child(2)');
        slider2.marker = [0, 10, 20, 30, 40, 50];
      })();
    </script>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Trace

### React Examples

#### slider-trace.tsx
```tsx
import { IxSlider } from '@siemens/ix-react';

export default () => {
  return (
    <>
      <IxSlider
        trace
        traceReference={50}
        marker={[0, 25, 50, 75, 100]}
        value={25}
      >
        <span slot="label-start">0</span>
        <span slot="label-end">100</span>
      </IxSlider>

      <IxSlider
        min={0}
        max={50}
        value={20}
        step={10}
        trace
        traceReference={10}
        marker={[0, 10, 20, 30, 40, 50]}
      >
        <span slot="label-start">0</span>
        <span slot="label-end">50</span>
      </IxSlider>
    </>
  );
};
```

### Angular Examples

#### slider-trace.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './slider-trace.html',
})
export default class SliderTrace {}
```

#### slider-trace.html
```html
<ix-slider
  trace
  traceReference="50"
  [marker]="[0, 25, 50, 75, 100]"
  value="25"
>
  <span slot="label-start">0</span>
  <span slot="label-end">100</span>
</ix-slider>

<ix-slider
  min="0"
  max="50"
  value="20"
  step="10"
  trace
  traceReference="10"
  [marker]="[0, 10, 20, 30, 40, 50]"
>
  <span slot="label-start">0</span>
  <span slot="label-end">50</span>
</ix-slider>
```

### Angular Standalone Examples

#### slider-trace.ts
```ts
import { Component } from '@angular/core';
import { IxSlider } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxSlider],
  templateUrl: './slider-trace.html',
})
export default class SliderTrace {}
```

#### slider-trace.html
```html
<ix-slider
  trace
  traceReference="50"
  [marker]="[0, 25, 50, 75, 100]"
  value="25"
>
  <span slot="label-start">0</span>
  <span slot="label-end">100</span>
</ix-slider>

<ix-slider
  min="0"
  max="50"
  value="20"
  step="10"
  trace
  traceReference="10"
  [marker]="[0, 10, 20, 30, 40, 50]"
>
  <span slot="label-start">0</span>
  <span slot="label-end">50</span>
</ix-slider>
```

### Vue Examples

#### slider-trace.vue
```vue
<script setup lang="ts">
import { IxSlider } from '@siemens/ix-vue';
</script>

<template>
  <IxSlider
    trace
    :trace-reference="50"
    :marker="[0, 25, 50, 75, 100]"
    :value="25"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </IxSlider>

  <IxSlider
    :min="0"
    :max="50"
    :value="20"
    :step="10"
    :trace="true"
    :trace-reference="10"
    :marker="[0, 10, 20, 30, 40, 50]"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">50</span>
  </IxSlider>
</template>
```

### HTML Examples

#### slider-trace.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Slider trace example</title>
  </head>
  <body>
    <ix-slider trace trace-reference="50" value="25">
      <span slot="label-start">0</span>
      <span slot="label-end">100</span>
    </ix-slider>

    <ix-slider min="0" value="20" max="50" step="10" trace trace-reference="10">
      <span slot="label-start">0</span>
      <span slot="label-end">50</span>
    </ix-slider>

    <script type="module">
      (async () => {
        await window.customElements.whenDefined('ix-slider');

        const slider = document.querySelector('ix-slider:nth-child(1)');
        slider.marker = [0, 25, 50, 75, 100];

        const slider2 = document.querySelector('ix-slider:nth-child(2)');
        slider2.marker = [0, 10, 20, 30, 40, 50];
      })();
    </script>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Error

### React Examples

#### slider-error.tsx
```tsx
import { IxSlider } from '@siemens/ix-react';

export default () => {
  return (
    <>
      <IxSlider
        className="ix-invalid"
        trace
        traceReference={50}
        marker={[0, 25, 50, 75, 100]}
      >
        <span slot="label-start">0</span>
        <span slot="label-end">100</span>
      </IxSlider>

      <IxSlider
        className="ix-invalid"
        min={0}
        max={50}
        step={10}
        trace
        traceReference={10}
        marker={[0, 10, 20, 30, 40, 50]}
        invalidText="Error message"
      >
        <span slot="label-start">0</span>
        <span slot="label-end">50</span>
      </IxSlider>
    </>
  );
};
```

### Angular Examples

#### slider-error.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './slider-error.html',
})
export default class SliderError {}
```

#### slider-error.html
```html
<ix-slider
  class="ix-invalid"
  trace
  traceReference="50"
  [marker]="[0, 25, 50, 75, 100]"
>
  <span slot="label-start">0</span>
  <span slot="label-end">100</span>
</ix-slider>

<ix-slider
  class="ix-invalid"
  min="0"
  max="50"
  step="10"
  value="20"
  trace
  traceReference="50"
  [marker]="[0, 10, 20, 30, 40, 50]"
  invalidText="Error message"
>
  <span slot="label-start">0</span>
  <span slot="label-end">50</span>
</ix-slider>
```

### Angular Standalone Examples

#### slider-error.ts
```ts
import { Component } from '@angular/core';
import { IxSlider } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxSlider],
  templateUrl: './slider-error.html',
})
export default class SliderError {}
```

#### slider-error.html
```html
<ix-slider
  class="ix-invalid"
  trace
  traceReference="50"
  [marker]="[0, 25, 50, 75, 100]"
>
  <span slot="label-start">0</span>
  <span slot="label-end">100</span>
</ix-slider>

<ix-slider
  class="ix-invalid"
  min="0"
  max="50"
  step="10"
  value="20"
  trace
  traceReference="50"
  [marker]="[0, 10, 20, 30, 40, 50]"
  invalidText="Error message"
>
  <span slot="label-start">0</span>
  <span slot="label-end">50</span>
</ix-slider>
```

### Vue Examples

#### slider-error.vue
```vue
<script setup lang="ts">
import { IxSlider } from '@siemens/ix-vue';
</script>

<template>
  <IxSlider
    class="ix-invalid"
    trace
    :trace-reference="50"
    :marker="[0, 25, 50, 75, 100]"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </IxSlider>

  <IxSlider
    class="ix-invalid"
    :min="0"
    :max="50"
    :step="10"
    trace
    :trace-reference="10"
    :marker="[0, 10, 20, 30, 40, 50]"
    invalid-text="Error message"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">50</span>
  </IxSlider>
</template>
```

### HTML Examples

#### slider-error.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Slider error example</title>
  </head>
  <body>
    <ix-slider class="ix-invalid" trace trace-reference="50">
      <span slot="label-start">0</span>
      <span slot="label-end">100</span>
    </ix-slider>

    <ix-slider
      class="ix-invalid"
      min="0"
      max="50"
      step="10"
      value="20"
      trace
      trace-reference="50"
      invalid-text="Error message"
    >
      <span slot="label-start">0</span>
      <span slot="label-end">50</span>
    </ix-slider>

    <script type="module">
      (async () => {
        await window.customElements.whenDefined('ix-slider');

        const slider = document.querySelector('ix-slider:nth-child(1)');
        slider.marker = [0, 25, 50, 75, 100];

        const slider2 = document.querySelector('ix-slider:nth-child(2)');
        slider2.marker = [0, 10, 20, 30, 40, 50];
      })();
    </script>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Validation

### React Examples

#### slider-validation.tsx
```tsx
import { IxSlider } from '@siemens/ix-react';

export default () => {
  return (
    <>
      <div>
        <IxSlider
          label="Info"
          value={10}
          trace
          infoText="Info text"
          className="ix-info"
        >
          <span slot="label-start">0</span>
          <span slot="label-end">100</span>
        </IxSlider>
      </div>

      <div>
        <IxSlider
          label="Warning"
          value={90}
          trace
          warningText="Warning text"
          className="ix-warning"
        >
          <span slot="label-start">0</span>
          <span slot="label-end">100</span>
        </IxSlider>
      </div>

      <div>
        <IxSlider
          label="Valid"
          value={10}
          trace
          validText="Valid text"
          className="ix-valid"
        >
          <span slot="label-start">0</span>
          <span slot="label-end">100</span>
        </IxSlider>
      </div>

      <div>
        <IxSlider
          label="Invalid"
          value={100}
          trace
          invalidText="Invalid text"
          className="ix-invalid"
        >
          <span slot="label-start">0</span>
          <span slot="label-end">100</span>
        </IxSlider>
      </div>
    </>
  );
};
```

### Angular Examples

#### slider-validation.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './slider-validation.html',
})
export default class SliderValidation {}
```

#### slider-validation.html
```html
<div>
  <ix-slider
    label="Info"
    value="10"
    trace
    infoText="Info text"
    class="ix-info"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </ix-slider>
</div>

<div>
  <ix-slider
    label="Warning"
    value="90"
    trace
    warningText="Warning text"
    class="ix-warning"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </ix-slider>
</div>

<div>
  <ix-slider
    label="Valid"
    value="10"
    trace
    validText="Valid text"
    class="ix-valid"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </ix-slider>
</div>

<div>
  <ix-slider
    label="Invalid"
    value="100"
    trace
    invalidText="Invalid text"
    class="ix-invalid"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </ix-slider>
</div>
```

### Angular Standalone Examples

#### slider-validation.ts
```ts
import { Component } from '@angular/core';
import { IxSlider } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxSlider],
  templateUrl: './slider-validation.html',
})
export default class SliderValidation {}
```

#### slider-validation.html
```html
<div>
  <ix-slider
    label="Info"
    value="10"
    trace
    infoText="Info text"
    class="ix-info"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </ix-slider>
</div>

<div>
  <ix-slider
    label="Warning"
    value="90"
    trace
    warningText="Warning text"
    class="ix-warning"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </ix-slider>
</div>

<div>
  <ix-slider
    label="Valid"
    value="10"
    trace
    validText="Valid text"
    class="ix-valid"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </ix-slider>
</div>

<div>
  <ix-slider
    label="Invalid"
    value="100"
    trace
    invalidText="Invalid text"
    class="ix-invalid"
  >
    <span slot="label-start">0</span>
    <span slot="label-end">100</span>
  </ix-slider>
</div>
```

### Vue Examples

#### slider-validation.vue
```vue
<script setup lang="ts">
import { IxSlider } from '@siemens/ix-vue';
</script>

<template>
  <div>
    <IxSlider
      label="Info"
      :value="10"
      trace
      info-text="Info text"
      class="ix-info"
    >
      <span slot="label-start">0</span>
      <span slot="label-end">100</span>
    </IxSlider>
  </div>

  <div>
    <IxSlider
      label="Warning"
      :value="90"
      trace
      warning-text="Warning text"
      class="ix-warning"
    >
      <span slot="label-start">0</span>
      <span slot="label-end">100</span>
    </IxSlider>
  </div>

  <div>
    <IxSlider
      label="Valid"
      :value="10"
      trace
      valid-text="Valid text"
      class="ix-valid"
    >
      <span slot="label-start">0</span>
      <span slot="label-end">100</span>
    </IxSlider>
  </div>

  <div>
    <IxSlider
      label="Invalid"
      :value="100"
      trace
      invalid-text="Invalid text"
      class="ix-invalid"
    >
      <span slot="label-start">0</span>
      <span slot="label-end">100</span>
    </IxSlider>
  </div>
</template>
```

### HTML Examples

#### slider-validation.html
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Slider validation example</title>
  </head>
  <body>
    <div>
      <ix-slider
        label="Info"
        value="10"
        trace
        info-text="Info text"
        class="ix-info"
      >
        <span slot="label-start">0</span>
        <span slot="label-end">100</span>
      </ix-slider>
    </div>

    <div>
      <ix-slider
        label="Warning"
        value="90"
        trace
        warning-text="Warning text"
        class="ix-warning"
      >
        <span slot="label-start">0</span>
        <span slot="label-end">100</span>
      </ix-slider>
    </div>

    <div>
      <ix-slider
        label="Valid"
        value="10"
        trace
        valid-text="Valid text"
        class="ix-valid"
      >
        <span slot="label-start">0</span>
        <span slot="label-end">100</span>
      </ix-slider>
    </div>

    <div>
      <ix-slider
        label="Invalid"
        value="100"
        trace
        invalid-text="Invalid text"
        class="ix-invalid"
      >
        <span slot="label-start">0</span>
        <span slot="label-end">100</span>
      </ix-slider>
    </div>

    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## API for ix-slider

Figma main component ID: `50042:20986` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| disabled | { "Show control as disabled" } | disabled | boolean | false |
| helperText | { "Show text below the field component" } | helper-text | string \| undefined |  |
| infoText | { "Info text for the field component" } | info-text | string \| undefined |  |
| invalidText | { "Error text for the field component" } | invalid-text | string \| undefined |  |
| label | { "Label for the field component" } | label | string \| undefined |  |
| marker | { "Define tick marker on the slider. Marker has to be within slider min/max" } |  | number[] \| undefined |  |
| max | { "Maximum slider value" } | max | number | 100 |
| min | { "Minimum slider value" } | min | number | 0 |
| showTextAsTooltip | { "Show helper, info, warning, error and valid text as tooltip" } | show-text-as-tooltip | boolean | false |
| step | { "Legal number intervals\n\n[https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range#step](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range#step)" } | step | number | 1 |
| trace | { "Color the track from **traceReference** to the current value, or from the minimum if they are equal.\n\nShow the reference marker only when it is between the minimum and maximum and differs from the value." } | trace | boolean | false |
| traceReference | { "Start point of the trace segment when **trace** is enabled" } | trace-reference | number | 0 |
| validText | { "Valid text for the field component" } | valid-text | string \| undefined |  |
| value | { "Current value of the slider" } | value | number | 0 |
| warningText | { "Warning text for the field component" } | warning-text | string \| undefined |  |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| valueChange | { "Will emit the value when it changes" } | valueChange | number |

### Slot

| Name | Description |
| --- | --- |
| label-end | { "Element will be displayed at the end of the slider" } |
| label-start | { "Element will be displayed at the start of the slider" } |
