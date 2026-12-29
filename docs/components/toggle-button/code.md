# Toggle button - Code

> Code examples and API documentation for the ix-icon-toggle-button, ix-toggle-button

# Toggle button - Code

## Secondary

### React Examples

#### toggle-button-secondary.tsx
```tsx
import './toggle-button-secondary.scoped.css';

import { IxToggleButton } from '@siemens/ix-react';
import { useState } from 'react';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';

export default () => {
  const [boldPressed, setBoldPressed] = useState(false);
  const [underlinePressed, setUnderlinePressed] = useState(true);

  const handleBoldClick = () => {
    setBoldPressed(!boldPressed);
  };

  const handleUnderlineClick = () => {
    setUnderlinePressed(!underlinePressed);
  };
  return (
    <>
      <div className="button-container">
        <IxToggleButton
          variant="secondary"
          icon={iconTextBold}
          pressed={boldPressed}
          onClick={handleBoldClick}
        >
          Bold
        </IxToggleButton>
        <IxToggleButton variant="secondary" disabled icon={iconTextItalic}>
          Italic
        </IxToggleButton>
        <IxToggleButton
          variant="secondary"
          icon={iconTextUnderline}
          pressed={underlinePressed}
          onClick={handleUnderlineClick}
        >
          Underline
        </IxToggleButton>
        <IxToggleButton variant="secondary" disabled loading>
          Strikethrough
        </IxToggleButton>
      </div>
      <p
        style={{
          fontWeight: boldPressed ? 'bold' : 'normal',
          textDecoration: underlinePressed ? 'underline' : 'none',
        }}
      >
        Lorem ipsum text
      </p>
    </>
  );
};
```

#### toggle-button-secondary.scoped.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Angular Examples

#### toggle-button-secondary.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <div class="button-container">
      <ix-toggle-button
        variant="secondary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="secondary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        variant="secondary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="secondary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./toggle-button-secondary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### toggle-button-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Angular Standalone Examples

#### toggle-button-secondary.ts
```ts
import { Component } from '@angular/core';
import { IxToggleButton } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxToggleButton],
  template: `
    <div class="button-container">
      <ix-toggle-button
        variant="secondary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="secondary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        variant="secondary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="secondary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p
      [style.fontWeight]="boldPressed ? 'bold' : 'normal'"
      [style.text-decoration]="underlinePressed ? 'underline' : 'none'"
    >
      Lorem ipsum text
    </p>
  `,
  styleUrls: ['./toggle-button-secondary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### toggle-button-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Vue Examples

#### toggle-button-secondary.vue
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import { IxToggleButton } from '@siemens/ix-vue';

const boldPressed = ref(false);
const underlinePressed = ref(true);

const handleBoldClick = () => {
  boldPressed.value = !boldPressed.value;
};

const handleUnderlineClick = () => {
  underlinePressed.value = !underlinePressed.value;
};

const paragraphStyle = computed(() => ({
  fontWeight: boldPressed.value ? 'bold' : 'normal',
  textDecoration: underlinePressed.value ? 'underline' : 'none',
}));
</script>

<style scoped src="./toggle-button-secondary.css"></style>

<template>
  <div class="button-container">
    <IxToggleButton
      variant="secondary"
      :icon="iconTextBold"
      :pressed="boldPressed"
      @click="handleBoldClick"
    >
      Bold
    </IxToggleButton>
    <IxToggleButton variant="secondary" disabled :icon="iconTextItalic">
      Italic
    </IxToggleButton>
    <IxToggleButton
      variant="secondary"
      :icon="iconTextUnderline"
      :pressed="underlinePressed"
      @click="handleUnderlineClick"
    >
      Underline
    </IxToggleButton>
    <IxToggleButton variant="secondary" disabled loading>
      Strikethrough
    </IxToggleButton>
  </div>
  <p :style="paragraphStyle">Lorem ipsum text</p>
</template>
```

#### toggle-button-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### HTML Examples

#### toggle-button-secondary.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Toggle button secondary example</title>
    <link rel="stylesheet" href="./toggle-button-secondary.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      });
    </script>
  </head>
  <body>
    <div class="button-container">
      <ix-toggle-button variant="secondary" id="boldButton" icon="text-bold"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="secondary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        variant="secondary"
        id="underlineButton"
        icon="text-underline"
        pressed
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="secondary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p id="loremIpsum">Lorem ipsum text</p>
    <script type="module">
      import './init.js';

      document.addEventListener('DOMContentLoaded', function () {
        const boldButton = document.getElementById('boldButton');
        const underlineButton = document.getElementById('underlineButton');
        const loremIpsum = document.getElementById('loremIpsum');

        function updateStyle() {
          loremIpsum.style.fontWeight = boldButton.hasAttribute('pressed')
            ? 'bold'
            : 'normal';
          loremIpsum.style.textDecoration = underlineButton.hasAttribute(
            'pressed'
          )
            ? 'underline'
            : 'none';
        }

        updateStyle();

        boldButton.addEventListener('click', function () {
          boldButton.toggleAttribute('pressed');
          updateStyle();
        });

        underlineButton.addEventListener('click', function () {
          underlineButton.toggleAttribute('pressed');
          updateStyle();
        });
      });
    </script>
  </body>
</html>
```

#### toggle-button-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

## Tertiary

### React Examples

#### toggle-button-tertiary.tsx
```tsx
import './toggle-button-tertiary.scoped.css';

import { IxToggleButton } from '@siemens/ix-react';
import { useState } from 'react';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';

