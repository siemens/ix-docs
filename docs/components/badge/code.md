# Badge - Code

> Code examples and API documentation for the ix-badge

# Badge - Code

## Basic

### React Examples

#### badge.tsx
```tsx
import { iconInfo, iconStar } from '@siemens/ix-icons/icons';
import './badge.scoped.css';

import { IxBadge, IxButton, IxIconButton } from '@siemens/ix-react';

export default () => {
  return (
    <>
      <div className="row">
        <IxBadge type="counter" label="3" variant="danger">
          <IxButton aria-label="Review, 3 unread">Review</IxButton>
        </IxBadge>

        <IxBadge type="counter" label="1" variant="danger" enableAnimation>
          <IxIconButton
            icon={iconInfo}
            aria-label="What's new, 1 notification"
          ></IxIconButton>
        </IxBadge>

        <IxBadge
          type="counter"
          label="9"
          variant="success"
          position="bottom-after"
        >
          <IxButton aria-label="Bottom after, 9 items">Bottom after</IxButton>
        </IxBadge>

        <IxBadge type="dot" variant="danger">
          <IxButton aria-label="Messages, unread">Messages</IxButton>
        </IxBadge>

        <IxBadge type="status-icon" variant="warning">
          <IxButton aria-label="Device, warning">Device</IxButton>
        </IxBadge>
      </div>

      <div className="row">
        <IxBadge type="counter" label="12" variant="information"></IxBadge>
        <IxBadge type="counter" label="99" variant="warning"></IxBadge>
        <IxBadge type="counter" label="142" variant="accent"></IxBadge>
        <IxBadge type="counter" label="100" variant="danger"></IxBadge>
        <IxBadge type="counter" label="8" variant="accent" outline></IxBadge>
        <IxBadge type="counter" label="8" variant="accent" border></IxBadge>

        <IxBadge
          type="dot"
          variant="danger"
          role="img"
          aria-label="Unread"
        ></IxBadge>
        <IxBadge
          type="dot"
          variant="success"
          outline
          role="img"
          aria-label="Online"
        ></IxBadge>

        <IxBadge
          type="status-icon"
          variant="danger"
          role="img"
          aria-label="Danger"
        ></IxBadge>
        <IxBadge
          type="status-icon"
          variant="success"
          outline
          role="img"
          aria-label="Success"
        ></IxBadge>
      </div>

      <div className="row">
        <IxBadge
          type="label"
          label="Label"
          variant="danger"
          alignLeft
          icon={iconStar}
          className="styled"
          tooltipText
        ></IxBadge>
        <IxBadge
          type="label"
          label="Label"
          icon={iconStar}
          className="styled-ellipsis-4"
          tooltipText
        ></IxBadge>
        <IxBadge type="counter" label="12" variant="information" tooltipText></IxBadge>
        <IxBadge
          type="counter"
          label="12"
          variant="information"
          tooltipText="Twelve notifications"
        ></IxBadge>
        <IxBadge
          type="dot"
          variant="danger"
          role="img"
          aria-label="Unread"
          tooltipText
        ></IxBadge>
        <IxBadge
          type="dot"
          variant="danger"
          role="img"
          aria-label="Unread"
          tooltipText="Custom tooltip text"
        ></IxBadge>
        <IxBadge
          type="status-icon"
          variant="warning"
          role="img"
          aria-label="Warning"
          tooltipText
        ></IxBadge>
        <IxBadge
          type="status-icon"
          variant="warning"
          role="img"
          aria-label="Warning"
          tooltipText="Custom tooltip text"
        ></IxBadge>
      </div>
    </>
  );
};
```

#### badge.scoped.css
```css
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
  
  padding-top: 1.5rem;
}

.styled {
  width: 7rem;
  --ix-badge--max-width: 7rem;
}

.styled-ellipsis-4 {
  width: 4rem;
  --ix-badge--max-width: 4rem;
}
```

### Angular Examples

#### badge.ts
```ts
import { Component } from '@angular/core';
import { addIcons } from '@siemens/ix-icons';
import { iconInfo, iconStar } from '@siemens/ix-icons/icons';

addIcons({ iconInfo, iconStar });

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './badge.html',
  styleUrls: ['./badge.css'],
})
export default class Badge {}
```

#### badge.html
```html
<div class="row">
  <ix-badge type="counter" label="3" variant="danger"><ix-button aria-label="Review, 3 unread">Review</ix-button></ix-badge>
  <ix-badge type="counter" label="1" variant="danger" enable-animation><ix-icon-button icon="info" aria-label="What's new, 1 notification"></ix-icon-button></ix-badge>
  <ix-badge type="counter" label="9" variant="success" position="bottom-after"><ix-button aria-label="Bottom after, 9 items">Bottom after</ix-button></ix-badge>
  <ix-badge type="dot" variant="danger"><ix-button aria-label="Messages, unread">Messages</ix-button></ix-badge>
  <ix-badge type="status-icon" variant="warning"><ix-button aria-label="Device, warning">Device</ix-button></ix-badge>
</div>

<div class="row">
  <ix-badge type="counter" label="12" variant="information"></ix-badge>
  <ix-badge type="counter" label="99" variant="warning"></ix-badge>
  <ix-badge type="counter" label="142" variant="accent"></ix-badge>
  <ix-badge type="counter" label="100" variant="danger"></ix-badge>
  <ix-badge type="counter" label="8" variant="accent" outline></ix-badge>
  <ix-badge type="counter" label="8" variant="accent" border></ix-badge>
  <ix-badge type="dot" variant="danger" role="img" aria-label="Unread"></ix-badge>
  <ix-badge type="dot" variant="success" outline role="img" aria-label="Online"></ix-badge>
  <ix-badge type="status-icon" variant="danger" role="img" aria-label="Danger"></ix-badge>
  <ix-badge type="status-icon" variant="success" outline role="img" aria-label="Success"></ix-badge>
</div>

<div class="row">
  <ix-badge type="label" label="Label" variant="danger" align-left icon="star" class="styled" tooltip-text></ix-badge>
  <ix-badge type="label" label="Label" icon="star" class="styled-ellipsis-4" tooltip-text></ix-badge>
  <ix-badge type="counter" label="12" variant="information" tooltip-text></ix-badge>
  <ix-badge type="counter" label="12" variant="information" tooltip-text="Twelve notifications"></ix-badge>
  <ix-badge type="dot" variant="danger" role="img" aria-label="Unread" tooltip-text></ix-badge>
  <ix-badge type="dot" variant="danger" role="img" aria-label="Unread" tooltip-text="Custom tooltip text"></ix-badge>
  <ix-badge type="status-icon" variant="warning" role="img" aria-label="Warning" tooltip-text></ix-badge>
  <ix-badge type="status-icon" variant="warning" role="img" aria-label="Warning" tooltip-text="Custom tooltip text"></ix-badge>
</div>
```

#### badge.css
```css
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
  
  padding-top: 1.5rem;
}

.styled {
  width: 7rem;
  --ix-badge--max-width: 7rem;
}

.styled-ellipsis-4 {
  width: 4rem;
  --ix-badge--max-width: 4rem;
}
```

### Angular Standalone Examples

#### badge.ts
```ts
import { Component } from '@angular/core';
import { IxBadge, IxButton, IxIconButton } from '@siemens/ix-angular/standalone';
import { addIcons } from '@siemens/ix-icons';
import { iconInfo, iconStar } from '@siemens/ix-icons/icons';

@Component({
  selector: 'app-example',
  imports: [IxBadge, IxButton, IxIconButton],
  templateUrl: './badge.html',
  styleUrls: ['./badge.css'],
})
export default class Badge {
  constructor() {
    addIcons({ iconInfo, iconStar });
  }
}
```

#### badge.html
```html
<div class="row">
  <ix-badge type="counter" label="3" variant="danger"><ix-button aria-label="Review, 3 unread">Review</ix-button></ix-badge>
  <ix-badge type="counter" label="1" variant="danger" enable-animation><ix-icon-button icon="info" aria-label="What's new, 1 notification"></ix-icon-button></ix-badge>
  <ix-badge type="counter" label="9" variant="success" position="bottom-after"><ix-button aria-label="Bottom after, 9 items">Bottom after</ix-button></ix-badge>
  <ix-badge type="dot" variant="danger"><ix-button aria-label="Messages, unread">Messages</ix-button></ix-badge>
  <ix-badge type="status-icon" variant="warning"><ix-button aria-label="Device, warning">Device</ix-button></ix-badge>
</div>

<div class="row">
  <ix-badge type="counter" label="12" variant="information"></ix-badge>
  <ix-badge type="counter" label="99" variant="warning"></ix-badge>
  <ix-badge type="counter" label="142" variant="accent"></ix-badge>
  <ix-badge type="counter" label="100" variant="danger"></ix-badge>
  <ix-badge type="counter" label="8" variant="accent" outline></ix-badge>
  <ix-badge type="counter" label="8" variant="accent" border></ix-badge>
  <ix-badge type="dot" variant="danger" role="img" aria-label="Unread"></ix-badge>
  <ix-badge type="dot" variant="success" outline role="img" aria-label="Online"></ix-badge>
  <ix-badge type="status-icon" variant="danger" role="img" aria-label="Danger"></ix-badge>
  <ix-badge type="status-icon" variant="success" outline role="img" aria-label="Success"></ix-badge>
</div>

<div class="row">
  <ix-badge type="label" label="Label" variant="danger" align-left icon="star" class="styled" tooltip-text></ix-badge>
  <ix-badge type="label" label="Label" icon="star" class="styled-ellipsis-4" tooltip-text></ix-badge>
  <ix-badge type="counter" label="12" variant="information" tooltip-text></ix-badge>
  <ix-badge type="counter" label="12" variant="information" tooltip-text="Twelve notifications"></ix-badge>
  <ix-badge type="dot" variant="danger" role="img" aria-label="Unread" tooltip-text></ix-badge>
  <ix-badge type="dot" variant="danger" role="img" aria-label="Unread" tooltip-text="Custom tooltip text"></ix-badge>
  <ix-badge type="status-icon" variant="warning" role="img" aria-label="Warning" tooltip-text></ix-badge>
  <ix-badge type="status-icon" variant="warning" role="img" aria-label="Warning" tooltip-text="Custom tooltip text"></ix-badge>
</div>
```

