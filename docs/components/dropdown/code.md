# Dropdown - Code

> Code examples and API documentation for the ix-dropdown, ix-dropdown-item

# Dropdown - Code

## Basic

### React Examples

#### dropdown.tsx
```tsx
import {
  IxButton,
  IxDivider,
  IxDropdown,
  IxDropdownHeader,
  IxDropdownItem,
} from '@siemens/ix-react';

export default () => {
  return (
    <>
      <IxButton id="triggerId">Open</IxButton>
      <IxDropdown trigger="triggerId">
        <IxDropdownHeader label="Category"></IxDropdownHeader>
        <IxDropdownItem label="Item 2"></IxDropdownItem>
        <IxDropdownItem label="Item 3"></IxDropdownItem>
        <IxDropdownItem label="Item 4"></IxDropdownItem>
        <IxDivider></IxDivider>
        <IxDropdownItem label="Item 5"></IxDropdownItem>
      </IxDropdown>
    </>
  );
};
```

### Angular Examples

#### dropdown.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-button #trigger>Open</ix-button>
    <ix-dropdown [ixDropdownTrigger]="trigger">
      <ix-dropdown-header label="Category"></ix-dropdown-header>
      <ix-dropdown-item label="Item 2"></ix-dropdown-item>
      <ix-dropdown-item label="Item 3"></ix-dropdown-item>
      <ix-dropdown-item label="Item 4"></ix-dropdown-item>
      <ix-divider></ix-divider>
      <ix-dropdown-item label="Item 5"></ix-dropdown-item>
    </ix-dropdown>
  `,
})
export default class Dropdown {}
```

### Angular Standalone Examples

#### dropdown.ts
```ts
import { Component } from '@angular/core';
import {
  IxButton,
  IxDropdown,
  IxDropdownHeader,
  IxDropdownItem,
  IxDivider,
  IxDropdownTriggerDirective,
} from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [
    IxButton,
    IxDropdown,
    IxDropdownHeader,
    IxDropdownItem,
    IxDivider,
    IxDropdownTriggerDirective,
  ],
  template: `
    <ix-button #trigger>Open</ix-button>
    <ix-dropdown [ixDropdownTrigger]="trigger">
      <ix-dropdown-header label="Category"></ix-dropdown-header>
      <ix-dropdown-item label="Item 2"></ix-dropdown-item>
      <ix-dropdown-item label="Item 3"></ix-dropdown-item>
      <ix-dropdown-item label="Item 4"></ix-dropdown-item>
      <ix-divider></ix-divider>
      <ix-dropdown-item label="Item 5"></ix-dropdown-item>
    </ix-dropdown>
  `,
})
export default class Dropdown {}
```

### Vue Examples

#### dropdown.vue
```vue
<script setup lang="ts">
import {
  IxButton,
  IxDivider,
  IxDropdown,
  IxDropdownHeader,
  IxDropdownItem,
} from '@siemens/ix-vue';
</script>

<template>
  <IxButton id="triggerId">Open</IxButton>
  <IxDropdown trigger="triggerId">
    <IxDropdownHeader label="Category"></IxDropdownHeader>
    <IxDropdownItem label="Item 2"></IxDropdownItem>
    <IxDropdownItem label="Item 3"></IxDropdownItem>
    <IxDropdownItem label="Item 4"></IxDropdownItem>
    <IxDivider></IxDivider>
    <IxDropdownItem label="Item 5"></IxDropdownItem>
  </IxDropdown>
</template>
```

### HTML Examples

#### dropdown.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dropdown example</title>
  </head>
  <body>
    <ix-button id="triggerId">Open</ix-button>
    <ix-dropdown trigger="triggerId">
      <ix-dropdown-header label="Category"></ix-dropdown-header>
      <ix-dropdown-item label="Item 2"></ix-dropdown-item>
      <ix-dropdown-item label="Item 3"></ix-dropdown-item>
      <ix-dropdown-item label="Item 4"></ix-dropdown-item>
      <ix-divider></ix-divider>
      <ix-dropdown-item label="Item 5"></ix-dropdown-item>
    </ix-dropdown>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Dropdown with icon

### React Examples