export default () => {
  const [boldPressed, setBoldPressed] = useState(false);
  const [underlinePressed, setUnderlinePressed] = useState(true);

  const handleBoldClick = () => {
    setBoldPressed(!boldPressed);
  };

  const handleUnderlineClick = () => {
    setUnderlinePressed(!underlinePressed);
  };
  return (
    <>
      <div className="button-container">
        <IxToggleButton
          variant="tertiary"
          icon={iconTextBold}
          pressed={boldPressed}
          onClick={handleBoldClick}
        >
          Bold
        </IxToggleButton>
        <IxToggleButton variant="tertiary" disabled icon={iconTextItalic}>
          Italic
        </IxToggleButton>
        <IxToggleButton
          variant="tertiary"
          icon={iconTextUnderline}
          pressed={underlinePressed}
          onClick={handleUnderlineClick}
        >
          Underline
        </IxToggleButton>
        <IxToggleButton variant="tertiary" disabled loading>
          Strikethrough
        </IxToggleButton>
      </div>
      <p
        style={{
          fontWeight: boldPressed ? 'bold' : 'normal',
          textDecoration: underlinePressed ? 'underline' : 'none',
        }}
      >
        Lorem ipsum text
      </p>
    </>
  );
};
```

#### toggle-button-tertiary.scoped.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Angular Examples

#### toggle-button-tertiary.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <div class="button-container">
      <ix-toggle-button
        variant="tertiary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="tertiary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        variant="tertiary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="tertiary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./toggle-button-tertiary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### toggle-button-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Angular Standalone Examples

#### toggle-button-tertiary.ts
```ts
import { Component } from '@angular/core';
import { IxToggleButton } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxToggleButton],
  template: `
    <div class="button-container">
      <ix-toggle-button
        variant="tertiary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="tertiary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        variant="tertiary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="tertiary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p
      [style.fontWeight]="boldPressed ? 'bold' : 'normal'"
      [style.text-decoration]="underlinePressed ? 'underline' : 'none'"
    >
      Lorem ipsum text
    </p>
  `,
  styleUrls: ['./toggle-button-tertiary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### toggle-button-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Vue Examples

#### toggle-button-tertiary.vue
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import { IxToggleButton } from '@siemens/ix-vue';

const boldPressed = ref(false);
const underlinePressed = ref(true);

const handleBoldClick = () => {
  boldPressed.value = !boldPressed.value;
};

const handleUnderlineClick = () => {
  underlinePressed.value = !underlinePressed.value;
};

const paragraphStyle = computed(() => ({
  fontWeight: boldPressed.value ? 'bold' : 'normal',
  textDecoration: underlinePressed.value ? 'underline' : 'none',
}));
</script>

<style scoped src="./toggle-button-tertiary.css"></style>

<template>
  <div class="button-container">
    <IxToggleButton
      variant="tertiary"
      :icon="iconTextBold"
      :pressed="boldPressed"
      @click="handleBoldClick"
    >
      Bold
    </IxToggleButton>
    <IxToggleButton variant="tertiary" disabled :icon="iconTextItalic">
      Italic
    </IxToggleButton>
    <IxToggleButton
      variant="tertiary"
      :icon="iconTextUnderline"
      :pressed="underlinePressed"
      @click="handleUnderlineClick"
    >
      Underline
    </IxToggleButton>
    <IxToggleButton variant="tertiary" disabled loading>
      Strikethrough
    </IxToggleButton>
  </div>
  <p :style="paragraphStyle">Lorem ipsum text</p>
</template>
```

#### toggle-button-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### HTML Examples

#### toggle-button-tertiary.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Toggle button tertiary example</title>
    <link rel="stylesheet" href="./toggle-button-tertiary.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      });
    </script>
  </head>
  <body>
    <div class="button-container">
      <ix-toggle-button id="boldButton" variant="tertiary" icon="text-bold"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="tertiary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        id="underlineButton"
        variant="tertiary"
        icon="text-underline"
        pressed
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="tertiary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p id="loremIpsum">Lorem ipsum text</p>
    <script type="module">
      import './init.js';

      document.addEventListener('DOMContentLoaded', function () {
        const boldButton = document.getElementById('boldButton');
        const underlineButton = document.getElementById('underlineButton');
        const loremIpsum = document.getElementById('loremIpsum');

        function updateStyle() {
          loremIpsum.style.fontWeight = boldButton.hasAttribute('pressed')
            ? 'bold'
            : 'normal';
          loremIpsum.style.textDecoration = underlineButton.hasAttribute(
            'pressed'
          )
            ? 'underline'
            : 'none';
        }

        updateStyle();

        boldButton.addEventListener('click', function () {
          boldButton.toggleAttribute('pressed');
          updateStyle();
        });

        underlineButton.addEventListener('click', function () {
          underlineButton.toggleAttribute('pressed');
          updateStyle();
        });
      });
    </script>
  </body>
</html>
```

#### toggle-button-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

## Subtle secondary

### React Examples

#### toggle-button-subtle-secondary.tsx
```tsx
import './toggle-button-subtle-secondary.scoped.css';

import { IxToggleButton } from '@siemens/ix-react';
import { useState } from 'react';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';

export default () => {
  const [boldPressed, setBoldPressed] = useState(false);
  const [underlinePressed, setUnderlinePressed] = useState(true);

  const handleBoldClick = () => {
    setBoldPressed(!boldPressed);
  };

  const handleUnderlineClick = () => {
    setUnderlinePressed(!underlinePressed);
  };
  return (
    <>
      <div className="button-container">
        <IxToggleButton
          variant="subtle-secondary"
          icon={iconTextBold}
          pressed={boldPressed}
          onClick={handleBoldClick}
        >
          Bold
        </IxToggleButton>
        <IxToggleButton variant="subtle-secondary" disabled icon={iconTextItalic}>
          Italic
        </IxToggleButton>
        <IxToggleButton
          variant="subtle-secondary"
          icon={iconTextUnderline}
          pressed={underlinePressed}
          onClick={handleUnderlineClick}
        >
          Underline
        </IxToggleButton>
        <IxToggleButton variant="subtle-secondary" disabled loading>
          Strikethrough
        </IxToggleButton>
      </div>
      <p
        style={{
          fontWeight: boldPressed ? 'bold' : 'normal',
          textDecoration: underlinePressed ? 'underline' : 'none',
        }}
      >
        Lorem ipsum text
      </p>
    </>
  );
};
```

#### toggle-button-subtle-secondary.scoped.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Angular Examples

#### toggle-button-subtle-secondary.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <div class="button-container">
      <ix-toggle-button
        variant="subtle-secondary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-secondary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        variant="subtle-secondary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-secondary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./toggle-button-subtle-secondary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### toggle-button-subtle-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Angular Standalone Examples

#### toggle-button-subtle-secondary.ts
```ts
import { Component } from '@angular/core';
import { IxToggleButton } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxToggleButton],
  template: `
    <div class="button-container">
      <ix-toggle-button
        variant="subtle-secondary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-secondary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        variant="subtle-secondary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-secondary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p
      [style.fontWeight]="boldPressed ? 'bold' : 'normal'"
      [style.text-decoration]="underlinePressed ? 'underline' : 'none'"
    >
      Lorem ipsum text
    </p>
  `,
  styleUrls: ['./toggle-button-subtle-secondary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### toggle-button-subtle-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Vue Examples

#### toggle-button-subtle-secondary.vue
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import { IxToggleButton } from '@siemens/ix-vue';

const boldPressed = ref(false);
const underlinePressed = ref(true);

const handleBoldClick = () => {
  boldPressed.value = !boldPressed.value;
};

const handleUnderlineClick = () => {
  underlinePressed.value = !underlinePressed.value;
};

const paragraphStyle = computed(() => ({
  fontWeight: boldPressed.value ? 'bold' : 'normal',
  textDecoration: underlinePressed.value ? 'underline' : 'none',
}));
</script>

<style scoped src="./toggle-button-subtle-secondary.css"></style>

<template>
  <div class="button-container">
    <IxToggleButton
      variant="subtle-secondary"
      :icon="iconTextBold"
      :pressed="boldPressed"
      @click="handleBoldClick"
    >
      Bold
    </IxToggleButton>
    <IxToggleButton variant="subtle-secondary" disabled :icon="iconTextItalic">
      Italic
    </IxToggleButton>
    <IxToggleButton
      variant="subtle-secondary"
      :icon="iconTextUnderline"
      :pressed="underlinePressed"
      @click="handleUnderlineClick"
    >
      Underline
    </IxToggleButton>
    <IxToggleButton variant="subtle-secondary" disabled loading>
      Strikethrough
    </IxToggleButton>
  </div>
  <p :style="paragraphStyle">Lorem ipsum text</p>
</template>
```

#### toggle-button-subtle-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### HTML Examples

#### toggle-button-subtle-secondary.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Toggle button subtle secondary example</title>
    <link rel="stylesheet" href="./toggle-button-subtle-secondary.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      });
    </script>
  </head>
  <body>
    <div class="button-container">
      <ix-toggle-button
        id="boldButton"
        variant="subtle-secondary"
        icon="text-bold"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-secondary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        id="underlineButton"
        variant="subtle-secondary"
        icon="text-underline"
        pressed
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-secondary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p id="loremIpsum">Lorem ipsum text</p>
    <script type="module">
      import './init.js';

      document.addEventListener('DOMContentLoaded', function () {
        const boldButton = document.getElementById('boldButton');
        const underlineButton = document.getElementById('underlineButton');
        const loremIpsum = document.getElementById('loremIpsum');

        function updateStyle() {
          loremIpsum.style.fontWeight = boldButton.hasAttribute('pressed')
            ? 'bold'
            : 'normal';
          loremIpsum.style.textDecoration = underlineButton.hasAttribute(
            'pressed'
          )
            ? 'underline'
            : 'none';
        }

        updateStyle();

        boldButton.addEventListener('click', function () {
          boldButton.toggleAttribute('pressed');
          updateStyle();
        });

        underlineButton.addEventListener('click', function () {
          underlineButton.toggleAttribute('pressed');
          updateStyle();
        });
      });
    </script>
  </body>
</html>
```

#### toggle-button-subtle-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

## Subtle tertiary

### React Examples

#### toggle-button-subtle-tertiary.tsx
```tsx
import './toggle-button-subtle-tertiary.scoped.css';

import { IxToggleButton } from '@siemens/ix-react';
import { useState } from 'react';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';

export default () => {
  const [boldPressed, setBoldPressed] = useState(false);
  const [underlinePressed, setUnderlinePressed] = useState(true);

  const handleBoldClick = () => {
    setBoldPressed(!boldPressed);
  };

  const handleUnderlineClick = () => {
    setUnderlinePressed(!underlinePressed);
  };
  return (
    <>
      <div className="button-container">
        <IxToggleButton
          variant="subtle-tertiary"
          icon={iconTextBold}
          pressed={boldPressed}
          onClick={handleBoldClick}
        >
          Bold
        </IxToggleButton>
        <IxToggleButton variant="subtle-tertiary" disabled icon={iconTextItalic}>
          Italic
        </IxToggleButton>
        <IxToggleButton
          variant="subtle-tertiary"
          icon={iconTextUnderline}
          pressed={underlinePressed}
          onClick={handleUnderlineClick}
        >
          Underline
        </IxToggleButton>
        <IxToggleButton variant="subtle-tertiary" disabled loading>
          Strikethrough
        </IxToggleButton>
      </div>
      <p
        style={{
          fontWeight: boldPressed ? 'bold' : 'normal',
          textDecoration: underlinePressed ? 'underline' : 'none',
        }}
      >
        Lorem ipsum text
      </p>
    </>
  );
};
```

#### toggle-button-subtle-tertiary.scoped.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Angular Examples

#### toggle-button-subtle-tertiary.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <div class="button-container">
      <ix-toggle-button
        variant="subtle-tertiary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-tertiary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        variant="subtle-tertiary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-tertiary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./toggle-button-subtle-tertiary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### toggle-button-subtle-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Angular Standalone Examples

#### toggle-button-subtle-tertiary.ts
```ts
import { Component } from '@angular/core';
import { IxToggleButton } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxToggleButton],
  template: `
    <div class="button-container">
      <ix-toggle-button
        variant="subtle-tertiary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-tertiary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        variant="subtle-tertiary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-tertiary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p
      [style.fontWeight]="boldPressed ? 'bold' : 'normal'"
      [style.text-decoration]="underlinePressed ? 'underline' : 'none'"
    >
      Lorem ipsum text
    </p>
  `,
  styleUrls: ['./toggle-button-subtle-tertiary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### toggle-button-subtle-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### Vue Examples

#### toggle-button-subtle-tertiary.vue
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import { IxToggleButton } from '@siemens/ix-vue';

const boldPressed = ref(false);
const underlinePressed = ref(true);

const handleBoldClick = () => {
  boldPressed.value = !boldPressed.value;
};

const handleUnderlineClick = () => {
  underlinePressed.value = !underlinePressed.value;
};

const paragraphStyle = computed(() => ({
  fontWeight: boldPressed.value ? 'bold' : 'normal',
  textDecoration: underlinePressed.value ? 'underline' : 'none',
}));
</script>

<style scoped src="./toggle-button-subtle-tertiary.css"></style>

<template>
  <div class="button-container">
    <IxToggleButton
      variant="subtle-tertiary"
      :icon="iconTextBold"
      :pressed="boldPressed"
      @click="handleBoldClick"
    >
      Bold
    </IxToggleButton>
    <IxToggleButton variant="subtle-tertiary" disabled :icon="iconTextItalic">
      Italic
    </IxToggleButton>
    <IxToggleButton
      variant="subtle-tertiary"
      :icon="iconTextUnderline"
      :pressed="underlinePressed"
      @click="handleUnderlineClick"
    >
      Underline
    </IxToggleButton>
    <IxToggleButton variant="subtle-tertiary" disabled loading> Strikethrough </IxToggleButton>
  </div>
  <p :style="paragraphStyle">Lorem ipsum text</p>
</template>
```

#### toggle-button-subtle-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

### HTML Examples

#### toggle-button-subtle-tertiary.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Toggle button subtle tertiary example</title>
    <link rel="stylesheet" href="./toggle-button-subtle-tertiary.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      });
    </script>
  </head>
  <body>
    <div class="button-container">
      <ix-toggle-button
        id="boldButton"
        variant="subtle-tertiary"
        icon="text-bold"
        >Bold</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-tertiary" disabled icon="text-italic"
        >Italic</ix-toggle-button
      >
      <ix-toggle-button
        id="underlineButton"
        variant="subtle-tertiary"
        icon="text-underline"
        pressed
        >Underline</ix-toggle-button
      >
      <ix-toggle-button variant="subtle-tertiary" disabled loading>
        Strikethrough
      </ix-toggle-button>
    </div>
    <p id="loremIpsum">Lorem ipsum text</p>
    <script type="module">
      import './init.js';

      document.addEventListener('DOMContentLoaded', function () {
        const boldButton = document.getElementById('boldButton');
        const underlineButton = document.getElementById('underlineButton');
        const loremIpsum = document.getElementById('loremIpsum');

        function updateStyle() {
          loremIpsum.style.fontWeight = boldButton.hasAttribute('pressed')
            ? 'bold'
            : 'normal';
          loremIpsum.style.textDecoration = underlineButton.hasAttribute(
            'pressed'
          )
            ? 'underline'
            : 'none';
        }

        updateStyle();

        boldButton.addEventListener('click', function () {
          boldButton.toggleAttribute('pressed');
          updateStyle();
        });

        underlineButton.addEventListener('click', function () {
          underlineButton.toggleAttribute('pressed');
          updateStyle();
        });
      });
    </script>
  </body>
</html>
```

#### toggle-button-subtle-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-toggle-button {
  margin: 0.25rem;
}
```

## Icon secondary

### React Examples

#### icon-toggle-button-secondary.tsx
```tsx
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import './icon-toggle-button-secondary.scoped.css';

