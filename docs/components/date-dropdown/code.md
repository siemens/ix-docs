# Date dropdown - Code

> Code examples and API documentation for the ix-date-dropdown

# Date dropdown - Code

## Basic

### React Examples

#### date-dropdown.tsx
```tsx
import { IxDateDropdown } from '@siemens/ix-react';

export default () => {
  return <IxDateDropdown />;
};
```

### Angular Examples

#### date-dropdown.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './date-dropdown.html',
})
export default class DateDropdown {}
```

#### date-dropdown.html
```html
<ix-date-dropdown></ix-date-dropdown>
```

### Angular Standalone Examples

#### date-dropdown.ts
```ts
import { Component } from '@angular/core';
import { IxDateDropdown } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxDateDropdown],
  templateUrl: './date-dropdown.html',
})
export default class DateDropdown {}
```

#### date-dropdown.html
```html
<ix-date-dropdown></ix-date-dropdown>
```

### Vue Examples

#### date-dropdown.vue
```vue
<script setup lang="ts">
import { IxDateDropdown } from '@siemens/ix-vue';
</script>

<template>
  <IxDateDropdown />
</template>
```

### HTML Examples

#### date-dropdown.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Date dropdown example</title>
  </head>
  <body>
    <ix-date-dropdown></ix-date-dropdown>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## With presets

### React Examples

#### date-dropdown-presets.tsx
```tsx
import { DateDropdownOption } from '@siemens/ix';
import { IxDateDropdown } from '@siemens/ix-react';

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}/${month}/${day}`;
}

function getDateDaysAgo(numberOfDays: number) {
  const date = new Date();
  date.setDate(date.getDate() - numberOfDays);

  return formatDate(date);
}

const today = formatDate(new Date());

const dateRangeOptions: DateDropdownOption[] = [
  { id: 'today', label: 'Today', from: today, to: today },
  {
    id: 'last-7',
    label: 'Last 7 days',
    from: getDateDaysAgo(6),
    to: today,
  },
  {
    id: 'last-30',
    label: 'Last 30 days',
    from: getDateDaysAgo(29),
    to: today,
  },
  {
    id: 'last-90',
    label: 'Last 90 days',
    from: getDateDaysAgo(89),
    to: today,
  },
  {
    id: 'last-365',
    label: 'Last 365 days',
    from: getDateDaysAgo(364),
    to: today,
  },
];

export default () => {
  return (
    <IxDateDropdown
      dateRangeOptions={dateRangeOptions}
      dateRangeId="last-7"
      format="yyyy/LL/dd"
    />
  );
};
```

### Angular Examples

#### date-dropdown-presets.ts
```ts
import { Component } from '@angular/core';
import { DateDropdownOption } from '@siemens/ix';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './date-dropdown-presets.html',
})
export default class DateDropdownPresets {
  dateRangeOptions: DateDropdownOption[] = this.buildOptions();

  private buildOptions(): DateDropdownOption[] {
    const today = this.formatDate(new Date());

    return [
      { id: 'today', label: 'Today', from: today, to: today },
      {
        id: 'last-7',
        label: 'Last 7 days',
        from: this.getDateDaysAgo(6),
        to: today,
      },
      {
        id: 'last-30',
        label: 'Last 30 days',
        from: this.getDateDaysAgo(29),
        to: today,
      },
      {
        id: 'last-90',
        label: 'Last 90 days',
        from: this.getDateDaysAgo(89),
        to: today,
      },
      {
        id: 'last-365',
        label: 'Last 365 days',
        from: this.getDateDaysAgo(364),
        to: today,
      },
    ];
  }

  private formatDate(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}/${month}/${day}`;
  }

  private getDateDaysAgo(numberOfDays: number) {
    const date = new Date();
    date.setDate(date.getDate() - numberOfDays);

    return this.formatDate(date);
  }
}
```

#### date-dropdown-presets.html
```html
<ix-date-dropdown
  [dateRangeOptions]="dateRangeOptions"
  dateRangeId="last-7"
  format="yyyy/LL/dd"
></ix-date-dropdown>
```

### Angular Standalone Examples

#### date-dropdown-presets.ts
```ts
import { Component } from '@angular/core';
import { IxDateDropdown } from '@siemens/ix-angular/standalone';

import { DateDropdownOption } from '@siemens/ix';

@Component({
  selector: 'app-example',
  imports: [IxDateDropdown],
  templateUrl: './date-dropdown-presets.html',
})
export default class DateDropdownPresets {
  dateRangeOptions: DateDropdownOption[] = this.buildOptions();

