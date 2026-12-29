# Popover - Code

> Code examples and API documentation for the ix-popover

# Popover - Code

## Basic

### React Examples

#### popover.tsx
```tsx
import {
  IxButton,
  IxPill,
  IxPopover,
  IxPopoverContent,
  IxPopoverFooter,
  IxPopoverHeader,
  IxPopoverImage,
} from '@siemens/ix-react';
import { iconInfo } from '@siemens/ix-icons/icons';
import { useRef } from 'react';

const POPOVER_IMAGE_SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='160'%3E%3Crect fill='%232a2a4a' width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' fill='%23e0e0e0' text-anchor='middle' dy='.3em' font-size='18'%3ERelease%20preview%3C/text%3E%3C/svg%3E";

export default function PopoverPreview() {
  const popoverRef = useRef<HTMLIxPopoverElement>(null);

  const onCancel = () => {
    popoverRef.current?.hidePopover();
  };

  return (
    <>
      <IxButton id="triggerId">Open</IxButton>
      <IxPopover
        ref={popoverRef}
        trigger="triggerId"
        placement="bottom"
        triggerMode="click"
        hasSpike
        closeOnClickOutside
        aria-label="Release highlights"
      >
        <IxPopoverHeader
          icon={iconInfo}
          iconColor="--si-sys-color-text-information"
          ariaLabelCloseIconButton="Close popover"
        >
          Release highlights
          <IxPill slot="additional-items" variant="information">
            New
          </IxPill>
        </IxPopoverHeader>
        <IxPopoverImage image={POPOVER_IMAGE_SRC} imageAlt="Release preview" />
        <IxPopoverContent>
          Check out the new dashboard and improved performance metrics.
        </IxPopoverContent>
        <IxPopoverFooter alignment="vertical">
          <span slot="start">v4.0.0</span>
          <IxButton variant="secondary" onClick={onCancel}>
            Cancel
          </IxButton>
          <IxButton>Save</IxButton>
        </IxPopoverFooter>
      </IxPopover>
    </>
  );
}
```

### Angular Examples

#### popover.ts
```ts
import { Component } from '@angular/core';
import { addIcons } from '@siemens/ix-icons';
import { iconInfo } from '@siemens/ix-icons/icons';

addIcons({ iconInfo });

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './popover.html',
})
export default class Popover {}
```

#### popover.html
```html
<ix-button id="triggerId">Open</ix-button>
<ix-popover
  #popover
  trigger="triggerId"
  placement="bottom"
  triggerMode="click"
  hasSpike
  closeOnClickOutside
  aria-label="Release highlights"
>
  <ix-popover-header
    icon="info"
    iconColor="--si-sys-color-text-information"
    aria-label-close-icon-button="Close popover"
  >
    Release highlights
    <ix-pill slot="additional-items" variant="information">New</ix-pill>
  </ix-popover-header>
  <ix-popover-image
    image="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='160'%3E%3Crect fill='%232a2a4a' width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' fill='%23e0e0e0' text-anchor='middle' dy='.3em' font-size='18'%3ERelease%20preview%3C/text%3E%3C/svg%3E"
    imageAlt="Release preview"
  ></ix-popover-image>
  <ix-popover-content>
    Check out the new dashboard and improved performance metrics.
  </ix-popover-content>
  <ix-popover-footer alignment="vertical">
    <span slot="start">v4.0.0</span>
    <ix-button variant="secondary" (click)="popover.hidePopover()"
      >Cancel</ix-button
    >
    <ix-button>Save</ix-button>
  </ix-popover-footer>
</ix-popover>
```

### Angular Standalone Examples

#### popover.ts
```ts
import { Component } from '@angular/core';
import { addIcons } from '@siemens/ix-icons';
import { iconInfo } from '@siemens/ix-icons/icons';
import {
  IxButton,
  IxPill,
  IxPopover,
  IxPopoverContent,
  IxPopoverFooter,
  IxPopoverHeader,
  IxPopoverImage,
} from '@siemens/ix-angular/standalone';

addIcons({ iconInfo });

const POPOVER_IMAGE_SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='160'%3E%3Crect fill='%232a2a4a' width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' fill='%23e0e0e0' text-anchor='middle' dy='.3em' font-size='18'%3ERelease%20preview%3C/text%3E%3C/svg%3E";

@Component({
  selector: 'app-example',
  imports: [
    IxButton,
    IxPill,
    IxPopover,
    IxPopoverHeader,
    IxPopoverImage,
    IxPopoverContent,
    IxPopoverFooter,
  ],
  templateUrl: './popover.html',
})
export default class Popover {
  readonly popoverImageSrc = POPOVER_IMAGE_SRC;
}
```

