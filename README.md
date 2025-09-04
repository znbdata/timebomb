# Timebomb Task Management App

A minimal, cross-platform desktop application designed for focused work using the timeboxing method. Built with Electron, this app helps you concentrate on a single task for a set amount of time, free from distractions.

## Core Features

- **Task Entry**: Add a single task to focus on.
- **Timebox Timer**: A simple countdown timer that can be started, paused, and reset.
- **Clean UI**: A minimal, distraction-free interface to keep you on task.
- **Task Queue**: A list to hold upcoming tasks.

## Screenshot

![App Screenshot](icon.png)

*(Note: `icon.png` is used as a placeholder image here. Replace with an actual screenshot of the application.)*

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or newer)
- npm (included with Node.js)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/znbdata/timebomb.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd timebomb
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Application

To start the app, run the following command in the project directory:

```bash
npm start
```

## Building the Application

You can package the application as a standalone executable using `electron-builder`.

1.  **Install electron-builder:**
    ```bash
    npm install --save-dev electron-builder
    ```

2.  **Add the build script** to your `package.json`:
    ```json
    "scripts": {
      "start": "electron .",
      "build": "electron-builder --win --x64"
    }
    ```

3.  **Run the build command:**
    ```bash
    npm run build
    ```
    The output executable will be located in the `dist` folder.

## License

This project is licensed under the terms of the [LICENSE](LICENSE) file.