  private buildOptions(): DateDropdownOption[] {
    const today = this.formatDate(new Date());

    return [
      { id: 'today', label: 'Today', from: today, to: today },
      {
        id: 'last-7',
        label: 'Last 7 days',
        from: this.getDateDaysAgo(6),
        to: today,
      },
      {
        id: 'last-30',
        label: 'Last 30 days',
        from: this.getDateDaysAgo(29),
        to: today,
      },
      {
        id: 'last-90',
        label: 'Last 90 days',
        from: this.getDateDaysAgo(89),
        to: today,
      },
      {
        id: 'last-365',
        label: 'Last 365 days',
        from: this.getDateDaysAgo(364),
        to: today,
      },
    ];
  }

  private formatDate(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}/${month}/${day}`;
  }

  private getDateDaysAgo(numberOfDays: number) {
    const date = new Date();
    date.setDate(date.getDate() - numberOfDays);

    return this.formatDate(date);
  }
}
```

#### date-dropdown-presets.html
```html
<ix-date-dropdown
  [dateRangeOptions]="dateRangeOptions"
  date-range-id="last-7"
  format="yyyy/LL/dd"
></ix-date-dropdown>
```

### Vue Examples

#### date-dropdown-presets.vue
```vue
<script setup lang="ts">
import { IxDateDropdown } from '@siemens/ix-vue';

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}/${month}/${day}`;
}

function getDateDaysAgo(numberOfDays: number) {
  const date = new Date();
  date.setDate(date.getDate() - numberOfDays);

  return formatDate(date);
}

const today = formatDate(new Date());

const dateRangeOptions = [
  { id: 'today', label: 'Today', from: today, to: today },
  {
    id: 'last-7',
    label: 'Last 7 days',
    from: getDateDaysAgo(6),
    to: today,
  },
  {
    id: 'last-30',
    label: 'Last 30 days',
    from: getDateDaysAgo(29),
    to: today,
  },
  {
    id: 'last-90',
    label: 'Last 90 days',
    from: getDateDaysAgo(89),
    to: today,
  },
  {
    id: 'last-365',
    label: 'Last 365 days',
    from: getDateDaysAgo(364),
    to: today,
  },
];
</script>

<template>
  <IxDateDropdown
    :date-range-options="dateRangeOptions"
    date-range-id="last-7"
    format="yyyy/LL/dd"
  />
</template>
```

### HTML Examples

#### date-dropdown-presets.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Date dropdown presets example</title>
  </head>
  <body>
    <ix-date-dropdown
      date-range-id="last-7"
      format="yyyy/LL/dd"
    ></ix-date-dropdown>

    <script>
      function formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}/${month}/${day}`;
      }

      function getDateDaysAgo(numberOfDays) {
        const date = new Date();
        date.setDate(date.getDate() - numberOfDays);

        return formatDate(date);
      }

      const today = formatDate(new Date());

      document.querySelector('ix-date-dropdown').dateRangeOptions = [
        { id: 'today', label: 'Today', from: today, to: today },
        {
          id: 'last-7',
          label: 'Last 7 days',
          from: getDateDaysAgo(6),
          to: today,
        },
        {
          id: 'last-30',
          label: 'Last 30 days',
          from: getDateDaysAgo(29),
          to: today,
        },
        {
          id: 'last-90',
          label: 'Last 90 days',
          from: getDateDaysAgo(89),
          to: today,
        },
        {
          id: 'last-365',
          label: 'Last 365 days',
          from: getDateDaysAgo(364),
          to: today,
        },
      ];
    </script>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Require confirmation

By default, date dropdowns apply the range and close as soon as the range is complete. Set `requireConfirmation` to only apply the range when users click **Confirm**. **Cancel**, <kbd>Escape</kbd> or clicking outside discards the pending selection. Date dropdowns emit `dateRangeChange` for every pick and `dateSelect` only when they apply the range.

### React Examples

#### date-dropdown-require-confirmation.tsx
```tsx
import { IxDateDropdown } from '@siemens/ix-react';

export default () => {
  return (
    <IxDateDropdown from="2026/10/05" to="2026/10/09" requireConfirmation />
  );
};
```

### Angular Examples

#### date-dropdown-require-confirmation.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './date-dropdown-require-confirmation.html',
})
export default class DateDropdownRequireConfirmation {}
```

#### date-dropdown-require-confirmation.html
```html
<ix-date-dropdown
  from='2026/10/05'
  to='2026/10/09'
  requireConfirmation
