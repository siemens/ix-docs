# Pagination - Code

> Code examples and API documentation for the ix-pagination

# Pagination - Code

## Basic

### React Examples

#### pagination.tsx
```tsx
import { IxPagination } from '@siemens/ix-react';

export default () => {
  return (
    <>
      <IxPagination count={100}></IxPagination>
    </>
  );
};
```

### Angular Examples

#### pagination.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: ` <ix-pagination count="100"></ix-pagination> `,
})
export default class Pagination {}
```

### Angular Standalone Examples

#### pagination.ts
```ts
import { Component } from '@angular/core';
import { IxPagination } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxPagination],
  template: ` <ix-pagination count="100"></ix-pagination> `,
})
export default class Pagination {}
```

### Vue Examples

#### pagination.vue
```vue
<script setup lang="ts">
import { IxPagination } from '@siemens/ix-vue';
</script>

<template>
  <IxPagination :count="100"></IxPagination>
</template>
```

### HTML Examples

#### pagination.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pagination example</title>
  </head>
  <body>
    <ix-pagination count="100"></ix-pagination>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Advanced

### React Examples

#### pagination-advanced.tsx
```tsx
import { IxPagination } from '@siemens/ix-react';

export default () => {
  return (
    <>
      <IxPagination advanced showItemCount count={100}></IxPagination>
    </>
  );
};
```

### Angular Examples

#### pagination-advanced.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-pagination advanced showItemCount count="100"></ix-pagination>
  `,
})
export default class Pagination {}
```

### Angular Standalone Examples

#### pagination-advanced.ts
```ts
import { Component } from '@angular/core';
import { IxPagination } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxPagination],
  template: `
    <ix-pagination advanced showItemCount count="100"></ix-pagination>
  `,
})
export default class Pagination {}
```

### Vue Examples

#### pagination-advanced.vue
```vue
<script setup lang="ts">
import { IxPagination } from '@siemens/ix-vue';
</script>

<template>
  <IxPagination advanced show-item-count :count="100"></IxPagination>
</template>
```

### HTML Examples

#### pagination-advanced.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pagination advanced example</title>
  </head>
  <body>
    <ix-pagination advanced show-item-count count="100"></ix-pagination>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## API for ix-pagination

Figma main component ID: `2302:67995, 2554:79100` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| advanced | { "Advanced mode" } | advanced | boolean | false |
| ariaLabelChevronLeftIconButton | { "ARIA label for the chevron left icon button\n\nWill be set as aria-label on the nested HTML button element" } | aria-label-chevron-left-icon-button | string \| undefined | 'Previous page' |
| ariaLabelChevronRightIconButton | { "ARIA label for the chevron right icon button\n\nWill be set as aria-label on the nested HTML button element" } | aria-label-chevron-right-icon-button | string \| undefined | 'Next page' |
| ariaLabelJumpBackward | { "ARIA label for the jump backward button. The `{page}` placeholder is\n\nreplaced with the translated `i18nPage` label and destination page number\n\n(e.g. \"Jump backward to Page 3\"). Custom labels without `{page}` are used\n\nunchanged." } | aria-label-jump-backward | string | 'Jump backward to {page}' |
| ariaLabelJumpForward | { "ARIA label for the jump forward button. The `{page}` placeholder is\n\nreplaced with the translated `i18nPage` label and destination page number\n\n(e.g. \"Jump forward to Page 9\"). Custom labels without `{page}` are used\n\nunchanged." } | aria-label-jump-forward | string | 'Jump forward to {page}' |
| ariaLabelPageSelection | { "ARIA label for the page selection input\n\nWill be set as aria-label on the nested HTML input element" } | aria-label-page-selection | string | 'Page selection input' |
| count | { "Total number of pages" } | count | number | 0 |
| hideItemCount | { "Hide item count in advanced mode" } | hide-item-count | boolean | false |
| i18nItems | { "i18n label for 'Items'" } | i18n-items | string | 'Items' |
| i18nOf | { "i18n label for 'of'" } | i18n-of | string | 'of' |
| i18nPage | { "i18n label for 'Page'" } | i18n-page | string | 'Page' |
| i18nPagination | { "i18n label for the pagination navigation landmark" } | i18n-pagination | string | 'Pagination' |
| itemCount | { "Number of items shown at once.\n\nCan only be changed in advanced mode." } | item-count | number | 15 |
| itemCountOptions | { "Custom item count options for advanced mode.\n\nProvide an array of positive numbers to display in the items per page dropdown." } |  | number[] | [10, 15, 20, 40, 100] |
| selectedPage | { "Zero based index of currently selected page" } | selected-page | number | 0 |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| itemCountChanged | { "Item count change event" } | itemCountChanged | number |
| pageSelected | { "Page selection event" } | pageSelected | number |