import { IxIconToggleButton } from '@siemens/ix-react';
import { useState } from 'react';

export default () => {
  const [boldPressed, setBoldPressed] = useState(false);
  const [underlinePressed, setUnderlinePressed] = useState(true);

  const handleBoldClick = () => {
    setBoldPressed(!boldPressed);
  };

  const handleUnderlineClick = () => {
    setUnderlinePressed(!underlinePressed);
  };
  return (
    <>
      <div className="button-container">
        <IxIconToggleButton
          variant="secondary"
          icon={iconTextBold}
          pressed={boldPressed}
          onClick={handleBoldClick}
        >
          Bold
        </IxIconToggleButton>
        <IxIconToggleButton variant="secondary" disabled icon={iconTextItalic}>
          Italic
        </IxIconToggleButton>
        <IxIconToggleButton
          variant="secondary"
          icon={iconTextUnderline}
          pressed={underlinePressed}
          onClick={handleUnderlineClick}
        >
          Underline
        </IxIconToggleButton>
        <IxIconToggleButton variant="secondary" disabled loading>
          Strikethrough
        </IxIconToggleButton>
      </div>
      <p
        style={{
          fontWeight: boldPressed ? 'bold' : 'normal',
          textDecoration: underlinePressed ? 'underline' : 'none',
        }}
      >
        Lorem ipsum text
      </p>
    </>
  );
};
```

#### icon-toggle-button-secondary.scoped.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Angular Examples

#### icon-toggle-button-secondary.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <div class="button-container">
      <ix-icon-toggle-button
        variant="secondary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="secondary" disabled icon="text-italic"
        >Italic</ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        variant="secondary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="secondary" disabled loading>
        Strikethrough
      </ix-icon-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./icon-toggle-button-secondary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### icon-toggle-button-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Angular Standalone Examples

#### icon-toggle-button-secondary.ts
```ts
import { Component } from '@angular/core';
import { IxIconToggleButton } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxIconToggleButton],
  template: `
    <div class="button-container">
      <ix-icon-toggle-button
        variant="secondary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="secondary" disabled icon="text-italic"
        >Italic</ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        variant="secondary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="secondary" disabled loading>
        Strikethrough
      </ix-icon-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./icon-toggle-button-secondary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### icon-toggle-button-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Vue Examples

#### icon-toggle-button-secondary.vue
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import { IxIconToggleButton } from '@siemens/ix-vue';

const boldPressed = ref(false);
const underlinePressed = ref(true);

const handleBoldClick = () => {
  boldPressed.value = !boldPressed.value;
};

const handleUnderlineClick = () => {
  underlinePressed.value = !underlinePressed.value;
};

const paragraphStyle = computed(() => ({
  fontWeight: boldPressed.value ? 'bold' : 'normal',
  textDecoration: underlinePressed.value ? 'underline' : 'none',
}));
</script>

<style scoped src="./icon-toggle-button-secondary.css"></style>

<template>
  <div class="button-container">
    <IxIconToggleButton
      variant="secondary"
      :icon="iconTextBold"
      :pressed="boldPressed"
      @click="handleBoldClick"
    >
      Bold
    </IxIconToggleButton>
    <IxIconToggleButton variant="secondary" disabled :icon="iconTextItalic">
      Italic
    </IxIconToggleButton>
    <IxIconToggleButton
      variant="secondary"
      :icon="iconTextUnderline"
      :pressed="underlinePressed"
      @click="handleUnderlineClick"
    >
      Underline
    </IxIconToggleButton>
    <IxIconToggleButton variant="secondary" disabled loading>
      Strikethrough
    </IxIconToggleButton>
  </div>
  <p :style="paragraphStyle">Lorem ipsum text</p>
</template>
```

