# 🖥️ WebOS Desktop

A **Web-based Operating System (Desktop UI)** built using **HTML, CSS, and Vanilla JavaScript**.
This project simulates a real desktop environment directly in the browser, including windows, taskbar, start menu, and multiple built-in applications.

> ⚠️ This is a **frontend-only project**. It does NOT replace a real operating system. It is a **UI/UX simulation** designed for learning and experimentation.

---

## ✨ Features

### 🧩 Desktop Environment

* Custom desktop layout
* Draggable & focusable windows
* Z-index based window management
* Taskbar with running app icons
* Start menu with app launcher
* Live clock & date display
* Notifications system
* Wallpaper changer with persistence

---

## 📦 Built-in Applications

### 📝 Notes App

* Write and edit notes
* Auto-save using `localStorage`
* Persistent data after refresh

### 🧮 Calculator App

* Basic arithmetic operations
* Real-time calculation
* Error handling

### 🖼️ Gallery App

* Upload images from device
* Image preview grid
* Stored using Base64 in `localStorage`
* Clear gallery option

### ⚙️ Settings App

* Change desktop wallpaper
* Random wallpaper selection
* Clear all saved app data

### 🌐 Browser App (Web Launcher)

* Search or type URLs
* Google-style search
* Opens real websites in a new browser tab

> ℹ️ Due to browser security policies, most real websites **cannot be embedded inside iframes**.

---

## 🛠️ Technologies Used

* **HTML5** – Structure
* **CSS3** – Layout, animations, styling
* **JavaScript (Vanilla)** – Window system, apps, logic
* **LocalStorage API** – Persistent data

No external frameworks or libraries are required.

---

## 📁 Project Structure

```text
WebOS-Desktop/
│
├── index.html          # Main HTML file
├── style.css           # Desktop & app styling
├── script.js           # Core OS logic
│
├── wallpaper/          # Desktop wallpapers
│   ├── wall1.png
│   ├── wall2.png
│   ├── wall3.png
│   └── wall4.png
│
├── assets/             # App icons
│   ├── notes.png
│   ├── calculator.png
│   ├── gallery.png
│   ├── browser.png
│   └── setting.png
│
└── README.md
```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/avigupta002/Desktop_OS.git
```

### 2️⃣ Open in Browser

Simply open `index.html` in any modern browser:

```bash
open index.html
```

or

```bash
Right click → Open with Browser
```

---

## 💾 Data Persistence

This project uses **LocalStorage** to save:

* Notes content
* Gallery images
* Selected wallpaper

Clearing browser data will remove saved content.

---

## 🔐 Browser Security Limitations

Due to modern browser security policies:

❌ Google, YouTube, Facebook **cannot be loaded inside iframe**
✔ Only allowed websites or your own pages can be embedded
✔ External sites open in a new tab instead

This is **expected behavior**, not a bug.

---

## 🎯 Use Cases

* Learning JavaScript window management
* Practicing UI/UX desktop concepts
* Portfolio project
* Web OS experiment
* Educational demos

---

## 🧪 Tested On

* Google Chrome (Recommended)
* Microsoft Edge
* Firefox

---

## 🚧 Future Improvements

* Tabbed browser system
* File manager app
* Music / video player
* Drag-select desktop icons
* Multi-user support
* Dark / light themes
* Electron conversion (real desktop app)

---

## 📜 Disclaimer

This project is for **educational purposes only**.
It does not bypass browser security, nor does it act as a real operating system.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request

---

img

![WebOS Desktop](frame.png)
## 📧 Contact

Created by **RAVI KUMAR**
Feel free to reach out for suggestions or improvements.

---

⭐ If you like this project, don’t forget to star the repository!
