# 🎂 Birthday Wish Page

A creative and interactive birthday greeting website developed using HTML, CSS, and JavaScript. This project provides a beautiful digital birthday surprise with an interactive gift-box introduction, background music, a customized background, and animated falling stars.

🌐 **Live Demo:** https://letter-ivory-delta.vercel.app/

📂 **GitHub Repository:** https://github.com/shaikfayaz999/BIRTHDAY-WISH-PAGE

---

## 📌 1. Project Overview

The Birthday Wish Page is a simple and interactive web application designed to make birthday celebrations more special through a personalized digital experience.

Instead of sending an ordinary birthday message, this project creates an interactive surprise. When the recipient opens the webpage, they see a gift box on the screen. After clicking the gift box, the main birthday experience appears with background music and an animated star effect.

The website combines visual design, animations, and audio to create an engaging user experience.

## 🎯 2. Why Was This Project Developed?

The main objective of this project was to create a creative and personalized way to wish someone a happy birthday.

Traditional birthday wishes are usually shared through text messages or social media. This project introduces a more interactive approach by creating a small website that delivers a surprise experience.

### Main objectives

- To create a personalized digital birthday greeting.
- To provide an interactive gift-opening experience.
- To understand how HTML, CSS, and JavaScript work together.
- To implement animations using the JavaScript Canvas API.
- To integrate background music into a webpage.
- To improve practical frontend development skills.

## ✨ 3. Features

1. **Interactive Gift Box:** Displays a gift box as the initial screen. Clicking it opens the main birthday page.

2. **Background Music:** Plays background music after the user interacts with the gift box.

3. **Custom Background:** Uses a background image to create an attractive visual environment.

4. **Falling Star Animation:** Displays 150 animated stars moving across the screen.

5. **Smooth Transitions:** Uses CSS transitions to create a zoom effect when hovering over the gift box.

6. **Responsive Viewport:** Uses the viewport meta tag to support different screen sizes.

7. **Online Deployment:** The project is hosted online using Vercel.

## 🛠️ 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creates the webpage structure and content. |
| CSS3 | Handles layout, colors, backgrounds, and visual effects. |
| JavaScript | Implements click events, animations, and application logic. |
| HTML Canvas API | Draws and animates falling stars. |
| Audio HTML Element | Integrates background music. |
| Git & GitHub | Maintains and hosts the project source code. |
| Vercel | Deploys the website online. |

### Why did we use these technologies?

**HTML5:** It provides the basic structure of the webpage, including the gift box, audio element, and main content section.

**CSS3:** It is used to position elements, create the black introductory screen, display the background image, and implement hover effects.

**JavaScript:** It makes the webpage interactive. It detects clicks on the gift box, starts the music, switches screens, and controls the star animation.

**Canvas API:** It allows us to draw stars dynamically and update their positions to create an animation.

**GitHub:** It helps maintain project files and makes the source code accessible.

**Vercel:** It provides an easy way to publish the website and make it accessible through a public URL.

## 📁 5. Project Structure

```text
BIRTHDAY-WISH-PAGE/
│
├── index.html       # Main webpage
├── style.css        # Additional CSS styles
├── script.js        # Additional JavaScript code
│
├── back.jpg         # Background image
├── gift-box.png     # Introductory gift-box image
├── music.mp3        # Background music
│
└── README.md        # Project documentation
```

**Important implementation detail:**

The current `index.html` contains embedded CSS and JavaScript for the working gift-box and falling-star experience.

The separate `style.css` and `script.js` files are present in the repository but are not linked or loaded by the current `index.html`. The separate JavaScript file contains heart-animation code that is not currently part of the displayed experience.

## ⚙️ 6. How Does the Project Work?

The application follows a simple event-driven workflow.

### Step 1: Initial Screen

When the user opens the website, the introductory screen appears with a black background and a gift-box image.

The main content is initially hidden using CSS:

```css
.main-content {
    display: none;
}
```

### Step 2: User Interaction

JavaScript identifies the gift-box element and attaches a click event listener.