#### dropdown-icon.tsx
```tsx
import { iconBulb, iconDocument, iconStar } from '@siemens/ix-icons/icons';
import { IxButton, IxDropdown, IxDropdownItem } from '@siemens/ix-react';

export default () => {
  return (
    <>
      <IxButton id="triggerId">Open</IxButton>
      <IxDropdown trigger="triggerId">
        <IxDropdownItem label="Item 1" icon={iconStar}></IxDropdownItem>
        <IxDropdownItem label="Item 2" icon={iconDocument}></IxDropdownItem>
        <IxDropdownItem label="Item 3" icon={iconBulb}></IxDropdownItem>
      </IxDropdown>
    </>
  );
};
```

### Angular Examples

#### dropdown-icon.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-button id="iconTriggerId">Open</ix-button>
    <ix-dropdown trigger="iconTriggerId">
      <ix-dropdown-item label="Item 1" icon="star"></ix-dropdown-item>
      <ix-dropdown-item label="Item 2" icon="document"></ix-dropdown-item>
      <ix-dropdown-item label="Item 3" icon="bulb"></ix-dropdown-item>
    </ix-dropdown>
  `,
})
export default class DropdownIcon {}
```

### Angular Standalone Examples

#### dropdown-icon.ts
```ts
import { Component } from '@angular/core';
import {
  IxButton,
  IxDropdown,
  IxDropdownItem,
} from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxButton, IxDropdown, IxDropdownItem],
  template: `
    <ix-button id="iconTriggerId">Open</ix-button>
    <ix-dropdown trigger="iconTriggerId">
      <ix-dropdown-item label="Item 1" icon="star"></ix-dropdown-item>
      <ix-dropdown-item label="Item 2" icon="document"></ix-dropdown-item>
      <ix-dropdown-item label="Item 3" icon="bulb"></ix-dropdown-item>
    </ix-dropdown>
  `,
})
export default class DropdownIcon {}
```

### Vue Examples

#### dropdown-icon.vue
```vue
<script setup lang="ts">
import { iconBulb, iconDocument, iconStar } from '@siemens/ix-icons/icons';
import { IxButton, IxDropdown, IxDropdownItem } from '@siemens/ix-vue';
</script>

<template>
  <IxButton id="triggerId">Open</IxButton>
  <IxDropdown trigger="triggerId">
    <IxDropdownItem label="Item 1" :icon="iconStar"></IxDropdownItem>
    <IxDropdownItem label="Item 2" :icon="iconDocument"></IxDropdownItem>
    <IxDropdownItem label="Item 3" :icon="iconBulb"></IxDropdownItem>
  </IxDropdown>
</template>
```

### HTML Examples

#### dropdown-icon.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dropdown icon example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconStar,
        iconBulb,
        iconDocument,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconStar,
        iconBulb,
        iconDocument,
      });
    </script>
  </head>
  <body>
    <ix-button id="iconTriggerId">Open</ix-button>
    <ix-dropdown trigger="iconTriggerId">
      <ix-dropdown-item label="Item 1" icon="star"></ix-dropdown-item>
      <ix-dropdown-item label="Item 2" icon="document"></ix-dropdown-item>
      <ix-dropdown-item label="Item 3" icon="bulb"></ix-dropdown-item>
    </ix-dropdown>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Dropdown with quick actions menu

### React Examples

#### dropdown-quick-actions.tsx
```tsx
import {
  iconBulb,
  iconCut,
  iconDocument,
  iconStar,
  iconTrashcan,
} from '@siemens/ix-icons/icons';
import {
  IxButton,
  IxDivider,
  IxDropdown,
  IxDropdownItem,
  IxDropdownQuickActions,
  IxIconButton,
} from '@siemens/ix-react';

export default () => {
  return (
    <>
      <IxButton id="iconTriggerId">Open</IxButton>
      <IxDropdown trigger="iconTriggerId">
        <IxDropdownQuickActions>
          <IxIconButton variant="tertiary" icon={iconCut}></IxIconButton>
          <IxIconButton variant="tertiary" icon={iconBulb}></IxIconButton>
          <IxIconButton variant="tertiary" icon={iconTrashcan}></IxIconButton>
        </IxDropdownQuickActions>

        <IxDivider></IxDivider>

        <IxDropdownItem icon={iconStar} label="Item 1"></IxDropdownItem>
        <IxDropdownItem icon={iconDocument} label="Item 2"></IxDropdownItem>
        <IxDropdownItem icon={iconBulb} label="Item 3"></IxDropdownItem>
      </IxDropdown>
    </>
  );
};
```