#### badge.css
```css
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
  
  padding-top: 1.5rem;
}

.styled {
  width: 7rem;
  --ix-badge--max-width: 7rem;
}

.styled-ellipsis-4 {
  width: 4rem;
  --ix-badge--max-width: 4rem;
}
```

### Vue Examples

#### badge.vue
```vue
<script setup lang="ts">
import { iconInfo, iconStar } from '@siemens/ix-icons/icons';
import { IxBadge, IxButton, IxIconButton } from '@siemens/ix-vue';
</script>

<style scoped src="./badge.css"></style>

<template>
  <div class="row">
    <IxBadge type="counter" label="3" variant="danger"><IxButton aria-label="Review, 3 unread">Review</IxButton></IxBadge>
    <IxBadge type="counter" label="1" variant="danger" enable-animation><IxIconButton :icon="iconInfo" aria-label="What's new, 1 notification"></IxIconButton></IxBadge>
    <IxBadge type="counter" label="9" variant="success" position="bottom-after"><IxButton aria-label="Bottom after, 9 items">Bottom after</IxButton></IxBadge>
    <IxBadge type="dot" variant="danger"><IxButton aria-label="Messages, unread">Messages</IxButton></IxBadge>
    <IxBadge type="status-icon" variant="warning"><IxButton aria-label="Device, warning">Device</IxButton></IxBadge>
  </div>

  <div class="row">
    <IxBadge type="counter" label="12" variant="information"></IxBadge>
    <IxBadge type="counter" label="99" variant="warning"></IxBadge>
    <IxBadge type="counter" label="142" variant="accent"></IxBadge>
    <IxBadge type="counter" label="100" variant="danger"></IxBadge>
    <IxBadge type="counter" label="8" variant="accent" outline></IxBadge>
    <IxBadge type="counter" label="8" variant="accent" border></IxBadge>
    <IxBadge type="dot" variant="danger" role="img" aria-label="Unread"></IxBadge>
    <IxBadge type="dot" variant="success" outline role="img" aria-label="Online"></IxBadge>
    <IxBadge type="status-icon" variant="danger" role="img" aria-label="Danger"></IxBadge>
    <IxBadge type="status-icon" variant="success" outline role="img" aria-label="Success"></IxBadge>
  </div>

  <div class="row">
    <IxBadge type="label" label="Label" variant="danger" align-left :icon="iconStar" class="styled" tooltip-text></IxBadge>
    <IxBadge type="label" label="Label" :icon="iconStar" class="styled-ellipsis-4" tooltip-text></IxBadge>
    <IxBadge type="counter" label="12" variant="information" tooltip-text></IxBadge>
    <IxBadge type="counter" label="12" variant="information" tooltip-text="Twelve notifications"></IxBadge>
    <IxBadge type="dot" variant="danger" role="img" aria-label="Unread" tooltip-text></IxBadge>
    <IxBadge type="dot" variant="danger" role="img" aria-label="Unread" tooltip-text="Custom tooltip text"></IxBadge>
    <IxBadge type="status-icon" variant="warning" role="img" aria-label="Warning" tooltip-text></IxBadge>
    <IxBadge type="status-icon" variant="warning" role="img" aria-label="Warning" tooltip-text="Custom tooltip text"></IxBadge>
  </div>
</template>
```

#### badge.css
```css
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
  
  padding-top: 1.5rem;
}

.styled {
  width: 7rem;
  --ix-badge--max-width: 7rem;
}

.styled-ellipsis-4 {
  width: 4rem;
  --ix-badge--max-width: 4rem;
}
```

### HTML Examples

#### badge.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Badge example</title>
    <link rel="stylesheet" href="./badge.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import { iconInfo, iconStar } from '@siemens/ix-icons/icons';
      addIcons({ iconInfo, iconStar });
    </script>
  </head>
  <body>
    <div class="row">
      <ix-badge type="counter" label="3" variant="danger"><ix-button aria-label="Review, 3 unread">Review</ix-button></ix-badge>
      <ix-badge type="counter" label="1" variant="danger" enable-animation><ix-icon-button icon="info" aria-label="What's new, 1 notification"></ix-icon-button></ix-badge>
      <ix-badge type="counter" label="9" variant="success" position="bottom-after"><ix-button aria-label="Bottom after, 9 items">Bottom after</ix-button></ix-badge>
      <ix-badge type="dot" variant="danger"><ix-button aria-label="Messages, unread">Messages</ix-button></ix-badge>
      <ix-badge type="status-icon" variant="warning"><ix-button aria-label="Device, warning">Device</ix-button></ix-badge>
    </div>

    <div class="row">
      <ix-badge type="counter" label="12" variant="information"></ix-badge>
      <ix-badge type="counter" label="99" variant="warning"></ix-badge>
      <ix-badge type="counter" label="142" variant="accent"></ix-badge>
      <ix-badge type="counter" label="100" variant="danger"></ix-badge>
      <ix-badge type="counter" label="8" variant="accent" outline></ix-badge>
      <ix-badge type="counter" label="8" variant="accent" border></ix-badge>
      <ix-badge type="dot" variant="danger" role="img" aria-label="Unread"></ix-badge>
      <ix-badge type="dot" variant="success" outline role="img" aria-label="Online"></ix-badge>
      <ix-badge type="status-icon" variant="danger" role="img" aria-label="Danger"></ix-badge>
      <ix-badge type="status-icon" variant="success" outline role="img" aria-label="Success"></ix-badge>
    </div>

    <div class="row">
      <ix-badge type="label" label="Label" variant="danger" align-left icon="star" class="styled" tooltip-text></ix-badge>
      <ix-badge type="label" label="Label" icon="star" class="styled-ellipsis-4" tooltip-text></ix-badge>
      <ix-badge type="counter" label="12" variant="information" tooltip-text></ix-badge>
      <ix-badge type="counter" label="12" variant="information" tooltip-text="Twelve notifications"></ix-badge>
      <ix-badge type="dot" variant="danger" role="img" aria-label="Unread" tooltip-text></ix-badge>
      <ix-badge type="dot" variant="danger" role="img" aria-label="Unread" tooltip-text="Custom tooltip text"></ix-badge>
      <ix-badge type="status-icon" variant="warning" role="img" aria-label="Warning" tooltip-text></ix-badge>
      <ix-badge type="status-icon" variant="warning" role="img" aria-label="Warning" tooltip-text="Custom tooltip text"></ix-badge>
    </div>
      <script type="module" src="./init.js"></script>
  </body>
</html>
```

#### badge.css
```css
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
  
  padding-top: 1.5rem;
}

.styled {
  width: 7rem;
  --ix-badge--max-width: 7rem;
}

.styled-ellipsis-4 {
  width: 4rem;
  --ix-badge--max-width: 4rem;
}
```

## Counter

### React Examples

#### badge-counter.tsx
```tsx
import './badge-counter.scoped.css';

import { IxBadge } from '@siemens/ix-react';

const CUSTOM_BACKGROUND = 'var(--si-sys-color-data-categorical-9)';
const CUSTOM_COLOR = 'var(--si-sys-color-text-inverse)';
const CUSTOM_OUTLINE_COLOR = 'var(--si-sys-color-text-primary)';

export default () => {
  return (
    <div className="container">
      <IxBadge type="counter" label="8" variant="accent"></IxBadge>
      <IxBadge type="counter" label="8" variant="accent" outline></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="accent"
        enableAnimation
      ></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="accent"
        outline
        enableAnimation
      ></IxBadge>

      <IxBadge type="counter" label="8" variant="danger"></IxBadge>
      <IxBadge type="counter" label="8" variant="danger" outline></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="danger"
        enableAnimation
      ></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="danger"
        outline
        enableAnimation
      ></IxBadge>

      <IxBadge type="counter" label="8" variant="critical"></IxBadge>
      <IxBadge type="counter" label="8" variant="critical" outline></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="critical"
        enableAnimation
      ></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="critical"
        outline
        enableAnimation
      ></IxBadge>

      <IxBadge type="counter" label="8" variant="warning"></IxBadge>
      <IxBadge type="counter" label="8" variant="warning" outline></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="warning"
        enableAnimation
      ></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="warning"
        outline
        enableAnimation
      ></IxBadge>

      <IxBadge type="counter" label="8" variant="information"></IxBadge>
      <IxBadge type="counter" label="8" variant="information" outline></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="information"
        enableAnimation
      ></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="information"
        outline
        enableAnimation
      ></IxBadge>

      <IxBadge type="counter" label="8" variant="neutral"></IxBadge>
      <IxBadge type="counter" label="8" variant="neutral" outline></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="neutral"
        enableAnimation
      ></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="neutral"
        outline
        enableAnimation
      ></IxBadge>

      <IxBadge type="counter" label="8" variant="success"></IxBadge>
      <IxBadge type="counter" label="8" variant="success" outline></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="success"
        enableAnimation
      ></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="success"
        outline
        enableAnimation
      ></IxBadge>

      <IxBadge
        type="counter"
        label="8"
        variant="custom"
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_COLOR}
      ></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="custom"
        outline
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_OUTLINE_COLOR}
      ></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="custom"
        enableAnimation
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_COLOR}
      ></IxBadge>
      <IxBadge
        type="counter"
        label="8"
        variant="custom"
        outline
        enableAnimation
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_OUTLINE_COLOR}
      ></IxBadge>
    </div>
  );
};
```

#### badge-counter.scoped.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Angular Examples

#### badge-counter.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './badge-counter.html',
  styleUrls: ['./badge-counter.css'],
})
export default class BadgeCounter {}
```

