# Card list - Code

> Code examples and API documentation for the ix-card-list

# Card list - Code

## Basic

### React Examples

#### card-list.tsx
```tsx
import { iconBulb, iconRocket } from '@siemens/ix-icons/icons';
import { IxCardList, IxPushCard } from '@siemens/ix-react';

export default () => {
  return (
    <>
      <IxCardList label="Stack Layout" showAllCount={12} listStyle={'stack'}>
        <IxPushCard
          icon={iconRocket}
          notification="3"
          heading="Heading content"
          subheading="Subheading"
          variant="base"
          outline={false}
        ></IxPushCard>
        <IxPushCard
          icon={iconBulb}
          notification="1"
          heading="Heading content"
          subheading="Subheading"
          variant="warning"
        ></IxPushCard>
        <IxPushCard
          icon={iconRocket}
          notification="3"
          heading="Heading content"
          subheading="Subheading"
          variant="success"
        ></IxPushCard>
      </IxCardList>

      <IxCardList label="Flow Layout" showAllCount={12} listStyle={'scroll'}>
        <IxPushCard
          icon={iconRocket}
          notification="3"
          heading="Heading content"
          subheading="Subheading"
          variant="base" outline={false}
        ></IxPushCard>
        <IxPushCard
          icon={iconBulb}
          notification="1"
          heading="Heading content"
          subheading="Subheading"
          variant="warning"
        ></IxPushCard>
        <IxPushCard
          icon={iconRocket}
          notification="3"
          heading="Heading content"
          subheading="Subheading"
          variant="base" outline={false}
        ></IxPushCard>
        <IxPushCard
          icon={iconRocket}
          notification="3"
          heading="Heading content"
          subheading="Subheading"
          variant="base" outline={false}
        ></IxPushCard>
        <IxPushCard
          icon={iconRocket}
          notification="3"
          heading="Heading content"
          subheading="Subheading"
          variant="base" outline={false}
        ></IxPushCard>
      </IxCardList>
    </>
  );
};
```

### Angular Examples

#### card-list.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './card-list.html',
})
export default class CardList {}
```

#### card-list.html
```html
<ix-card-list label="Stack Layout" showAllCount="12" listStyle="stack">
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="base" outline="false"
  ></ix-push-card>
  <ix-push-card
    icon="bulb"
    notification="1"
    heading="Heading content"
    subheading="Subheading"
    variant="warning"
  ></ix-push-card>
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="success"
  ></ix-push-card>
</ix-card-list>

<ix-card-list label="Flow Layout" showAllCount="12" listStyle="scroll">
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="base" outline="false"
  ></ix-push-card>
  <ix-push-card
    icon="bulb"
    notification="1"
    heading="Heading content"
    subheading="Subheading"
    variant="warning"
  ></ix-push-card>
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="base" outline="false"
  ></ix-push-card>
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="base" outline="false"
  ></ix-push-card>
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="base" outline="false"
  ></ix-push-card>
</ix-card-list>
```

### Angular Standalone Examples

#### card-list.ts
```ts
import { Component } from '@angular/core';
import { IxCardList, IxPushCard } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxCardList, IxPushCard],
  templateUrl: './card-list.html',
})
export default class CardList {}
```

#### card-list.html
```html
<ix-card-list label="Stack Layout" showAllCount="12" listStyle="stack">
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="base" outline="false"
  ></ix-push-card>
  <ix-push-card
    icon="bulb"
    notification="1"
    heading="Heading content"
    subheading="Subheading"
    variant="warning"
  ></ix-push-card>
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="success"
  ></ix-push-card>
</ix-card-list>

<ix-card-list label="Flow Layout" showAllCount="12" listStyle="scroll">
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="base" outline="false"
  ></ix-push-card>
  <ix-push-card
    icon="bulb"
    notification="1"
    heading="Heading content"
    subheading="Subheading"
    variant="warning"
  ></ix-push-card>
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="base" outline="false"
  ></ix-push-card>
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="base" outline="false"
  ></ix-push-card>
  <ix-push-card
    icon="rocket"
    notification="3"
    heading="Heading content"
    subheading="Subheading"
    variant="base" outline="false"
  ></ix-push-card>
</ix-card-list>
```

### Vue Examples

#### card-list.vue
```vue
<script setup lang="ts">
import { iconBulb, iconRocket } from '@siemens/ix-icons/icons';
import { IxCardList, IxPushCard } from '@siemens/ix-vue';
</script>

