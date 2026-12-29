# Event list - Code

> Code examples and API documentation for the ix-event-list, ix-event-list-item

# Event list - Code

## Basic

### React Examples

#### event-list.tsx
```tsx
import { IxEventList, IxEventListItem } from '@siemens/ix-react';

export default function EventList() {
  return (
    <IxEventList>
      <IxEventListItem itemColor="--si-sys-color-background-accent">
        Text 1
      </IxEventListItem>
      <IxEventListItem itemColor="--si-sys-color-background-accent">
        Text 2
      </IxEventListItem>
      <IxEventListItem itemColor="--si-sys-color-background-danger">
        Text 3
      </IxEventListItem>
      <IxEventListItem itemColor="--si-sys-color-background-success">
        Text 4
      </IxEventListItem>
    </IxEventList>
  );
}
```

### Angular Examples

#### event-list.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-event-list>
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 1</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 2</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-danger"
        >Text 3</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-success"
        >Text 4</ix-event-list-item
      >
    </ix-event-list>
  `,
})
export default class EventList {}
```

### Angular Standalone Examples

#### event-list.ts
```ts
import { Component } from '@angular/core';
import { IxEventList, IxEventListItem } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxEventList, IxEventListItem],
  template: `
    <ix-event-list>
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 1</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 2</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-danger"
        >Text 3</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-success"
        >Text 4</ix-event-list-item
      >
    </ix-event-list>
  `,
})
export default class EventList {}
```

### Vue Examples

#### event-list.vue
```vue
<script setup lang="ts">
import { IxEventList, IxEventListItem } from '@siemens/ix-vue';
</script>

<template>
  <IxEventList>
    <IxEventListItem item-color="--si-sys-color-background-accent"
      >Text 1</IxEventListItem
    >
    <IxEventListItem item-color="--si-sys-color-background-accent"
      >Text 2</IxEventListItem
    >
    <IxEventListItem item-color="--si-sys-color-background-danger"
      >Text 3</IxEventListItem
    >
    <IxEventListItem item-color="--si-sys-color-background-success"
      >Text 4</IxEventListItem
    >
  </IxEventList>
</template>
```

### HTML Examples

#### event-list.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>List example</title>
  </head>
  <body>
    <ix-event-list>
      <ix-event-list-item item-color="--si-sys-color-background-accent"
        >Text 1</ix-event-list-item
      >
      <ix-event-list-item item-color="--si-sys-color-background-accent"
        >Text 2</ix-event-list-item
      >
      <ix-event-list-item item-color="--si-sys-color-background-danger"
        >Text 3</ix-event-list-item
      >
      <ix-event-list-item item-color="--si-sys-color-background-success"
        >Text 4</ix-event-list-item
      >
    </ix-event-list>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Filled

### React Examples

#### event-list-filled.tsx
```tsx
import { IxEventList, IxEventListItem } from '@siemens/ix-react';

const items = [
  { text: 'Text 1', color: '--si-sys-color-background-accent' },
  { text: 'Text 2', color: '--si-sys-color-background-accent' },
  { text: 'Text 3', color: '--si-sys-color-background-danger' },
  { text: 'Text 4', color: '--si-sys-color-background-success' },
];

export default function EventListFilled() {
  return (
    <IxEventList>
      {items.map((item) => (
        <IxEventListItem
          key={item.text}
          variant="filled"
          itemColor={item.color}
        >
          {item.text}
        </IxEventListItem>
      ))}
    </IxEventList>
  );
}
```

### Angular Examples

#### event-list-filled.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-event-list>
      @for (item of items; track i; let i = $index) {
      <ix-event-list-item variant="filled" [itemColor]="item.color">
        {{ item.text }}
      </ix-event-list-item>
      }
    </ix-event-list>
  `,
})
export default class EventListFilled {
  items = [
    { text: 'Text 1', color: '--si-sys-color-background-accent' },
    { text: 'Text 2', color: '--si-sys-color-background-accent' },
    { text: 'Text 3', color: '--si-sys-color-background-danger' },
    { text: 'Text 4', color: '--si-sys-color-background-success' },
  ];
}
```

### Angular Standalone Examples

#### event-list-filled.ts
```ts
import { Component } from '@angular/core';
import { IxEventList, IxEventListItem } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxEventList, IxEventListItem],
  template: `
    <ix-event-list>
      @for (item of items; track i; let i = $index) {
      <ix-event-list-item variant="filled" [itemColor]="item.color">
        {{ item.text }}
      </ix-event-list-item>
      }
    </ix-event-list>
  `,
})
export default class EventListFilled {
  items = [
    { text: 'Text 1', color: '--si-sys-color-background-accent' },
    { text: 'Text 2', color: '--si-sys-color-background-accent' },
    { text: 'Text 3', color: '--si-sys-color-background-danger' },
    { text: 'Text 4', color: '--si-sys-color-background-success' },
  ];
}
```