### Angular Examples

#### dropdown-quick-actions.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './dropdown-quick-actions.html',
})
export default class DropdownQuickActions {}
```

#### dropdown-quick-actions.html
```html
<ix-button #trigger>Open</ix-button>
<ix-dropdown [ixDropdownTrigger]="trigger">
  <ix-dropdown-quick-actions>
    <ix-icon-button variant="tertiary" icon="cut"></ix-icon-button>
    <ix-icon-button variant="tertiary" icon="bulb"></ix-icon-button>
    <ix-icon-button variant="tertiary" icon="trashcan"></ix-icon-button>
  </ix-dropdown-quick-actions>

  <ix-divider></ix-divider>

  <ix-dropdown-item icon="star" label="Item 1"></ix-dropdown-item>
  <ix-dropdown-item icon="document" label="Item 2"></ix-dropdown-item>
  <ix-dropdown-item icon="bulb" label="Item 3"></ix-dropdown-item>
</ix-dropdown>
```

### Angular Standalone Examples

#### dropdown-quick-actions.ts
```ts
import { Component } from '@angular/core';
import {
  IxButton,
  IxDropdown,
  IxDropdownQuickActions,
  IxIconButton,
  IxDivider,
  IxDropdownItem,
  IxDropdownTriggerDirective,
} from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [
    IxButton,
    IxDropdown,
    IxDropdownQuickActions,
    IxIconButton,
    IxDivider,
    IxDropdownItem,
    IxDropdownTriggerDirective,
  ],
  templateUrl: './dropdown-quick-actions.html',
})
export default class DropdownQuickActions {}
```

#### dropdown-quick-actions.html
```html
<ix-button #trigger>Open</ix-button>
<ix-dropdown [ixDropdownTrigger]="trigger">
  <ix-dropdown-quick-actions>
    <ix-icon-button variant="tertiary" icon="cut"></ix-icon-button>
    <ix-icon-button variant="tertiary" icon="bulb"></ix-icon-button>
    <ix-icon-button variant="tertiary" icon="trashcan"></ix-icon-button>
  </ix-dropdown-quick-actions>

  <ix-divider></ix-divider>

  <ix-dropdown-item icon="star" label="Item 1"></ix-dropdown-item>
  <ix-dropdown-item icon="document" label="Item 2"></ix-dropdown-item>
  <ix-dropdown-item icon="bulb" label="Item 3"></ix-dropdown-item>
</ix-dropdown>
```

### Vue Examples

#### dropdown-quick-actions.vue
```vue
<script setup lang="ts">
import {
  iconBulb,
  iconCut,
  iconDocument,
  iconStar,
  iconTrashcan,
} from '@siemens/ix-icons/icons';
import {
  IxButton,
  IxDivider,
  IxDropdown,
  IxDropdownItem,
  IxDropdownQuickActions,
  IxIconButton,
} from '@siemens/ix-vue';
</script>

<template>
  <div>
    <IxButton id="iconTriggerId">Open</IxButton>
    <IxDropdown trigger="iconTriggerId">
      <IxDropdownQuickActions>
        <IxIconButton variant="tertiary" :icon="iconCut"></IxIconButton>
        <IxIconButton variant="tertiary" :icon="iconBulb"></IxIconButton>
        <IxIconButton variant="tertiary" :icon="iconTrashcan"></IxIconButton>
      </IxDropdownQuickActions>

      <IxDivider></IxDivider>

      <IxDropdownItem :icon="iconStar" label="Item 1"></IxDropdownItem>
      <IxDropdownItem :icon="iconDocument" label="Item 2"></IxDropdownItem>
      <IxDropdownItem :icon="iconBulb" label="Item 3"></IxDropdownItem>
    </IxDropdown>
  </div>
