---
doc-type: 'tab-item'
description: 'Usage guide for the ix-action-card, ix-push-card, ix-card'
---
# Card - Usage

Cards make it easy for users to quickly scan small chunks of information. We typically use cards to create dashboards or modular, flexible designs that adapt seamlessly to various screen sizes. Additionally, cards can be used to draw attention to important content and serve as an entry point to deeper levels of navigation or detailed views.

We offer three types of cards:
1. **Cards:** Use flexibly to display various types of content, e.g. images, charts or key data.
2. **Action cards:** Use to trigger key actions, similar to [buttons](../button).
3. **Push cards:** Use to display notifications and additional content related to the notification value.

![Card - anatomy](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Documentation-illustrations?node-id=7006-24531&t=jxTcJOGghqA7qt1M-4)

**Card**
1. Card container
2. Card content

![Action card - anatomy](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Documentation-illustrations?node-id=7007-858&t=jxTcJOGghqA7qt1M-11)

**Action card**
1. Icon
2. Heading
3. Subheading

![Push card - anatomy](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Documentation-illustrations?node-id=858-4956&t=jxTcJOGghqA7qt1M-4)

**Push card**
1. Icon
2. Notification
3. Heading
4. Subheading
5. Expand area
6. Expandable content

## Variants

Cards can either be outlined or filled.

* Outline: Use as default for a balanced and subtle appearance.
* Filled: Use when the card needs a solid background to remain distinct from the surface behind it.

Cards are available in eight status variants:

* Critical
* Danger
* Warning
* Caution
* Success
* Information
* Neutral
* Accent

Each variant emphasizes different aspects to guide the user's attention. These variants differ visually through the presence of an outline and a distinct color indicator, but they all follow the same interaction pattern.

![Card variants](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Pattern-Illustrations?type=design&node-id=858-4969&mode=design&t=RDimbEsIHFIXIByo-1)

## Options

- **Card:**
  - **Outline:** Use the boolean property to show the card in an outline variant without any fill color.
  - **Selected:** Use the selected state to indicate that the corresponding action is currently active.
  - **Content area:** Cards can contain various types of content, e.g. images, charts, key data. It is positioned below the heading and subheading. We recommend a horizontal padding of `--si-sys-sizing-spacing-x-60` or vertical padding of `--si-sys-sizing-spacing-y-60`.
- **Action card & push card**:
	- **Selected (action card only):** Use the selected state in action cards to indicate that the corresponding action is currently active.
	- **Icon:** Use icons that are widely recognized by users for the intended action.
	- **Notification (push card only):** By default, push cards display a notification value at the top of the container. This value is logically related to the items displayed in the expanding content area.
	- **Heading:** Display a heading in the top-left corner of the container.
	- **Subheading:** Display a subheading below the heading to provide additional context.
	- **Expandable content (push card only):** Push cards can include an expandable content area that reveals additional information when expanded. This area is positioned below the subheading and is hidden by default.

## Behavior in context

- **Interaction:** As a general rule, the entire card container is interactive and clickable. If the card also contains interactive elements, the corresponding actions are triggered.
- **Size:**
	- By default, cards have a fixed width and height. However, content overflow is not managed automatically, so the card size must be manually adjusted.
	- Action cards have a default width and height which can be adjusted to fit nicely in layouts.
	- Push cards have a fixed height and a default width. The width can be adjusted as needed.
- **Placement:** We typically group cards using [grids](../layout-grid) or [card lists](../card-list) and position them in the top-left of their container.

![Card examples](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Pattern-Illustrations?type=design&node-id=1329-26613&mode=design&t=sOZRNgWt7R52iLSF-1)
## States

Cards have four states: Default, hover, active and focused.

![Card states](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Pattern-Illustrations?type=design&node-id=858-4979&mode=design&t=RDimbEsIHFIXIByo-1)

## Dos and Don’ts

<div class="dos-and-donts">
  <div class="dos">
    <ul aria-label="Recommended practices">
      <li>Do group cards in [card lists](../card-list) or [grids](../grid)</li>
      <li>Do keep multiple cards equal in size</li>
    </ul>
  </div>
  <div class="donts">
    <ul aria-label="Practices to avoid">
      <li>Don’t nest cards inside each other</li>
      <li>Don’t use cards to collect user input</li>
    </ul>
  </div>
</div>

## Related

- [Card list](../card-list)
- [Flip](../flip)
- [Tile](../tile)