#### icon-toggle-button-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### HTML Examples

#### icon-toggle-button-secondary.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Icon toggle button secondary example</title>
    <link rel="stylesheet" href="./icon-toggle-button-secondary.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      });
    </script>
  </head>
  <body>
   <div class="button-container">
      <ix-icon-toggle-button
        variant="secondary"
        id="boldButton"
        icon="text-bold"
        ></ix-icon-toggle-button>
      <ix-icon-toggle-button
        variant="secondary"
        disabled
        icon="text-italic"
        ></ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        variant="secondary"
        id="underlineButton"
        icon="text-underline"
        pressed
        ></ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="secondary" disabled loading>
      </ix-icon-toggle-button>
    </div>
    <p id="loremIpsum">Lorem ipsum text</p>
    <script type="module">
      import './init.js';

      document.addEventListener('DOMContentLoaded', function () {
        const boldButton = document.getElementById('boldButton');
        const underlineButton = document.getElementById('underlineButton');
        const loremIpsum = document.getElementById('loremIpsum');

        function updateStyle() {
          loremIpsum.style.fontWeight = boldButton.hasAttribute('pressed')
            ? 'bold'
            : 'normal';
          loremIpsum.style.textDecoration = underlineButton.hasAttribute(
            'pressed'
          )
            ? 'underline'
            : 'none';
        }

        updateStyle();

        boldButton.addEventListener('click', function () {
          boldButton.toggleAttribute('pressed');
          updateStyle();
        });

        underlineButton.addEventListener('click', function () {
          underlineButton.toggleAttribute('pressed');
          updateStyle();
        });
      });
    </script>
  </body>
</html>
```

#### icon-toggle-button-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

## Icon tertiary

### React Examples

#### icon-toggle-button-tertiary.tsx
```tsx
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import './icon-toggle-button-tertiary.scoped.css';

import { IxIconToggleButton } from '@siemens/ix-react';
import { useState } from 'react';

export default () => {
  const [boldPressed, setBoldPressed] = useState(false);
  const [underlinePressed, setUnderlinePressed] = useState(true);

  const handleBoldClick = () => {
    setBoldPressed(!boldPressed);
  };

  const handleUnderlineClick = () => {
    setUnderlinePressed(!underlinePressed);
  };
  return (
    <>
      <div className="button-container">
        <IxIconToggleButton
          variant="tertiary"
          icon={iconTextBold}
          pressed={boldPressed}
          onClick={handleBoldClick}
        >
          Bold
        </IxIconToggleButton>
        <IxIconToggleButton variant="tertiary" disabled icon={iconTextItalic}>
          Italic
        </IxIconToggleButton>
        <IxIconToggleButton
          variant="tertiary"
          icon={iconTextUnderline}
          pressed={underlinePressed}
          onClick={handleUnderlineClick}
        >
          Underline
        </IxIconToggleButton>
        <IxIconToggleButton variant="tertiary" disabled loading>
          Strikethrough
        </IxIconToggleButton>
      </div>
      <p
        style={{
          fontWeight: boldPressed ? 'bold' : 'normal',
          textDecoration: underlinePressed ? 'underline' : 'none',
        }}
      >
        Lorem ipsum text
      </p>
    </>
  );
};
```

#### icon-toggle-button-tertiary.scoped.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Angular Examples

#### icon-toggle-button-tertiary.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <div class="button-container">
      <ix-icon-toggle-button
        variant="tertiary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="tertiary" disabled icon="text-italic"
        >Italic</ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        variant="tertiary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="tertiary" disabled loading>
        Strikethrough
      </ix-icon-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./icon-toggle-button-tertiary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### icon-toggle-button-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Angular Standalone Examples

#### icon-toggle-button-tertiary.ts
```ts
import { Component } from '@angular/core';
import { IxIconToggleButton } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxIconToggleButton],
  template: `
    <div class="button-container">
      <ix-icon-toggle-button
        variant="tertiary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="tertiary" disabled icon="text-italic"
        >Italic</ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        variant="tertiary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="tertiary" disabled loading>
        Strikethrough
      </ix-icon-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./icon-toggle-button-tertiary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### icon-toggle-button-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Vue Examples

#### icon-toggle-button-tertiary.vue
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import { IxIconToggleButton } from '@siemens/ix-vue';

const boldPressed = ref(false);
const underlinePressed = ref(true);

const handleBoldClick = () => {
  boldPressed.value = !boldPressed.value;
};

const handleUnderlineClick = () => {
  underlinePressed.value = !underlinePressed.value;
};

const paragraphStyle = computed(() => ({
  fontWeight: boldPressed.value ? 'bold' : 'normal',
  textDecoration: underlinePressed.value ? 'underline' : 'none',
}));
</script>

<style scoped src="./icon-toggle-button-tertiary.css"></style>

<template>
  <div class="button-container">
    <IxIconToggleButton
      variant="tertiary"
      :icon="iconTextBold"
      :pressed="boldPressed"
      @click="handleBoldClick"
    >
      Bold
    </IxIconToggleButton>
    <IxIconToggleButton variant="tertiary" disabled :icon="iconTextItalic">
      Italic
    </IxIconToggleButton>
    <IxIconToggleButton
      variant="tertiary"
      :icon="iconTextUnderline"
      :pressed="underlinePressed"
      @click="handleUnderlineClick"
    >
      Underline
    </IxIconToggleButton>
    <IxIconToggleButton variant="tertiary" disabled loading>
      Strikethrough
    </IxIconToggleButton>
  </div>
  <p :style="paragraphStyle">Lorem ipsum text</p>
</template>
```