#### badge-counter.html
```html
<div class="container">
  <ix-badge type="counter" label="8" variant="accent"></ix-badge>
  <ix-badge type="counter" label="8" variant="accent" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="accent"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="accent"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="danger"></ix-badge>
  <ix-badge type="counter" label="8" variant="danger" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="danger"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="danger"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="critical"></ix-badge>
  <ix-badge type="counter" label="8" variant="critical" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="critical"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="critical"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="warning"></ix-badge>
  <ix-badge type="counter" label="8" variant="warning" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="warning"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="warning"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="information"></ix-badge>
  <ix-badge type="counter" label="8" variant="information" outline></ix-badge>
  <ix-badge type="counter" label="8" variant="information" enableAnimation></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="information"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="neutral"></ix-badge>
  <ix-badge type="counter" label="8" variant="neutral" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="neutral"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="neutral"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="success"></ix-badge>
  <ix-badge type="counter" label="8" variant="success" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="success"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="success"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge
    type="counter"
    label="8"
    variant="custom"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="custom"
    outline
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="custom"
    enableAnimation
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="custom"
    outline
    enableAnimation
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
  ></ix-badge>
</div>
```

#### badge-counter.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Angular Standalone Examples

#### badge-counter.ts
```ts
import { Component } from '@angular/core';
import { IxBadge } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxBadge],
  templateUrl: './badge-counter.html',
  styleUrls: ['./badge-counter.css'],
})
export default class BadgeCounter {}
```

#### badge-counter.html
```html
<div class="container">
  <ix-badge type="counter" label="8" variant="accent"></ix-badge>
  <ix-badge type="counter" label="8" variant="accent" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="accent"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="accent"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="danger"></ix-badge>
  <ix-badge type="counter" label="8" variant="danger" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="danger"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="danger"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="critical"></ix-badge>
  <ix-badge type="counter" label="8" variant="critical" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="critical"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="critical"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="warning"></ix-badge>
  <ix-badge type="counter" label="8" variant="warning" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="warning"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="warning"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="information"></ix-badge>
  <ix-badge type="counter" label="8" variant="information" outline></ix-badge>
  <ix-badge type="counter" label="8" variant="information" enableAnimation></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="information"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="neutral"></ix-badge>
  <ix-badge type="counter" label="8" variant="neutral" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="neutral"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="neutral"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge type="counter" label="8" variant="success"></ix-badge>
  <ix-badge type="counter" label="8" variant="success" outline></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="success"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="success"
    outline
    enableAnimation
  ></ix-badge>

  <ix-badge
    type="counter"
    label="8"
    variant="custom"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="custom"
    outline
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="custom"
    enableAnimation
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
  ></ix-badge>
  <ix-badge
    type="counter"
    label="8"
    variant="custom"
    outline
    enableAnimation
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
  ></ix-badge>
</div>
```

#### badge-counter.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Vue Examples

#### badge-counter.vue
```vue
<script setup lang="ts">
import { IxBadge } from '@siemens/ix-vue';
</script>

<style scoped src="./badge-counter.css"></style>

<template>
  <div class="container">
    <IxBadge type="counter" label="8" variant="accent"></IxBadge>
    <IxBadge type="counter" label="8" variant="accent" outline></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="accent"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="accent"
      outline
      enable-animation
    ></IxBadge>

    <IxBadge type="counter" label="8" variant="danger"></IxBadge>
    <IxBadge type="counter" label="8" variant="danger" outline></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="danger"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="danger"
      outline
      enable-animation
    ></IxBadge>

    <IxBadge type="counter" label="8" variant="critical"></IxBadge>
    <IxBadge type="counter" label="8" variant="critical" outline></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="critical"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="critical"
      outline
      enable-animation
    ></IxBadge>

    <IxBadge type="counter" label="8" variant="warning"></IxBadge>
    <IxBadge type="counter" label="8" variant="warning" outline></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="warning"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="warning"
      outline
      enable-animation
    ></IxBadge>

    <IxBadge type="counter" label="8" variant="information"></IxBadge>
    <IxBadge type="counter" label="8" variant="information" outline></IxBadge>
    <IxBadge type="counter" label="8" variant="information" enable-animation></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="information"
      outline
      enable-animation
    ></IxBadge>

    <IxBadge type="counter" label="8" variant="neutral"></IxBadge>
    <IxBadge type="counter" label="8" variant="neutral" outline></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="neutral"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="neutral"
      outline
      enable-animation
    ></IxBadge>

    <IxBadge type="counter" label="8" variant="success"></IxBadge>
    <IxBadge type="counter" label="8" variant="success" outline></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="success"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="success"
      outline
      enable-animation
    ></IxBadge>

    <IxBadge
      type="counter"
      label="8"
      variant="custom"
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-inverse)"
    ></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="custom"
      outline
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-primary)"
    ></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="custom"
      enable-animation
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-inverse)"
    ></IxBadge>
    <IxBadge
      type="counter"
      label="8"
      variant="custom"
      outline
      enable-animation
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-primary)"
    ></IxBadge>
  </div>
</template>
```

#### badge-counter.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### HTML Examples

#### badge-counter.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Badge counter</title>
    <link rel="stylesheet" href="./badge-counter.css" />
  </head>
  <body>
    <div class="container">
      <ix-badge type="counter" label="8" variant="accent"></ix-badge>
      <ix-badge type="counter" label="8" variant="accent" outline></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="accent"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="accent"
        outline
        enable-animation
      ></ix-badge>

      <ix-badge type="counter" label="8" variant="danger"></ix-badge>
      <ix-badge type="counter" label="8" variant="danger" outline></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="danger"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="danger"
        outline
        enable-animation
      ></ix-badge>

      <ix-badge type="counter" label="8" variant="critical"></ix-badge>
      <ix-badge type="counter" label="8" variant="critical" outline></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="critical"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="critical"
        outline
        enable-animation
      ></ix-badge>

      <ix-badge type="counter" label="8" variant="warning"></ix-badge>
      <ix-badge type="counter" label="8" variant="warning" outline></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="warning"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="warning"
        outline
        enable-animation
      ></ix-badge>

      <ix-badge type="counter" label="8" variant="information"></ix-badge>
      <ix-badge type="counter" label="8" variant="information" outline></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="information"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="information"
        outline
        enable-animation
      ></ix-badge>

      <ix-badge type="counter" label="8" variant="neutral"></ix-badge>
      <ix-badge type="counter" label="8" variant="neutral" outline></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="neutral"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="neutral"
        outline
        enable-animation
      ></ix-badge>

      <ix-badge type="counter" label="8" variant="success"></ix-badge>
      <ix-badge type="counter" label="8" variant="success" outline></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="success"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="success"
        outline
        enable-animation
      ></ix-badge>

      <ix-badge
        type="counter"
        label="8"
        variant="custom"
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-inverse)"
      ></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="custom"
        outline
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-primary)"
      ></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="custom"
        enable-animation
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-inverse)"
      ></ix-badge>
      <ix-badge
        type="counter"
        label="8"
        variant="custom"
        outline
        enable-animation
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-primary)"
      ></ix-badge>
    </div>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

#### badge-counter.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```
## Label

### React Examples

#### badge-label.tsx
```tsx
import { iconInfo } from '@siemens/ix-icons/icons';
import './badge-label.scoped.css';

import { IxBadge } from '@siemens/ix-react';

const CUSTOM_BACKGROUND = 'var(--si-sys-color-data-categorical-9)';
const CUSTOM_COLOR = 'var(--si-sys-color-text-inverse)';
const CUSTOM_OUTLINE_COLOR = 'var(--si-sys-color-text-primary)';

export default () => {
  return (
    <div className="container">
      <IxBadge
        type="label"
        label="Accent"
        variant="accent"
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Accent"
        variant="accent"
        outline
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Accent"
        variant="accent"
        enableAnimation
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Accent"
        variant="accent"
        outline
        enableAnimation
        icon={iconInfo}
      ></IxBadge>

      <IxBadge
        type="label"
        label="Danger"
        variant="danger"
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Danger"
        variant="danger"
        outline
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Danger"
        variant="danger"
        enableAnimation
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Danger"
        variant="danger"
        outline
        enableAnimation
        icon={iconInfo}
      ></IxBadge>

      <IxBadge
        type="label"
        label="Critical"
        variant="critical"
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Critical"
        variant="critical"
        outline
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Critical"
        variant="critical"
        enableAnimation
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Critical"
        variant="critical"
        outline
        enableAnimation
        icon={iconInfo}
      ></IxBadge>

      <IxBadge
        type="label"
        label="Warning"
        variant="warning"
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Warning"
        variant="warning"
        outline
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Warning"
        variant="warning"
        enableAnimation
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Warning"
        variant="warning"
        outline
        enableAnimation
        icon={iconInfo}
      ></IxBadge>

      <IxBadge
        type="label"
        label="Information"
        variant="information"
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Information"
        variant="information"
        outline
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Information"
        variant="information"
        enableAnimation
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Information"
        variant="information"
        outline
        enableAnimation
        icon={iconInfo}
      ></IxBadge>

      <IxBadge
        type="label"
        label="Neutral"
        variant="neutral"
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Neutral"
        variant="neutral"
        outline
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Neutral"
        variant="neutral"
        enableAnimation
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Neutral"
        variant="neutral"
        outline
        enableAnimation
        icon={iconInfo}
      ></IxBadge>

      <IxBadge
        type="label"
        label="Success"
        variant="success"
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Success"
        variant="success"
        outline
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Success"
        variant="success"
        enableAnimation
        icon={iconInfo}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Success"
        variant="success"
        outline
        enableAnimation
        icon={iconInfo}
      ></IxBadge>

      <IxBadge
        type="label"
        label="Custom"
        variant="custom"
        icon={iconInfo}
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_COLOR}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Custom"
        variant="custom"
        outline
        icon={iconInfo}
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_OUTLINE_COLOR}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Custom"
        variant="custom"
        enableAnimation
        icon={iconInfo}
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_COLOR}
      ></IxBadge>
      <IxBadge
        type="label"
        label="Custom"
        variant="custom"
        outline
        enableAnimation
        icon={iconInfo}
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_OUTLINE_COLOR}
      ></IxBadge>
    </div>
  );
};
```

