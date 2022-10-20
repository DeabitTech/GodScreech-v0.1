import { ref,uploadBytes,getDownloadURL, } from "firebase/storage"
import { storage } from "../firebase"



export const saveMediaToStorage = async (media,path,type) =>  new Promise((resolve,reject)=> {
    console.log("cazzo succede qua ", media, path, type)
    const fileRef = ref(storage,path)
   
    
        fetch(media)
            .then(resp => resp.blob())
            .then(blob => uploadBytes(fileRef,blob,{contentType:type?'video/mp4':'image/jpg'}))
            .then(task => getDownloadURL(task.ref))
            .then(downloadURL => resolve(downloadURL))
            .catch(e=>console.log("me?? ", e))
})