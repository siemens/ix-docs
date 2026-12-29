# Application menu - Code

> Code examples and API documentation for the ix-menu-settings, ix-menu, ix-menu-item, ix-menu-category, ix-menu-avatar, ix-menu-avatar-item

# Application menu - Code

## Basic

### React Examples

#### vertical-tabs.tsx
```tsx
import { iconGlobe, iconHome, iconStar } from '@siemens/ix-icons/icons';
import './vertical-tabs.scoped.css';

import { IxMenu, IxMenuItem } from '@siemens/ix-react';

export default () => {
  return (
    <IxMenu>
      <IxMenuItem home icon={iconHome}>
        Home
      </IxMenuItem>
      <IxMenuItem icon={iconGlobe}>Normal tab</IxMenuItem>
      <IxMenuItem icon={iconStar} disabled>
        Disabled tab
      </IxMenuItem>
      <IxMenuItem icon={iconStar}>With other icon</IxMenuItem>
      <IxMenuItem icon={iconGlobe} style={{ display: 'none' }}>
        Should not be visible
      </IxMenuItem>
    </IxMenu>
  );
};
```

#### vertical-tabs.scoped.css
```css
ix-menu {
  width: 100vw;
  height: 100vh;
}
```

### Angular Examples

#### vertical-tabs.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-menu>
      <ix-menu-item home-tab icon="home">Home</ix-menu-item>
      <ix-menu-item icon="globe">Normal tab</ix-menu-item>
      <ix-menu-item icon="star" disabled>Disabled tab</ix-menu-item>
      <ix-menu-item icon="star">With other icon</ix-menu-item>
      <ix-menu-item icon="globe" style="display: none">
        Should not be visible
      </ix-menu-item>
    </ix-menu>
  `,
  styleUrls: ['./vertical-tabs.css'],
})
export default class VerticalTabs {}
```

#### vertical-tabs.css
```css
ix-menu {
  width: 100vw;
  height: 100vh;
}
```

### Angular Standalone Examples

#### vertical-tabs.ts
```ts
import { Component } from '@angular/core';
import { IxMenu, IxMenuItem } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxMenu, IxMenuItem],
  template: `
    <ix-menu>
      <ix-menu-item home-tab icon="home">Home</ix-menu-item>
      <ix-menu-item icon="globe">Normal tab</ix-menu-item>
      <ix-menu-item icon="star" disabled>Disabled tab</ix-menu-item>
      <ix-menu-item icon="star">With other icon</ix-menu-item>
      <ix-menu-item icon="globe" style="display: none">
        Should not be visible
      </ix-menu-item>
    </ix-menu>
  `,
  styleUrls: ['./vertical-tabs.css'],
})
export default class VerticalTabs {}
```

#### vertical-tabs.css
```css
ix-menu {
  width: 100vw;
  height: 100vh;
}
```

### Vue Examples

#### vertical-tabs.vue
```vue
<script setup lang="ts">
import { iconGlobe, iconHome, iconStar } from '@siemens/ix-icons/icons';
import { IxMenu, IxMenuItem } from '@siemens/ix-vue';
</script>

<style scoped src="./vertical-tabs.css"></style>

<template>
  <IxMenu>
    <IxMenuItem home-tab :icon="iconHome">Home</IxMenuItem>
    <IxMenuItem :icon="iconGlobe">Normal tab</IxMenuItem>
    <IxMenuItem :icon="iconStar" disabled>Disabled tab</IxMenuItem>
    <IxMenuItem :icon="iconStar">With other icon</IxMenuItem>
    <IxMenuItem :icon="iconGlobe" style="display: none">
      Should not be visible
    </IxMenuItem>
  </IxMenu>
</template>
```

#### vertical-tabs.css
```css
ix-menu {
  width: 100vw;
  height: 100vh;
}
```

### HTML Examples

#### vertical-tabs.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vertical tabs example</title>
    <link rel="stylesheet" href="./vertical-tabs.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconUserProfile,
        iconHome,
        iconGlobe,
        iconStar,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconUserProfile,
        iconHome,
        iconGlobe,
        iconStar,
      });
    </script>
  </head>
  <body>
    <ix-menu>
      <ix-menu-item home icon="home">Home</ix-menu-item>
      <ix-menu-item icon="globe">Normal tab</ix-menu-item>
      <ix-menu-item icon="star" disabled>Disabled tab</ix-menu-item>
      <ix-menu-item icon="star">With other icon</ix-menu-item>
      <ix-menu-item icon="globe" style="display: none">
        Should not be visible
      </ix-menu-item>
    </ix-menu>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