></ix-date-dropdown>
```

### Angular Standalone Examples

#### date-dropdown-require-confirmation.ts
```ts
import { Component } from '@angular/core';
import { IxDateDropdown } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxDateDropdown],
  templateUrl: './date-dropdown-require-confirmation.html',
})
export default class DateDropdownRequireConfirmation {}
```

#### date-dropdown-require-confirmation.html
```html
<ix-date-dropdown
  from='2026/10/05'
  to='2026/10/09'
  requireConfirmation
></ix-date-dropdown>
```

### Vue Examples

#### date-dropdown-require-confirmation.vue
```vue
<script setup lang="ts">
import { IxDateDropdown } from '@siemens/ix-vue';
</script>

<template>
  <IxDateDropdown
    from="2026/10/05"
    to="2026/10/09"
    require-confirmation
  ></IxDateDropdown>
</template>
```

### HTML Examples

#### date-dropdown-require-confirmation.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Date dropdown require confirmation example</title>
  </head>
  <body>
    <ix-date-dropdown
      from="2026/10/05"
      to="2026/10/09"
      require-confirmation
    ></ix-date-dropdown>

    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Display format

Set `displayFormat` to show the selected dates in the dropdown button in a different format than `format`.
`from`, `to`, `minDate`, `maxDate` and emitted values keep using `format`.

### React Examples

#### date-dropdown-display-format.tsx
```tsx
import { IxDateDropdown } from '@siemens/ix-react';

export default () => {
  return (
    <IxDateDropdown
      from="2026/10/05"
      to="2026/10/09"
      displayFormat="dd.LL.yy"
    />
  );
};
```

### Angular Examples

#### date-dropdown-display-format.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './date-dropdown-display-format.html',
})
export default class DateDropdownDisplayFormat {}
```

#### date-dropdown-display-format.html
```html
<ix-date-dropdown
  from='2026/10/05'
  to='2026/10/09'
  displayFormat='dd.LL.yy'
></ix-date-dropdown>
```

### Angular Standalone Examples

#### date-dropdown-display-format.ts
```ts
import { Component } from '@angular/core';
import { IxDateDropdown } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxDateDropdown],
  templateUrl: './date-dropdown-display-format.html',
})
export default class DateDropdownDisplayFormat {}
```

#### date-dropdown-display-format.html
```html
<ix-date-dropdown
  from='2026/10/05'
  to='2026/10/09'
  displayFormat='dd.LL.yy'
></ix-date-dropdown>
```

### Vue Examples

#### date-dropdown-display-format.vue
```vue
<script setup lang="ts">
import { IxDateDropdown } from '@siemens/ix-vue';
</script>

<template>
  <IxDateDropdown
    from="2026/10/05"
    to="2026/10/09"
    display-format="dd.LL.yy"
  ></IxDateDropdown>
</template>
```

### HTML Examples

#### date-dropdown-display-format.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Date dropdown display format example</title>
  </head>
  <body>
    <ix-date-dropdown
      from="2026/10/05"
      to="2026/10/09"
      display-format="dd.LL.yy"
    ></ix-date-dropdown>

    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## API for ix-date-dropdown

