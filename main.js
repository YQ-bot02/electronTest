const { app, BrowserWindow,ipcMain } = require('electron');
const path = require('path');
const fs=require('fs');

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        autoHideMenuBar: true,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: true
        }
    })
    ipcMain.on('saveFile',writeFile)
    ipcMain.handle('readFile',readFile)
    mainWindow.loadFile('./pages/index.html')
}
function readFile(){
    res= fs.readFileSync('D:/Hello.txt').toString()
    return res
}
function writeFile(event,data){
fs.writeFileSync('D:/Hello.txt',data,)
}

app.on('ready', () => {
    createWindow()
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
})
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })

