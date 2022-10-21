import React, { createContext,useContext,useEffect,useMemo,useState} from 'react';

import * as Google from 'expo-google-app-auth';

import {GoogleAuthProvider, onAuthStateChanged, signInWithCredential, signOut} from '@firebase/auth'
import {auth} from '../firebase'
import { useWallet } from './useWallet';
 

const AuthContext = createContext({

})

const config = {
    iosStandaloneAppClientId:"374895391001-ic26j2l7s483q6p0ars3ca1qsjaus1ig.apps.googleusercontent.com",
    //iosClientId:"374895391001-e84me6icrpl7o1rvd71j0997varlr634.apps.googleusercontent.com",
    //androidClientId:"374895391001-mrrn9tralrgl7u3q4128c9erle3hdq7s.apps.googleusercontent.com", 
    androidStandaloneAppClientId:"374895391001-l5mh0hviqoa7bmrsimn1eek7p2vvg52c.apps.googleusercontent.com",
    scopes: ["profile","email"],
    permissions: ["public_profile","email","gender","location"],
}

export const AuthProvider = ({children}) => {
    //{uid:"0QTKDsvy2CQziWotlFEg74vwv5B2",age:25,artistType:"ASMR",displayName:"Matteo Curatolo",photoURL:"https://www.hotblockradio.it/wp-content/uploads/2021/11/La-foto-profilo-di-Lil-Baby-vale-150mila-dollari-1024x1017.jpg"}
    const {getWallet} = useWallet()
    const [error,setError] = useState(null)
    const [user,setUser] = useState()
    const [loadingInitial,setLoadingInitial] = useState(true)
    const [loading,setLoading] = useState(false)
 
    useEffect(()=>{
        getWallet()
        onAuthStateChanged(auth, (usr)=>{
            if(usr){
                
                setUser(usr)
            }
            else{
                setUser(null)
            }
            setLoadingInitial(false)
        })

        return getWallet() 
        
    },[])

    const logout = () => {
        setLoading(true)
      
        signOut(auth).catch(err=>console.log('logout', err)).finally(()=>setLoading(true));
    }

    const signInWithGoogle = async () => {
        setLoading(true)
        await Google.logInAsync(config).then(async (logInResult)=>{
            if(logInResult?.type === "success"){
                alert('sono qui')
                const { idToken, accessToken} = logInResult
                const credential = GoogleAuthProvider.credential(idToken,accessToken)
                await signInWithCredential(auth, credential)
            }
            else {
                alert(`allora ${JSON.stringify(logInResult)}`)
            }
            //return Promise.reject()

        }).catch((err)=>{alert(`eccociii ${err}`)})
        .finally(()=> setLoading(false))
    } 

    const memoedValue = useMemo(()=>({
        user,
        loading,
        error,
        logout,
        signInWithGoogle
    }),[user,loading,error])

    return (
        <AuthContext.Provider value={memoedValue}>
          {!loadingInitial && children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    return useContext(AuthContext)
}