#### icon-toggle-button-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### HTML Examples

#### icon-toggle-button-tertiary.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Icon toggle button tertiary example</title>
    <link rel="stylesheet" href="./icon-toggle-button-tertiary.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      });
    </script>
  </head>
  <body>
    <div class="button-container">
      <ix-icon-toggle-button
        id="boldButton"
        variant="tertiary"
        icon="text-bold"
        ></ix-icon-toggle-button>
      <ix-icon-toggle-button
        variant="tertiary"
        disabled
        icon="text-italic"
        ></ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        id="underlineButton"
        variant="tertiary"
        icon="text-underline"
        pressed
        ></ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="tertiary" disabled loading>
      </ix-icon-toggle-button>
    </div>
    <p id="loremIpsum">Lorem ipsum text</p>
    <script type="module">
      import './init.js';

      document.addEventListener('DOMContentLoaded', function () {
        const boldButton = document.getElementById('boldButton');
        const underlineButton = document.getElementById('underlineButton');
        const loremIpsum = document.getElementById('loremIpsum');

        function updateStyle() {
          loremIpsum.style.fontWeight = boldButton.hasAttribute('pressed')
            ? 'bold'
            : 'normal';
          loremIpsum.style.textDecoration = underlineButton.hasAttribute(
            'pressed'
          )
            ? 'underline'
            : 'none';
        }

        updateStyle();

        boldButton.addEventListener('click', function () {
          boldButton.toggleAttribute('pressed');
          updateStyle();
        });

        underlineButton.addEventListener('click', function () {
          underlineButton.toggleAttribute('pressed');
          updateStyle();
        });
      });
    </script>
  </body>
</html>
```

#### icon-toggle-button-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

## Icon subtle secondary

### React Examples

#### icon-toggle-button-subtle-secondary.tsx
```tsx
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import './icon-toggle-button-subtle-secondary.scoped.css';

import { IxIconToggleButton } from '@siemens/ix-react';
import { useState } from 'react';

export default () => {
  const [boldPressed, setBoldPressed] = useState(false);
  const [underlinePressed, setUnderlinePressed] = useState(true);

  const handleBoldClick = () => {
    setBoldPressed(!boldPressed);
  };

  const handleUnderlineClick = () => {
    setUnderlinePressed(!underlinePressed);
  };
  return (
    <>
      <div className="button-container">
        <IxIconToggleButton
          variant="subtle-secondary"
          icon={iconTextBold}
          pressed={boldPressed}
          onClick={handleBoldClick}
        >
          Bold
        </IxIconToggleButton>
        <IxIconToggleButton variant="subtle-secondary" disabled icon={iconTextItalic}>
          Italic
        </IxIconToggleButton>
        <IxIconToggleButton
          variant="subtle-secondary"
          icon={iconTextUnderline}
          pressed={underlinePressed}
          onClick={handleUnderlineClick}
        >
          Underline
        </IxIconToggleButton>
        <IxIconToggleButton variant="subtle-secondary" disabled loading>
          Strikethrough
        </IxIconToggleButton>
      </div>
      <p
        style={{
          fontWeight: boldPressed ? 'bold' : 'normal',
          textDecoration: underlinePressed ? 'underline' : 'none',
        }}
      >
        Lorem ipsum text
      </p>
    </>
  );
};
```

#### icon-toggle-button-subtle-secondary.scoped.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Angular Examples

#### icon-toggle-button-subtle-secondary.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <div class="button-container">
      <ix-icon-toggle-button
        variant="subtle-secondary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="subtle-secondary" disabled icon="text-italic"
        >Italic</ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        variant="subtle-secondary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="subtle-secondary" disabled loading>
        Strikethrough
      </ix-icon-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./icon-toggle-button-subtle-secondary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### icon-toggle-button-subtle-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Angular Standalone Examples

#### icon-toggle-button-subtle-secondary.ts
```ts
import { Component } from '@angular/core';
import { IxIconToggleButton } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxIconToggleButton],
  template: `
    <div class="button-container">
      <ix-icon-toggle-button
        variant="subtle-secondary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="subtle-secondary" disabled icon="text-italic"
        >Italic</ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        variant="subtle-secondary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="subtle-secondary" disabled loading>
        Strikethrough
      </ix-icon-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./icon-toggle-button-subtle-secondary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### icon-toggle-button-subtle-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Vue Examples

#### icon-toggle-button-subtle-secondary.vue
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import { IxIconToggleButton } from '@siemens/ix-vue';

const boldPressed = ref(false);
const underlinePressed = ref(true);

const handleBoldClick = () => {
  boldPressed.value = !boldPressed.value;
};

const handleUnderlineClick = () => {
  underlinePressed.value = !underlinePressed.value;
};

const paragraphStyle = computed(() => ({
  fontWeight: boldPressed.value ? 'bold' : 'normal',
  textDecoration: underlinePressed.value ? 'underline' : 'none',
}));
</script>

<style scoped src="./icon-toggle-button-subtle-secondary.css"></style>

<template>
  <div class="button-container">
    <IxIconToggleButton
      variant="subtle-secondary"
      :icon="iconTextBold"
      :pressed="boldPressed"
      @click="handleBoldClick"
    >
      Bold
    </IxIconToggleButton>
    <IxIconToggleButton
      variant="subtle-secondary"
      disabled
      :icon="iconTextItalic"
    >
      Italic
    </IxIconToggleButton>
    <IxIconToggleButton
      variant="subtle-secondary"
      :icon="iconTextUnderline"
      :pressed="underlinePressed"
      @click="handleUnderlineClick"
    >
      Underline
    </IxIconToggleButton>
    <IxIconToggleButton variant="subtle-secondary" disabled loading>
      Strikethrough
    </IxIconToggleButton>
  </div>
  <p :style="paragraphStyle">Lorem ipsum text</p>
</template>
```

