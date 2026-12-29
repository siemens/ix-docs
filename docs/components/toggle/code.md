# Toggle - Code

> Code examples and API documentation for the ix-toggle

# Toggle - Code

## Basic

### React Examples

#### toggle.tsx
```tsx
import { IxToggle } from '@siemens/ix-react';

export default () => {
  return <IxToggle aria-label="Toggle" />;
};
```

### Angular Examples

#### toggle.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: ` <ix-toggle aria-label="Toggle"></ix-toggle> `,
})
export default class Toggle {}
```

### Angular Standalone Examples

#### toggle.ts
```ts
import { Component } from '@angular/core';
import {
  IxToggle,
  IxBooleanValueAccessorDirective,
} from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxToggle, IxBooleanValueAccessorDirective],
  template: ` <ix-toggle aria-label="Toggle"></ix-toggle> `,
})
export default class Toggle {}
```

### Vue Examples

#### toggle.vue
```vue
<script setup lang="ts">
import { IxToggle } from '@siemens/ix-vue';
</script>

<template>
  <IxToggle aria-label="Toggle" />
</template>
```

### HTML Examples

#### toggle.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Toggle example</title>
  </head>
  <body>
    <ix-toggle aria-label="Toggle"></ix-toggle>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Custom label

### React Examples

#### toggle-custom-label.tsx
```tsx
import { IxToggle } from '@siemens/ix-react';

export default () => {
  return <IxToggle textOff="Offline" textOn="Online" aria-label="Connection status"></IxToggle>;
};
```

### Angular Examples

#### toggle-custom-label.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: ` <ix-toggle textOff="Offline" textOn="Online" aria-label="Connection status"></ix-toggle> `,
})
export default class ToggleCustomLabel {}
```

### Angular Standalone Examples

#### toggle-custom-label.ts
```ts
import { Component } from '@angular/core';
import {
  IxToggle,
  IxBooleanValueAccessorDirective,
} from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxToggle, IxBooleanValueAccessorDirective],
  template: ` <ix-toggle textOff="Offline" textOn="Online" aria-label="Connection status"></ix-toggle> `,
})
export default class ToggleCustomLabel {}
```

### Vue Examples

#### toggle-custom-label.vue
```vue
<script setup lang="ts">
import { IxToggle } from '@siemens/ix-vue';
</script>

<template>
  <IxToggle text-off="Offline" text-on="Online" aria-label="Connection status"></IxToggle>
</template>
```

### HTML Examples

#### toggle-custom-label.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Toggle custom label example</title>
  </head>
  <body>
    <ix-toggle text-off="Offline" text-on="Online" aria-label="Connection status"></ix-toggle>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Disabled

### React Examples

#### toggle-disabled.tsx
```tsx
import { IxToggle } from '@siemens/ix-react';

export default () => {
  return <IxToggle disabled aria-label="Toggle" />;
};
```

### Angular Examples

#### toggle-disabled.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: ` <ix-toggle disabled aria-label="Toggle"></ix-toggle> `,
})
export default class ToggleCustomDisabled {}
```

### Angular Standalone Examples

#### toggle-disabled.ts
```ts
import { Component } from '@angular/core';
import {
  IxToggle,
  IxBooleanValueAccessorDirective,
} from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxToggle, IxBooleanValueAccessorDirective],
  template: ` <ix-toggle disabled aria-label="Toggle"></ix-toggle> `,
})
export default class ToggleCustomDisabled {}
```

### Vue Examples

#### toggle-disabled.vue
```vue
<script setup lang="ts">
import { IxToggle } from '@siemens/ix-vue';
</script>

<template>
  <IxToggle disabled aria-label="Toggle" />
</template>
```

### HTML Examples

#### toggle-disabled.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Toggle disabled example</title>
  </head>
  <body>
    <ix-toggle disabled aria-label="Toggle"></ix-toggle>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Checked

### React Examples

#### toggle-checked.tsx
```tsx
import { IxToggle } from '@siemens/ix-react';

export default () => {
  return <IxToggle checked aria-label="Toggle" />;
};
```

### Angular Examples

#### toggle-checked.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: ` <ix-toggle checked aria-label="Toggle"></ix-toggle> `,
})
export default class ToggleChecked {}
```

### Angular Standalone Examples

#### toggle-checked.ts
```ts
import { Component } from '@angular/core';
import {
  IxToggle,
  IxBooleanValueAccessorDirective,
} from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxToggle, IxBooleanValueAccessorDirective],
  template: ` <ix-toggle checked aria-label="Toggle"></ix-toggle> `,
})
export default class ToggleChecked {}
```

### Vue Examples

#### toggle-checked.vue
```vue
<script setup lang="ts">
import { IxToggle } from '@siemens/ix-vue';
</script>

<template>
  <IxToggle checked aria-label="Toggle" />
</template>
```

### HTML Examples

#### toggle-checked.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Toggle checked example</title>
  </head>
  <body>
    <ix-toggle checked aria-label="Toggle"></ix-toggle>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Indeterminate

### React Examples

#### toggle-indeterminate.tsx
```tsx
import { IxToggle } from '@siemens/ix-react';

export default () => {
  return <IxToggle indeterminate aria-label="Toggle" />;
};
```

### Angular Examples

#### toggle-indeterminate.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: ` <ix-toggle indeterminate aria-label="Toggle"></ix-toggle> `,
})
export default class ToggleIndeterminate {}
```

### Angular Standalone Examples

#### toggle-indeterminate.ts
```ts
import { Component } from '@angular/core';
import {
  IxToggle,
  IxBooleanValueAccessorDirective,
} from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxToggle, IxBooleanValueAccessorDirective],
  template: ` <ix-toggle indeterminate aria-label="Toggle"></ix-toggle> `,
})
export default class ToggleIndeterminate {}
```

### Vue Examples

#### toggle-indeterminate.vue
```vue
<script setup lang="ts">
import { IxToggle } from '@siemens/ix-vue';
</script>

<template>
  <IxToggle indeterminate aria-label="Toggle" />
</template>
```

### HTML Examples

#### toggle-indeterminate.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Toggle indeterminate example</title>
  </head>
  <body>
    <ix-toggle indeterminate aria-label="Toggle"></ix-toggle>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## API for ix-toggle

Figma main component ID: `43875:36542` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| checked | { "Whether the slide-toggle element is checked or not." } | checked | boolean | false |
| disabled | { "Whether the slide-toggle element is disabled or not." } | disabled | boolean | false |
| hideText | { "Hide `on` and `off` text" } | hide-text | boolean | false |
| indeterminate | { "If true the control is in indeterminate state" } | indeterminate | boolean | false |
| name | { "Name of the checkbox component" } | name | string \| undefined |  |
| required | { "Required state of the checkbox component.\n\nIf true, checkbox needs to be checked to be valid" } | required | boolean | false |
| textIndeterminate | { "Text for indeterminate state" } | text-indeterminate | string | 'Mixed' |
| textOff | { "Text for off state" } | text-off | string | 'Off' |
| textOn | { "Text for on state" } | text-on | string | 'On' |
| value | { "Value of the checkbox component" } | value | string | 'on' |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| checkedChange | { "An event will be dispatched each time the slide-toggle changes its value." } | checkedChange | boolean |
| ixBlur | { "An event will be dispatched each time the toggle is blurred." } | ixBlur | void |
