# LASTLIGHT — Contribution Backlog

Proposed, actionable tasks based on the repository's documented architecture and research-prototype status. These are not claims of completed work.

## Application and UX
1. Add a simulation-state panel distinguishing synthetic demo values from validated measurements.
2. Add keyboard-accessible facility selection and outage/reset controls.
3. Review focus states and accessibility across interactive controls.
4. Persist the reduced-motion preference across camera transitions.
5. Add responsive layout checks for narrow mobile viewports.
6. Provide a text alternative for the 3D power-flow visualization.
7. Add loading, error, and unsupported-WebGL states.
8. Add a first-run walkthrough explaining prototype limitations.
9. Check all English and Russian interface strings for localization consistency.
10. Add screenshot-based visual regression tests.

## Engineering and validation
11. Add unit tests for simulation-state transitions and reset behavior.
12. Add deterministic fixtures for the synthetic outage scenario.
13. Validate application configuration values.
14. Add structured client-side error reporting for failed asset loads.
15. Define performance budgets for initial load and 3D rendering.
16. Test camera behavior when the selected facility changes.
17. Document the contract between UI state and a future validated simulation trace.
18. Define and test a schema for future simulation traces.
19. Add CI checks for formatting, type safety, and dependency consistency.
20. Expand engineering documentation with reproducibility steps and validation criteria.