#### icon-toggle-button-subtle-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### HTML Examples

#### icon-toggle-button-subtle-secondary.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Icon toggle button subtle secondary example</title>
    <link rel="stylesheet" href="./icon-toggle-button-subtle-secondary.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      });
    </script>
  </head>
  <body>
    <div class="button-container">
      <ix-icon-toggle-button
        id="boldButton"
        variant="subtle-secondary"
        icon="text-bold"
        ></ix-icon-toggle-button>
      <ix-icon-toggle-button
        variant="subtle-secondary"
        disabled
        icon="text-italic"
        ></ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        id="underlineButton"
        variant="subtle-secondary"
        icon="text-underline"
        pressed
        ></ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="subtle-secondary" disabled loading>
      </ix-icon-toggle-button>
    </div>
    <p id="loremIpsum">Lorem ipsum text</p>
    <script type="module">
      import './init.js';

      document.addEventListener('DOMContentLoaded', function () {
        const boldButton = document.getElementById('boldButton');
        const underlineButton = document.getElementById('underlineButton');
        const loremIpsum = document.getElementById('loremIpsum');

        function updateStyle() {
          loremIpsum.style.fontWeight = boldButton.hasAttribute('pressed')
            ? 'bold'
            : 'normal';
          loremIpsum.style.textDecoration = underlineButton.hasAttribute(
            'pressed'
          )
            ? 'underline'
            : 'none';
        }

        updateStyle();

        boldButton.addEventListener('click', function () {
          boldButton.toggleAttribute('pressed');
          updateStyle();
        });

        underlineButton.addEventListener('click', function () {
          underlineButton.toggleAttribute('pressed');
          updateStyle();
        });
      });
    </script>
  </body>
</html>
```

#### icon-toggle-button-subtle-secondary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

## Icon subtle tertiary

### React Examples

#### icon-toggle-button-subtle-tertiary.tsx
```tsx
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import './icon-toggle-button-subtle-tertiary.scoped.css';

import { IxIconToggleButton } from '@siemens/ix-react';
import { useState } from 'react';

export default () => {
  const [boldPressed, setBoldPressed] = useState(false);
  const [underlinePressed, setUnderlinePressed] = useState(true);

  const handleBoldClick = () => {
    setBoldPressed(!boldPressed);
  };

  const handleUnderlineClick = () => {
    setUnderlinePressed(!underlinePressed);
  };
  return (
    <>
      <div className="button-container">
        <IxIconToggleButton
          variant="subtle-tertiary"
          icon={iconTextBold}
          pressed={boldPressed}
          onClick={handleBoldClick}
        >
          Bold
        </IxIconToggleButton>
        <IxIconToggleButton variant="subtle-tertiary" disabled icon={iconTextItalic}>
          Italic
        </IxIconToggleButton>
        <IxIconToggleButton
          variant="subtle-tertiary"
          icon={iconTextUnderline}
          pressed={underlinePressed}
          onClick={handleUnderlineClick}
        >
          Underline
        </IxIconToggleButton>
        <IxIconToggleButton variant="subtle-tertiary" disabled loading>
          Strikethrough
        </IxIconToggleButton>
      </div>
      <p
        style={{
          fontWeight: boldPressed ? 'bold' : 'normal',
          textDecoration: underlinePressed ? 'underline' : 'none',
        }}
      >
        Lorem ipsum text
      </p>
    </>
  );
};
```

#### icon-toggle-button-subtle-tertiary.scoped.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Angular Examples

#### icon-toggle-button-subtle-tertiary.ts
```ts
import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-example',
  template: `
    <div class="button-container">
      <ix-icon-toggle-button
        variant="subtle-tertiary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="subtle-tertiary" disabled icon="text-italic"
        >Italic</ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        variant="subtle-tertiary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="subtle-tertiary" disabled loading>
        Strikethrough
      </ix-icon-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./icon-toggle-button-subtle-tertiary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### icon-toggle-button-subtle-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Angular Standalone Examples

#### icon-toggle-button-subtle-tertiary.ts
```ts
import { Component } from '@angular/core';
import { IxIconToggleButton } from '@siemens/ix-angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IxIconToggleButton],
  template: `
    <div class="button-container">
      <ix-icon-toggle-button
        variant="subtle-tertiary"
        icon="text-bold"
        [pressed]="boldPressed"
        (click)="handleBoldClick()"
        >Bold</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="subtle-tertiary" disabled icon="text-italic"
        >Italic</ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        variant="subtle-tertiary"
        icon="text-underline"
        [pressed]="underlinePressed"
        (click)="handleUnderlineClick()"
        >Underline</ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="subtle-tertiary" disabled loading>
        Strikethrough
      </ix-icon-toggle-button>
    </div>
    <p [style.fontWeight]="boldPressed ? 'bold' : 'normal'" [style.text-decoration]="underlinePressed ? 'underline' : 'none'">Lorem ipsum text</p>
  `,
  styleUrls: ['./icon-toggle-button-subtle-tertiary.css'],
})
export default class Buttons {
  boldPressed = false;
  underlinePressed = true;

  handleBoldClick() {
    this.boldPressed = !this.boldPressed;
  }