Figma main component ID: `45886:27067` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default | Notes |
| --- | --- | --- | --- | --- | --- |
| dateRangeId | { "Used to set the initial select date range as well as the button name,\n\nif not set or no according date range label is found, nothing will be selected" } | date-range-id | string | 'custom' |  |
| dateRangeOptions | { "An array of predefined date range options for the date picker.\n\nEach option is an object with a label describing the range and a function\n\nthat returns the start and end dates of the range as a DateRangeOption object.\n\nExample format:\n\n {\n\n id: 'some unique id',\n\n label: 'Name of the range',\n\n from: undefined, to: '2023/03/29'\n\n },\n\n // ... other predefined date range options ..." } |  | DateDropdownOption[] | [] |  |
| disabled | { "Disable the button that opens the dropdown containing the date picker." } | disabled | boolean | false |  |
| displayFormat | { "Date format used to display the selected dates in the dropdown button.\n\n`from`, `to`, `minDate`, `maxDate` and emitted values keep using `format`.\n\nDefaults to `format`.\n\nSee [https://moment.github.io/luxon/#/formatting?id=table-of-tokens](https://moment.github.io/luxon/#/formatting?id=table-of-tokens) for all available tokens." } | display-format | string \| undefined |  |  |
| enableTopLayer | { "Enable Popover API rendering for dropdown." } | enable-top-layer | boolean | false |  |
| format | { "Date format string.\n\nSee [https://moment.github.io/luxon/#/formatting?id=table-of-tokens](https://moment.github.io/luxon/#/formatting?id=table-of-tokens) for all available tokens." } | format | string | 'yyyy/LL/dd' |  |
| from | { "Picker date. If the picker is in range mode this property is the start date.\n\nIf set to `null` no default start date will be pre-selected.\n\nFormat is based on `format`" } | from | string | '' |  |
| i18nCancel | { "Text of the cancel button shown when `requireConfirmation` is enabled." } | i18n-cancel | string | 'Cancel' |  |
| i18nConfirm | { "Text of the confirm button shown when `requireConfirmation` is enabled." } | i18n-confirm | string | 'Confirm' |  |
| i18nDone | { "Text for the done button. Will be used for translation." } | i18n-done | string | 'Done' | Breaking change in v6.0.0: The done button was removed, the property has no effect |
| i18nNoRange | { "Text for the done button. Will be used for translation." } | i18n-no-range | string | 'No range set' |  |
| loading | { "Loading button" } | loading | boolean | false |  |
| locale | { "Locale identifier (e.g. 'en' or 'de')." } | locale | string \| undefined |  |  |
| maxDate | { "The latest date that can be selected by the date picker.\n\nIf not set there will be no restriction." } | max-date | string | '' |  |
| minDate | { "The earliest date that can be selected by the date picker.\n\nIf not set there will be no restriction." } | min-date | string | '' |  |
| requireConfirmation | { "If true, a date range picked in the dropdown is only applied after the\n\nuser confirms it with the confirm button, which emits `dateSelect`. The\n\ntrigger label keeps the applied range until then, while `dateRangeChange`\n\nstill reports every pick. The cancel button, pressing Escape or clicking\n\noutside the dropdown discards the pending selection." } | require-confirmation | boolean | false |  |
| showWeekNumbers | { "Shows week numbers displayed on the left side of the date picker" } | show-week-numbers | boolean | false |  |
| singleSelection | { "If true disables date range selection (from/to)." } | single-selection | boolean | false |  |
| to | { "Picker date. If the picker is in range mode this property is the end date.\n\nIf the picker is not in range mode leave this value `null`\n\nFormat is based on `format`" } | to | string | '' |  |
| variant | { "Button variant" } | variant | "danger-primary" \| "danger-secondary" \| "danger-tertiary" \| "primary" \| "secondary" \| "subtle-primary" \| "subtle-secondary" \| "subtle-tertiary" \| "tertiary" | 'primary' |  |
| weekStartIndex | { "The index of the day the week starts on, as a 0-based index into Luxon's\n\n`Info.weekdays()` array. That array is always ordered Monday-first\n\nregardless of locale, so 0 is Monday, 1 is Tuesday and 6 is Sunday.\n\nE.g. weekStartIndex = 6 results in starting the week on Sunday." } | week-start-index | number | 0 |  |

### Methods

#### getDateRange

```ts
getDateRange(): Promise&lt;DateRangeChangeEvent&gt;;
```

{ "Retrieves the applied date range from the component.\n\nThis method returns the applied date range as a `DateChangeEvent` object.\n\nWith `requireConfirmation`, a pending selection is not returned until it is\n\nconfirmed. Listen to `dateRangeChange` to get every pick." }

### Events

| Name | Description | Event | Detail | Notes |
| --- | --- | --- | --- | --- |
| dateRangeChange | { "EventEmitter for date range change events.\n\nThis event is emitted when the date range changes within the component.\n\nThe event payload contains information about the selected date range.\n\nWhen a pending selection is discarded, it is emitted with the applied\n\nrange again.\n\nUse `dateSelect` to only receive applied ranges." } | dateRangeChange | DateRange & { isoFrom?: string \| undefined; isoTo?: string \| undefined; } & { id: string; } | Breaking change in v6.0.0: Emitted for every pick instead of on close, from and to are localized (use isoFrom and isoTo) |
| dateSelect | { "Emitted when the user applies a changed range: on confirm with\n\n`requireConfirmation`, otherwise when a complete range or a predefined\n\nrange is picked.\n\nIt is not emitted for programmatic prop input changes." } | dateSelect | DateRange & { isoFrom?: string \| undefined; isoTo?: string \| undefined; } & { id: string; } |  |