<template>
  <IxCardList label="Stack Layout" :show-all-count="12" list-style="stack">
    <IxPushCard
      :icon="iconRocket"
      notification="3"
      heading="Heading content"
      subheading="Subheading"
      variant="base" :outline="false"
    ></IxPushCard>
    <IxPushCard
      :icon="iconBulb"
      notification="1"
      heading="Heading content"
      subheading="Subheading"
      variant="warning"
    ></IxPushCard>
    <IxPushCard
      :icon="iconRocket"
      notification="3"
      heading="Heading content"
      subheading="Subheading"
      variant="success"
    ></IxPushCard>
  </IxCardList>

  <IxCardList label="Flow Layout" :show-all-count="12" list-style="scroll">
    <IxPushCard
      :icon="iconRocket"
      notification="3"
      heading="Heading content"
      subheading="Subheading"
      variant="base" :outline="false"
    ></IxPushCard>
    <IxPushCard
      :icon="iconBulb"
      notification="1"
      heading="Heading content"
      subheading="Subheading"
      variant="warning"
    ></IxPushCard>
    <IxPushCard
      :icon="iconRocket"
      notification="3"
      heading="Heading content"
      subheading="Subheading"
      variant="base" :outline="false"
    ></IxPushCard>
    <IxPushCard
      :icon="iconRocket"
      notification="3"
      heading="Heading content"
      subheading="Subheading"
      variant="base" :outline="false"
    ></IxPushCard>
    <IxPushCard
      :icon="iconRocket"
      notification="3"
      heading="Heading content"
      subheading="Subheading"
      variant="base" :outline="false"
    ></IxPushCard>
  </IxCardList>
</template>
```

### HTML Examples

#### card-list.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Card list example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import { iconRocket, iconBulb } from '@siemens/ix-icons/icons';
      addIcons({
        iconRocket,
        iconBulb,
      });
    </script>
  </head>
  <body>
    <ix-card-list label="Stack Layout" show-all-count="12" list-style="stack">
      <ix-push-card
        icon="rocket"
        notification="3"
        heading="Heading content"
        subheading="Subheading"
        variant="base" outline="false"
      ></ix-push-card>
      <ix-push-card
        icon="bulb"
        notification="1"
        heading="Heading content"
        subheading="Subheading"
        variant="warning"
      ></ix-push-card>
      <ix-push-card
        icon="rocket"
        notification="3"
        heading="Heading content"
        subheading="Subheading"
        variant="success"
      ></ix-push-card>
    </ix-card-list>

    <ix-card-list label="Flow Layout" show-all-count="12" list-style="scroll">
      <ix-push-card
        icon="rocket"
        notification="3"
        heading="Heading content"
        subheading="Subheading"
        variant="base" outline="false"
      ></ix-push-card>
      <ix-push-card
        icon="bulb"
        notification="1"
        heading="Heading content"
        subheading="Subheading"
        variant="warning"
      ></ix-push-card>
      <ix-push-card
        icon="rocket"
        notification="3"
        heading="Heading content"
        subheading="Subheading"
        variant="base" outline="false"
      ></ix-push-card>
      <ix-push-card
        icon="rocket"
        notification="3"
        heading="Heading content"
        subheading="Subheading"
        variant="base" outline="false"
      ></ix-push-card>
      <ix-push-card
        icon="rocket"
        notification="3"
        heading="Heading content"
        subheading="Subheading"
        variant="base" outline="false"
      ></ix-push-card>
    </ix-card-list>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## API for ix-card-list

Figma main component ID: `104638:14632` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| ariaLabelExpandButton | { "ARIA label for the card list's expand and collapse button.\n\nDefaults to `Collapse card list` when expanded and `Expand card list` when\n\ncollapsed. A non-empty custom value overrides the label in both states." } | aria-label-expand-button | string \| undefined |  |
| collapse | { "Collapse the list" } | collapse | boolean | false |
| hideShowAll | { "Hide the show all button" } | hide-show-all | boolean | false |
| i18nMoreCards | { "i18n More cards available" } | i18n-more-cards | string | 'There are more cards available' |
| i18nShowAll | { "i18n Show all button" } | i18n-show-all | string | 'Show all' |
| i18nShowLess | { "i18n show less button" } | i18n-show-less | string | 'Show less' |
| label | { "Name the card list" } | label | string \| undefined |  |
| listStyle | { "List style" } | list-style | "scroll" \| "stack" | 'stack' |
| showAllCount | { "Overwrite the default show all count." } | show-all-count | number \| undefined |  |
| suppressOverflowHandling | { "Suppress the overflow handling of child elements" } | suppress-overflow-handling | boolean | false |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| collapseChanged | { "Fire event when the collapse state is changed by the user" } | collapseChanged | boolean |
| showAllClick | { "Fire event when the collapse state is changed by the user" } | showAllClick | { nativeEvent: MouseEvent; } |
| showMoreCardClick | { "Fire event when the show more card is clicked." } | showMoreCardClick | { nativeEvent: MouseEvent \| KeyboardEvent; } |

### Slot

| Name | Description |
| --- | --- |
| default | { "Cards displayed in the list." } |
