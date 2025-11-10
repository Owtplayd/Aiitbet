# BuddyBook: The Social BetBook for Friends

## 🚀 Overview

**BuddyBook** is a private, invite-only web application designed for friend groups to create and bet on everyday activities and inside jokes. It's a social leaderboard powered by an in-game "fun" currency.

The goal is to create a platform that is **minimalistic, visually "bubbly," and modern** (inspired by the clean UI of sites like Stake, but with a friendlier, simpler feel). Users can propose "markets" (bets), and other members of the group can place wagers on the outcomes.

---

## ✨ Core Features (MVP)

To get started, we'll focus on the "Minimum Viable Product" (MVP) – the essential features needed to make it work.

* **User Authentication:** Secure sign-up and login for your friends.
* **Wallet System:** Every user starts with a fixed amount of "BuddyCoins" (e.g., 1,000).
* **Market Creation:** Users can create a new bet (a "market") with a simple question.
    * *Example:* "Will Dave be more than 10 minutes late for game night on Friday?"
* **Betting:** Users can bet their coins on a simple **Yes/No** outcome.
* **Bet Resolution:** The market creator or an "admin" can resolve the bet, declaring the outcome (e.t., "Yes, he was late").
* **Automatic Payout:** The system automatically processes all bets on a resolved market and distributes winnings.
* **Leaderboard:** A simple page showing who has the most BuddyCoins.

---

## 🎨 Design Philosophy: "Bubbly & Minimal"

This is all about the feel. We're not building a cluttered, corporate gambling site.

* **Inspiration:** Clean, modern, crypto-inspired UI (like Stake) but simplified.
* **Palette:** Lots of white space, with one or two vibrant, "bubbly" accent colors (e.g., a bright blue, purple, or green).
* **Typography:** A clean, rounded sans-serif font.
* **Key Elements:**
    * **Heavy use of `border-radius`:** Think rounded buttons, rounded cards, and rounded input fields to get that "bubbly" feel.
    * **Soft Shadows:** To make elements "pop" off the background.
    * **Minimal Data:** Only show what's necessary. No clutter.
    * **Smooth Transitions:** Simple fades and animations to make the UI feel alive.

---

## 🛠️ Suggested Tech Stack

To build this quickly and effectively, especially with real-time features, I recommend a modern "serverless" stack.

* **Frontend (The "Look"):** **Next.js (React)**
    * *Why?* It's fantastic for building fast, modern web apps. It works perfectly with our chosen deployment platform.
* **Styling (The "Feel"):** **Tailwind CSS**
    * *Why?* It's the best tool for creating custom, minimal designs like you described without writing tons of custom CSS. It's perfect for achieving that "Stake-like" feel.
* **Backend & Database (The "Brain"):** **Supabase**
    * *Why?* This is the magic key. Supabase is an "open-source Firebase alternative." It gives us a powerful PostgreSQL database, user authentication, and **real-time database subscriptions** right out of the box. The "real-time" part is crucial—it means bets and leaderboards can update live without users needing to refresh the page.
* **Deployment:** **Vercel**
    * *Why?* It's built by the same team as Next.js and makes deploying your site as simple as connecting your GitHub account.

---

## 🗺️ The Development Process: A Step-by-Step Roadmap

Here is the careful process to build your site from scratch.

### Phase 1: The Foundation (Setup & Auth)

