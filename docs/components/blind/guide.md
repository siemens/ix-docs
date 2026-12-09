---
doc-type: 'tab-item'
description: 'Usage guide for the ix-blind'
---

# Blind - Usage

Blinds are UI controls that allow the users to hide or reveal content by clicking on a control element. Blinds can display a large amount of content in a compact space or present information in an organized and hierarchical way. Blinds reduce the user's cognitive load by removing clutter and less important information from an interface. We typically don’t use blinds if the content is central to the user's task due to its reduced visibility and accessibility.

Blinds consist of a header section on the top and a content section below. The header section contains a chevron on the left followed by the blind's label. Within the content section, content can be placed freely.

![Blind overview](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Pattern-Illustrations?type=design&node-id=2-2&mode=design&t=9faEnH99BaAxqCGM-1)

1. Header section
2. Content section

## Types

Multiple blinds can be placed below each other to create an accordion. The recommended distance between the blinds is `0.5rem`. Typically, only one blind can be opened within an accordion but users can be allowed to open multiple blinds at a time.

![Accordion](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Pattern-Illustrations?type=design&node-id=2-655&mode=design&t=9faEnH99BaAxqCGM-1)

## Variants

Multiple blind variants are available:

- **Filled**: Default variant
- **Outline**: Variant for lower visual emphasis
- **Accent**: Variant for high visual emphasis
- **State-related variants**: critical, danger, warning, caution, success, information and neutral

![Blind variants](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Pattern-Illustrations?type=design&node-id=929-47485&mode=design&t=9faEnH99BaAxqCGM-1)

## Options

- **Label**: Screen readers announce the label as the name of the header, so users know which section they expand. If a blind uses a custom header instead, its content names the blind. If a design has no visible label, we recommend giving the blind a name in code.
- **Icon**: Blinds can, but don’t have to, include an icon in the header section. The icon is positioned before the blind label.
- **Sublabel**: A secondary label can be placed within the header section. The sublabel gives additional information about the blind's content.
- **Header action**: The header section can contain an action area. We typically use the action area to include one or two buttons for actions directly related to the blind, e.g. to delete the blind or to navigate to additional content.

## Behavior in context

The user expands and collapses the blind by pressing anywhere in the header section. When the blind is expanded, content below the blind is moved downwards.

## States

For all blind variants, a default, hover, active and focused state is available.

![Blind states](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Pattern-Illustrations?type=design&node-id=2-352&mode=design&t=9faEnH99BaAxqCGM-1)

## Dos and Don’ts

<div class="dos-and-donts">
  <div class="dos">
    <ul aria-label="Recommended practices">
      <li>Do stay within the recommended number of blinds - between 3 and 7</li>
      <li>Do give every blind a short label that describes its content</li>
    </ul>
  </div>
  <div class="donts">
    <ul aria-label="Practices to avoid">
      <li>Don’t use multi-line text in the header. The header section has a fixed height for single-line text entries</li>
      <li>Don’t change the position of the chevron icon and the blind's label in the header</li>
      <li>Don’t use a blind if there is only a single category to be displayed</li>
      <li>Don’t use blinds to display hierarchically structured files or objects - rather use a tree for such cases</li>
    </ul>
  </div>
</div>

## Related

- [Tabs](../tabs)
- [Tree](../tree)
- [Workflow](../workflow)
