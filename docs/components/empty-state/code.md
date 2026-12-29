# Empty state - Code

> Code examples and API documentation for the ix-empty-state

# Empty state - Code

## Basic

### React Examples

#### empty-state.tsx
```tsx
import { iconAdd } from '@siemens/ix-icons/icons';
import { IxEmptyState } from '@siemens/ix-react';

export default () => {
  return (
    <IxEmptyState
      header="No elements available"
      description="Create an element first"
      icon={iconAdd}
      action="Create element"
      onActionClick={console.log}
    ></IxEmptyState>
  );
};
```

### Angular Examples

#### empty-state.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `<ix-empty-state
    header="No elements available"
    description="Create an element first"
    icon="add"
    action="Create element"
    (actionClick)="onActionClick($event)"
  ></ix-empty-state>`,
})
export default class EmptyState {
  onActionClick(event: Event) {
    console.log(event);
  }
}
```

### Angular Standalone Examples

#### empty-state.ts
```ts
import { Component } from '@angular/core';
import { IxEmptyState } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxEmptyState],
  template: `<ix-empty-state
    header="No elements available"
    description="Create an element first"
    icon="add"
    action="Create element"
    (actionClick)="onActionClick($event)"
  ></ix-empty-state>`,
})
export default class EmptyState {
  onActionClick(event: Event) {
    console.log(event);
  }
}
```

### Vue Examples

#### empty-state.vue
```vue
<script setup lang="ts">
import { iconAdd } from '@siemens/ix-icons/icons';
import { IxEmptyState } from '@siemens/ix-vue';
</script>

<template>
  <IxEmptyState
    header="No elements available"
    description="Create an element first"
    :icon="iconAdd"
    action="Create element"
  ></IxEmptyState>
</template>
```

### HTML Examples

#### empty-state.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Empty state example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import { iconAdd } from '@siemens/ix-icons/icons';
      addIcons({
        iconAdd,
      });
    </script>
  </head>
  <body>
    <ix-empty-state
      header="No elements available"
      description="Create an element first"
      icon="add"
      action="Create element"
    ></ix-empty-state>

    <script>
      (async function () {
        await window.customElements.whenDefined('ix-empty-state');
        const emptyState = document.querySelector('ix-empty-state');

        emptyState.addEventListener('actionClick', (event) =>
          console.log(event)
        );
      })();
    </script>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Compact

### React Examples

#### empty-state-compact.tsx
```tsx
import { iconAdd } from '@siemens/ix-icons/icons';
import { IxEmptyState } from '@siemens/ix-react';

export default () => {
  return (
    <IxEmptyState
      layout="compact"
      header="No elements available"
      description="Create an element first"
      icon={iconAdd}
      action="Create element"
      onActionClick={console.log}
    ></IxEmptyState>
  );
};
```

### Angular Examples

#### empty-state-compact.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `<ix-empty-state
    layout="compact"
    header="No elements available"
    description="Create an element first"
    icon="add"
    action="Create element"
    (actionClick)="onActionClick($event)"
  ></ix-empty-state>`,
})
export default class EmptyStateCompact {
  onActionClick(event: Event) {
    console.log(event);
  }
}
```

### Angular Standalone Examples

#### empty-state-compact.ts
```ts
import { Component } from '@angular/core';
import { IxEmptyState } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxEmptyState],
  template: `<ix-empty-state
    layout="compact"
    header="No elements available"
    description="Create an element first"
    icon="add"
    action="Create element"
    (actionClick)="onActionClick($event)"
  ></ix-empty-state>`,
})
export default class EmptyStateCompact {
  onActionClick(event: Event) {
    console.log(event);
  }
}
```

### Vue Examples

#### empty-state-compact.vue
```vue
<script setup lang="ts">
import { iconAdd } from '@siemens/ix-icons/icons';
import { IxEmptyState } from '@siemens/ix-vue';
</script>

<template>
  <IxEmptyState
    layout="compact"
    header="No elements available"
    description="Create an element first"
    :icon="iconAdd"
    action="Create element"
  ></IxEmptyState>
</template>
```