1.  **Set up Supabase:**
    * Create a new project on [supabase.com](https://supabase.com).
    * Use the "SQL Editor" to create your database tables.

2.  **Define Your Database Tables:**
    * `users`: Will store default user info (from Supabase Auth) plus a custom `wallet_balance` (type: `integer`, default: `1000`).
    * `markets`: This is for the bets themselves.
        * `id` (unique ID)
        * `title` (text, e.g., "Will Dave be late?")
        * `created_by` (links to a `user` ID)
        * `status` (text, e.g., `'open'`, `'closed'`, `'resolved'`)
        * `outcome` (text, e.g., `'yes'`, `'no'`, or `null` if pending)
    * `bets`: This tracks who bet what.
        * `id` (unique ID)
        * `market_id` (links to a `market`)
        * `user_id` (links to a `user`)
        * `amount` (integer, e.g., `100`)
        * `choice` (text, e.g., `'yes'` or `'no'`)

3.  **Set up Next.js Project:**
    * On your computer, run `npx create-next-app@latest buddybook`
    * Install Supabase and Tailwind CSS: `npm install @supabase/supabase-js` and `npm install -D tailwindcss postcss autoprefixer`
    * Initialize Tailwind: `npx tailwindcss init -p`
    * Configure your `tailwind.config.js` and `globals.css`.

4.  **Implement Authentication:**
    * Create a `login.js` page.
    * Use Supabase's built-in "Auth" helpers to create sign-up and login functions.
    * Create a "protected" layout that checks if a user is logged in. If not, redirect them to the login page.
    * Add a "Log Out" button.

### Phase 2: Building the "Book" (Core Features)

1.  **Display Wallet:** In your site's navigation bar, fetch the logged-in user's `wallet_balance` from the `users` table and display it.

2.  **Create a Market:**
    * Build a new page (e.g., `/create`).
    * Add a simple form with a "Title" input.
    * When submitted, this form inserts a new row into the `markets` table with the `title`, the `created_by` (current user's ID), and a `status` of `'open'`.

3.  **List Open Markets (The Homepage):**
    * On the homepage, fetch all rows from the `markets` table where `status = 'open'`.
    * **Crucial:** Use a Supabase **real-time subscription** for this. This way, when a new market is created, it pops up on everyone's screen instantly.
    * Style each market as a "card" (bubbly and minimal, remember!).

4.  **Place a Bet:**
    * When a user clicks on a market card, it goes to a detail page (e.g., `/market/[id]`).
    * On this page, show the market title and two buttons: "Bet YES" and "Bet NO".
    * Add an input field for the `amount`.
    * When a user bets (e.g., 100 coins on "YES"):
        1.  **Check Wallet:** Make sure their `wallet_balance` is >= 100.
        2.  **Subtract Funds:** Update the user's `wallet_balance` in the `users` table (subtract 100).
        3.  **Create Bet:** Insert a new row into the `bets` table with the `market_id`, `user_id`, `amount` (100), and `choice` ('yes').

### Phase 3: The Payout (Settling Bets)

This is the most complex logic, but it's manageable.

1.  **Resolve a Market:**
    * On the market detail page, if the current user is the one who `created_by` the market, show an "Admin" section.
    * This section should have two buttons: "Resolve: YES" and "Resolve: NO".
    * When the creator clicks one (e.g., "Resolve: YES"):
        1.  Update the `markets` table: Set `status = 'resolved'` and `outcome = 'yes'`.

2.  **Trigger the Payout (The Hard Part):**
    * You need to run code *after* a market is resolved. The best way is with a **Supabase Database Function** (written in SQL/PLpgSQL) or an **Edge Function** (written in TypeScript).
    * **Function Logic:** This function should be triggered whenever a market's `status` changes to `'resolved'`.
    * It needs to:
        1.  Get the `market_id` and the final `outcome` (e.g., 'yes').
        2.  Find all bets in the `bets` table where `market_id` matches.
        3.  Loop through each bet:
            * **If `bet.choice` == `market.outcome` (Winner!):**
                * Find the winning `user_id`.
                * Calculate the payout (e.g., `bet.amount * 2` for simple 1:1 odds).
                * Add this payout to the user's `wallet_balance` in the `users` table.
            * **If `bet.choice` != `market.outcome` (Loser):**
                * Do nothing. Their money is already gone.

### Phase 4: The "Bubbly" Polish

1.  **Style Everything:** Go through every page and apply your Tailwind utility classes.
    * `rounded-xl` or `rounded-full` for buttons and cards.
    * `shadow-lg` for a soft, "popping" feel.
    * Use your chosen accent color (e.g., `bg-blue-500`, `hover:bg-blue-400`).
    * Ensure there's lots of padding and white space.

2.  **Build the Leaderboard:**
    * Create a `/leaderboard` page.
    * Fetch all users from the `users` table.
    * Order them by `wallet_balance` (descending).
    * Display a clean list: "1. [Friend Name] - 5,200 coins"

---

## 🚀 Future Ideas (After MVP)

* **Over/Under Bets:** This is what you mentioned! To do this, you'd add a `type` column to your `markets` table (e.g., `'yes/no'` or `'over/under'`) and a `target_number` column (e.g., `10.5`). The betting logic would change to "Bet OVER" or "Bet UNDER".
* **Real Odds:** Instead of 1:1 payouts, you could calculate simple odds based on the *total amount* bet on "Yes" vs. "No" (a "parimutuel" system).
* **Groups/Leagues:** Create separate "groups" so you can have different leaderboards.
* **Notifications:** Send an alert when a bet you're in gets resolved.