import React from 'react'
import { View, Text,TouchableOpacity, Image } from 'react-native'
import tw from 'tailwind-rn'
import {Camera} from 'expo-camera';

const CameraSection = ({isFocused, setCameraRef,cameraType,setIsCameraReady,isCameraReady,recordVideo, stopVideo,galleryItems,pickFromGallery}) => {
    return (
        <View style={[tw("flex-1 mt-10 bg-green-400 w-11/12 self-center overflow-hidden border-yellow-300 rounded-xl "),{}]}>
            {isFocused ?
                <>
                <Camera style={tw("flex-1 ")}  ref={ref=>setCameraRef(ref)} ratio={"16:9"} type={cameraType} onCameraReady={()=>setIsCameraReady(true)}/> 
                
                </>
                :
                <Text>
                Upload A clip
                </Text>
            }

            <View style={tw("absolute bottom-0 flex-row py-8")}>
                <View style={tw("flex-1")}>

                </View>
                <View style={tw("flex-1 mx-8")}>
                <TouchableOpacity 
                    style={tw("border-8 border-red-500 bg-red-600 rounded-full h-20 w-20 self-center")} 
                    disabled={!isCameraReady}
                    onPressIn={recordVideo}
                    onPressOut={stopVideo}
                    />
                </View>
                <View style={tw("flex-1 self-center")}>
                    <TouchableOpacity style={tw(" border-2 border-gray-300 rounded-xl overflow-hidden w-16 h-16")} onPress={pickFromGallery}>
                    {galleryItems[0] === undefined 
                        ? 
                        <></>    
                        :
                        <Image 
                            style={tw("w-16 h-16")}
                            source={{uri:galleryItems[0]?.uri}}/>
                    }
                    </TouchableOpacity>
                </View>
            </View>
               
        </View>
    )
}

export default CameraSection
