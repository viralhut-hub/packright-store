# PackRight — Online Store for Bags & Luggage

Evaluation 1 project. Live: https://viralhut-hub.github.io/packright-store/
Repo: https://github.com/viralhut-hub/packright-store

## Demo accounts
- Admin: admin@packright.in / admin123
- Customer: sign up with any new email/password in Login / Sign up

## Features
- Sign-up/login, per-user persisted cart (guest cart moves to account on login)
- Product list from database layer: browser localStorage seeded with 27 bags
- Backpacks, trolleys and duffels in cabin/medium/large categories
- Every product: name, type, size category, litres, cm dimensions, colours with own stock per colour, warranty, price, image, cabin-fit note
- Product page with colour + quantity selection
- Filters (type, size), search, sort by price and litres
- Airline cabin checker (IndiGo, Air India, Emirates, Vistara limits)
- Compare up to 3 bags
- Checkout with fake payment, stock decreases, oversell blocked
- Order history with order status
- Admin dashboard: stats, add/edit products (new bag appears in shop), view all orders, update order status

## Demo journey
Filter Trolley + Cabin -> open product -> choose colour/quantity -> cart -> login/sign up -> checkout fake payment -> My Orders -> login admin -> see order, add a bag -> it appears in shop.

## Tech
Vanilla HTML/CSS/JS, no build step. localStorage acts as the demo database.