#### vertical-tabs.css
```css
ix-menu {
  width: 100vw;
  height: 100vh;
}
```

## 2nd navigation level

### React Examples

#### menu-category.tsx
```tsx
import { iconGlobe, iconHome, iconRocket } from '@siemens/ix-icons/icons';
import {
  IxApplication,
  IxMenu,
  IxMenuCategory,
  IxMenuItem,
} from '@siemens/ix-react';

export default () => {
  return (
    <IxApplication forceBreakpoint="md">
      <IxMenu>
        <IxMenuItem home icon={iconHome}>
          Home
        </IxMenuItem>
        <IxMenuItem icon={iconGlobe}>Normal Tab</IxMenuItem>
        <IxMenuCategory
          label="Top level Category"
          icon={iconRocket}
          disableTooltip
        >
          <IxMenuItem icon={iconGlobe}>Nested Tab</IxMenuItem>
          <IxMenuItem icon={iconGlobe}>Nested Tab</IxMenuItem>
        </IxMenuCategory>
      </IxMenu>
    </IxApplication>
  );
};
```

### Angular Examples

#### menu-category.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  templateUrl: './menu-category.html',
})
export default class MenuCategory {}
```

#### menu-category.html
```html
<ix-application forceBreakpoint="md">
  <ix-menu>
    <ix-menu-item home icon="home">Home</ix-menu-item>
    <ix-menu-item icon="globe">Normal Tab</ix-menu-item>
    <ix-menu-category
      label="Top level Category"
      icon="rocket"
      disableTooltip
    >
      <ix-menu-item icon="globe">Nested Tab</ix-menu-item>
      <ix-menu-item icon="globe">Nested Tab</ix-menu-item>
    </ix-menu-category>
  </ix-menu>
</ix-application>
```

### Angular Standalone Examples

#### menu-category.ts
```ts
import { Component } from '@angular/core';
import {
  IxApplication,
  IxMenu,
  IxMenuItem,
  IxMenuCategory,
} from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxApplication, IxMenu, IxMenuItem, IxMenuCategory],
  templateUrl: './menu-category.html',
})
export default class MenuCategory {}
```

#### menu-category.html
```html
<ix-application forceBreakpoint="md">
  <ix-menu>
    <ix-menu-item home icon="home">Home</ix-menu-item>
    <ix-menu-item icon="globe">Normal Tab</ix-menu-item>
    <ix-menu-category
      label="Top level Category"
      icon="rocket"
      disableTooltip
    >
      <ix-menu-item icon="globe">Nested Tab</ix-menu-item>
      <ix-menu-item icon="globe">Nested Tab</ix-menu-item>
    </ix-menu-category>
  </ix-menu>
</ix-application>
```

### Vue Examples

#### menu-category.vue
```vue
<script setup lang="ts">
import { iconGlobe, iconHome, iconRocket } from '@siemens/ix-icons/icons';
import {
  IxApplication,
  IxMenu,
  IxMenuCategory,
  IxMenuItem,
} from '@siemens/ix-vue';
</script>

<template>
  <IxApplication force-breakpoint="md">
    <IxMenu>
      <IxMenuItem home :icon="iconHome"> Home </IxMenuItem>
      <IxMenuItem :icon="iconGlobe">Normal Tab</IxMenuItem>
      <IxMenuCategory
        label="Top level Category"
        :icon="iconRocket"
        disable-tooltip
      >
        <IxMenuItem :icon="iconGlobe">Nested Tab</IxMenuItem>
        <IxMenuItem :icon="iconGlobe">Nested Tab</IxMenuItem>
      </IxMenuCategory>
    </IxMenu>
  </IxApplication>
</template>
```

### HTML Examples

#### menu-category.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Menu category example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import { iconHome, iconGlobe, iconRocket } from '@siemens/ix-icons/icons';
      addIcons({
        iconHome, iconGlobe, iconRocket,
      });
    </script>
  </head>
  <body>
    <ix-application force-breakpoint="lg">
      <ix-menu>
        <ix-menu-item home icon="home">Home</ix-menu-item>
        <ix-menu-item icon="globe">Normal Tab</ix-menu-item>
        <ix-menu-category
          label="Top level Category"
          icon="rocket"
          disable-tooltip
        >
          <ix-menu-item icon="globe">Nested Tab</ix-menu-item>
          <ix-menu-item icon="globe">Nested Tab</ix-menu-item>
        </ix-menu-category>
      </ix-menu>
    </ix-application>

    <script type="module">
      (async () => {
        await window.customElements.whenDefined('ix-application');
        const app = document.querySelector('ix-application');
        if (app) {
          app.breakpoints = ['md'];
        }
      })();
    </script>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Bottom tabs

  Caution: Since the old implementation using the bottom
  property on menu items had some problems and will not work anymore, please use
  slot="bottom" instead.

### React Examples

#### menu-with-bottom-tabs.tsx
```tsx
import { iconGlobe, iconHome } from '@siemens/ix-icons/icons';
import { IxMenu, IxMenuItem } from '@siemens/ix-react';

