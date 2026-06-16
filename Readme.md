# Cravy Bites - Restaurant Ordering Website

A modern, responsive restaurant ordering website built with Next.js, React, and Tailwind CSS. Order fresh food from Cravy Bites in Thika via a beautiful web interface with WhatsApp integration.

## Features

- **Menu Management** - 15 menu items organized in 5 categories (Burgers, Chicken, Rice Meals, Snacks, Drinks)
- **Shopping Cart** - Add/remove items, adjust quantities, and view real-time totals
- **WhatsApp Integration** - Send orders directly to WhatsApp with automatic message formatting
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Dark Theme** - Modern dark interface with orange accent color (#FF4500)
- **Smooth Animations** - Framer Motion animations for interactive elements
- **Category Filtering** - Filter menu items by category (All, Burgers, Chicken, Rice Meals, Snacks, Drinks)

## Tech Stack

- **Frontend Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **State Management**: React Hooks
- **Package Manager**: pnpm (also compatible with npm and yarn)

## Prerequisites

Before you begin, ensure you have the following installed on your machine:

- **Node.js** (v18.17 or later) - [Download](https://nodejs.org/)
- **Git** (for version control) - [Download](https://git-scm.com/)
- **pnpm** (recommended) or npm/yarn
  - To install pnpm: `npm install -g pnpm`
  - Or use npm/yarn as alternatives

## Local Setup and Running

### Step 1: Clone or Download the Project

**Option A: Clone from GitHub (after pushing)**
```bash
git clone https://github.com/YOUR_USERNAME/cravy-bites.git
cd cravy-bites
```

**Option B: Use the project from v0 (current working directory)**
```bash
# If you're in the v0 environment, the project is already available
cd /vercel/share/v0-project
```

### Step 2: Install Dependencies

Install all required packages using pnpm (or npm/yarn):

```bash
pnpm install
```

**Using npm instead:**
```bash
npm install
```

**Using yarn instead:**
```bash
yarn install
```

### Step 3: Run the Development Server

Start the development server:

```bash
pnpm dev
```

The application will be available at: **http://localhost:3000**

Your browser should automatically open the site. If not, manually navigate to `http://localhost:3000`.

### Step 4: Verify the Site is Running

You should see:
- The Cravy Bites logo and navigation bar
- Hero section with "Craving Something Real?" headline
- Menu section with all 15 items
- Floating cart button in the bottom right
- Smooth animations when interacting with elements

### Step 5: Test the Features

1. **Add items to cart**: Click "Add to Cart" on any menu item
2. **View cart**: Click the cart icon (🛒) in the navbar or floating button
3. **Adjust quantities**: Use +/- buttons in the cart drawer
4. **Order on WhatsApp**: Click the green "Chat with Us on WhatsApp" button to send your order

### Step 6: Stop the Development Server

Press `Ctrl + C` in your terminal to stop the server.

## Deploying to GitHub

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in (create an account if needed)
2. Click the **+** icon in the top right and select **New repository**
3. **Repository name**: `cravy-bites` (or your preferred name)
4. **Description**: "Restaurant ordering website built with Next.js"
5. Choose **Public** or **Private** (Public recommended for portfolio)
6. **Do NOT** initialize with README (we'll push our own)
7. Click **Create repository**

### Step 2: Initialize Git in Your Project (if not already done)

Navigate to your project directory and initialize Git:

```bash
cd /path/to/cravy-bites
git init
```

### Step 3: Add Your GitHub Remote

Replace `YOUR_USERNAME` and `REPOSITORY_NAME` with your actual GitHub username and repository name:

```bash
git remote add origin https://github.com/YOUR_USERNAME/cravy-bites.git
git branch -M main
```

### Step 4: Configure Git User (First Time Only)

If you haven't configured Git before:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 5: Add All Files to Git

```bash
git add .
```

### Step 6: Create Your First Commit

```bash
git commit -m "Initial commit: Cravy Bites restaurant website"
```

### Step 7: Push to GitHub

```bash
git push -u origin main
```

You'll be prompted for your GitHub credentials:
- **Username**: Your GitHub username
- **Password**: Your GitHub personal access token (not your password)
  - [Create a Personal Access Token](https://github.com/settings/tokens)

### Step 8: Verify on GitHub

Visit `https://github.com/YOUR_USERNAME/cravy-bites` in your browser. You should see all your project files!

### Subsequent Pushes

After making changes, push them with:

```bash
git add .
git commit -m "Your commit message here"
git push origin main
```

## Deploying to Vercel

### Step 1: Create a Vercel Account

1. Go to [Vercel.com](https://vercel.com)
2. Click **Sign Up** and choose **Continue with GitHub**
3. Authorize Vercel to access your GitHub account
4. Complete the signup process

### Step 2: Import Your GitHub Repository

1. In your Vercel dashboard, click **Add New...** → **Project**
2. Click **Import Git Repository**
3. Find and select `cravy-bites` (or search for your repository)
4. Click **Import**

### Step 3: Configure Project Settings

Vercel will auto-detect your Next.js project. Configure:

- **Project Name**: `cravy-bites` (can be different from GitHub name)
- **Framework**: Next.js (should be auto-selected)
- **Root Directory**: `./` (default)
- **Environment Variables**: Leave empty (this project doesn't require any)
- **Build Command**: Leave as default (`npm run build`)
- **Output Directory**: Leave as default (`.next`)

### Step 4: Deploy

Click the **Deploy** button and wait for the deployment to complete.

Vercel will show you:
- A **Production URL** (e.g., `https://cravy-bites.vercel.app`)
- A **deployment status** (should show "Ready")

### Step 5: Access Your Live Site

Visit your production URL to see your site live on the internet!

Example: `https://cravy-bites.vercel.app`

### Step 6: Custom Domain (Optional)

To add your own domain:

1. In your Vercel project settings, go to **Domains**
2. Click **Add Domain**
3. Enter your domain name (e.g., `cravybites.com`)
4. Follow Vercel's instructions to update your DNS settings
5. Wait for DNS propagation (usually 5-48 hours)

### Automatic Deployments

Once connected to GitHub:
- **Automatic Preview Deployments**: Every pull request gets a preview URL
- **Automatic Production Deployment**: Every push to `main` branch deploys to production
- **Rollback**: Easily revert to previous deployments in Vercel dashboard

## Environment Variables

This project doesn't require environment variables for basic functionality. If you want to customize the WhatsApp number:

1. Create a `.env.local` file in the project root:
```bash
touch .env.local
```

2. Add your WhatsApp number (optional):
```
NEXT_PUBLIC_WHATSAPP_NUMBER=254123456789
```

3. Update `components/CartDrawer.tsx` and `components/Contact.tsx` to use the environment variable if desired.

## Project Structure

```
cravy-bites/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with state management
│   └── globals.css         # Global styles and design tokens
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── Menu.tsx            # Menu grid with filters
│   ├── MenuItem.tsx        # Individual menu item card
│   ├── About.tsx           # About section
│   ├── Contact.tsx         # Contact section
│   ├── Footer.tsx          # Footer
│   ├── CartDrawer.tsx      # Shopping cart drawer
│   └── FloatingCartButton.tsx  # Floating cart button
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Development Tips

### Hot Module Replacement (HMR)
Changes to your code are automatically reflected in the browser without a full page reload.

### Building for Production

To create an optimized production build:

```bash
pnpm build
pnpm start
```

The site will be available at `http://localhost:3000` with production-level optimizations.

### Checking for Type Errors

```bash
pnpm tsc --noEmit
```

### Linting

```bash
pnpm lint
```

## Troubleshooting

### Port 3000 Already in Use

If port 3000 is busy, run on a different port:

```bash
pnpm dev -- -p 3001
```

Then visit `http://localhost:3001`

### Dependencies Installation Issues

Clear cache and reinstall:

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Git Push Authentication Failed

1. Make sure you have [created a Personal Access Token](https://github.com/settings/tokens)
2. When prompted for password, paste the token instead of your GitHub password
3. Or configure SSH: [GitHub SSH Setup](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

### Vercel Deployment Failed

1. Check the Vercel deployment logs for errors
2. Ensure all files are pushed to GitHub
3. Clear Vercel cache: Project Settings → Storage → Clear Caches

## Customization

### Change WhatsApp Number

Update the WhatsApp number in:
- `components/Contact.tsx` - Change `+254 123 456 789`
- `components/CartDrawer.tsx` - Change `254123456789` in the WhatsApp link

### Customize Menu Items

Edit `components/Menu.tsx` to add, remove, or modify menu items:

```jsx
const menuItems = [
  {
    id: '1',
    name: 'Item Name',
    description: 'Item description',
    price: 320,
    emoji: '🍔',
    category: 'Burgers'
  },
  // Add more items...
]
```

### Modify Colors

Edit `app/globals.css` to change the color scheme:

```css
:root {
  --primary: #FF4500;        /* Primary orange */
  --secondary: #FFB800;      /* Secondary gold */
  --background: #0F0F0F;     /* Dark background */
  --foreground: #FFFFFF;     /* White text */
}
```

## Performance Tips

- Images are optimized with Next.js Image component
- Animations use Framer Motion for smooth 60fps performance
- Dark theme reduces eye strain and saves battery on OLED devices
- Responsive grid adapts to all screen sizes

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:

1. Check this README for troubleshooting
2. Review the code comments in component files
3. Create an issue on GitHub
4. Check the [Next.js documentation](https://nextjs.org/docs)

## Next Steps

1. **Customize the menu** with your actual items and prices
2. **Update the WhatsApp number** to your business number
3. **Add your logo** to replace the emoji in the navbar
4. **Deploy to Vercel** and share your live link
5. **Monitor analytics** through Vercel dashboard

---

Built with ❤️ using Next.js and Tailwind CSS

Happy selling! 🚀
