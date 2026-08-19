# NextLevel Food

NextLevel Food is a food-sharing web application built with Next.js. Users can browse meals, view individual recipes, join the community, and share new meals with an image, recipe instructions, and creator information.

The application uses:

- Next.js 14 and React 18
- SQLite for meal data
- Amazon S3 for uploaded meal images
- CSS Modules for component styling

## Prerequisites

- Node.js 18 or newer
- npm
- An AWS S3 bucket and credentials if you want to upload meals

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the local environment file from the template:

   ```bash
   cp env .env.local
   ```

3. Edit `.env.local` and set the AWS values and S3 hostname:

   ```env
   AWS_ACCESS_KEY_ID=your-access-key
   AWS_SECRET_ACCESS_KEY=your-secret-key
   AWS_BUCKET_NAME=your-bucket-name
   S3_HOSTNAME=your-bucket.s3.us-east-1.amazonaws.com
   ```

   Keep `.env.local` private. It is ignored by Git.

4. Initialize the SQLite database with the sample meals:

   ```bash
   node initdb.js
   ```

   This creates `meals.db` and inserts the sample meal records. Run it only when creating a new database; running it again can fail because the sample slugs are unique.

## Start Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Available pages include:

- `/` - Home page
- `/meals` - Browse meals
- `/meals/<meal-slug>` - View a meal
- `/meals/share` - Share a meal
- `/community` - Community page

## Production

Create an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

Run `npm run build` before `npm run start`.

## npm Scripts

| Script          | Description                                |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Starts the Next.js development server.     |
| `npm run build` | Creates an optimized production build.     |
| `npm run start` | Starts the application in production mode. |
| `npm run lint`  | Runs the Next.js ESLint checks.            |

## Database

The SQLite database is stored in `meals.db` at the project root. The file is ignored by Git. To create a fresh local database, remove `meals.db` and run:

```bash
node initdb.js
```

Meal image uploads require valid AWS credentials, a configured bucket, and an S3 bucket policy that allows the application to store objects.
