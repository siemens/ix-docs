# Key value list - Code

> Code examples and API documentation for the ix-key-value-list

# Key value list - Code

:::info Legacy native input styles
The custom value example uses the legacy `.ix-form-control` class. Import `@siemens/ix/css/legacy.css` while migrating native inputs. For new applications, we prefer to use an input component or provide application-specific styles for the slotted native control.
:::

## Basic

### React Examples

#### key-value-list.tsx
```tsx
import { IxKeyValue, IxKeyValueList } from '@siemens/ix-react';

export default () => {
  return (
    <IxKeyValueList>
      <IxKeyValue label="Label" labelPosition="left" value="Value"></IxKeyValue>
      <IxKeyValue label="Label" labelPosition="left" value="Value"></IxKeyValue>
      <IxKeyValue label="Label" labelPosition="left" value="Value"></IxKeyValue>
    </IxKeyValueList>
  );
};
```

### Angular Examples

#### key-value-list.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-key-value-list>
      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
  `,
})
export default class KeyValueList {}
```

### Angular Standalone Examples

#### key-value-list.ts
```ts
import { Component } from '@angular/core';
import { IxKeyValueList, IxKeyValue } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxKeyValueList, IxKeyValue],
  template: `
    <ix-key-value-list>
      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
  `,
})
export default class KeyValueList {}
```

### Vue Examples

#### key-value-list.vue
```vue
<script setup lang="ts">
import { IxKeyValue, IxKeyValueList } from '@siemens/ix-vue';
</script>

<template>
  <IxKeyValueList>
    <IxKeyValue label="Label" label-position="left" value="Value"></IxKeyValue>
    <IxKeyValue label="Label" label-position="left" value="Value"></IxKeyValue>
    <IxKeyValue label="Label" label-position="left" value="Value"></IxKeyValue>
  </IxKeyValueList>
</template>
```

### HTML Examples

#### key-value-list.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Key value list example</title>
  </head>
  <body>
    <ix-key-value-list>
      <ix-key-value
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## With custom value

### React Examples

#### key-value-list-with-custom-value.tsx
```tsx
import './key-value-list-with-custom-value.scoped.css';
import { IxKeyValue, IxKeyValueList } from '@siemens/ix-react';

export default () => {
  return (
    <IxKeyValueList>
      <IxKeyValue label="Label" labelPosition="left">
        <input
          className="ix-form-control"
          placeholder="Enter text here"
          type="text"
          slot="custom-value"
        />
      </IxKeyValue>
      <IxKeyValue label="Label" labelPosition="left">
        <input
          className="ix-form-control"
          placeholder="Enter text here"
          type="text"
          slot="custom-value"
        />
      </IxKeyValue>
      <IxKeyValue label="Label" labelPosition="left">
        <input
          className="ix-form-control"
          placeholder="Enter text here"
          type="text"
          slot="custom-value"
        />
      </IxKeyValue>
    </IxKeyValueList>
  );
};
```

#### key-value-list-with-custom-value.scoped.css
```css
.ix-form-control {
  width: 100% !important;
}
```

### Angular Examples

#### key-value-list-with-custom-value.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-key-value-list>
      <ix-key-value label="Label" labelPosition="left">
        <input
          class="ix-form-control"
          placeholder="Enter text here"
          type="text"
          slot="custom-value"
        />
      </ix-key-value>

      <ix-key-value label="Label" labelPosition="left">
        <input
          class="ix-form-control"
          placeholder="Enter text here"
          type="text"
          slot="custom-value"
        />
      </ix-key-value>

      <ix-key-value label="Label" labelPosition="left">
        <input
          class="ix-form-control"
          placeholder="Enter text here"
          type="text"
          slot="custom-value"
        />
      </ix-key-value>
    </ix-key-value-list>
  `,
  styleUrls: ['./key-value-list-with-custom-value.css'],
})
export default class KeyValueListWithCustomValue {}
```

#### key-value-list-with-custom-value.css
```css
.ix-form-control {
  width: 100% !important;
}
```

### Angular Standalone Examples

#### key-value-list-with-custom-value.ts
```ts
import { Component } from '@angular/core';
import { IxKeyValueList, IxKeyValue } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxKeyValueList, IxKeyValue],
  template: `
    <ix-key-value-list>
      <ix-key-value label="Label" labelPosition="left">
        <input placeholder="Enter text here" type="text" slot="custom-value" />
      </ix-key-value>

      <ix-key-value label="Label" labelPosition="left">
        <input placeholder="Enter text here" type="text" slot="custom-value" />
      </ix-key-value>

      <ix-key-value label="Label" labelPosition="left">
        <input placeholder="Enter text here" type="text" slot="custom-value" />
      </ix-key-value>
    </ix-key-value-list>
  `,
  styleUrls: ['./key-value-list-with-custom-value.css'],
})
export default class KeyValueListWithCustomValue {}
```

