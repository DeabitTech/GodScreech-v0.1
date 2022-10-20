import {useState} from 'react';
import { saveMediaToStorage } from '../lib/storageHelpers';
import { useAuth } from './useAuth';
import { uidClip } from '../lib/generateIdClip';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../firebase';


export const useSaveClip = () => {
    const {user} = useAuth()
    const uid = uidClip()
    const saveClip = (description,price,video,preview) => {
    
        let allSavePromises = Promise.all([
            saveMediaToStorage(video,`clips/${user.uid}/${uid}/clip`,true),
            saveMediaToStorage(preview,`clips/${user.uid}/${uid}/preview`,false)
        ])
        allSavePromises
            .then((media)=> {
                setDoc(doc(db,'contents',uid),{
                    authorId:user.uid,
                    authorName:user.displayName,
                    authorPhoto:user.photoURL,
                    description,
                    price,
                    video:media[0],
                    preview:media[1],
                    timestamp:serverTimestamp()
                })
            
    
            })
            
            .catch(
                (e)=>{
                    console.log("cath saveClip: ", e)    
                    return false
                })
    
        return true

    } 

    return {saveClip};    

}