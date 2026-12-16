# Recipes Collection

## About the site

I'm a frontend developer and also a mum of two boys, so I’m always thinking about what to cook next. I created this website to collect our family’s favourite recipes in one place, making it easier to find inspiration and revisit the meals we love. Each recipe can include ingredients, instructions, cooking time, servings, and a photo.

The collection can be searched, filtered by category, sorted, and browsed by favourites. It’s a personal, growing cookbook made for everyday family life.

## Technical overview

Recipes Collection is a responsive single-page web application built with **React 19**, **TypeScript**, and **Vite**. The interface is organized into reusable components for browsing recipes, viewing recipe details, and managing recipe forms.

**Supabase** provides the backend:

- PostgreSQL stores recipe data.
- Supabase Auth handles password-based sign-in.
- Supabase Storage stores recipe images. Images are validated and resized before upload.

**TanStack Query** manages recipe fetching and mutations, including adding, editing, deleting, and favouriting recipes. Recipe search, category filters, and sorting are handled in the client. Administrative recipe management is available to the configured admin user.

### Tech stack

- React, TypeScript, and Vite
- Supabase (database, authentication, and image storage)
- TanStack Query
- Lucide React icons
- ESLint, Prettier, and Stylelint

## Run locally

1. Install dependencies:

   ```sh
   npm install
   ```

2. Add the following values to a local `.env.local` file:

   ```env
   VITE_SUPABASE_URL=your-supabase-project-url
   VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   VITE_ADMIN_USER_ID=your-admin-user-id
   ```

   Configure the Supabase project with the recipe data and `recipe-images` storage used by the app.

3. Start the development server:

   ```sh
   npm run dev
   ```

To create a production build, run `npm run build`.