#### badge-label.scoped.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Angular Examples

#### badge-label.ts
```ts
import { Component } from '@angular/core';
import { addIcons } from '@siemens/ix-icons';
import { iconInfo } from '@siemens/ix-icons/icons';

addIcons({ iconInfo });

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './badge-label.html',
  styleUrls: ['./badge-label.css'],
})
export default class BadgeLabel {}
```

#### badge-label.html
```html
<div class="container">
  <ix-badge
    type="label"
    label="Accent"
    variant="accent"
    icon="info"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Accent"
    variant="accent"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Accent"
    variant="accent"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Accent"
    variant="accent"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge type="label" label="Danger" variant="danger" icon="info"></ix-badge>
  <ix-badge
    type="label"
    label="Danger"
    variant="danger"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Danger"
    variant="danger"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Danger"
    variant="danger"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Critical"
    variant="critical"
    icon="info"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Critical"
    variant="critical"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Critical"
    variant="critical"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Critical"
    variant="critical"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Warning"
    variant="warning"
    icon="info"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Warning"
    variant="warning"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Warning"
    variant="warning"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Warning"
    variant="warning"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge type="label" label="Information" variant="information" icon="info"></ix-badge>
  <ix-badge
    type="label"
    label="Information"
    variant="information"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Information"
    variant="information"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Information"
    variant="information"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Neutral"
    variant="neutral"
    icon="info"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Neutral"
    variant="neutral"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Neutral"
    variant="neutral"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Neutral"
    variant="neutral"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Success"
    variant="success"
    icon="info"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Success"
    variant="success"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Success"
    variant="success"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Success"
    variant="success"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Custom"
    variant="custom"
    icon="info"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Custom"
    variant="custom"
    icon="info"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Custom"
    variant="custom"
    icon="info"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Custom"
    variant="custom"
    icon="info"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
    outline
    enableAnimation
  ></ix-badge>
</div>
```

#### badge-label.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Angular Standalone Examples

#### badge-label.ts
```ts
import { Component } from '@angular/core';
import { IxBadge } from '@siemens/ix-angular/standalone';
import { addIcons } from '@siemens/ix-icons';
import { iconInfo } from '@siemens/ix-icons/icons';

@Component({
  selector: 'app-example',
  imports: [IxBadge],
  templateUrl: './badge-label.html',
  styleUrls: ['./badge-label.css'],
})
export default class BadgeLabel {
  constructor() {
    addIcons({ iconInfo });
  }
}
```

#### badge-label.html
```html
<div class="container">
  <ix-badge
    type="label"
    label="Accent"
    variant="accent"
    icon="info"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Accent"
    variant="accent"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Accent"
    variant="accent"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Accent"
    variant="accent"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge type="label" label="Danger" variant="danger" icon="info"></ix-badge>
  <ix-badge
    type="label"
    label="Danger"
    variant="danger"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Danger"
    variant="danger"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Danger"
    variant="danger"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Critical"
    variant="critical"
    icon="info"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Critical"
    variant="critical"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Critical"
    variant="critical"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Critical"
    variant="critical"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Warning"
    variant="warning"
    icon="info"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Warning"
    variant="warning"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Warning"
    variant="warning"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Warning"
    variant="warning"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge type="label" label="Information" variant="information" icon="info"></ix-badge>
  <ix-badge
    type="label"
    label="Information"
    variant="information"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Information"
    variant="information"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Information"
    variant="information"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Neutral"
    variant="neutral"
    icon="info"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Neutral"
    variant="neutral"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Neutral"
    variant="neutral"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Neutral"
    variant="neutral"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Success"
    variant="success"
    icon="info"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Success"
    variant="success"
    icon="info"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Success"
    variant="success"
    icon="info"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Success"
    variant="success"
    icon="info"
    outline
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Custom"
    variant="custom"
    icon="info"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
  ></ix-badge>
  <ix-badge
    type="label"
    label="Custom"
    variant="custom"
    icon="info"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
    outline
  ></ix-badge>
  <ix-badge
    type="label"
    label="Custom"
    variant="custom"
    icon="info"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
    enableAnimation
  ></ix-badge>
  <ix-badge
    type="label"
    label="Custom"
    variant="custom"
    icon="info"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
    outline
    enableAnimation
  ></ix-badge>
</div>
```

#### badge-label.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Vue Examples

#### badge-label.vue
```vue
<script setup lang="ts">
import { iconInfo } from '@siemens/ix-icons/icons';
import { IxBadge } from '@siemens/ix-vue';
</script>

<style scoped src="./badge-label.css"></style>

<template>
  <div class="container">
    <IxBadge
      type="label"
      label="Accent"
      variant="accent"
      :icon="iconInfo"
    ></IxBadge>
    <IxBadge
      type="label"
      label="Accent"
      variant="accent"
      :icon="iconInfo"
      outline
    ></IxBadge>
    <IxBadge
      type="label"
      label="Accent"
      variant="accent"
      :icon="iconInfo"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Accent"
      variant="accent"
      :icon="iconInfo"
      outline
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Danger"
      variant="danger"
      :icon="iconInfo"
    ></IxBadge>
    <IxBadge
      type="label"
      label="Danger"
      variant="danger"
      :icon="iconInfo"
      outline
    ></IxBadge>
    <IxBadge
      type="label"
      label="Danger"
      variant="danger"
      :icon="iconInfo"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Danger"
      variant="danger"
      :icon="iconInfo"
      outline
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Critical"
      variant="critical"
      :icon="iconInfo"
    ></IxBadge>
    <IxBadge
      type="label"
      label="Critical"
      variant="critical"
      :icon="iconInfo"
      outline
    ></IxBadge>
    <IxBadge
      type="label"
      label="Critical"
      variant="critical"
      :icon="iconInfo"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Critical"
      variant="critical"
      :icon="iconInfo"
      outline
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Warning"
      variant="warning"
      :icon="iconInfo"
    ></IxBadge>
    <IxBadge
      type="label"
      label="Warning"
      variant="warning"
      :icon="iconInfo"
      outline
    ></IxBadge>
    <IxBadge
      type="label"
      label="Warning"
      variant="warning"
      :icon="iconInfo"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Warning"
      variant="warning"
      :icon="iconInfo"
      outline
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Information"
      variant="information"
      :icon="iconInfo"
    ></IxBadge>
    <IxBadge
      type="label"
      label="Information"
      variant="information"
      :icon="iconInfo"
      outline
    ></IxBadge>
    <IxBadge
      type="label"
      label="Information"
      variant="information"
      :icon="iconInfo"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Information"
      variant="information"
      :icon="iconInfo"
      outline
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Neutral"
      variant="neutral"
      :icon="iconInfo"
    ></IxBadge>
    <IxBadge
      type="label"
      label="Neutral"
      variant="neutral"
      :icon="iconInfo"
      outline
    ></IxBadge>
    <IxBadge
      type="label"
      label="Neutral"
      variant="neutral"
      :icon="iconInfo"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Neutral"
      variant="neutral"
      :icon="iconInfo"
      outline
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Success"
      variant="success"
      :icon="iconInfo"
    ></IxBadge>
    <IxBadge
      type="label"
      label="Success"
      variant="success"
      :icon="iconInfo"
      outline
    ></IxBadge>
    <IxBadge
      type="label"
      label="Success"
      variant="success"
      :icon="iconInfo"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Success"
      variant="success"
      :icon="iconInfo"
      outline
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Custom"
      variant="custom"
      :icon="iconInfo"
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-inverse)"
    ></IxBadge>
    <IxBadge
      type="label"
      label="Custom"
      variant="custom"
      :icon="iconInfo"
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-primary)"
      outline
    ></IxBadge>
    <IxBadge
      type="label"
      label="Custom"
      variant="custom"
      :icon="iconInfo"
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-inverse)"
      enable-animation
    ></IxBadge>
    <IxBadge
      type="label"
      label="Custom"
      variant="custom"
      :icon="iconInfo"
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-primary)"
      outline
      enable-animation
    ></IxBadge>
  </div>
</template>
```

#### badge-label.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### HTML Examples

