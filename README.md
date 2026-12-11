# Toy Tales

A React app for organizing Andy's toys. The front end is connected to a
`json-server` backend with full CRUD using `fetch`.

## Screenshot

![Toy Tales app screenshot](./screenshot.png)

## Features

- **See all toys:** fetches every toy with a GET request when the page loads.
- **Add a toy:** a controlled form sends a POST request; new toys start with 0 likes.
- **Like a toy:** the Like button sends a PATCH request and updates the likes count without changing the toy order.
- **Donate a toy:** the Donate button sends a DELETE request and removes the toy from the page.

## Built With

- React (useState, useEffect)
- Vite
- json-server
- Vitest and React Testing Library

## Setup

1. Fork and clone this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend on http://localhost:3001:
   ```bash
   npm run server
   ```
4. In a second terminal, start the app:
   ```bash
   npm run dev
   ```
5. In a third terminal, run the tests:
   ```bash
   npm run test
   ```

## Component Structure

- `App` holds the `toys` state and the add, update and delete handlers.
- `ToyForm` holds the controlled form and makes the POST request.
- `ToyContainer` renders a `ToyCard` for each toy.
- `ToyCard` shows a toy and makes the PATCH and DELETE requests.

## Author

Allan Abuta Mageri