### Vue Examples

#### event-list-filled.vue
```vue
<script setup lang="ts">
import { IxEventList, IxEventListItem } from '@siemens/ix-vue';

const items = [
  { text: 'Text 1', color: '--si-sys-color-background-accent' },
  { text: 'Text 2', color: '--si-sys-color-background-accent' },
  { text: 'Text 3', color: '--si-sys-color-background-danger' },
  { text: 'Text 4', color: '--si-sys-color-background-success' },
];
</script>

<template>
  <IxEventList>
    <IxEventListItem
      v-for="item in items"
      :key="item.text"
      variant="filled"
      :item-color="item.color"
    >
      {{ item.text }}
    </IxEventListItem>
  </IxEventList>
</template>
```

### HTML Examples

#### event-list-filled.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Event list filled example</title>
  </head>
  <body>
    <ix-event-list id="event-list"></ix-event-list>
    <script type="module" src="./init.js"></script>
    <script type="module">
      const items = [
        { text: 'Text 1', color: '--si-sys-color-background-accent' },
        { text: 'Text 2', color: '--si-sys-color-background-accent' },
        { text: 'Text 3', color: '--si-sys-color-background-danger' },
        { text: 'Text 4', color: '--si-sys-color-background-success' },
      ];

      const eventList = document.getElementById('event-list');
      if (eventList) {
        for (const item of items) {
          const listItem = document.createElement('ix-event-list-item');
          listItem.setAttribute('variant', 'filled');
          listItem.setAttribute('item-color', item.color);
          listItem.textContent = item.text;
          eventList.appendChild(listItem);
        }
      }
    </script>
  </body>
</html>
```

## Selected

### React Examples

#### event-list-selected.tsx
```tsx
import { IxEventList, IxEventListItem } from '@siemens/ix-react';
import { useState } from 'react';

const items = ['Text 1', 'Text 2', 'Text 3', 'Text 4'];

export default function EventListSelected() {
  const [selectedIndex, setSelectedIndex] = useState(1);

  return (
    <IxEventList>
      {items.map((text, index) => (
        <IxEventListItem
          key={text}
          itemColor="--si-sys-color-background-accent"
          selected={selectedIndex === index}
          onClick={() => setSelectedIndex(index)}
        >
          {text}
        </IxEventListItem>
      ))}
    </IxEventList>
  );
}
```

### Angular Examples

#### event-list-selected.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-event-list>
      @for (item of items; track i; let i = $index) {
      <ix-event-list-item
        itemColor="--si-sys-color-background-accent"
        [selected]="selectedIndex === i"
        (click)="selectedIndex = i"
      >
        {{ item }}
      </ix-event-list-item>
      }
    </ix-event-list>
  `,
})
export default class EventListSelected {
  selectedIndex = 1;
  items = ['Text 1', 'Text 2', 'Text 3', 'Text 4'];
}
```

### Angular Standalone Examples

#### event-list-selected.ts
```ts
import { Component } from '@angular/core';
import { IxEventList, IxEventListItem } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxEventList, IxEventListItem],
  template: `
    <ix-event-list>
      @for (item of items; track item; let i = $index) {
      <ix-event-list-item
        itemColor="--si-sys-color-background-accent"
        [selected]="selectedIndex === i"
        (click)="selectedIndex = i"
      >
        {{ item }}
      </ix-event-list-item>
      }
    </ix-event-list>
  `,
})
export default class EventListSelected {
  selectedIndex = 1;
  items = ['Text 1', 'Text 2', 'Text 3', 'Text 4'];
}
```

### Vue Examples

#### event-list-selected.vue
```vue
<script setup lang="ts">
import { ref } from 'vue';
import { IxEventList, IxEventListItem } from '@siemens/ix-vue';

const selectedIndex = ref(1);
const items = ['Text 1', 'Text 2', 'Text 3', 'Text 4'];
</script>

<template>
  <IxEventList>
    <IxEventListItem
      v-for="(item, index) in items"
      :key="item"
      item-color="--si-sys-color-background-accent"
      :selected="selectedIndex === index"
      @click="selectedIndex = index"
    >
      {{ item }}
    </IxEventListItem>
  </IxEventList>
