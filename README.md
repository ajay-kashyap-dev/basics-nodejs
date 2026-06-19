# 📦 Node.js Core Modules Demo Project

This project is a **pure Node.js (no frameworks)** implementation that demonstrates how to build servers, handle requests, and work with **built-in modules** and **custom modules**.

---

## 📁 Project Structure

```
.
├── cryptoDemo.js        # Demonstrates crypto module (hashing)
├── eventsDemo.js        # Demonstrates events module (EventEmitter)
├── fsDemo.js            # File system operations (read/write files)
├── index.js             # Entry/demo file (can be used as starting point)
├── osDemo.js            # OS-related information
├── package-lock.json    # Dependency lock file
├── package.json         # Project metadata & scripts
├── pathDemo.js          # Path handling utilities
├── postController.js    # Handles request logic (like POST data handling)
├── processDemo.js       # Process object usage
├── public/              # Static HTML files
│   ├── about.html
│   └── index.html
├── README.md
├── server.js            # Main HTTP server
├── server2.js           # Alternative server implementation
├── text.txt             # Sample file for FS demo
├── urlDemo.js           # URL parsing demo
└── utils.js             # Custom utility module
```

---

## ⚙️ Setup & Installation

### Install Dependencies

```bash
npm install
```

This command installs all dependencies defined in `package.json` and creates the `node_modules` folder.

---

## ▶️ Running the Code

### Start Main Server

```bash
node server.js
```

### Run Alternative Server

```bash
node server2.js
```

### Run Individual Modules

```bash
node fsDemo.js
node osDemo.js
node cryptoDemo.js
node pathDemo.js
node processDemo.js
node eventsDemo.js
node urlDemo.js
```

---

## 🌐 Server Overview

* `server.js` and `server2.js` create HTTP servers using Node.js core modules
* Handle routing manually using `req.url` and `req.method`
* Serve HTML files from the `public/` directory
* Process incoming request data (including JSON)

---

## 🔀 Routing & Controller

* Manual routing (no external libraries)
* `postController.js` handles request logic
* Keeps server logic modular and clean

---

## 📦 JSON Handling

* Uses streams (`req.on('data')`) to collect request body
* Converts data using `JSON.parse()`
* Sends responses using `JSON.stringify()`

---

## 🧩 Custom Modules

* `utils.js` contains reusable functions
* Imported using `require()`

---

## 🛠 Built-in Modules Demonstrated

* **File System (`fsDemo.js`)** → File read/write
* **OS (`osDemo.js`)** → System information
* **Path (`pathDemo.js`)** → File path handling
* **Crypto (`cryptoDemo.js`)** → Hashing
* **Process (`processDemo.js`)** → Runtime details
* **Events (`eventsDemo.js`)** → EventEmitter usage
* **URL (`urlDemo.js`)** → URL parsing

---

## 📄 Static HTML Rendering

* HTML files are stored in `public/`
* Served using `fs` module with correct headers

---

## 📦 package.json

* Contains project metadata
* Defines scripts and entry point

---

## 🎯 Purpose

* Learn Node.js core concepts
* Understand built-in modules
* Build servers without frameworks
* Practice modular coding

---

## 👨‍💻 Author

Ajay Kashyap

---

## 📜 License

ISC