</template>
```

### HTML Examples

#### dropdown-quick-actions.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dropdown quick actions example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconCut,
        iconBulb,
        iconTrashcan,
        iconStar,
        iconDocument,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconCut,
        iconBulb,
        iconTrashcan,
        iconStar,
        iconDocument,
      });
    </script>
  </head>
  <body>
    <ix-button id="iconTriggerId">Open</ix-button>

    <ix-dropdown trigger="iconTriggerId">
      <ix-dropdown-quick-actions>
        <ix-icon-button variant="tertiary" icon="cut"></ix-icon-button>
        <ix-icon-button variant="tertiary" icon="bulb"></ix-icon-button>
        <ix-icon-button variant="tertiary" icon="trashcan"></ix-icon-button>
      </ix-dropdown-quick-actions>

      <ix-divider></ix-divider>

      <ix-dropdown-item icon="star" label="Item 1"></ix-dropdown-item>
      <ix-dropdown-item icon="document" label="Item 2"></ix-dropdown-item>
      <ix-dropdown-item icon="bulb" label="Item 3"></ix-dropdown-item>
    </ix-dropdown>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Dropdown with submenu

### React Examples

#### dropdown-submenu.tsx
```tsx
import { iconBulb, iconDocument, iconStar } from '@siemens/ix-icons/icons';
import { IxButton, IxDropdown, IxDropdownItem } from '@siemens/ix-react';

export default () => {
  return (
    <>
      <IxButton id="iconTriggerId">Open</IxButton>
      <IxDropdown trigger="iconTriggerId">
        <IxDropdownItem id="submenuTrigger" label="Submenu"></IxDropdownItem>
        <IxDropdownItem icon={iconStar} label="Item 1"></IxDropdownItem>
        <IxDropdownItem icon={iconDocument} label="Item 2"></IxDropdownItem>
        <IxDropdownItem icon={iconBulb} label="Item 3"></IxDropdownItem>
      </IxDropdown>
      <IxDropdown trigger="submenuTrigger" placement="right-start">
        <IxDropdownItem icon={iconStar} label="Item 1"></IxDropdownItem>
        <IxDropdownItem icon={iconDocument} label="Item 2"></IxDropdownItem>
      </IxDropdown>
    </>
  );
};
```

### Angular Examples

#### dropdown-submenu.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-button #trigger>Open</ix-button>
    <ix-dropdown [ixDropdownTrigger]="trigger">
      <ix-dropdown-item #submenu label="Submenu"></ix-dropdown-item>
      <ix-dropdown-item icon="star" label="Item 1"></ix-dropdown-item>
      <ix-dropdown-item icon="document" label="Item 2"></ix-dropdown-item>
      <ix-dropdown-item icon="bulb" label="Item 3"></ix-dropdown-item>
    </ix-dropdown>
    <ix-dropdown [ixDropdownTrigger]="submenu" placement="right-start">
      <ix-dropdown-item icon="star" label="Item 1"></ix-dropdown-item>
      <ix-dropdown-item icon="document" label="Item 2"></ix-dropdown-item>
    </ix-dropdown>
  `,
})
export default class DropdownSubmenu {}
```

### Angular Standalone Examples

#### dropdown-submenu.ts
```ts
import { Component } from '@angular/core';
import {
  IxButton,
  IxDropdown,
  IxDropdownItem,
  IxDropdownTriggerDirective,
} from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxButton, IxDropdown, IxDropdownItem, IxDropdownTriggerDirective],
  template: `
    <ix-button #trigger>Open</ix-button>
    <ix-dropdown [ixDropdownTrigger]="trigger">
      <ix-dropdown-item #submenu label="Submenu"></ix-dropdown-item>
      <ix-dropdown-item icon="star" label="Item 1"></ix-dropdown-item>
      <ix-dropdown-item icon="document" label="Item 2"></ix-dropdown-item>
      <ix-dropdown-item icon="bulb" label="Item 3"></ix-dropdown-item>
    </ix-dropdown>
    <ix-dropdown [ixDropdownTrigger]="submenu" placement="right-start">
      <ix-dropdown-item icon="star" label="Item 1"></ix-dropdown-item>
      <ix-dropdown-item icon="document" label="Item 2"></ix-dropdown-item>
    </ix-dropdown>
  `,
})
export default class DropdownSubmenu {}
```

### Vue Examples

#### dropdown-submenu.vue
```vue
<script setup lang="ts">
import { iconBulb, iconDocument, iconStar } from '@siemens/ix-icons/icons';
import { IxButton, IxDropdown, IxDropdownItem } from '@siemens/ix-vue';
</script>

