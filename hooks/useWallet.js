import React, { createContext,useContext,useEffect,useMemo,useState} from 'react';
import { createWallet,loadWallet,sendAsset,getProvider,restoreWalletFromPrivateKey,getYourPrivKey } from '../lib/wallet';

const WalletContext = createContext({

})

export const WalletProvider = ({children}) => {
    const [error,setError] = useState(null)
    const [wallet,setWallet] = useState()
    const [loading,setLoading] = useState(false)

    const getWallet = async () => {
        const wllt = await loadWallet("PRIVATE_KEY","")
        
        setWallet(wllt);
    }

    const createWllt = async () => {
        const wllt = await createWallet()
      
        setWallet(wllt)
    }
    
    const restoreWallet = async (privKey) => {
        const wllt = await restoreWalletFromPrivateKey(privKey);
        setWallet(wllt);
    }
    
    useEffect(()=>{
        getWallet()
    },[])
 

    const memoedValue = useMemo(()=>({
        wallet,
        loading,
        error,
        createWllt,
        loadWallet,
        restoreWallet,
        sendAsset,
        getProvider,
        getWallet,
        getYourPrivKey
        
    }),[wallet,loading,error,createWllt,restoreWallet,sendAsset,loadWallet,getProvider,getWallet,getYourPrivKey])

    return (
        <WalletContext.Provider value={memoedValue}>
            {!loading && children}
        </WalletContext.Provider>
    )
}

export const useWallet = () => {
    return useContext(WalletContext)
}