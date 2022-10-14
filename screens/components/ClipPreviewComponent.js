import { View, Text } from 'react-native'
import React,{useState,useRef} from 'react'
import tw from 'tailwind-rn'
import {Video} from 'expo-av';
import ClipControls from './ClipControls';

const ClipPreviewComponent = ({video}) => {
  
    const playbackInstance = useRef(null)
    const [playbackInstanceInfo,setPlaybackInstanceInfo] = useState({
        position: 0,
        duration: 0,
        state: 'Buffering'
    })

    const updatePlaybackCallback = async (status) => {
        console.log("lo status ", status)
        if(status.isLoaded){
            setPlaybackInstanceInfo(_oldPlaybackInstanceInfo => ({
                ..._oldPlaybackInstanceInfo,
                position:status.positionMillis,
                duration: status.durationMillis || 0,
                state: status.didJustFinish ? 'Ended' :status.isBuffering ? 'Buffering': status.shouldPlay ? 'Playing' : 'Paused'
            }))
            if(status.positionMillis > 14500){
                await playbackInstance.current.setStatusAsync({shouldPlay:false})
                setPlaybackInstanceInfo(_oldPlaybackInstanceInfo => ({
                    ..._oldPlaybackInstanceInfo,
                    state:'Ended'
                }))
            }
        }
        else if (!status.isLoaded && status.error){
            console.warn(status.error)
        }
    }

    const togglePlay = async () => {
        const shouldPlay = playbackInstanceInfo.state !== 'Playing';
        if (playbackInstance.current !== null) {
            await playbackInstance.current.setStatusAsync({
            shouldPlay,
            ...(playbackInstanceInfo.state === 'Ended' && { positionMillis: 0 }),
            })
            
            setPlaybackInstanceInfo({
                ...playbackInstanceInfo,
                state:
                playbackInstanceInfo.state === 'Playing'
                ? 'Paused'
                : 'Playing',
                })
        }
    }

  return (
    <View  style={tw("bg-white rounded-xl w-44 h-48 mx-2 my-2")}>
                    <Video 
                        ref={playbackInstance}
                        source={{uri:video}} 
                        onPlaybackStatusUpdate={updatePlaybackCallback}
                        shouldPlay={false}
                        style={tw("w-full h-full rounded-xl")}/>
                    <View style={tw("relative bottom-24 left-3")}>
                        <ClipControls 
                            state={playbackInstanceInfo.state}
                            playbackInstance={playbackInstance.current}
                            playbackInstanceInfo={playbackInstanceInfo}
                            setPlaybackInstanceInfo={setPlaybackInstanceInfo}
                            togglePlay={togglePlay}
                        />                    
                    </View>
                </View>
  )
}

export default ClipPreviewComponent