#### badge-label.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Badge label</title>
    <link rel="stylesheet" href="./badge-label.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import { iconInfo } from '@siemens/ix-icons/icons';
      addIcons({ iconInfo });
    </script>
  </head>
  <body>
    <div class="container">
      <ix-badge
        type="label"
        label="Accent"
        variant="accent"
        icon="info"
      ></ix-badge>
      <ix-badge
        type="label"
        label="Accent"
        variant="accent"
        icon="info"
        outline
      ></ix-badge>
      <ix-badge
        type="label"
        label="Accent"
        variant="accent"
        icon="info"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Accent"
        variant="accent"
        icon="info"
        outline
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Danger"
        variant="danger"
        icon="info"
      ></ix-badge>
      <ix-badge
        type="label"
        label="Danger"
        variant="danger"
        icon="info"
        outline
      ></ix-badge>
      <ix-badge
        type="label"
        label="Danger"
        variant="danger"
        icon="info"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Danger"
        variant="danger"
        icon="info"
        outline
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Critical"
        variant="critical"
        icon="info"
      ></ix-badge>
      <ix-badge
        type="label"
        label="Critical"
        variant="critical"
        icon="info"
        outline
      ></ix-badge>
      <ix-badge
        type="label"
        label="Critical"
        variant="critical"
        icon="info"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Critical"
        variant="critical"
        icon="info"
        outline
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Warning"
        variant="warning"
        icon="info"
      ></ix-badge>
      <ix-badge
        type="label"
        label="Warning"
        variant="warning"
        icon="info"
        outline
      ></ix-badge>
      <ix-badge
        type="label"
        label="Warning"
        variant="warning"
        icon="info"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Warning"
        variant="warning"
        icon="info"
        outline
        enable-animation
      ></ix-badge>
      <ix-badge type="label" label="Information" variant="information" icon="info"></ix-badge>
      <ix-badge
        type="label"
        label="Information"
        variant="information"
        icon="info"
        outline
      ></ix-badge>
      <ix-badge
        type="label"
        label="Information"
        variant="information"
        icon="info"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Information"
        variant="information"
        icon="info"
        outline
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Neutral"
        variant="neutral"
        icon="info"
      ></ix-badge>
      <ix-badge
        type="label"
        label="Neutral"
        variant="neutral"
        icon="info"
        outline
      ></ix-badge>
      <ix-badge
        type="label"
        label="Neutral"
        variant="neutral"
        icon="info"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Neutral"
        variant="neutral"
        icon="info"
        outline
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Success"
        variant="success"
        icon="info"
      ></ix-badge>
      <ix-badge
        type="label"
        label="Success"
        variant="success"
        icon="info"
        outline
      ></ix-badge>
      <ix-badge
        type="label"
        label="Success"
        variant="success"
        icon="info"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Success"
        variant="success"
        icon="info"
        outline
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Custom"
        variant="custom"
        icon="info"
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-inverse)"
      ></ix-badge>
      <ix-badge
        type="label"
        label="Custom"
        variant="custom"
        icon="info"
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-primary)"
        outline
      ></ix-badge>
      <ix-badge
        type="label"
        label="Custom"
        variant="custom"
        icon="info"
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-inverse)"
        enable-animation
      ></ix-badge>
      <ix-badge
        type="label"
        label="Custom"
        variant="custom"
        icon="info"
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-primary)"
        outline
        enable-animation
      ></ix-badge>
    </div>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

#### badge-label.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

## Dot

### React Examples

#### badge-dot.tsx
```tsx
import './badge-dot.scoped.css';

import { IxBadge } from '@siemens/ix-react';

const CUSTOM_BACKGROUND = 'var(--si-sys-color-data-categorical-9)';
const CUSTOM_COLOR = 'var(--si-sys-color-text-inverse)';
const CUSTOM_OUTLINE_COLOR = 'var(--si-sys-color-text-primary)';

export default () => {
  return (
    <div className="container">
      <IxBadge
        type="dot"
        variant="accent"
        role="img"
        aria-label="Accent"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="accent"
        outline
        role="img"
        aria-label="Accent outline"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="accent"
        enableAnimation
        role="img"
        aria-label="Accent pulse"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="accent"
        outline
        enableAnimation
        role="img"
        aria-label="Accent pulse outline"
      ></IxBadge>

      <IxBadge
        type="dot"
        variant="danger"
        role="img"
        aria-label="Danger"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="danger"
        outline
        role="img"
        aria-label="Danger outline"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="danger"
        enableAnimation
        role="img"
        aria-label="Danger pulse"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="danger"
        outline
        enableAnimation
        role="img"
        aria-label="Danger pulse outline"
      ></IxBadge>

      <IxBadge
        type="dot"
        variant="critical"
        role="img"
        aria-label="Critical"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="critical"
        outline
        role="img"
        aria-label="Critical outline"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="critical"
        enableAnimation
        role="img"
        aria-label="Critical pulse"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="critical"
        outline
        enableAnimation
        role="img"
        aria-label="Critical pulse outline"
      ></IxBadge>

      <IxBadge
        type="dot"
        variant="warning"
        role="img"
        aria-label="Warning"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="warning"
        outline
        role="img"
        aria-label="Warning outline"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="warning"
        enableAnimation
        role="img"
        aria-label="Warning pulse"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="warning"
        outline
        enableAnimation
        role="img"
        aria-label="Warning pulse outline"
      ></IxBadge>

      <IxBadge type="dot" variant="information" role="img" aria-label="Information"></IxBadge>
      <IxBadge
        type="dot"
        variant="information"
        outline
        role="img"
        aria-label="Information outline"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="information"
        enableAnimation
        role="img"
        aria-label="Information pulse"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="information"
        outline
        enableAnimation
        role="img"
        aria-label="Information pulse outline"
      ></IxBadge>

      <IxBadge
        type="dot"
        variant="neutral"
        role="img"
        aria-label="Neutral"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="neutral"
        outline
        role="img"
        aria-label="Neutral outline"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="neutral"
        enableAnimation
        role="img"
        aria-label="Neutral pulse"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="neutral"
        outline
        enableAnimation
        role="img"
        aria-label="Neutral pulse outline"
      ></IxBadge>

      <IxBadge
        type="dot"
        variant="success"
        role="img"
        aria-label="Success"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="success"
        outline
        role="img"
        aria-label="Success outline"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="success"
        enableAnimation
        role="img"
        aria-label="Success pulse"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="success"
        outline
        enableAnimation
        role="img"
        aria-label="Success pulse outline"
      ></IxBadge>

      <IxBadge
        type="dot"
        variant="custom"
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_COLOR}
        role="img"
        aria-label="Custom"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="custom"
        outline
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_OUTLINE_COLOR}
        role="img"
        aria-label="Custom outline"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="custom"
        enableAnimation
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_COLOR}
        role="img"
        aria-label="Custom pulse"
      ></IxBadge>
      <IxBadge
        type="dot"
        variant="custom"
        outline
        enableAnimation
        background={CUSTOM_BACKGROUND}
        badgeColor={CUSTOM_OUTLINE_COLOR}
        role="img"
        aria-label="Custom pulse outline"
      ></IxBadge>
    </div>
  );
};
```

#### badge-dot.scoped.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Angular Examples

#### badge-dot.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './badge-dot.html',
  styleUrls: ['./badge-dot.css'],
})
export default class BadgeDot {}
```

#### badge-dot.html
```html
<div class="container">
  <ix-badge
    type="dot"
    variant="accent"
    role="img"
    aria-label="Accent"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="accent"
    outline
    role="img"
    aria-label="Accent outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="accent"
    enableAnimation
    role="img"
    aria-label="Accent pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="accent"
    outline
    enableAnimation
    role="img"
    aria-label="Accent pulse outline"
  ></ix-badge>

  <ix-badge type="dot" variant="danger" role="img" aria-label="Danger"></ix-badge>
  <ix-badge
    type="dot"
    variant="danger"
    outline
    role="img"
    aria-label="Danger outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="danger"
    enableAnimation
    role="img"
    aria-label="Danger pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="danger"
    outline
    enableAnimation
    role="img"
    aria-label="Danger pulse outline"
  ></ix-badge>

  <ix-badge
    type="dot"
    variant="critical"
    role="img"
    aria-label="Critical"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="critical"
    outline
    role="img"
    aria-label="Critical outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="critical"
    enableAnimation
    role="img"
    aria-label="Critical pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="critical"
    outline
    enableAnimation
    role="img"
    aria-label="Critical pulse outline"
  ></ix-badge>

  <ix-badge
    type="dot"
    variant="warning"
    role="img"
    aria-label="Warning"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="warning"
    outline
    role="img"
    aria-label="Warning outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="warning"
    enableAnimation
    role="img"
    aria-label="Warning pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="warning"
    outline
    enableAnimation
    role="img"
    aria-label="Warning pulse outline"
  ></ix-badge>

  <ix-badge type="dot" variant="information" role="img" aria-label="Information"></ix-badge>
  <ix-badge
    type="dot"
    variant="information"
    outline
    role="img"
    aria-label="Information outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="information"
    enableAnimation
    role="img"
    aria-label="Information pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="information"
    outline
    enableAnimation
    role="img"
    aria-label="Information pulse outline"
  ></ix-badge>

  <ix-badge
    type="dot"
    variant="neutral"
    role="img"
    aria-label="Neutral"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="neutral"
    outline
    role="img"
    aria-label="Neutral outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="neutral"
    enableAnimation
    role="img"
    aria-label="Neutral pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="neutral"
    outline
    enableAnimation
    role="img"
    aria-label="Neutral pulse outline"
  ></ix-badge>

  <ix-badge
    type="dot"
    variant="success"
    role="img"
    aria-label="Success"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="success"
    outline
    role="img"
    aria-label="Success outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="success"
    enableAnimation
    role="img"
    aria-label="Success pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="success"
    outline
    enableAnimation
    role="img"
    aria-label="Success pulse outline"
  ></ix-badge>

  <ix-badge
    type="dot"
    variant="custom"
    role="img"
    aria-label="Custom"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="custom"
    outline
    role="img"
    aria-label="Custom outline"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="custom"
    enableAnimation
    role="img"
    aria-label="Custom pulse"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="custom"
    outline
    enableAnimation
    role="img"
    aria-label="Custom pulse outline"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
  ></ix-badge>