#### key-value-list-with-custom-value.css
```css
.ix-form-control {
  width: 100% !important;
}
```

### Vue Examples

#### key-value-list-with-custom-value.vue
```vue
<script setup lang="ts">
import { IxKeyValue, IxKeyValueList } from '@siemens/ix-vue';
</script>

<style scoped src="./key-value-list-with-custom-value.css"></style>

<template>
  <IxKeyValueList>
    <IxKeyValue label="Label" label-position="left">
      <input
        class="ix-form-control"
        placeholder="Enter text here"
        type="text"
        slot="custom-value"
      />
    </IxKeyValue>
    <IxKeyValue label="Label" label-position="left">
      <input
        class="ix-form-control"
        placeholder="Enter text here"
        type="text"
        slot="custom-value"
      />
    </IxKeyValue>
    <IxKeyValue label="Label" label-position="left">
      <input
        class="ix-form-control"
        placeholder="Enter text here"
        type="text"
        slot="custom-value"
      />
    </IxKeyValue>
  </IxKeyValueList>
</template>
```

#### key-value-list-with-custom-value.css
```css
.ix-form-control {
  width: 100% !important;
}
```

### HTML Examples

#### key-value-list-with-custom-value.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Key value list with custom value example</title>
    <link rel="stylesheet" href="./key-value-list-with-custom-value.css" />
  </head>
  <body>
    <ix-key-value-list>
      <ix-key-value label="Label" label-position="left">
        <input
          class="ix-form-control"
          placeholder="Enter text here"
          type="text"
          slot="custom-value"
        />
      </ix-key-value>

      <ix-key-value label="Label" label-position="left">
        <input
          class="ix-form-control"
          placeholder="Enter text here"
          type="text"
          slot="custom-value"
        />
      </ix-key-value>

      <ix-key-value label="Label" label-position="left">
        <input
          class="ix-form-control"
          placeholder="Enter text here"
          type="text"
          slot="custom-value"
        />
      </ix-key-value>
    </ix-key-value-list>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

#### key-value-list-with-custom-value.css
```css
.ix-form-control {
  width: 100% !important;
}
```

## With icon

### React Examples

#### key-value-list-with-icon.tsx
```tsx
import { iconLocation } from '@siemens/ix-icons/icons';
import { IxKeyValue, IxKeyValueList } from '@siemens/ix-react';

export default () => {
  return (
    <IxKeyValueList>
      <IxKeyValue
        icon={iconLocation}
        label="Label"
        labelPosition="left"
        value="Value"
      ></IxKeyValue>
      <IxKeyValue
        icon={iconLocation}
        label="Label"
        labelPosition="left"
        value="Value"
      ></IxKeyValue>
      <IxKeyValue
        icon={iconLocation}
        label="Label"
        labelPosition="left"
        value="Value"
      ></IxKeyValue>
    </IxKeyValueList>
  );
};
```

### Angular Examples

#### key-value-list-with-icon.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-key-value-list>
      <ix-key-value
        icon="location"
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        icon="location"
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        icon="location"
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
  `,
})
export default class KeyValueListWithCustomValue {}
```

### Angular Standalone Examples

#### key-value-list-with-icon.ts
```ts
import { Component } from '@angular/core';
import { IxKeyValueList, IxKeyValue } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxKeyValueList, IxKeyValue],
  template: `
    <ix-key-value-list>
      <ix-key-value
        icon="location"
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        icon="location"
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        icon="location"
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
  `,
})
export default class KeyValueListWithCustomValue {}
```

### Vue Examples

#### key-value-list-with-icon.vue
```vue
<script setup lang="ts">
import { iconLocation } from '@siemens/ix-icons/icons';
import { IxKeyValue, IxKeyValueList } from '@siemens/ix-vue';
</script>

<template>
  <IxKeyValueList>
    <IxKeyValue
      :icon="iconLocation"
      label="Label"
      label-position="left"
      value="Value"
    ></IxKeyValue>
    <IxKeyValue
      :icon="iconLocation"
      label="Label"
      label-position="left"
      value="Value"
    ></IxKeyValue>
    <IxKeyValue
      :icon="iconLocation"
      label="Label"
      label-position="left"
      value="Value"
    ></IxKeyValue>
  </IxKeyValueList>
</template>
```