```javascript
giftBox.addEventListener('click', () => {
    bgMusic.play();
    introScreen.style.display = 'none';
    mainContent.style.display = 'block';
    resizeCanvas();
    animateStars();
});
```

When the user clicks the gift box:

- Background music starts playing.
- The introductory screen disappears.
- The main content becomes visible.
- The canvas dimensions are initialized.
- The star animation starts.

### Step 3: Star Animation

A JavaScript class named `Star` is used to create individual stars.

Each star contains properties such as:

- X-coordinate
- Y-coordinate
- Radius
- Movement speed
- Opacity

The stars are updated and drawn repeatedly using the Canvas API.

```javascript
function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const star of stars) {
        star.update();
        star.draw();
    }

    requestAnimationFrame(animateStars);
}
```

The `requestAnimationFrame()` method continuously schedules animation updates, producing the falling-star effect.

### Step 4: Screen Resizing

The canvas dimensions are adjusted according to the browser window.

```javascript
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
```

This helps the animation adapt when the browser window changes size.

## 💻 7. How to Download the Project

You can download the source code in two ways.

### Method 1: Download ZIP

1. Open the GitHub repository:
   https://github.com/shaikfayaz999/BIRTHDAY-WISH-PAGE
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP file.
5. Open the extracted project folder in Visual Studio Code.

### Method 2: Clone Using Git

Open your terminal and execute:

```bash
git clone https://github.com/shaikfayaz999/BIRTHDAY-WISH-PAGE.git
```

Navigate into the project folder:

```bash
cd BIRTHDAY-WISH-PAGE
```

Open it in Visual Studio Code:

```bash
code .
```

## 🚀 8. How to Set Up and Run the Project

### Prerequisites

- A computer with Windows, Linux, or macOS.
- Visual Studio Code (recommended).
- A modern web browser such as Google Chrome or Microsoft Edge.
- Git (only required if cloning the repository).

### Setup Instructions

**Step 1:** Download or clone the repository.

**Step 2:** Open the project folder in Visual Studio Code.

**Step 3:** Check that all required assets are available:

- index.html
- back.jpg
- gift-box.png
- music.mp3

**Step 4:** Install the Live Server extension in Visual Studio Code (optional but recommended).

**Step 5:** Right-click `index.html` and select **Open with Live Server**.

**Step 6:** The website will open in your default browser.

Alternatively, you can directly open the `index.html` file in your browser without installing any dependencies.

### Important

This is a frontend-only static website. It does not require:

- Node.js
- npm installation
- Database configuration
- Backend server
- API configuration

## 🎮 9. How to Use the Application

1. Open the live website or run the project locally.
2. Wait for the introductory gift-box screen to appear.
3. Click the gift box.
4. The main screen will be displayed.
5. Background music starts playing.
6. Enjoy the animated falling-star experience.

**Live Application:** https://letter-ivory-delta.vercel.app/

## 🌐 10. Deployment

The project is deployed using Vercel.

General deployment steps:

1. Sign in to Vercel.
2. Choose Add New Project.
3. Import the GitHub repository.
4. Configure the project as a static frontend website.
5. Keep the root directory as the repository root.
6. Deploy the project.

After deployment, Vercel generates a public URL that can be shared with anyone.

## 🔮 11. Future Enhancements

The project can be improved further by adding:

- Personalized birthday messages and recipient names.
- Animated birthday wishes and greeting text.
- Confetti and floating heart effects.
- A countdown timer for the birthday.
- More interactive gift-opening animations.
- Mobile-specific design improvements.
- A button to pause or resume background music.
- A customizable interface for creating birthday pages for different people.

## 👨‍💻 12. Author

**Shaik Fayaz**

Department of Computer Science and Engineering (CSE)  
Jawaharlal Nehru Technological University Hyderabad (JNTUH)

📧 **Email:** shaikfayaz73822@gmail.com

🔗 **GitHub:** https://github.com/shaikfayaz999

---

## 📜 License

This project is intended for educational and personal use. If you reuse or modify this project, make sure you have permission to use the included images and audio assets.
