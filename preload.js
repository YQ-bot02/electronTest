const { contextBridge, ipcRenderer } = require('electron')
contextBridge.exposeInMainWorld('myApi',{
    version:process.versions.node,
    savefile(data){
        console.log('preload',data)
        ipcRenderer.send('saveFile', data)
    },
    async readflie(){
        let x=await ipcRenderer.invoke('readFile')
       return x;
    }
})