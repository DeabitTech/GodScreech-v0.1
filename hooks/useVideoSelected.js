import { View, Text } from 'react-native'
import React, { createContext, useContext, useState,useMemo } from 'react'

const VideoForCastContext = createContext({});

export const VideoForCastProvider = ({children}) => {
    const [videoSelected,setVideoSelected] =  useState("");
    
    const getVideoSelected = (video) => {
      
        setVideoSelected(video);
    }
    
    const memoedValue = useMemo(()=>({
        videoSelected,
        getVideoSelected
    }),[videoSelected])


    return (
        <VideoForCastContext.Provider value={memoedValue}>
            {children}
        </VideoForCastContext.Provider>
    )
}

const useVideoSelected = () => {
    return useContext(VideoForCastContext);
}

export default useVideoSelected