<template>
  <div>
    <IxButton id="iconTriggerId">Open</IxButton>
    <IxDropdown trigger="iconTriggerId">
      <IxDropdownItem id="submenuTrigger" label="Submenu"></IxDropdownItem>
      <IxDropdownItem :icon="iconStar" label="Item 1"></IxDropdownItem>
      <IxDropdownItem :icon="iconDocument" label="Item 2"></IxDropdownItem>
      <IxDropdownItem :icon="iconBulb" label="Item 3"></IxDropdownItem>
    </IxDropdown>
    <IxDropdown trigger="submenuTrigger" placement="right-start">
      <IxDropdownItem :icon="iconStar" label="Item 1"></IxDropdownItem>
      <IxDropdownItem :icon="iconDocument" label="Item 2"></IxDropdownItem>
    </IxDropdown>
  </div>
</template>
```

### HTML Examples

#### dropdown-submenu.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dropdown submenu example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconStar,
        iconDocument,
        iconBulb,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconStar,
        iconDocument,
        iconBulb,
      });
    </script>
  </head>
  <body>
    <ix-button id="iconTriggerId">Open</ix-button>
    <ix-dropdown trigger="iconTriggerId">
      <ix-dropdown-item id="submenuTrigger" label="Submenu"></ix-dropdown-item>
      <ix-dropdown-item icon="star" label="Item 1"></ix-dropdown-item>
      <ix-dropdown-item icon="document" label="Item 2"></ix-dropdown-item>
      <ix-dropdown-item icon="bulb" label="Item 3"></ix-dropdown-item>
    </ix-dropdown>
    <ix-dropdown trigger="submenuTrigger" placement="right-start">
      <ix-dropdown-item icon="star" label="Item 1"></ix-dropdown-item>
      <ix-dropdown-item icon="document" label="Item 2"></ix-dropdown-item>
    </ix-dropdown>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Open a dropdown at a pointer location (e.g. context menu)

Example is supported since version 6.0.0

Use `showAt(x, y)` with the viewport coordinates from the `contextmenu` event. The dropdown can also be positioned declaratively with its `anchorPosition` property (see the API below).

```html
Right-click here

<ix-dropdown id="context-menu" role="menu">
	<ix-dropdown-item label="Open"></ix-dropdown-item>
	<ix-dropdown-item label="Delete"></ix-dropdown-item>
</ix-dropdown>

<script>
	const target = document.querySelector('#target');
	const menu = document.querySelector('#context-menu');

	target.addEventListener('contextmenu', (event) => {
		event.preventDefault();
		menu.showAt(event.clientX, event.clientY);
	});
