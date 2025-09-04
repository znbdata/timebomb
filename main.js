const { app, BrowserWindow, Notification, Menu, ipcMain } = require('electron');
const path = require('path');

function createWindow () {
  const normalSize = { width: 350, height: 400 };
  const compactSize = { width: 260, height: 180 };
  const win = new BrowserWindow({
    width: normalSize.width,
    height: normalSize.height,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      enableRemoteModule: false,
      nodeIntegration: false
    }
  });

  win.loadFile('index.html');

  const menu = Menu.buildFromTemplate([
    {
      label: 'View',
      submenu: [
        {
          label: 'Always On Top',
          type: 'checkbox',
          checked: win.isAlwaysOnTop(),
          click: () => {
            win.setAlwaysOnTop(!win.isAlwaysOnTop());
          }
        },
        {
          label: 'Compact View',
          type: 'checkbox',
          checked: false,
          click: (menuItem) => {
            if (menuItem.checked) {
              win.setSize(compactSize.width, compactSize.height);
            } else {
              win.setSize(normalSize.width, normalSize.height);
            }
          }
        }
      ]
    }
  ]);

  Menu.setApplicationMenu(menu);
}

app.whenReady().then(() => {
  createWindow();

  ipcMain.on('show-notification', (event, { title, body }) => {
    new Notification({ title, body }).show();
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
