---
name: api-route
description: Builds a Next.js API route handler that validates input requests using Zod, handles errors with appropriate HTTP status codes, such as 400 for invalid input, 404 for missing content, and 409 for conflict. Then ensure a types file is created for the response/request data types.
---

Create a new Next.js API route from this request: $ARGUMENTS

Work out the name and location first:

- **Location:** the path in the request goes under `src/app/api/`. For example, `test/request` means `src/app/api/test/request/route.ts`, served at `/api/test/request`.
- **Existing routes:** if `route.ts` already exists there, add the new method to it and keep the existing methods and tests. If `_lib/types.ts` already exists, add to it and keep the existing types and schemas.

Then follow these steps:

1. Create the request and response types in `_lib/types.ts` beside the route. If the route takes input, define a Zod schema for it there too. Add Zod with `pnpm add zod` if it isn't installed. Don't use Zod for a route that takes no input.
2. Generate a unit test beside the API route handler, using the project's unit test guidelines. Test the successful response's status code and body, and every error response the route can return.
3. Create the API route handler. Validate all input before using it, and return a JSON error with the right status code for each failure that can happen:
   - 400 for invalid input, including a body that isn't valid JSON
   - 404 for missing content
   - 409 for a conflict
4. Run the unit test to ensure the API route handler works as expected.
