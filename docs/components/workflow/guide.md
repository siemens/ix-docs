---
doc-type: 'tab-item'
description: 'Usage guide for workflow steps'
---

# Workflow - Usage

Workflows guide users through ordered tasks where each step builds on the previous one, such as setup, commissioning, or approval flows. We recommend workflow steps when users need clear progress and sequence, but use [tabs](../tabs) for switching between independent views and [breadcrumbs](../breadcrumb) for hierarchical page navigation.

![Workflow anatomy](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Documentation-illustrations?node-id=9028-2117&t=vWZISo8B0eWnVmeC-11)

1. Completed step
2. Current step
3. Upcoming enabled step
4. Upcoming disabled step

## Options

- **Vertical:** We recommend a horizontal orientation and choose vertical for the following cases only:
    - Long flows with more than 5 steps
    - Long step labels that lose clarity when truncated
    - Dense forms, to save vertical space which lets users scan the full content more easily
    - Small viewports or narrow containers to avoid truncation and horizontal scrolling
- **Status:** Use step status to communicate progress and outcomes clearly
    - **Open:** Not yet completed
    - **Done:** Completed successfully
    - **Success:** Completed successfully (explicit positive outcome from system checks, validations, tests or transactions)
    - **Warning:** Requires attention that should be resolved
    - **Error:** Requires attention that must be resolved
- **Selected:** Mark the current step in the workflow.
- **Clickable:** We typically use clickable workflows. Use non-clickable to only inform about a process, or as an alternative to disabled when users should be able to interpret step name or status.
- **Disabled:** Disable steps to prevent interaction until earlier steps are complete. To enable users to interpret step name or status, use the non-clickable option instead.
- **Custom icon:** Use custom icons only when it improves recognition of a step's meaning or state.
- **Step name:** Use concise and descriptive labels for each step to help users understand the flow at a glance.

:::note
When steps show warning or error state, or are temporarily disabled due to unmet prerequisites, pair them with a clear [message](../messagebar) explaining the issue and how to fix it.
:::

## Behavior in context

- **Interaction:** Workflow steps are triggered anywhere within the steps container. When focused, they can be triggered by pressing `Space` or `Enter`. Changing the selected step usually updates through buttons or other navigation controls in the content.
- **Overflow:** Longer step names are truncated. Horizontal steps resize within a minimum and maximum width relative to their workflow container. Vertical steps resize within a minimum and maximum height relative to their workflow container.

## States

Workflow steps have five states: Default, hover, active, focused and disabled.

![Workflow states](https://www.figma.com/design/wEptRgAezDU1z80Cn3eZ0o/iX-Documentation-illustrations?node-id=9028-2243&t=vWZISo8B0eWnVmeC-11)

## Dos and Don'ts

<div className="dos-and-donts">
<div className="dos">
  <ul aria-label="Recommended practices">
    <li>Do support stepping backward and returning to the current step without data loss, except when not allowing it is essential (see [WCAG 3.0](https://www.w3.org/WAI/WCAG3/informative/process-and-task-completion/retain-information/going-back-supported/))</li>
    <li>Do provide a summary of all data input to review and confirm before final submission (see [WCAG G98](https://www.w3.org/WAI/WCAG22/Techniques/general/G98))</li>
    <li>Do keep step labels short and specific so users can scan the flow quickly</li>
    <li>Do use warning and error states to highlight steps that need attention before completion</li>
    <li>Do communicate required resources/information before the user begins (see [WCAG 3.0](https://www.w3.org/WAI/WCAG3/informative/process-and-task-completion/complete-tasks/information-requirements-available-at-start/))</li>
  </ul>
</div>
<div className="donts">
  <ul aria-label="Practices to avoid">
    <li>Don't use success on every completed step to make error and warning states better noticeable</li>
    <li>Don't use workflow steps for global page navigation, use [breadcrumbs](../breadcrumb) instead</li>
    <li>Don't use vague labels like "Step 1"</li>
    <li>Don't enable step jumping when later steps depend on unfinished required data</li>
    <li>Don't rely on status color alone and pair state changes with clear text or messages</li>
    <li>Don't use workflows for system-driven, measurable processes that do not require user input, use [progress indicators](../progress-indicator/) instead</li>
  </ul>
</div>
</div>

## Related

- [Breadcrumb](../breadcrumb)
- [Tabs](../tabs)
- [Forms layout](../forms-layout)
- [Progress indicator](../progress-indicator)
- [Accessibility](../../guidelines/accessibility)
- [Button labels](../../guidelines/language/menu-functions-and-ui-labels/button-labels.md)