#### popover.html
```html
<ix-button id="triggerId">Open</ix-button>
<ix-popover
  #popover
  trigger="triggerId"
  placement="bottom"
  triggerMode="click"
  hasSpike
  closeOnClickOutside
  aria-label="Release highlights"
>
  <ix-popover-header
    icon="info"
    iconColor="--si-sys-color-text-information"
    aria-label-close-icon-button="Close popover"
  >
    Release highlights
    <ix-pill slot="additional-items" variant="information">New</ix-pill>
  </ix-popover-header>
  <ix-popover-image
    [image]="popoverImageSrc"
    imageAlt="Release preview"
  ></ix-popover-image>
  <ix-popover-content>
    Check out the new dashboard and improved performance metrics.
  </ix-popover-content>
  <ix-popover-footer alignment="vertical">
    <span slot="start">v4.0.0</span>
    <ix-button variant="secondary" (click)="popover.hidePopover()"
      >Cancel</ix-button
    >
    <ix-button>Save</ix-button>
  </ix-popover-footer>
</ix-popover>
```

### Vue Examples

#### popover.vue
```vue
<script setup lang="ts">
import { ref } from 'vue';
import { iconInfo } from '@siemens/ix-icons/icons';
import {
  IxButton,
  IxPill,
  IxPopover,
  IxPopoverContent,
  IxPopoverFooter,
  IxPopoverHeader,
  IxPopoverImage,
} from '@siemens/ix-vue';

const POPOVER_IMAGE_SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='160'%3E%3Crect fill='%232a2a4a' width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' fill='%23e0e0e0' text-anchor='middle' dy='.3em' font-size='18'%3ERelease%20preview%3C/text%3E%3C/svg%3E";

const popoverRef = ref<InstanceType<typeof IxPopover>>();

const onCancel = () => {
  popoverRef.value?.$el.hidePopover();
};
</script>

<template>
  <IxButton id="triggerId">Open</IxButton>
  <IxPopover
    ref="popoverRef"
    trigger="triggerId"
    placement="bottom"
    trigger-mode="click"
    has-spike
    close-on-click-outside
    aria-label="Release highlights"
  >
    <IxPopoverHeader
      :icon="iconInfo"
      icon-color="--si-sys-color-text-information"
      aria-label-close-icon-button="Close popover"
    >
      Release highlights
      <IxPill slot="additional-items" variant="information">New</IxPill>
    </IxPopoverHeader>
    <IxPopoverImage :image="POPOVER_IMAGE_SRC" image-alt="Release preview" />
    <IxPopoverContent>
      Check out the new dashboard and improved performance metrics.
    </IxPopoverContent>
    <IxPopoverFooter alignment="vertical">
      <span slot="start">v4.0.0</span>
      <IxButton variant="secondary" @click="onCancel">Cancel</IxButton>
      <IxButton>Save</IxButton>
    </IxPopoverFooter>
  </IxPopover>
</template>
```

### HTML Examples

#### popover.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Popover example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import { iconInfo } from '@siemens/ix-icons/icons';

      addIcons({ iconInfo });
    </script>
  </head>
  <body>
    <ix-button id="triggerId">Open</ix-button>
    <ix-popover
      id="popover"
      trigger="triggerId"
      placement="bottom"
      trigger-mode="click"
      has-spike
      close-on-click-outside
      aria-label="Release highlights"
    >
      <ix-popover-header
        icon="info"
        icon-color="--si-sys-color-text-information"
        aria-label-close-icon-button="Close popover"
      >
        Release highlights
        <ix-pill slot="additional-items" variant="information">New</ix-pill>
      </ix-popover-header>
      <ix-popover-image
        image="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='160'%3E%3Crect fill='%232a2a4a' width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' fill='%23e0e0e0' text-anchor='middle' dy='.3em' font-size='18'%3ERelease%20preview%3C/text%3E%3C/svg%3E"
        image-alt="Release preview"
      ></ix-popover-image>
      <ix-popover-content>
        Check out the new dashboard and improved performance metrics.
      </ix-popover-content>
      <ix-popover-footer alignment="vertical">
        <span slot="start">v4.0.0</span>
        <ix-button id="cancelBtn" variant="secondary">Cancel</ix-button>
        <ix-button>Save</ix-button>
      </ix-popover-footer>
    </ix-popover>
    <script type="module" src="./init.js"></script>
    <script type="module">
      await globalThis.ixInitPromise;
      document.getElementById('cancelBtn')?.addEventListener('click', () => {
        document.getElementById('popover')?.hidePopover();
      });
    </script>
  </body>
