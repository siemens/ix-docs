---
doc-type: 'tab-item'
description: 'Usage guide for the ix-toast, ix-toast-container'
---

# Toast - Usage

Toasts are UI elements where an event causes a small text field to appear on screen. Toasts are informative, last for a few seconds only, and take up a very small part of the screen to avoid interrupting the workflow. They usually follow an action performed by the user and provide information about the success or failure of that action. We typically use toasts for immediate feedback or tips on actions that a user performs, e.g. successful deletion.

![Overview](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Pattern-Illustrations?node-id=2550-58743&t=LITgbzwcgm87dQXa-4)

1. Icon
2. Button
3. Progress bar
4. Header
5. Message
6. Close action

## Options

- **Toast types:** There are seven preset toast types and one custom type:
  - Critical: Reserve for rare, severe events threatening safety, operations or critical infrastructure. Use a toast only when users can continue working; use a modal or message bar if they must respond first.
  - Danger: Use for destructive or irreversible actions with significant impact, e.g. deleting a configuration or stopping a production process.
  - Error: Notifies users that the action cannot be performed due to a specific problem.
  - Warning: Use for a developing issue that needs timely attention but does not stop work, e.g. a machine approaching its operating limit.
  - Caution: Warns users of potential problems that could occur due to the action.
  - Information: Provides users with additional information about the performed action.
  - Success: Informs users of a successfully performed action.
  - Custom: Adjust the icon and its color to customize your own toast messages.
- **Header:** Add a header for the toast. Use short and concise words. We typically use 1 to 3 keywords, such as "Error occurred" or "Action completed".
- **Message:** Add a clear and concise message providing more detailed information about the toast event. We typically provide additional context or instructions related to the event, e.g. "Please check your email for further instructions" or "Your changes have been saved successfully".
- **Button:** Include a button to provide users with an option to take further action. We typically use a button to give the user an option to undo the action or to provide a link for further information.
- **Position:** Toasts are positioned either at the bottom or top right. The default position is bottom right. This position is configured globally, which means all toasts appear from the same position. We typically change the default position if the toast covers important workflow elements.

![Toast types](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Pattern-Illustrations?node-id=2552-64766&t=VfiuoHWd1VYl1GYb-4)

## Behavior in context

- **Auto closure:** Toasts should only be displayed on the screen for a few seconds. A progress bar is displayed to visualize the time left until the toast disappears. We typically leave the toast on the screen from 3 to 8 seconds.
- **Manual closure:** Toasts can be closed manually at any time. It's also possible to suppress the automatic closing so that the user has to actively close the toast. We normally use a purely manual closure of the toast if the workflow is continued by using the toast, e.g. downloading files.
- **Updates:** When the state of an ongoing task changes, update the open toast instead of showing a new one, e.g. from "Installing" to "Installed". We typically use this for progress steps and to replace a warning with a success message once the problem is solved. We recommend turning auto closure back on for the final state, so the toast closes on its own.
- **Multiple toasts:** Toasts are stacked on top of each other with the newest at the bottom.
- **Modal vs. toast:** When both the modal and the toast are triggered simultaneously, the toast appears below the modal. The toast is visible but blurred due to the transparent layer, and it eventually closes if not prevented by the auto-closing option.

![Toast in Context](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Pattern-Illustrations?node-id=2589-2697&t=Ysb6WohsxOfZv2ls-4)

## Dos and Don’ts

<div class="dos-and-donts">
  <div class="dos">
    <ul aria-label="Recommended practices">
      <li>Do use toasts to provide contextual tips and shortcuts for users</li>
      <li>Do use toasts to instantly inform a user about the outcome of an action</li>
      <li>Do include shortcuts to undo an action immediately after it’s taken</li>
      <li>Do stick with a consistent position for toasts within the same app and avoid interchanging their positions</li>
    </ul>
  </div>
  <div class="donts">
    <ul aria-label="Practices to avoid">
      <li>Don’t use toasts for high-priority or critical alerts that prevent the user from continuing their work (use a [modal](../messagebar) instead)</li>
      <li>Don’t edit or reuse icons or icon colors from the seven predefined toast types when creating custom toasts</li>
    </ul>
  </div>
</div>

## Related

- [Message modal](../message-modal)
- [Message bar](../messagebar)
- [Modal](../modal)
- [Accessibility](../../guidelines/accessibility)
