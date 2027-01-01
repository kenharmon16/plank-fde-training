---
name: component
description: Builds a React component at the conventional path with its associated basic render unit tests beside it. Adds the export to the nearest barrel file, when the project uses barrel files. Follow the project's existing component patterns and testing philosophy as mentioned in the AGENTS.md file.
---

Create a new React component from this request: $ARGUMENTS

Work out the name and location first:

- **Name:** ignore any file extension in the request. Use kebab-case for the file and PascalCase for the component. For example, `side-bar`, `SideBar` and `side-bar.ts` all mean `SideBar` in `side-bar.tsx`.
- **Location:** if the request names a page, use that page's `_components/` folder. Otherwise, use `src/components/`.
- **Existing components:** if the component or its test already exists there, don't replace it. Ask the user whether to extend it or use another name.

Then follow these steps:

1. Generate a basic render unit test beside the component's path, using the project's unit test guidelines.
2. Create the React component with that name.
3. Run the render unit test to ensure the React component is rendering properly.