</html>
```

## API for ix-popover

Figma main component ID: `145668:12518` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| closeOnClickOutside | { "Dismiss when clicking outside the popover and trigger" } | close-on-click-outside | boolean | false |
| hasSpike | { "Show the spike pointing at the trigger" } | has-spike | boolean | false |
| placement | { "Preferred placement relative to trigger" } | placement | "bottom" \| "left" \| "right" \| "top" | 'bottom' |
| show | { "Show/hide state" } | show | boolean | false |
| trigger | { "Element that toggles the popover.\n\nString values are resolved as the trigger element `id`. Also accepts a DOM element reference.\n\nString values are inserted into an ID selector (`# `) without escaping. Use\n\napplication-controlled IDs starting with an ASCII letter or `_`, followed by ASCII letters,\n\ndigits, `-` or `_`. Do not derive IDs from untrusted input. For other IDs, pass the DOM\n\nelement reference instead.\n\nIf no element with the ID exists, the popover observes the document until it appears; make sure\n\nthe trigger element exists." } | trigger | HTMLElement \| Promise \| string \| undefined |  |
| triggerMode | { "Interaction that opens the popover" } | trigger-mode | "click" \| "hover" | 'click' |

### Methods

#### hidePopover

```ts
hidePopover(): Promise&lt;void&gt;;
```

{ "Close the popover programmatically" }

#### showPopover

```ts
showPopover(): Promise&lt;void&gt;;
```

{ "Open the popover programmatically" }

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| showChange | { "Fires before visibility changes. Cancel to prevent." } | showChange | boolean |
| showChanged | { "Fires after visibility has changed" } | showChanged | boolean |

### Slot

| Name | Description |
| --- | --- |
| default | { "Child sections in order: `ix-popover-header`, `ix-popover-image`, `ix-popover-content`, and `ix-popover-footer`." } |

## API for ix-popover-header

### Properties

| Name | Description | Attribute | Type | Default | Notes |
| --- | --- | --- | --- | --- | --- |
| ariaLabelCloseIconButton | { "ARIA label for the close icon button.\n\nWill be set as aria-label on the nested HTML button element." } | aria-label-close-icon-button | string \| undefined | 'Close' |  |
| hideClose | { "Hide the close (X) button" } | hide-close | boolean | false |  |
| icon | { "Icon name displayed before the title.\n\nThe icon is decorative; provide context in the default slot heading." } | icon | string \| undefined |  |  |
| iconColor | { "Icon color as a CSS custom property name, for example\n\n`--si-sys-color-text-primary`." } | icon-color | string \| undefined |  | Breaking change in v6.0.0: Requires the full CSS custom property name |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| closeClick | { "Fires when close button is clicked.\n\nCancel to prevent closing." } | closeClick | MouseEvent |

### Slot

| Name | Description |
| --- | --- |
| default | { "Popover title (rendered as heading text)." } |
| additional-items | { "Optional content beside the title (for example `ix-pill`)." } |

## API for ix-popover-content

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| noPadding | { "Remove default inner padding." } | no-padding | boolean | false |

### Slot

| Name | Description |
| --- | --- |
| default | { "Popover body content." } |

## API for ix-popover-footer

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| alignment | { "Button layout direction" } | alignment | "horizontal" \| "vertical" | 'horizontal' |

### Slot

| Name | Description |
| --- | --- |
| default | { "Footer actions (typically buttons), aligned to the end." } |
| start | { "Optional leading content (for example version text or step indicators)." } |

## API for ix-popover-image

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| image | { "Image source URL" } | image | string \| undefined |  |
| imageAlt | { "Alt text for the image.\n\nUse an empty string for decorative images; provide descriptive text for content images." } | image-alt | string | '' |