</template>
```

### HTML Examples

#### event-list-selected.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Event list selected example</title>
  </head>
  <body>
    <ix-event-list id="event-list"></ix-event-list>

    <script type="module" src="./init.js"></script>
    <script type="module">
      (async () => {
        const items = ['Text 1', 'Text 2', 'Text 3', 'Text 4'];
        const selectedIndex = 1;

        await globalThis.customElements.whenDefined('ix-event-list-item');

        const eventList = document.getElementById('event-list');
        if (!eventList) return;

        let selectedItem = null;

        for (const [index, text] of items.entries()) {
          const listItem = document.createElement('ix-event-list-item');
          listItem.setAttribute(
            'item-color',
            '--si-sys-color-background-accent'
          );
          listItem.textContent = text;

          if (index === selectedIndex) {
            listItem.selected = true;
            selectedItem = listItem;
          }

          listItem.addEventListener('click', () => {
            if (selectedItem) {
              selectedItem.selected = false;
            }
            listItem.selected = true;
            selectedItem = listItem;
          });

          eventList.appendChild(listItem);
        }
      })();
    </script>
  </body>
</html>
```

## Predefined item height

### React Examples

#### event-list-custom-item-height.tsx
```tsx
import { IxEventList, IxEventListItem } from '@siemens/ix-react';

export default () => {
  return (
    <IxEventList itemHeight={'L'}>
      <IxEventListItem itemColor="--si-sys-color-background-accent">
        Text 1
      </IxEventListItem>
      <IxEventListItem itemColor="--si-sys-color-background-accent">
        Text 2
      </IxEventListItem>
    </IxEventList>
  );
};
```

### Angular Examples

#### event-list-custom-item-height.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-event-list itemHeight="L">
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Test 1</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Test 2</ix-event-list-item
      >
    </ix-event-list>
  `,
})
export default class EventListCustomItemHeight {}
```

### Angular Standalone Examples

#### event-list-custom-item-height.ts
```ts
import { Component } from '@angular/core';
import { IxEventList, IxEventListItem } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxEventList, IxEventListItem],
  template: `
    <ix-event-list itemHeight="L">
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Test 1</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Test 2</ix-event-list-item
      >
    </ix-event-list>
  `,
})
export default class EventListCustomItemHeight {}
```

### Vue Examples

#### event-list-custom-item-height.vue
```vue
<script setup lang="ts">
import { IxEventList, IxEventListItem } from '@siemens/ix-vue';
</script>

<template>
  <IxEventList item-height="L">
    <IxEventListItem item-color="--si-sys-color-background-accent"
      >Text 1</IxEventListItem
    >
    <IxEventListItem item-color="--si-sys-color-background-accent"
      >Text 2</IxEventListItem
    >
  </IxEventList>
</template>
```

### HTML Examples

#### event-list-custom-item-height.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Event list custom item height example</title>
  </head>
  <body>
    <ix-event-list item-height="L">
      <ix-event-list-item item-color="--si-sys-color-background-accent"
        >Test 1</ix-event-list-item
      >
      <ix-event-list-item item-color="--si-sys-color-background-accent"
        >Test 2</ix-event-list-item
      >
    </ix-event-list>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Custom item height

### React Examples

#### event-list-custom-item-height-in-number.tsx
```tsx
import { IxEventList, IxEventListItem } from '@siemens/ix-react';
import { useState } from 'react';

export default () => {
  const [items] = useState([1, 2, 3]);

  return (
    <IxEventList itemHeight={60}>
      {items.map((item) => (
        <div key={item}>
          <IxEventListItem itemColor="--si-sys-color-background-accent">
            Text {item}
          </IxEventListItem>
        </div>
      ))}
    </IxEventList>
  );
};
```

### Angular Examples

#### event-list-custom-item-height-in-number.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-event-list [itemHeight]="itemHeight">
      <ng-container *ngFor="let item of items">
        <ix-event-list-item itemColor="--si-sys-color-background-accent"
          >Text {{ item }}</ix-event-list-item
        >
      </ng-container>
    </ix-event-list>
  `,
})
export default class EventListCustomItemHeightInNumber {
  itemHeight = 60;
  items = [1, 2, 3];
}
```

### Vue Examples

#### event-list-custom-item-height-in-number.vue
```vue
<script setup lang="ts">
import { IxEventList, IxEventListItem } from '@siemens/ix-vue';
</script>

<template>
  <IxEventList :itemHeight="60">
    <IxEventListItem item-color="--si-sys-color-background-accent"
      >Text 1</IxEventListItem
    >
    <IxEventListItem item-color="--si-sys-color-background-accent"
      >Text 2</IxEventListItem
    >
  </IxEventList>
</template>
```

### HTML Examples

#### event-list-custom-item-height-in-number.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Event List Custom Item Height List</title>
    <script type="module">
      document.addEventListener('DOMContentLoaded', () => {
        const eventList = document.querySelector('ix-event-list');
        eventList.itemHeight = 60;
      });
    </script>
    <script type="module" src="./init.js"></script>
  </head>
  <body>
    <ix-event-list>
      <ix-event-list-item item-color="--si-sys-color-background-accent"
        >Test 1</ix-event-list-item
      >
      <ix-event-list-item item-color="--si-sys-color-background-accent"
        >Test 2</ix-event-list-item
      >
    </ix-event-list>
  </body>
