# Expanding search - Code

> Code examples and API documentation for the ix-expanding-search

# Expanding search - Code

## Basic

### React Examples

#### expanding-search.tsx
```tsx
import { IxExpandingSearch } from '@siemens/ix-react';

export default () => {
  return <IxExpandingSearch placeholder="Search..."></IxExpandingSearch>;
};
```

### Angular Examples

#### expanding-search.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-expanding-search placeholder="Search..."></ix-expanding-search>
  `,
})
export default class ExpandingSearch {}
```

### Angular Standalone Examples

#### expanding-search.ts
```ts
import { Component } from '@angular/core';
import { IxExpandingSearch } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxExpandingSearch],
  template: `
    <ix-expanding-search placeholder="Search..."></ix-expanding-search>
  `,
})
export default class ExpandingSearch {}
```

### Vue Examples

#### expanding-search.vue
```vue
<script setup lang="ts">
import { IxExpandingSearch } from '@siemens/ix-vue';
</script>

<template>
  <IxExpandingSearch placeholder="Search..."></IxExpandingSearch>
</template>
```

### HTML Examples

#### expanding-search.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Expanding search example</title>
  </head>
  <body>
    <ix-expanding-search placeholder="Search..."></ix-expanding-search>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## API for ix-expanding-search

Figma main component ID: `680:9354` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| ariaLabelClearIconButton | { "ARIA label for the clear icon button\n\nWill be set as aria-label on the nested HTML button element" } | aria-label-clear-icon-button | string \| undefined | 'Clear search' |
| ariaLabelSearchIconButton | { "ARIA label for the search icon button\n\nWill be set as aria-label on the nested HTML button element" } | aria-label-search-icon-button | string \| undefined |  |
| ariaLabelSearchInput | { "ARIA label for the search input\n\nWill be set as aria-label on the nested HTML input element" } | aria-label-search-input | string \| undefined | 'Search input' |
| fullWidth | { "If true the search field will fill all available horizontal space of it's parent container when expanded." } | full-width | boolean | false |
| icon | { "Search icon" } | icon | string \| undefined |  |
| placeholder | { "Placeholder text" } | placeholder | string | 'Enter text here' |
| value | { "Default value" } | value | string | '' |
| variant | { "button variant" } | variant | "danger-primary" \| "danger-secondary" \| "danger-tertiary" \| "primary" \| "secondary" \| "subtle-primary" \| "subtle-secondary" \| "subtle-tertiary" \| "tertiary" | 'tertiary' |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| valueChange | { "Value changed" } | valueChange | string |