</div>
```

#### badge-dot.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Angular Standalone Examples

#### badge-dot.ts
```ts
import { Component } from '@angular/core';
import { IxBadge } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxBadge],
  templateUrl: './badge-dot.html',
  styleUrls: ['./badge-dot.css'],
})
export default class BadgeDot {}
```

#### badge-dot.html
```html
<div class="container">
  <ix-badge
    type="dot"
    variant="accent"
    role="img"
    aria-label="Accent"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="accent"
    outline
    role="img"
    aria-label="Accent outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="accent"
    enableAnimation
    role="img"
    aria-label="Accent pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="accent"
    outline
    enableAnimation
    role="img"
    aria-label="Accent pulse outline"
  ></ix-badge>

  <ix-badge type="dot" variant="danger" role="img" aria-label="Danger"></ix-badge>
  <ix-badge
    type="dot"
    variant="danger"
    outline
    role="img"
    aria-label="Danger outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="danger"
    enableAnimation
    role="img"
    aria-label="Danger pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="danger"
    outline
    enableAnimation
    role="img"
    aria-label="Danger pulse outline"
  ></ix-badge>

  <ix-badge
    type="dot"
    variant="critical"
    role="img"
    aria-label="Critical"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="critical"
    outline
    role="img"
    aria-label="Critical outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="critical"
    enableAnimation
    role="img"
    aria-label="Critical pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="critical"
    outline
    enableAnimation
    role="img"
    aria-label="Critical pulse outline"
  ></ix-badge>

  <ix-badge
    type="dot"
    variant="warning"
    role="img"
    aria-label="Warning"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="warning"
    outline
    role="img"
    aria-label="Warning outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="warning"
    enableAnimation
    role="img"
    aria-label="Warning pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="warning"
    outline
    enableAnimation
    role="img"
    aria-label="Warning pulse outline"
  ></ix-badge>

  <ix-badge type="dot" variant="information" role="img" aria-label="Information"></ix-badge>
  <ix-badge
    type="dot"
    variant="information"
    outline
    role="img"
    aria-label="Information outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="information"
    enableAnimation
    role="img"
    aria-label="Information pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="information"
    outline
    enableAnimation
    role="img"
    aria-label="Information pulse outline"
  ></ix-badge>

  <ix-badge
    type="dot"
    variant="neutral"
    role="img"
    aria-label="Neutral"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="neutral"
    outline
    role="img"
    aria-label="Neutral outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="neutral"
    enableAnimation
    role="img"
    aria-label="Neutral pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="neutral"
    outline
    enableAnimation
    role="img"
    aria-label="Neutral pulse outline"
  ></ix-badge>

  <ix-badge
    type="dot"
    variant="success"
    role="img"
    aria-label="Success"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="success"
    outline
    role="img"
    aria-label="Success outline"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="success"
    enableAnimation
    role="img"
    aria-label="Success pulse"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="success"
    outline
    enableAnimation
    role="img"
    aria-label="Success pulse outline"
  ></ix-badge>

  <ix-badge
    type="dot"
    variant="custom"
    role="img"
    aria-label="Custom"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="custom"
    outline
    role="img"
    aria-label="Custom outline"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="custom"
    enableAnimation
    role="img"
    aria-label="Custom pulse"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-inverse)"
  ></ix-badge>
  <ix-badge
    type="dot"
    variant="custom"
    outline
    enableAnimation
    role="img"
    aria-label="Custom pulse outline"
    background="var(--si-sys-color-data-categorical-9)"
    badgeColor="var(--si-sys-color-text-primary)"
  ></ix-badge>
</div>
```

#### badge-dot.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Vue Examples

#### badge-dot.vue
```vue
<script setup lang="ts">
import { IxBadge } from '@siemens/ix-vue';
</script>

<style scoped src="./badge-dot.css"></style>

<template>
  <div class="container">
    <IxBadge
      type="dot"
      variant="accent"
      role="img"
      aria-label="Accent"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="accent"
      outline
      role="img"
      aria-label="Accent outline"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="accent"
      enable-animation
      role="img"
      aria-label="Accent pulse"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="accent"
      outline
      enable-animation
      role="img"
      aria-label="Accent pulse outline"
    ></IxBadge>

    <IxBadge type="dot" variant="danger" role="img" aria-label="Danger"></IxBadge>
    <IxBadge
      type="dot"
      variant="danger"
      outline
      role="img"
      aria-label="Danger outline"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="danger"
      enable-animation
      role="img"
      aria-label="Danger pulse"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="danger"
      outline
      enable-animation
      role="img"
      aria-label="Danger pulse outline"
    ></IxBadge>

    <IxBadge
      type="dot"
      variant="critical"
      role="img"
      aria-label="Critical"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="critical"
      outline
      role="img"
      aria-label="Critical outline"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="critical"
      enable-animation
      role="img"
      aria-label="Critical pulse"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="critical"
      outline
      enable-animation
      role="img"
      aria-label="Critical pulse outline"
    ></IxBadge>

    <IxBadge
      type="dot"
      variant="warning"
      role="img"
      aria-label="Warning"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="warning"
      outline
      role="img"
      aria-label="Warning outline"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="warning"
      enable-animation
      role="img"
      aria-label="Warning pulse"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="warning"
      outline
      enable-animation
      role="img"
      aria-label="Warning pulse outline"
    ></IxBadge>

    <IxBadge type="dot" variant="information" role="img" aria-label="Information"></IxBadge>
    <IxBadge
      type="dot"
      variant="information"
      outline
      role="img"
      aria-label="Information outline"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="information"
      enable-animation
      role="img"
      aria-label="Information pulse"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="information"
      outline
      enable-animation
      role="img"
      aria-label="Information pulse outline"
    ></IxBadge>

    <IxBadge
      type="dot"
      variant="neutral"
      role="img"
      aria-label="Neutral"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="neutral"
      outline
      role="img"
      aria-label="Neutral outline"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="neutral"
      enable-animation
      role="img"
      aria-label="Neutral pulse"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="neutral"
      outline
      enable-animation
      role="img"
      aria-label="Neutral pulse outline"
    ></IxBadge>

    <IxBadge
      type="dot"
      variant="success"
      role="img"
      aria-label="Success"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="success"
      outline
      role="img"
      aria-label="Success outline"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="success"
      enable-animation
      role="img"
      aria-label="Success pulse"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="success"
      outline
      enable-animation
      role="img"
      aria-label="Success pulse outline"
    ></IxBadge>

    <IxBadge
      type="dot"
      variant="custom"
      role="img"
      aria-label="Custom"
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-inverse)"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="custom"
      outline
      role="img"
      aria-label="Custom outline"
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-primary)"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="custom"
      enable-animation
      role="img"
      aria-label="Custom pulse"
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-inverse)"
    ></IxBadge>
    <IxBadge
      type="dot"
      variant="custom"
      outline
      enable-animation
      role="img"
      aria-label="Custom pulse outline"
      background="var(--si-sys-color-data-categorical-9)"
      badge-color="var(--si-sys-color-text-primary)"
    ></IxBadge>
  </div>
</template>
```

#### badge-dot.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### HTML Examples

#### badge-dot.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Badge dot</title>
    <link rel="stylesheet" href="./badge-dot.css" />
  </head>
  <body>
    <div class="container">
      <ix-badge
        type="dot"
        variant="accent"
        role="img"
        aria-label="Accent"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="accent"
        outline
        role="img"
        aria-label="Accent outline"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="accent"
        enable-animation
        role="img"
        aria-label="Accent pulse"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="accent"
        outline
        enable-animation
        role="img"
        aria-label="Accent pulse outline"
      ></ix-badge>

      <ix-badge
        type="dot"
        variant="danger"
        role="img"
        aria-label="Danger"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="danger"
        outline
        role="img"
        aria-label="Danger outline"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="danger"
        enable-animation
        role="img"
        aria-label="Danger pulse"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="danger"
        outline
        enable-animation
        role="img"
        aria-label="Danger pulse outline"
      ></ix-badge>

      <ix-badge
        type="dot"
        variant="critical"
        role="img"
        aria-label="Critical"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="critical"
        outline
        role="img"
        aria-label="Critical outline"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="critical"
        enable-animation
        role="img"
        aria-label="Critical pulse"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="critical"
        outline
        enable-animation
        role="img"
        aria-label="Critical pulse outline"
      ></ix-badge>

      <ix-badge
        type="dot"
        variant="warning"
        role="img"
        aria-label="Warning"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="warning"
        outline
        role="img"
        aria-label="Warning outline"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="warning"
        enable-animation
        role="img"
        aria-label="Warning pulse"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="warning"
        outline
        enable-animation
        role="img"
        aria-label="Warning pulse outline"
      ></ix-badge>

      <ix-badge
        type="dot"
        variant="information"
        role="img"
        aria-label="Information"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="information"
        outline
        role="img"
        aria-label="Information outline"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="information"
        enable-animation
        role="img"
        aria-label="Information pulse"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="information"
        outline
        enable-animation
        role="img"
        aria-label="Information pulse outline"
      ></ix-badge>

      <ix-badge
        type="dot"
        variant="neutral"
        role="img"
        aria-label="Neutral"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="neutral"
        outline
        role="img"
        aria-label="Neutral outline"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="neutral"
        enable-animation
        role="img"
        aria-label="Neutral pulse"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="neutral"
        outline
        enable-animation
        role="img"
        aria-label="Neutral pulse outline"
      ></ix-badge>

      <ix-badge
        type="dot"
        variant="success"
        role="img"
        aria-label="Success"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="success"
        outline
        role="img"
        aria-label="Success outline"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="success"
        enable-animation
        role="img"
        aria-label="Success pulse"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="success"
        outline
        enable-animation
        role="img"
        aria-label="Success pulse outline"
      ></ix-badge>

      <ix-badge
        type="dot"
        variant="custom"
        role="img"
        aria-label="Custom"
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-inverse)"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="custom"
        outline
        role="img"
        aria-label="Custom outline"
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-primary)"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="custom"
        enable-animation
        role="img"
        aria-label="Custom pulse"
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-inverse)"
      ></ix-badge>
      <ix-badge
        type="dot"
        variant="custom"
        outline
        enable-animation
        role="img"
        aria-label="Custom pulse outline"
        background="var(--si-sys-color-data-categorical-9)"
        badge-color="var(--si-sys-color-text-primary)"
      ></ix-badge>
    </div>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

#### badge-dot.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

## Status icon

### React Examples

#### badge-status-icon.tsx
```tsx
import './badge-status-icon.scoped.css';

