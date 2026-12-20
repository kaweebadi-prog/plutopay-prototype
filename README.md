# PlutoPay | Interactive Prototype

A responsive fintech UX prototype exploring expense entry, subscription management and savings goals. Built as an extension of a Figma UX case study.

## Run locally

Open `index.html` in a browser. No build tools, packages, API keys or backend are required. For GitHub Pages, publish the repository root from the `main` branch.

## Project structure

- `index.html`: semantic page structure and prototype screens
- `css/app.css`: design tokens, layout, components and responsive rules
- `js/app.js`: shared state, navigation and confirmation UI
- `js/expenses.js`: expense entry and validation
- `js/subscriptions.js`: subscription plan and cancellation simulation
- `js/savings.js`: savings interactions and progress updates

Scripts load in the listed order. They use shared top-level state to keep this small vanilla JavaScript prototype simple; ES modules would be a sensible next step for a larger application.

## Scope and limitations

- Uses fictional/example financial information and in-memory state only. Refreshing resets changes.
- No actual bank connection, payment processing, subscription cancellation or provider integration.
- Plan prices and renewal dates are illustrative, not current provider offers.
- The app is a usability prototype, not a production banking application.

## Development approach

AI-assisted code generation was used during prototyping. This version separates presentation and interaction logic, clarifies demo-only financial actions, and documents the code structure. Review and testing should continue before describing it as production-ready.

## Suggested manual checks

1. Open Home, Subscriptions, Cash and Savings from the bottom navigation.
2. Add a cash expense and confirm the displayed balance changes.
3. Change the simulated Netflix plan and check the displayed monthly total.
4. Simulate a cancellation and verify the message explicitly says demo-only.
5. Add savings and verify the progress bar and remaining amount.
6. Repeat on a phone-sized viewport and refresh to confirm demo state resets.
