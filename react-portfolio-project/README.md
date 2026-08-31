# React Portfolio Project — Step by Step

This project recreates the portfolio shown in the uploaded video: fixed navbar, animated hero, circular skills, tabbed project gallery, contact form, newsletter, footer, and mobile menu.

## 1. Requirements

Install Node.js (LTS) and npm. Check them:

```bash
node -v
npm -v
```

## 2. Create the React project

The video uses the older Create React App style. For a current setup, use Vite:

```bash
npm create vite@latest react-portfolio -- --template react
cd react-portfolio
npm install
npm run dev
```

Then replace the generated `src` folder with the `src` folder in this project.

If you use this downloaded folder directly, run:

```bash
npm install
npm run dev
```

Open the local address shown by Vite (usually `http://localhost:5173`).

## 3. Folder structure

```text
react-portfolio-project/
├─ index.html
├─ package.json
└─ src/
   ├─ assets/
   │  ├─ hero-astronaut.jpg
   │  ├─ contact-illustration.jpg
   │  ├─ project-1.jpg
   │  ├─ project-2.jpg
   │  └─ project-3.jpg
   ├─ components/
   │  ├─ Navbar.jsx
   │  ├─ SocialLinks.jsx
   │  ├─ Hero.jsx
   │  ├─ Skills.jsx
   │  ├─ Projects.jsx
   │  ├─ Contact.jsx
   │  ├─ Newsletter.jsx
   │  └─ Footer.jsx
   ├─ App.jsx
   ├─ App.css
   ├─ index.css
   └─ main.jsx
```

## 4. Build the page in this order

### Step A — Global files

- `main.jsx` mounts the React app.
- `App.jsx` imports and displays every section in order.
- `index.css` holds resets, font, container, and global styles.
- `App.css` holds the visual design and responsive rules.

### Step B — Navbar

Create `Navbar.jsx`.

Features:

- Logo on the left.
- Home / Skills / Projects anchors.
- LinkedIn / Facebook / Instagram circle buttons.
- “Let's Connect” button scrolls to contact.
- Hamburger menu on tablet/mobile.
- Background becomes slightly stronger after scrolling.

### Step C — Hero section

Create `Hero.jsx`.

Features:

- Welcome label.
- Name and animated job title.
- Job titles cycle between BackEnd, FullStack, and FrontEnd Developer.
- Short introduction.
- “Let's Connect” link.
- Astronaut image on the right.
- Stars and purple/blue glow are made in CSS.

### Step D — Skills

Create `Skills.jsx`.

Features:

- Large rounded dark card.
- Three visible skills.
- Circular percentages created with CSS `conic-gradient`.
- Arrow buttons rotate the skills array.

To change the values, edit:

```js
const skillData = [
  { label: 'Cyber Security', value: 95 },
  { label: 'BackEnd Development', value: 95 },
  { label: 'Data Science', value: 80 },
];
```

### Step E — Projects

Create `Projects.jsx`.

Features:

- Three tab buttons.
- Six cards.
- Cards use the three screenshots from the reference video.
- Hovering a card shows an overlay.

Change the text and images inside the `sections` array.

### Step F — Contact form

Create `Contact.jsx`.

Features:

- Purple/pink gradient background.
- Illustration on the left.
- First name, last name, email, phone, and message inputs.
- React state stores every field.
- Submit currently demonstrates the UI only.

For a real email form, connect `submitForm` to EmailJS, Formspree, your API, Firebase, etc.

### Step G — Newsletter

Create `Newsletter.jsx`.

Features:

- White rounded card overlapping the footer area.
- Email input.
- Purple gradient submit button.
- Simple React submit state.

### Step H — Footer

Create `Footer.jsx` and reuse `SocialLinks.jsx`.

Features:

- Logo.
- Social icons.
- Copyright line.

## 5. Responsive design

`App.css` includes breakpoints at 980px and 700px:

- Navbar changes to hamburger mode.
- Hero changes from 2 columns to 1.
- Projects become 2 columns, then 1 column.
- Contact changes to 1 column.
- Skill carousel shows one skill on small phones.
- Newsletter stacks vertically.

## 6. Customize the project

Search the code for these demo values and replace them:

- `Islam Mohamed Abdelaziz`
- `8 years of Experience`
- Skill names/percentages
- Project images
- Social links
- Contact form behavior
- Footer copyright

## 7. Run the project

```bash
npm install
npm run dev
```

## 8. Production build

```bash
npm run build
```

Vite creates the optimized site inside `dist/`.
