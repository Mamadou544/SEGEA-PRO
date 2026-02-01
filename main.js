
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    title: "SEGEA S.A. - Gestion Autoroutière Pro",
    // Ajout de l'icône ici pour la barre des tâches
    icon: path.join(__dirname, 'logo-SEGEA_page-0001.png'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // On charge le fichier index.html qui sera généré dans le dossier dist par Vite
  win.loadFile(path.join(__dirname, 'dist/index.html'));
  
  // Cache la barre de menus pour un look professionnel
  win.setMenu(null);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