### HTML Examples

#### empty-state-compact.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Empty state compact example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import { iconAdd } from '@siemens/ix-icons/icons';
      addIcons({
        iconAdd,
      });
    </script>
  </head>
  <body>
    <ix-empty-state
      layout="compact"
      header="No elements available"
      description="Create an element first"
      icon="add"
      action="Create element"
    ></ix-empty-state>

    <script>
      (async function () {
        await window.customElements.whenDefined('ix-empty-state');
        const emptyState = document.querySelector('ix-empty-state');

        emptyState.addEventListener('actionClick', (event) =>
          console.log(event)
        );
      })();
    </script>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Compact break

### React Examples

#### empty-state-compact-break.tsx
```tsx
import { iconAdd } from '@siemens/ix-icons/icons';
import { IxEmptyState } from '@siemens/ix-react';

export default () => {
  return (
    <IxEmptyState
      layout="compactBreak"
      header="No elements available"
      description="Create an element first"
      icon={iconAdd}
      action="Create element"
      onActionClick={console.log}
    ></IxEmptyState>
  );
};
```

### Angular Examples

#### empty-state-compact-break.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: ` <ix-empty-state
    layout="compactBreak"
    header="No elements available"
    description="Create an element first"
    icon="add"
    action="Create element"
    (actionClick)="onActionClick($event)"
  ></ix-empty-state>`,
})
export default class EmptyStateCompactBreak {
  onActionClick(event: Event) {
    console.log(event);
  }
}
```

### Angular Standalone Examples

#### empty-state-compact-break.ts
```ts
import { Component } from '@angular/core';
import { IxEmptyState } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxEmptyState],
  template: ` <ix-empty-state
    layout="compactBreak"
    header="No elements available"
    description="Create an element first"
    icon="add"
    action="Create element"
    (actionClick)="onActionClick($event)"
  ></ix-empty-state>`,
})
export default class EmptyStateCompactBreak {
  onActionClick(event: Event) {
    console.log(event);
  }
}
```

### Vue Examples

#### empty-state-compact-break.vue
```vue
<script setup lang="ts">
import { iconAdd } from '@siemens/ix-icons/icons';
import { IxEmptyState } from '@siemens/ix-vue';
</script>

<template>
  <IxEmptyState
    layout="compactBreak"
    header="No elements available"
    description="Create an element first"
    :icon="iconAdd"
    action="Create element"
  ></IxEmptyState>
</template>
```

### HTML Examples

#### empty-state-compact-break.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Empty state compact break example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import { iconAdd } from '@siemens/ix-icons/icons';
      addIcons({
        iconAdd,
      });
    </script>
  </head>
  <body>
    <ix-empty-state
      layout="compactBreak"
      header="No elements available"
      description="Create an element first"
      icon="add"
      action="Create element"
    ></ix-empty-state>

    <script>
      (async function () {
        await window.customElements.whenDefined('ix-empty-state');
        const emptyState = document.querySelector('ix-empty-state');

        emptyState.addEventListener('actionClick', (event) =>
          console.log(event)
        );
      })();
    </script>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## API for ix-empty-state

Figma main component ID: `4727:112645` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default | Notes |
| --- | --- | --- | --- | --- | --- |
| action | { "Optional empty state action" } | action | string \| undefined |  |  |
| ariaLabelEmptyStateIcon | { "ARIA label for the empty state icon" } | aria-label-empty-state-icon | string \| undefined |  |  |
| description | { "Optional empty state description" } | description | string \| undefined |  | Breaking change in v6.0.0: Replaces the removed subHeader property |
| header | { "Empty state header" } | header | string |  |  |
| icon | { "Optional empty state icon" } | icon | string \| undefined |  |  |
| layout | { "Optional empty state layout - one of 'large', 'compact' or 'compactBreak'" } | layout | "compact" \| "compactBreak" \| "large" | 'large' |  |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| actionClick | { "Empty state action click event" } | actionClick | void |
