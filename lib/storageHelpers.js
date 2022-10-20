import { ref,uploadBytes,getDownloadURL, } from "firebase/storage"
import { storage } from "../firebase"



export const saveMediaToStorage = async (media,path) =>  new Promise((resolve,reject)=> {
    const fileRef = ref(storage,path)
   
    
        fetch(media)
            .then(resp => resp.blob())
            .then(blob => uploadBytes(fileRef,blob,{contentType:'video/mp4'}))
            .then(task => getDownloadURL(task.ref))
            .then(downloadURL => resolve(downloadURL))
            .catch(e=>console.log("me?? ", e))
})