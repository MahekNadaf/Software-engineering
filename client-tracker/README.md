# Client & Invoice Tracker

A small React + TypeScript app for freelancers to track clients,
invoice amounts, and who has paid — and who still owes money.

## What it does

- Shows a list of clients with invoice amount and Paid / Pending status
- Calculates total pending amount automatically
- Add a new client through a form (name + amount)
- Delete a client from the list
- Paid clients are marked with a green edge, pending with orange

## Built with

- React
- TypeScript
- Vite
- CSS

## What I learned building it

- Typed objects in TypeScript
- Rendering a list with `map`
- React state with `useState`
- Adding with `[...clients, newClient]`, deleting with `filter`

## Next improvements

- Unique `id` for each client
- Toggle Paid / Pending with a click
- Backend with Node.js + PostgreSQL