</script>
```

## API for ix-dropdown

Figma main component ID: `1233:32649` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| anchor | { "Define an anchor element" } | anchor | HTMLElement \| Promise \| string \| undefined |  |
| anchorPosition | { "Absolute position of the dropdown in viewport coordinates\n\n(e.g. `clientX`/`clientY` of a `contextmenu` event).\n\nThe coordinates are not relative to the parent, an anchor or a trigger element.\n\nWhile set, it takes precedence over `anchor` and `trigger` for positioning.\n\nUse `showAt` to open the dropdown at a position only once." } |  | undefined \| { x: number; y: number; } |  |
| closeBehavior | { "Controls if the dropdown will be closed in response to a click event depending on the position of the event relative to the dropdown.\n\nIf the dropdown is a child of another one, it will be closed with the parent, regardless of its own close behavior." } | close-behavior | "both" \| "inside" \| "outside" \| boolean | 'both' |
| disableFocusHandling | { "Suppress automatic focus when the dropdown is shown" } | disable-focus-handling | boolean | false |
| disableFocusTrap | { "Close dropdown when tabbing away, and do not trap focus inside dropdown" } | disable-focus-trap | boolean | false |
| enableTopLayer | { "Enable Popover API rendering for top-layer positioning." } | enable-top-layer | boolean | false |
| focusCheckedItem | { "If true, the dropdown will try to focus checked items first when opened via keyboard, otherwise it will always focus the first focusable item." } | focus-checked-item | boolean | false |
| header | { "An optional header shown at the top of the dropdown" } | header | string \| undefined |  |
| navigationMode | { "Controls how keyboard navigation moves focus between dropdown items.\n\n- `active-descendant`: DOM focus stays on the trigger/anchor element while a\n\n visual focus indicator moves between the items. Consumers can expose the\n\n active item through `aria-activedescendant`.\n\n- `roving-tabindex`: real DOM focus is moved to each item using a roving\n\n `tabindex` (`0` for the active item, `-1` for the others). No\n\n `aria-activedescendant` is required because the focused item is announced\n\n directly. Besides the built-in item components, arbitrary focusable\n\n elements (e.g. a native ` `) can opt into this navigation by adding\n\n the `data-ix-roving-item` attribute; such native elements keep their own\n\n activation ( Enter / Space fire a real click)." } | navigation-mode | "active-descendant" \| "roving-tabindex" | 'active-descendant' |
| placement | { "Placement of the dropdown" } | placement | "bottom-end" \| "bottom-start" \| "left-end" \| "left-start" \| "right-end" \| "right-start" \| "top-end" \| "top-start" | 'bottom-start' |
| positioningStrategy | { "Position strategy" } | positioning-strategy | "absolute" \| "fixed" | 'fixed' |
| show | { "Show dropdown" } | show | boolean | false |
| suppressAutomaticPlacement | { "Suppress the automatic placement of the dropdown." } | suppress-automatic-placement | boolean | false |
| suppressTriggerVisibilityCheck | { "By default the dropdown gets closed if the trigger is not visible anymore (e.g. due to scrolling). Setting this property prevents that behavior." } | suppress-trigger-visibility-check | boolean | false |
| trigger | { "Define an element that triggers the dropdown.\n\nA trigger can either be a string that will be interpreted as id attribute or a DOM element.\n\nString values are inserted into an ID selector (`# `) without escaping. Use\n\napplication-controlled IDs starting with an ASCII letter or `_`, followed by ASCII letters,\n\ndigits, `-` or `_`. Do not derive IDs from untrusted input. For other IDs, pass the DOM\n\nelement reference instead.\n\nIf no element with the ID exists, the dropdown observes the document until it appears; make sure\n\nthe trigger element exists." } | trigger | HTMLElement \| Promise \| string \| undefined |  |

### Methods

#### showAt

```ts
showAt(x: number, y: number): Promise&lt;void&gt;;
```

{ "Show the dropdown at the given absolute point in viewport coordinates\n\n(not relative to a parent element), e.g. at `clientX`/`clientY` of a `contextmenu` event.\n\nMoves an already visible dropdown. The position takes precedence over\n\n`anchorPosition`, `anchor` and `trigger` until the dropdown is hidden." }

#### updatePosition

```ts
updatePosition(): Promise&lt;void&gt;;
```

{ "Update position of dropdown" }

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| showChange | { "Fire event before visibility of dropdown has changed, preventing event will cancel showing dropdown" } | showChange | boolean |
| showChanged | { "Fire event after visibility of dropdown has changed" } | showChanged | boolean |

### Slot

| Name | Description |
| --- | --- |
| default | { "Dropdown content." } |

## API for ix-dropdown-item

Figma main component ID: `1603:52792` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| ariaLabelButton | { "ARIA label for the item's button\n\nWill be set as aria-label for the nested HTML button element" } | aria-label-button | string \| undefined |  |
| ariaLabelIcon | { "ARIA label for the icon" } | aria-label-icon | string \| undefined |  |
| checked | { "Whether the item is checked or not. If true a checkmark will mark the item as checked." } | checked | boolean | false |
| disabled | { "Disable item and remove event listeners" } | disabled | boolean | false |
| hover | { "Display hover state" } | hover | boolean | false |
| icon | { "Icon of dropdown item" } | icon | string \| undefined |  |
| itemRole | { "Role of the host surface.\n\nUse `option` when the item represents a listbox option (e.g. inside select); use `menuitem` in menus." } | item-role | "menuitem" \| "option" | 'menuitem' |
| label | { "Label of dropdown item" } | label | string \| undefined |  |

### Slot

| Name | Description |
| --- | --- |
| default | { "Dropdown item label." } |
| end | { "Trailing content aligned to the end of the item, rendered before the submenu indicator." } |