  handleUnderlineClick() {
    this.underlinePressed = !this.underlinePressed;
  }
}
```

#### icon-toggle-button-subtle-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### Vue Examples

#### icon-toggle-button-subtle-tertiary.vue
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  iconTextBold,
  iconTextItalic,
  iconTextUnderline,
} from '@siemens/ix-icons/icons';
import { IxIconToggleButton } from '@siemens/ix-vue';

const boldPressed = ref(false);
const underlinePressed = ref(true);

const handleBoldClick = () => {
  boldPressed.value = !boldPressed.value;
};

const handleUnderlineClick = () => {
  underlinePressed.value = !underlinePressed.value;
};

const paragraphStyle = computed(() => ({
  fontWeight: boldPressed.value ? 'bold' : 'normal',
  textDecoration: underlinePressed.value ? 'underline' : 'none',
}));
</script>

<style scoped src="./icon-toggle-button-subtle-tertiary.css"></style>

<template>
  <div class="button-container">
    <IxIconToggleButton
      variant="subtle-tertiary"
      :icon="iconTextBold"
      :pressed="boldPressed"
      @click="handleBoldClick"
    >
      Bold
    </IxIconToggleButton>
    <IxIconToggleButton
      variant="subtle-tertiary"
      disabled
      :icon="iconTextItalic"
    >
      Italic
    </IxIconToggleButton>
    <IxIconToggleButton
      variant="subtle-tertiary"
      :icon="iconTextUnderline"
      :pressed="underlinePressed"
      @click="handleUnderlineClick"
    >
      Underline
    </IxIconToggleButton>
    <IxIconToggleButton variant="subtle-tertiary" disabled loading>
      Strikethrough
    </IxIconToggleButton>
  </div>
  <p :style="paragraphStyle">Lorem ipsum text</p>
</template>
```

#### icon-toggle-button-subtle-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

### HTML Examples

#### icon-toggle-button-subtle-tertiary.html
```html
<!DOCTYPE html>
<html lang="en" data-ix-theme="community" data-ix-color-schema="system">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Icon toggle button subtle tertiary example</title>
    <link rel="stylesheet" href="./icon-toggle-button-subtle-tertiary.css" />
    <script type="module">
      import { addIcons } from '@siemens/ix-icons';
      import {
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      } from '@siemens/ix-icons/icons';
      addIcons({
        iconTextBold,
        iconTextItalic,
        iconTextUnderline,
      });
    </script>
  </head>
  <body>
    <div class="button-container">
      <ix-icon-toggle-button
        id="boldButton"
        variant="subtle-tertiary"
        icon="text-bold"
        ></ix-icon-toggle-button>
      <ix-icon-toggle-button
        variant="subtle-tertiary"
        disabled
        icon="text-italic"
        ></ix-icon-toggle-button
      >
      <ix-icon-toggle-button
        id="underlineButton"
        variant="subtle-tertiary"
        icon="text-underline"
        pressed
        ></ix-icon-toggle-button
      >
      <ix-icon-toggle-button variant="subtle-tertiary" disabled loading>
      </ix-icon-toggle-button>
    </div>
    <p id="loremIpsum">Lorem ipsum text</p>
    <script type="module">
      import './init.js';
      document.addEventListener('DOMContentLoaded', function () {
        const boldButton = document.getElementById('boldButton');
        const underlineButton = document.getElementById('underlineButton');
        const loremIpsum = document.getElementById('loremIpsum');

        function updateStyle() {
          loremIpsum.style.fontWeight = boldButton.hasAttribute('pressed')
            ? 'bold'
            : 'normal';
          loremIpsum.style.textDecoration = underlineButton.hasAttribute(
            'pressed'
          )
            ? 'underline'
            : 'none';
        }

        updateStyle();

        boldButton.addEventListener('click', function () {
          boldButton.toggleAttribute('pressed');
          updateStyle();
        });

        underlineButton.addEventListener('click', function () {
          underlineButton.toggleAttribute('pressed');
          updateStyle();
        });
      });
    </script>
  </body>
</html>
```

#### icon-toggle-button-subtle-tertiary.css
```css
body {
  display: flex;
  flex-direction: column;
}

.button-container {
  display: flex;
  margin-bottom: 1rem;
}

ix-icon-toggle-button {
  margin: 0.25rem;
}
```

## API for ix-toggle-button

Figma main component ID: `8994:173458` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default |
| --- | --- | --- | --- | --- |
| disabled | { "Disable the button" } | disabled | boolean | false |
| icon | { "Icon name" } | icon | string \| undefined |  |
| iconRight | { "Icon name for the right side of the button" } | icon-right | string \| undefined |  |
| loading | { "Loading button" } | loading | boolean | false |
| pressed | { "Show button as pressed" } | pressed | boolean | false |
| variant | { "Button variant." } | variant | "primary" \| "secondary" \| "subtle-primary" \| "subtle-secondary" \| "subtle-tertiary" \| "tertiary" | 'subtle-primary' |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| pressedChange | { "Pressed change event" } | pressedChange | boolean |

### Slot

| Name | Description |
| --- | --- |
| default | { "Toggle button label." } |

## API for ix-icon-toggle-button

Figma main component ID: `107597:25227` (node ID of the matching main component in the IX Figma library; use it to map Figma design specs to this component).

### Properties

| Name | Description | Attribute | Type | Default | Notes |
| --- | --- | --- | --- | --- | --- |
| disabled | { "Disable the button" } | disabled | boolean | false |  |
| ghost | { "Button with no background or outline" } | ghost | boolean | false |  |
| icon | { "Icon name" } | icon | string \| undefined |  |  |
| loading | { "Loading button" } | loading | boolean | false |  |
| outline | { "Outline button" } | outline | boolean | false |  |
| oval | { "Button in oval shape" } | oval | boolean | false |  |
| pressed | { "Show button as pressed" } | pressed | boolean | false |  |
| size | { "Size of icon in button.\n\n`12` and `16` shrink the control. `20` and `24` keep a 32×32 control.\n\nDefaults to `20`." } | size | "12" \| "16" \| "20" \| "24" | '20' | Breaking change in v6.0.0: Default changed to 20 |
| variant | { "Button variant." } | variant | "danger-primary" \| "danger-secondary" \| "danger-tertiary" \| "primary" \| "secondary" \| "subtle-primary" \| "subtle-secondary" \| "subtle-tertiary" \| "tertiary" | 'subtle-primary' |  |

### Events

| Name | Description | Event | Detail |
| --- | --- | --- | --- |
| pressedChange | { "Pressed change event" } | pressedChange | boolean |