import { IxBadge } from '@siemens/ix-react';

export default () => {
  return (
    <div className="container">
      <IxBadge
        type="status-icon"
        variant="critical"
        role="img"
        aria-label="Critical"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="critical"
        outline
        role="img"
        aria-label="Critical outline"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="critical"
        enableAnimation
        role="img"
        aria-label="Critical pulse"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="critical"
        outline
        enableAnimation
        role="img"
        aria-label="Critical pulse outline"
      ></IxBadge>

      <IxBadge
        type="status-icon"
        variant="danger"
        role="img"
        aria-label="Danger"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="danger"
        outline
        role="img"
        aria-label="Danger outline"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="danger"
        enableAnimation
        role="img"
        aria-label="Danger pulse"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="danger"
        outline
        enableAnimation
        role="img"
        aria-label="Danger pulse outline"
      ></IxBadge>

      <IxBadge
        type="status-icon"
        variant="error"
        role="img"
        aria-label="Error"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="error"
        outline
        role="img"
        aria-label="Error outline"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="error"
        enableAnimation
        role="img"
        aria-label="Error pulse"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="error"
        outline
        enableAnimation
        role="img"
        aria-label="Error pulse outline"
      ></IxBadge>

      <IxBadge
        type="status-icon"
        variant="warning"
        role="img"
        aria-label="Warning"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="warning"
        outline
        role="img"
        aria-label="Warning outline"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="warning"
        enableAnimation
        role="img"
        aria-label="Warning pulse"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="warning"
        outline
        enableAnimation
        role="img"
        aria-label="Warning pulse outline"
      ></IxBadge>

      <IxBadge
        type="status-icon"
        variant="caution"
        role="img"
        aria-label="Caution"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="caution"
        outline
        role="img"
        aria-label="Caution outline"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="caution"
        enableAnimation
        role="img"
        aria-label="Caution pulse"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="caution"
        outline
        enableAnimation
        role="img"
        aria-label="Caution pulse outline"
      ></IxBadge>

      <IxBadge
        type="status-icon"
        variant="success"
        role="img"
        aria-label="Success"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="success"
        outline
        role="img"
        aria-label="Success outline"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="success"
        enableAnimation
        role="img"
        aria-label="Success pulse"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="success"
        outline
        enableAnimation
        role="img"
        aria-label="Success pulse outline"
      ></IxBadge>

      <IxBadge
        type="status-icon"
        variant="information"
        role="img"
        aria-label="Information"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="information"
        outline
        role="img"
        aria-label="Information outline"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="information"
        enableAnimation
        role="img"
        aria-label="Information pulse"
      ></IxBadge>
      <IxBadge
        type="status-icon"
        variant="information"
        outline
        enableAnimation
        role="img"
        aria-label="Information pulse outline"
      ></IxBadge>
    </div>
  );
};
```

#### badge-status-icon.scoped.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Angular Examples

#### badge-status-icon.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './badge-status-icon.html',
  styleUrls: ['./badge-status-icon.css'],
})
export default class BadgeStatusIcon {}
```

#### badge-status-icon.html
```html
<div class="container">
  <ix-badge type="status-icon" variant="critical" role="img" aria-label="Critical"></ix-badge>
  <ix-badge type="status-icon" variant="critical" outline role="img" aria-label="Critical outline"></ix-badge>
  <ix-badge type="status-icon" variant="critical" enableAnimation role="img" aria-label="Critical pulse"></ix-badge>
  <ix-badge type="status-icon" variant="critical" outline enableAnimation role="img" aria-label="Critical pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="danger" role="img" aria-label="Danger"></ix-badge>
  <ix-badge type="status-icon" variant="danger" outline role="img" aria-label="Danger outline"></ix-badge>
  <ix-badge type="status-icon" variant="danger" enableAnimation role="img" aria-label="Danger pulse"></ix-badge>
  <ix-badge type="status-icon" variant="danger" outline enableAnimation role="img" aria-label="Danger pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="error" role="img" aria-label="Error"></ix-badge>
  <ix-badge type="status-icon" variant="error" outline role="img" aria-label="Error outline"></ix-badge>
  <ix-badge type="status-icon" variant="error" enableAnimation role="img" aria-label="Error pulse"></ix-badge>
  <ix-badge type="status-icon" variant="error" outline enableAnimation role="img" aria-label="Error pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="warning" role="img" aria-label="Warning"></ix-badge>
  <ix-badge type="status-icon" variant="warning" outline role="img" aria-label="Warning outline"></ix-badge>
  <ix-badge type="status-icon" variant="warning" enableAnimation role="img" aria-label="Warning pulse"></ix-badge>
  <ix-badge type="status-icon" variant="warning" outline enableAnimation role="img" aria-label="Warning pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="caution" role="img" aria-label="Caution"></ix-badge>
  <ix-badge type="status-icon" variant="caution" outline role="img" aria-label="Caution outline"></ix-badge>
  <ix-badge type="status-icon" variant="caution" enableAnimation role="img" aria-label="Caution pulse"></ix-badge>
  <ix-badge type="status-icon" variant="caution" outline enableAnimation role="img" aria-label="Caution pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="success" role="img" aria-label="Success"></ix-badge>
  <ix-badge type="status-icon" variant="success" outline role="img" aria-label="Success outline"></ix-badge>
  <ix-badge type="status-icon" variant="success" enableAnimation role="img" aria-label="Success pulse"></ix-badge>
  <ix-badge type="status-icon" variant="success" outline enableAnimation role="img" aria-label="Success pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="information" role="img" aria-label="Information"></ix-badge>
  <ix-badge type="status-icon" variant="information" outline role="img" aria-label="Information outline"></ix-badge>
  <ix-badge type="status-icon" variant="information" enableAnimation role="img" aria-label="Information pulse"></ix-badge>
  <ix-badge type="status-icon" variant="information" outline enableAnimation role="img" aria-label="Information pulse outline"></ix-badge>

</div>
```

#### badge-status-icon.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Angular Standalone Examples

#### badge-status-icon.ts
```ts
import { Component } from '@angular/core';
import { IxBadge } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxBadge],
  templateUrl: './badge-status-icon.html',
  styleUrls: ['./badge-status-icon.css'],
})
export default class BadgeStatusIcon {}
```

#### badge-status-icon.html
```html
<div class="container">
  <ix-badge type="status-icon" variant="critical" role="img" aria-label="Critical"></ix-badge>
  <ix-badge type="status-icon" variant="critical" outline role="img" aria-label="Critical outline"></ix-badge>
  <ix-badge type="status-icon" variant="critical" enableAnimation role="img" aria-label="Critical pulse"></ix-badge>
  <ix-badge type="status-icon" variant="critical" outline enableAnimation role="img" aria-label="Critical pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="danger" role="img" aria-label="Danger"></ix-badge>
  <ix-badge type="status-icon" variant="danger" outline role="img" aria-label="Danger outline"></ix-badge>
  <ix-badge type="status-icon" variant="danger" enableAnimation role="img" aria-label="Danger pulse"></ix-badge>
  <ix-badge type="status-icon" variant="danger" outline enableAnimation role="img" aria-label="Danger pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="error" role="img" aria-label="Error"></ix-badge>
  <ix-badge type="status-icon" variant="error" outline role="img" aria-label="Error outline"></ix-badge>
  <ix-badge type="status-icon" variant="error" enableAnimation role="img" aria-label="Error pulse"></ix-badge>
  <ix-badge type="status-icon" variant="error" outline enableAnimation role="img" aria-label="Error pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="warning" role="img" aria-label="Warning"></ix-badge>
  <ix-badge type="status-icon" variant="warning" outline role="img" aria-label="Warning outline"></ix-badge>
  <ix-badge type="status-icon" variant="warning" enableAnimation role="img" aria-label="Warning pulse"></ix-badge>
  <ix-badge type="status-icon" variant="warning" outline enableAnimation role="img" aria-label="Warning pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="caution" role="img" aria-label="Caution"></ix-badge>
  <ix-badge type="status-icon" variant="caution" outline role="img" aria-label="Caution outline"></ix-badge>
  <ix-badge type="status-icon" variant="caution" enableAnimation role="img" aria-label="Caution pulse"></ix-badge>
  <ix-badge type="status-icon" variant="caution" outline enableAnimation role="img" aria-label="Caution pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="success" role="img" aria-label="Success"></ix-badge>
  <ix-badge type="status-icon" variant="success" outline role="img" aria-label="Success outline"></ix-badge>
  <ix-badge type="status-icon" variant="success" enableAnimation role="img" aria-label="Success pulse"></ix-badge>
  <ix-badge type="status-icon" variant="success" outline enableAnimation role="img" aria-label="Success pulse outline"></ix-badge>

  <ix-badge type="status-icon" variant="information" role="img" aria-label="Information"></ix-badge>
  <ix-badge type="status-icon" variant="information" outline role="img" aria-label="Information outline"></ix-badge>
  <ix-badge type="status-icon" variant="information" enableAnimation role="img" aria-label="Information pulse"></ix-badge>
  <ix-badge type="status-icon" variant="information" outline enableAnimation role="img" aria-label="Information pulse outline"></ix-badge>

</div>
```

#### badge-status-icon.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### Vue Examples