</html>
```

## Compact

### React Examples

#### event-list-compact.tsx
```tsx
import { IxEventList, IxEventListItem } from '@siemens/ix-react';

export default () => {
  return (
    <IxEventList compact>
      <IxEventListItem itemColor="--si-sys-color-background-accent">
        Text 1
      </IxEventListItem>
      <IxEventListItem itemColor="--si-sys-color-background-accent">
        Text 2
      </IxEventListItem>
      <IxEventListItem itemColor="--si-sys-color-background-accent">
        Text 3
      </IxEventListItem>
      <IxEventListItem itemColor="--si-sys-color-background-accent">
        Text 4
      </IxEventListItem>
    </IxEventList>
  );
};
```

### Angular Examples

#### event-list-compact.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-event-list compact>
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 1</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 2</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 3</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 4</ix-event-list-item
      >
    </ix-event-list>
  `,
})
export default class EventListCompact {}
```

### Angular Standalone Examples

#### event-list-compact.ts
```ts
import { Component } from '@angular/core';
import { IxEventList, IxEventListItem } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxEventList, IxEventListItem],
  template: `
    <ix-event-list compact>
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 1</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 2</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 3</ix-event-list-item
      >
      <ix-event-list-item itemColor="--si-sys-color-background-accent"
        >Text 4</ix-event-list-item
      >
    </ix-event-list>
  `,
})
export default class EventListCompact {}
```

### Vue Examples

#### event-list-compact.vue
```vue
<script setup lang="ts">
import { IxEventList, IxEventListItem } from '@siemens/ix-vue';
</script>

<template>
  <IxEventList compact>
    <IxEventListItem item-color="--si-sys-color-background-accent"
      >Text 1</IxEventListItem
    >
    <IxEventListItem item-color="--si-sys-color-background-accent"
      >Text 2</IxEventListItem
    >
    <IxEventListItem item-color="--si-sys-color-background-accent"
      >Text 3</IxEventListItem
    >
    <IxEventListItem item-color="--si-sys-color-background-accent"
      >Text 4</IxEventListItem
    >
  </IxEventList>
</template>
```

### HTML Examples

#### event-list-compact.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Event list compact example</title>
  </head>
  <body>
    <ix-event-list compact>
      <ix-event-list-item item-color="--si-sys-color-background-accent"
        >Text 1</ix-event-list-item
      >
      <ix-event-list-item item-color="--si-sys-color-background-accent"
        >Text 2</ix-event-list-item
      >
      <ix-event-list-item item-color="--si-sys-color-background-accent"
        >Text 3</ix-event-list-item
      >
      <ix-event-list-item item-color="--si-sys-color-background-accent"
        >Text 4</ix-event-list-item
      >
    </ix-event-list>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## API for ix-event-list

Figma main component ID: `1433:43161` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default | Notes |
| --- | --- | --- | --- | --- | --- |
| animated | { "Animate state change transitions. Defaults to 'false'." } | animated | boolean | false |  |
| chevron | { "Display a chevron icon in list items. Defaults to 'false'" } | chevron | boolean | false |  |
| compact | { "Make event-list items more compact" } | compact | boolean | false |  |
| itemHeight | { "Determines the height of list items.\n\nThis can either be one of two predefined sizes ('S' or 'L') or an absolute pixel value.\n\nDefaults to 'S'." } | item-height | "L" \| "S" \| number | 'S' | Breaking change in v6.0.0: Numeric values are applied as pixels instead of being converted to rem |

### Slot

| Name | Description |
| --- | --- |
| default | { "Event list items." } |

## API for ix-event-list-item

Figma main component ID: `1433:41688` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default | Notes |
| --- | --- | --- | --- | --- | --- |
| chevron | { "Show chevron on right side of the event list item" } | chevron | boolean | false |  |
| disabled | { "Disable event list item" } | disabled | boolean | false |  |
| itemColor | { "Color of the status indicator.\n\nYou can find a list of all available colors in our documentation.\n\nExample value: `--si-sys-color-background-danger`\n\n[https://ix.siemens.io/docs/styles/colors](https://ix.siemens.io/docs/styles/colors)" } | item-color | string \| undefined |  | Breaking change in v6.0.0: Requires the full CSS custom property name |
| selected | { "Show event list item as selected" } | selected | boolean | false |  |
| variant | { "Variant of the event list item" } | variant | "filled" \| "outline" | 'outline' |  |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| itemClick | { "Event list item click" } | itemClick | any |

### Slot

| Name | Description |
| --- | --- |
| default | { "Event list item content." } |
