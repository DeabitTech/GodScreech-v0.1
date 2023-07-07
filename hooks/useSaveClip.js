import {useState} from 'react';
import { saveMediaToStorage } from '../lib/storageHelpers';
import { useAuth } from './useAuth';
import { uidClip } from '../lib/generateIdClip';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { supabase } from '../supabase';
import useDataStorage from './useDataStorage';



export const useSaveClip = () => {
    const {addNewContent} = useDataStorage()
    const {user} = useAuth()
    const uid = uidClip()



    const saveClip = async (description,price,videoPath,previewPath,setLoading) => {
        const videoForm = {
            uri: videoPath,
            type: "video/mp4",
            name: uid
        }
        const video = new FormData();
        video.append('video', videoForm);
        const previewForm = {
            uri: previewPath,
            type: "image/jpg",
            name: uid
        }
        const preview = new FormData();
        preview.append('image', previewForm);

        let allSavePromises = Promise.all([
            saveMediaToStorage(video,`${user.id}/${uid}/clip`,true,false,setLoading),
            saveMediaToStorage(preview,`${user.id}/${uid}/preview`,false,false)
        ])
        allSavePromises
        .then((media)=> {
            console.log("vediamo quando entra qua")
            addNewContent(
            uid,
            new Date(),
            user.id,
            user.displayName,
            user.photoURL,
            description,
            price,
            media[1],
            media[0]
            );

            setLoading(false)
            alert("upload succesfull!")
        

        })
        
        .catch(
            (e)=>{
                console.log("cath saveClip: ", e)    
                
        })
        
        

    } 

    const saveClipSupa = async (descriptionClip,priceClip,sourceVideoSelected,preview) => {
        console.log(sourceVideoSelected)
        
        
        const video = {
            uri: sourceVideoSelected,
            type: "video/mp4",
            name: uid
        }
        const formData = new FormData();
        formData.append('video', video);
        let allSavePromises =Promise.all([saveMediaToStorage(formData, `${user.id}/${uid}/clip`),])
       allSavePromises.then((boo)=>console.log('non sooo ', boo))
        return true
    }

    return {saveClip,saveClipSupa};    

}