#### badge-status-icon.vue
```vue
<script setup lang="ts">
import { IxBadge } from '@siemens/ix-vue';
</script>

<style scoped src="./badge-status-icon.css"></style>

<template>
  <div class="container">
    <IxBadge type="status-icon" variant="critical" role="img" aria-label="Critical"></IxBadge>
    <IxBadge type="status-icon" variant="critical" outline role="img" aria-label="Critical outline"></IxBadge>
    <IxBadge type="status-icon" variant="critical" enable-animation role="img" aria-label="Critical pulse"></IxBadge>
    <IxBadge type="status-icon" variant="critical" outline enable-animation role="img" aria-label="Critical pulse outline"></IxBadge>

    <IxBadge type="status-icon" variant="danger" role="img" aria-label="Danger"></IxBadge>
    <IxBadge type="status-icon" variant="danger" outline role="img" aria-label="Danger outline"></IxBadge>
    <IxBadge type="status-icon" variant="danger" enable-animation role="img" aria-label="Danger pulse"></IxBadge>
    <IxBadge type="status-icon" variant="danger" outline enable-animation role="img" aria-label="Danger pulse outline"></IxBadge>

    <IxBadge type="status-icon" variant="error" role="img" aria-label="Error"></IxBadge>
    <IxBadge type="status-icon" variant="error" outline role="img" aria-label="Error outline"></IxBadge>
    <IxBadge type="status-icon" variant="error" enable-animation role="img" aria-label="Error pulse"></IxBadge>
    <IxBadge type="status-icon" variant="error" outline enable-animation role="img" aria-label="Error pulse outline"></IxBadge>

    <IxBadge type="status-icon" variant="warning" role="img" aria-label="Warning"></IxBadge>
    <IxBadge type="status-icon" variant="warning" outline role="img" aria-label="Warning outline"></IxBadge>
    <IxBadge type="status-icon" variant="warning" enable-animation role="img" aria-label="Warning pulse"></IxBadge>
    <IxBadge type="status-icon" variant="warning" outline enable-animation role="img" aria-label="Warning pulse outline"></IxBadge>

    <IxBadge type="status-icon" variant="caution" role="img" aria-label="Caution"></IxBadge>
    <IxBadge type="status-icon" variant="caution" outline role="img" aria-label="Caution outline"></IxBadge>
    <IxBadge type="status-icon" variant="caution" enable-animation role="img" aria-label="Caution pulse"></IxBadge>
    <IxBadge type="status-icon" variant="caution" outline enable-animation role="img" aria-label="Caution pulse outline"></IxBadge>

    <IxBadge type="status-icon" variant="success" role="img" aria-label="Success"></IxBadge>
    <IxBadge type="status-icon" variant="success" outline role="img" aria-label="Success outline"></IxBadge>
    <IxBadge type="status-icon" variant="success" enable-animation role="img" aria-label="Success pulse"></IxBadge>
    <IxBadge type="status-icon" variant="success" outline enable-animation role="img" aria-label="Success pulse outline"></IxBadge>

    <IxBadge type="status-icon" variant="information" role="img" aria-label="Information"></IxBadge>
    <IxBadge type="status-icon" variant="information" outline role="img" aria-label="Information outline"></IxBadge>
    <IxBadge type="status-icon" variant="information" enable-animation role="img" aria-label="Information pulse"></IxBadge>
    <IxBadge type="status-icon" variant="information" outline enable-animation role="img" aria-label="Information pulse outline"></IxBadge>

  </div>
</template>
```

#### badge-status-icon.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

### HTML Examples

#### badge-status-icon.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Badge status icon</title>
    <link rel="stylesheet" href="./badge-status-icon.css" />
  </head>
  <body>
    <div class="container">
      <ix-badge type="status-icon" variant="critical" role="img" aria-label="Critical"></ix-badge>
      <ix-badge type="status-icon" variant="critical" outline role="img" aria-label="Critical outline"></ix-badge>
      <ix-badge type="status-icon" variant="critical" enable-animation role="img" aria-label="Critical pulse"></ix-badge>
      <ix-badge type="status-icon" variant="critical" outline enable-animation role="img" aria-label="Critical pulse outline"></ix-badge>

      <ix-badge type="status-icon" variant="danger" role="img" aria-label="Danger"></ix-badge>
      <ix-badge type="status-icon" variant="danger" outline role="img" aria-label="Danger outline"></ix-badge>
      <ix-badge type="status-icon" variant="danger" enable-animation role="img" aria-label="Danger pulse"></ix-badge>
      <ix-badge type="status-icon" variant="danger" outline enable-animation role="img" aria-label="Danger pulse outline"></ix-badge>

      <ix-badge type="status-icon" variant="error" role="img" aria-label="Error"></ix-badge>
      <ix-badge type="status-icon" variant="error" outline role="img" aria-label="Error outline"></ix-badge>
      <ix-badge type="status-icon" variant="error" enable-animation role="img" aria-label="Error pulse"></ix-badge>
      <ix-badge type="status-icon" variant="error" outline enable-animation role="img" aria-label="Error pulse outline"></ix-badge>

      <ix-badge type="status-icon" variant="warning" role="img" aria-label="Warning"></ix-badge>
      <ix-badge type="status-icon" variant="warning" outline role="img" aria-label="Warning outline"></ix-badge>
      <ix-badge type="status-icon" variant="warning" enable-animation role="img" aria-label="Warning pulse"></ix-badge>
      <ix-badge type="status-icon" variant="warning" outline enable-animation role="img" aria-label="Warning pulse outline"></ix-badge>

      <ix-badge type="status-icon" variant="caution" role="img" aria-label="Caution"></ix-badge>
      <ix-badge type="status-icon" variant="caution" outline role="img" aria-label="Caution outline"></ix-badge>
      <ix-badge type="status-icon" variant="caution" enable-animation role="img" aria-label="Caution pulse"></ix-badge>
      <ix-badge type="status-icon" variant="caution" outline enable-animation role="img" aria-label="Caution pulse outline"></ix-badge>

      <ix-badge type="status-icon" variant="success" role="img" aria-label="Success"></ix-badge>
      <ix-badge type="status-icon" variant="success" outline role="img" aria-label="Success outline"></ix-badge>
      <ix-badge type="status-icon" variant="success" enable-animation role="img" aria-label="Success pulse"></ix-badge>
      <ix-badge type="status-icon" variant="success" outline enable-animation role="img" aria-label="Success pulse outline"></ix-badge>

      <ix-badge type="status-icon" variant="information" role="img" aria-label="Information"></ix-badge>
      <ix-badge type="status-icon" variant="information" outline role="img" aria-label="Information outline"></ix-badge>
      <ix-badge type="status-icon" variant="information" enable-animation role="img" aria-label="Information pulse"></ix-badge>
      <ix-badge type="status-icon" variant="information" outline enable-animation role="img" aria-label="Information pulse outline"></ix-badge>

    </div>
      <script type="module" src="./init.js"></script>
  </body>
</html>
```

#### badge-status-icon.css
```css
.container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 1.5rem;
  align-items: center;
  
  padding-top: 1rem;
}
```

## API for ix-badge

Figma main component ID: `138424:114072` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default | Notes |
| --- | --- | --- | --- | --- | --- |
| alignLeft | { "Left-align label content.\n\nOnly has an effect when **type** is `label`." } | align-left | boolean | false |  |
| ariaLabelIcon | { "Accessible name for the leading icon.\n\nWhen unset, the icon is decorative if **label** provides visible text.\n\nOnly has an effect when **type** is `label`." } | aria-label-icon | string \| undefined |  |  |
| background | { "Custom background or border color.\n\nOnly has an effect when **variant** is `custom`." } | background | string \| undefined |  |  |
| badgeColor | { "Custom text color.\n\nOnly has an effect when **variant** is `custom`." } | badge-color | string \| undefined |  |  |
| border | { "Add a high-contrast border on filled badges.\n\nIgnored when **outline** is `true` or **type** is `status-icon`." } | border | boolean | false |  |
| enableAnimation | { "Play the attention pulse animation.\n\nOverride duration with `--ix-badge--animation-duration` (default `2s`)." } | enable-animation | boolean | false |  |
| icon | { "Leading icon name.\n\nOnly has an effect when **type** is `label`." } | icon | string \| undefined |  |  |
| label | { "Visible text or count.\n\nRequired for `label` and `counter`. Omit for `dot` and `status-icon`.\n\nCounters accept integers only (decimals truncated); values above 99 render as `99+`." } | label | string \| undefined |  |  |
| offsetX | { "Extra horizontal offset in pixels.\n\nOnly has an effect when attached.\n\nAdded to the type default." } | offset-x | number | 0 |  |
| offsetY | { "Extra vertical offset in pixels.\n\nOnly has an effect when attached.\n\nAdded to the type default." } | offset-y | number | 0 |  |
| outline | { "Show the badge in outline style." } | outline | boolean | false |  |
| position | { "Position relative to the slotted anchor.\n\nOnly has an effect when attached." } | position | "bottom-after" \| "top-after" | 'top-after' |  |
| tooltipText | { "Display a tooltip when the badge is standalone.\n\nBy default, no tooltip is displayed.\n\nAdd the attribute to use the badge label (or host `aria-label`) as the tooltip, or pass a string for custom text.\n\nIgnored when the badge is attached to an anchor." } | tooltip-text | boolean \| string | false |  |
| type | { "Badge type (`counter`, `label`, `dot`, or `status-icon`)." } | type | "counter" \| "dot" \| "label" \| "status-icon" | 'counter' |  |
| variant | { "Color variant.\n\nFor `status-icon`, glyphs exist for `critical`, `danger`, `error`, `warning`,\n\n`caution`, `success`, and `information`; other values fall back to `information`.\n\nUse `error` only with `status-icon` (other types map it to `danger`)." } | variant | "accent" \| "caution" \| "critical" \| "custom" \| "danger" \| "error" \| "information" \| "neutral" \| "success" \| "warning" | 'accent' | Breaking change in v6.0.0: Status variant values renamed and default changed from primary to accent |

### Slot

| Name | Description |
| --- | --- |
| default | { "Anchor element to which the badge is attached. Leave empty to render the badge standalone." } |
| description | { "Screen-reader description associated with the attached anchor." } |
