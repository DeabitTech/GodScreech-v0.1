
import { useState } from 'react'
import { collection, doc, getDoc, onSnapshot, serverTimestamp, setDoc } from '@firebase/firestore';
import { db } from '../firebase';
const useDataStorage = () => {
    const [contents,setContents] = useState([]);
    const [filteredContents,setFilteredContents] = useState([]);
    const fetchContents = async () =>{
        onSnapshot(collection(db,"contents"),snapshot=>{
          
         setContents(
           snapshot.docs
            //.filter(doc=>doc.data().authorId !== user.uid)
            .map(doc=>({
              id:doc.id,
              ...doc.data()
            })) 
         )

      })
    }

    const fetchContentsByUser = (userId) => {
       
        if(contents.length>0){
            setFilteredContents(contents.filter(content=>content.authorId === artistId));
        }
        else {
            onSnapshot(collection(db,"contents"),snapshot=>{
                setFilteredContents(
                    snapshot.docs
                    .filter(doc=>doc.data().authorId !== userId)
                   .map(doc=>({
                     id:doc.id,
                     ...doc.data()
                   })) 
                )
                
       
            })

        }
        
    }

    const fetchContentsByArtist = (artistId) => {
      
        if(contents.length>0){
            setFilteredContents( contents.filter(content=>content.authorId === artistId));
        }
        else {
            onSnapshot(collection(db,"contents"),snapshot=>{
                
                console.log('entra nel else ');
               
               
                setFilteredContents(
                    snapshot.docs
                       .filter(doc=>doc.data().authorId === artistId)
                       .map(doc=>(
                        {id:doc.id,...doc.data()}
                    ))
                )    
                
            })

        }
       

    }

  return {contents,filteredContents,fetchContents,fetchContentsByArtist,fetchContentsByUser}
}

export default useDataStorage