export default () => {
  return (
    <IxMenu>
      <IxMenuItem home icon={iconHome}>
        Home
      </IxMenuItem>
      <IxMenuItem icon={iconGlobe} slot="bottom">
        Bottom tab
      </IxMenuItem>
    </IxMenu>
  );
};
```

### Angular Examples

#### menu-with-bottom-tabs.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-menu>
      <ix-menu-item home-tab icon="home">Home</ix-menu-item>
      <ix-menu-item icon="info" slot="bottom">Bottom tab</ix-menu-item>
    </ix-menu>
  `,
})
export default class VerticalTabs {}
```

### Angular Standalone Examples

#### menu-with-bottom-tabs.ts
```ts
import { Component } from '@angular/core';
import { IxMenu, IxMenuItem } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxMenu, IxMenuItem],
  template: `
    <ix-menu>
      <ix-menu-item home-tab icon="home">Home</ix-menu-item>
      <ix-menu-item icon="info" slot="bottom">Bottom tab</ix-menu-item>
    </ix-menu>
  `,
})
export default class VerticalTabs {}
```

### Vue Examples

#### menu-with-bottom-tabs.vue
```vue
<script setup lang="ts">
import { iconGlobe, iconHome } from '@siemens/ix-icons/icons';
import { IxMenu, IxMenuItem } from '@siemens/ix-vue';
</script>

<template>
  <IxMenu>
    <IxMenuItem home-tab :icon="iconHome">Home</IxMenuItem>
    <IxMenuItem :icon="iconGlobe" slot="bottom">Bottom tab</IxMenuItem>
  </IxMenu>
