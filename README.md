# oddball-code-challenge-repo-1773858008439-buchman-lead-full-stack-engineer

# Coding Challenge: Lead Full Stack Engineer

## Problem Description
Cameron, this coding challenge is designed for a **Lead Full Stack Engineer** position and is intended to assess **senior level** full stack engineering skills in a focused 90-minute exercise. The challenge emphasizes building a small but production-minded feature across a React front end and a Node.js AWS Lambda back end.

You will implement a lightweight "Team Activity Dashboard" feature. The front end should allow a user to submit a short activity update and view a list of recent updates. The back end should expose Lambda-compatible endpoints to validate, store in memory for the runtime session, and return activity items.

This challenge is tailored toward a Lead Full Stack Engineer role with emphasis on practical system design, API design, clean React implementation, and maintainable TypeScript code. Based on the provided direction, the exercise focuses primarily on the job needs for React and AWS Lambda/Node, while also reflecting leadership-level expectations around code organization, clarity, and extensibility.

## Requirements
Build and complete the provided starter application so that it supports the following:

### Back End
Implement the Lambda handlers in `backend/src/handlers.ts`:

1. `getActivities`
   - Return a `200` response with JSON body:
     - `items`: array of activity records
     - `count`: total number of records

2. `createActivity`
   - Accept a JSON body with:
     - `author`: string
     - `message`: string
   - Validate:
     - `author` is required and must not be empty
     - `message` is required and must be between 5 and 140 characters
   - On validation failure, return `400` with a JSON error payload
   - On success:
     - create a new activity record with `id` and `createdAt`
     - store it using the provided in-memory store
     - return `201` with the created record

### Front End
Complete the React app in `frontend/src/App.tsx`:

1. Load activities from the API when the page opens
2. Display loading and error states
3. Render the list of recent activities
4. Add a form that allows creating a new activity
5. Perform basic client-side validation before submitting
6. Refresh the list after successful submission
7. Keep the UI simple, clean, and readable

### Expected Behavior
- A user can enter their name and an activity update
- Submitting a valid update adds it to the list
- Invalid submissions show a useful error message
- Code should be easy to follow and structured for maintainability

## Technical Specifications
- Use the provided TypeScript starter files
- Back end is designed for **Node.js AWS Lambda** style handlers
- Front end uses **React with TypeScript**
- Keep the solution scoped to be completable in **90 minutes**
- Do not add a database; use the provided in-memory store
- You may add small helper functions or lightweight files if needed, but the provided starter files should remain the main entry points

### Starter Files Included
- `backend/package.json`
- `backend/src/handlers.ts`
- `backend/src/store.ts`
- `frontend/package.json`
- `frontend/src/App.tsx`

## Evaluation Criteria
Your submission will be evaluated on:

1. **Correctness**
   - Requirements are implemented as described
   - API responses are valid and consistent
   - Front end successfully integrates with the back end

2. **Code Quality**
   - Clean, readable TypeScript
   - Thoughtful naming and structure
   - Maintainable component and handler logic

3. **Full Stack Design Judgment**
   - Sensible validation and error handling
   - Clear separation of concerns
   - Practical implementation choices appropriate for a Lead Full Stack Engineer

4. **User Experience**
   - Clear UI states for loading, errors, and submission
   - Straightforward and usable form behavior

5. **Professionalism**
   - Production-minded approach within the time box
   - Reasonable tradeoffs for a senior individual contributor / lead-style role

## Submission Instructions
Please submit:

1. Your completed code
2. A short `NOTES.md` describing:
   - what you implemented
   - any assumptions or tradeoffs
   - anything you would improve with more time

If you make additional setup assumptions, include them in `NOTES.md`.

For local testing, you may run the front end and back end independently using the provided `package.json` files. If you choose to add scripts or minor supporting files, keep the setup simple and clearly documented.