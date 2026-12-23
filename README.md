# DreamHome – Real Estate Website

A modern, responsive real estate website built with HTML5, CSS3, and Vanilla JavaScript. DreamHome helps users discover, search, and save their dream properties with a premium, professional interface.

## Project Overview

DreamHome is a fully static real estate website that showcases property listings with advanced search and filtering capabilities. Users can browse featured properties, view detailed information, save favourites (persisted via localStorage), and contact the DreamHome team through a validated contact form. The site includes authentication UI (login/signup) and is fully responsive across desktop, tablet, and mobile devices.

## Features

- **Modern Homepage** — Hero section with property search, featured property listings
- **Navigation Bar** — Responsive navbar with hamburger menu on mobile
- **Property Search & Filters** — Search by location, property type, price range (min/max), and bedrooms
- **Property Cards** — Attractive cards with images, prices, locations, beds/baths, and area
- **Property Details Page** — Full property information with image, description, and Share button
- **Favourites System** — Add/remove favourites with localStorage persistence and live count
- **Contact Us Page** — Contact form with validation and success message
- **Contact Agent Form** — On homepage and property details
- **Authentication UI** — Login and Signup pages with form validation and password visibility toggle
- **Responsive Design** — Optimized for desktop (1440px), tablet (768px), and mobile (375px)
- **Dark Green, White & Golden Theme** — Consistent professional color scheme throughout

## Technologies Used

- **HTML5** — Semantic markup and structure
- **CSS3** — Styling, responsive design, animations, and hover effects
- **Vanilla JavaScript** — Interactivity, form validation, localStorage, dynamic rendering
- **Google Fonts** — Inter & Playfair Display typography
- **Unsplash** — Professional property images (loaded via CDN)

No frameworks, libraries, or build tools are used. The project is 100% static.

## Project Folder Structure

```
Dream Home/
├── index.html                  # Homepage
├── property-details.html       # Property details page
├── favourites.html             # Favourites page
├── contact.html                # Contact Us page
├── login.html                  # Login page
├── signup.html                 # Signup page
├── assets/
│   ├── css/
│   │   └── style.css           # All styles (theme, layout, responsive)
│   ├── js/
│   │   ├── data.js             # Sample property data (array of objects)
│   │   ├── main.js             # Homepage interactivity, search, filters, favourites
│   │   ├── property-details.js # Property details page logic
│   │   ├── contact.js          # Contact form validation
│   │   └── auth.js             # Login/signup form validation
│   └── images/                 # (Reserved for local images)
├── README.md                   # Project documentation
└── .gitignore                  # Git ignore rules
```

## How to Run Locally

### Option 1: VS Code Live Server (Recommended)

1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension by Ritwick Dey (if not already installed).
3. Open `index.html` in the editor.
4. Click **Go Live** in the VS Code status bar (bottom right), or right-click `index.html` → **Open with Live Server**.
5. The site will open at `http://127.0.0.1:5500/index.html`.

### Option 2: Direct Browser

Simply open `index.html` in any modern web browser. No server or installation required.

### Option 3: Python HTTP Server

```bash
cd "Dream Home"
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Screenshots

> Add screenshots of your website here after deployment.

| Page | Screenshot |
|---|---|
| Homepage | `screenshots/homepage.png` |
| Property Details | `screenshots/property-details.png` |
| Contact Us | `screenshots/contact.png` |
| Login | `screenshots/login.png` |
| Mobile View | `screenshots/mobile.png` |

## Future Improvements

- Backend integration with a database (Node.js/Express or Firebase)
- User authentication with real login/signup (JWT or OAuth)
- Admin panel for adding/editing property listings
- Map integration (Google Maps) for property locations
- Advanced search with sorting (price, date, area)
- Image gallery / lightbox on property details
- Email notifications for contact form submissions
- Multi-language support
- Dark mode toggle
- Property comparison feature
- Mortgage calculator
- Virtual tour / 360° view integration

## Deployment (GitHub Pages)

This project is a static website and can be deployed to **GitHub Pages** for free:

1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder.
5. Click **Save**.
6. Your site will be live at `https://<username>.github.io/<repository-name>/`.

## License

This project is open source and available for personal and educational use.