</template>
```

### HTML Examples

#### menu-with-bottom-tabs.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Menu with bottom tabs example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import { iconHome, iconInfo } from '@siemens/ix-icons/icons';
      addIcons({
        iconHome,
        iconInfo,
      });
    </script>
  </head>
  <body>
    <ix-menu>
      <ix-menu-item home icon="home">Home</ix-menu-item>
      <ix-menu-item icon="info" slot="bottom">Bottom tab</ix-menu-item>
    </ix-menu>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## API for ix-menu-settings

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| activeTabKey | { "Active tab used for legacy ix-menu-settings-item integrations" } | active-tab-key | string \| undefined |  |
| ariaLabelCloseButton | { "Aria label for close button" } | aria-label-close-button | string | 'Close Settings' |
| label | { "Label of first tab" } | label | string | 'Settings' |
| suppressLegacyTabs | { "Whether to suppress legacy tabs (ix-menu-settings-item) and use slotted\n\ntabs (ix-tab-item) instead" } | suppress-legacy-tabs | boolean | false |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| close | { "Popover closed" } | close | CustomCloseEvent |
| tabChange | { "Active tab changed" } | tabChange | string |

### Slot

| Name | Description |
| --- | --- |
| default | { "Settings menu content." } |

## API for ix-menu

Figma main component ID: `20977:55554` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| applicationDescription | { "Should only be set if you use ix-menu standalone" } | application-description | string | '' |
| applicationName | { "Should only be set if you use ix-menu standalone" } | application-name | string \| undefined |  |
| enableToggleTheme | { "Show toggle between light and dark variant. Only if the provided theme have implemented both!" } | enable-toggle-theme | boolean | false |
| expand | { "Toggle the expand state of the menu" } | expand | boolean | false |
| i18nAriaLabelMenu | { "i18n aria-label for menu. Gets read out by screen readers when first focusing the menu" } | i18n-aria-label-menu | string | 'Application Navigation' |
| i18nCollapse | { "i18n label for 'Collapse' button" } | i18n-collapse | string | 'Collapse' |
| i18nExpand | { "i18n label for 'Expand' button" } | i18n-expand | string | 'Expand' |
| i18nLegal | { "i18n label for 'About & legal information' button" } | i18n-legal | string | 'About & legal information' |
| i18nNavigationHint | { "i18n description for menu keyboard navigation hint, read by screen readers when focusing the menu" } | i18n-navigation-hint | string | 'Use Up and Down arrow keys to navigate between menu items' |
| i18nSettings | { "i18n label for 'Settings' button" } | i18n-settings | string | 'Settings' |
| i18nToggleTheme | { "i18n label for 'Toggle theme' button" } | i18n-toggle-theme | string | 'Toggle theme' |
| pinned | { "Menu stays pinned to the left" } | pinned | boolean | false |
| showAbout | { "Is about tab visible" } | show-about | boolean | false |
| showSettings | { "Is settings tab visible" } | show-settings | boolean | false |
| startExpanded | { "If set the menu will be expanded initially. This will only take effect at the breakpoint 'lg'." } | start-expanded | boolean | false |

### Methods

#### toggleAbout

```ts
toggleAbout(show: boolean): Promise&lt;void&gt;;
```

{ "Toggle About tabs" }

#### toggleMapExpand

```ts
toggleMapExpand(show: boolean | undefined): Promise&lt;void&gt;;
```

{ "Toggle map sidebar expand" }

#### toggleMenu

```ts
toggleMenu(show: boolean | undefined): Promise&lt;void&gt;;
```

{ "Toggle menu" }

#### toggleSettings

```ts
toggleSettings(show: boolean): Promise&lt;void&gt;;
```

{ "Toggle Settings tabs" }

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| expandChange | { "Menu expanded" } | expandChange | boolean |
| mapExpandChange | { "Map Sidebar expanded" } | mapExpandChange | boolean |
| openAbout | { "Event emitted when the about button is clicked" } | openAbout | void |
| openAppSwitch | { "Event emitted when the app switch button is clicked" } | openAppSwitch | void |
| openSettings | { "Event emitted when the settings button is clicked" } | openSettings | void |

### Slot

| Name | Description |
| --- | --- |
| default | { "Menu items." } |
| bottom | { "Menu items displayed at the bottom." } |
| home | { "Menu item displayed in the home position." } |
| ix-menu-about | { "About menu content." } |
| ix-menu-avatar | { "Avatar displayed in the menu header." } |
| ix-menu-settings | { "Settings menu content." } |

## API for ix-menu-item

Figma main component ID: `308:1293` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| active | { "State to display active" } | active | boolean | false |
| bottom | { "Caution: this is no longer working. Please use slot=\"bottom\" instead.\n\nPlace tab on bottom" } | bottom | boolean | false |
| disableTooltip | { "Disable the tooltip for this menu item." } | disable-tooltip | boolean | false |
| disabled | { "Disable tab and remove event handlers" } | disabled | boolean | false |
| home | { "Move the Tab to a top position." } | home | boolean | false |
| href | { "URL for the button link. When provided, the button will render as an anchor tag.\n\nThe value is forwarded unchanged to the `href` of the native anchor. URL schemes such as\n\n`javascript:` or `data:` are not rejected. Do not bind untrusted input; validate destinations\n\nagainst an allowlist (for example `https:` and relative URLs)." } | href | string \| undefined |  |
| icon | { "Name of the icon you want to display. Icon names can be resolved from the documentation [https://ix.siemens.io/docs/icon-library/icons](https://ix.siemens.io/docs/icon-library/icons)" } | icon | string \| undefined |  |
| label | { "Label of the menu item. Will also be used as tooltip text" } | label | string \| undefined |  |
| notifications | { "Show notification count on tab" } | notifications | number \| undefined |  |
| rel | { "Specifies the relationship between the current document and the linked document when href is provided." } | rel | string \| undefined |  |
| target | { "Specifies where to open the linked document when href is provided." } | target | "_blank" \| "_parent" \| "_self" \| "_top" \| undefined | '_self' |
| tooltipText | { "Will be shown as tooltip text, if not provided menu text content will be used." } | tooltip-text | string \| undefined |  |

### Slot

| Name | Description |
| --- | --- |
| default | { "Menu item label." } |

## API for ix-menu-category

Figma main component ID: `4533:132499` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| disableTooltip | { "Disable the tooltip for this menu category." } | disable-tooltip | boolean | false |
| icon | { "Icon of the category" } | icon | string \| undefined |  |
| label | { "Display name of the category" } | label | string \| undefined |  |
| notifications | { "Show notification count on the category" } | notifications | number \| undefined |  |
| tooltipText | { "Will be shown as tooltip text, if not provided menu text content will be used." } | tooltip-text | string \| undefined |  |

### Slot

| Name | Description |
| --- | --- |
| default | { "Menu category items." } |