### HTML Examples

#### key-value-list-with-icon.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Key value list with icon example</title>
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import { iconLocation } from '@siemens/ix-icons/icons';
      addIcons({
        iconLocation,
      });
    </script>
  </head>
  <body>
    <ix-key-value-list>
      <ix-key-value
        icon="location"
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        icon="location"
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        icon="location"
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Striped

### React Examples

#### key-value-list-striped.tsx
```tsx
import { IxKeyValue, IxKeyValueList } from '@siemens/ix-react';

export default () => {
  return (
    <IxKeyValueList striped={true}>
      <IxKeyValue label="Label" labelPosition="left" value="Value"></IxKeyValue>
      <IxKeyValue label="Label" labelPosition="left" value="Value"></IxKeyValue>
      <IxKeyValue label="Label" labelPosition="left" value="Value"></IxKeyValue>
    </IxKeyValueList>
  );
};
```

### Angular Examples

#### key-value-list-striped.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-key-value-list striped="true">
      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
  `,
})
export default class KeyValueListStriped {}
```

### Angular Standalone Examples

#### key-value-list-striped.ts
```ts
import { Component } from '@angular/core';
import { IxKeyValueList, IxKeyValue } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxKeyValueList, IxKeyValue],
  template: `
    <ix-key-value-list striped="true">
      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
  `,
})
export default class KeyValueListStriped {}
```

### Vue Examples

#### key-value-list-striped.vue
```vue
<script setup lang="ts">
import { IxKeyValue, IxKeyValueList } from '@siemens/ix-vue';
</script>

<template>
  <IxKeyValueList striped>
    <IxKeyValue label="Label" label-position="left" value="Value"></IxKeyValue>
    <IxKeyValue label="Label" label-position="left" value="Value"></IxKeyValue>
    <IxKeyValue label="Label" label-position="left" value="Value"></IxKeyValue>
  </IxKeyValueList>
</template>
```

### HTML Examples

#### key-value-list-striped.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Key value list striped example</title>
  </head>
  <body>
    <ix-key-value-list striped="true">
      <ix-key-value
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## Without divider

Set `hide-dividers` to hide the dividers below key values.

### React Examples

#### key-value-list-without-divider.tsx
```tsx
import { IxKeyValue, IxKeyValueList } from '@siemens/ix-react';

export default () => {
  return (
    <IxKeyValueList hideDividers>
      <IxKeyValue label="Label" labelPosition="left" value="Value"></IxKeyValue>
      <IxKeyValue label="Label" labelPosition="left" value="Value"></IxKeyValue>
      <IxKeyValue label="Label" labelPosition="left" value="Value"></IxKeyValue>
    </IxKeyValueList>
  );
};
```

### Angular Examples

#### key-value-list-without-divider.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <ix-key-value-list [hideDividers]="true">
      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
  `,
})
export default class KeyValueListWithoutDivider {}
```

### Angular Standalone Examples

#### key-value-list-without-divider.ts
```ts
import { Component } from '@angular/core';
import { IxKeyValueList, IxKeyValue } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxKeyValueList, IxKeyValue],
  template: `
    <ix-key-value-list [hideDividers]="true">
      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        labelPosition="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
  `,
})
export default class KeyValueListWithoutDivider {}
```

### Vue Examples

#### key-value-list-without-divider.vue
```vue
<script setup lang="ts">
import { IxKeyValue, IxKeyValueList } from '@siemens/ix-vue';
</script>

<template>
  <IxKeyValueList hide-dividers>
    <IxKeyValue label="Label" label-position="left" value="Value"></IxKeyValue>
    <IxKeyValue label="Label" label-position="left" value="Value"></IxKeyValue>
    <IxKeyValue label="Label" label-position="left" value="Value"></IxKeyValue>
  </IxKeyValueList>
</template>
```

### HTML Examples

#### key-value-list-without-divider.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="classic" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Key value list without divider example</title>
  </head>
  <body>
    <ix-key-value-list hide-dividers>
      <ix-key-value
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>

      <ix-key-value
        label="Label"
        label-position="left"
        value="Value"
      ></ix-key-value>
    </ix-key-value-list>
    <script type="module" src="./init.js"></script>
  </body>
</html>
```

## API for ix-key-value-list

Figma main component ID: `4784:118515` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| hideDividers | { "Hide the divider lines below all key value items." } | hide-dividers | boolean | false |
| striped | { "Optional striped key value list style" } | striped | boolean | false |

### Slot

| Name | Description |
| --- | --- |
| default | { "Key value items." } |
