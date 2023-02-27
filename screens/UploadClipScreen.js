import React,{useLayoutEffect,useState} from 'react'
import { View, Text,SafeAreaView,TouchableOpacity,Image, TextInput, ScrollView, KeyboardAvoidingView,StatusBar,ActivityIndicator } from 'react-native'
import tw from 'tailwind-rn';
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import {Audio} from 'expo-av';
import {Camera} from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import * as VideoThumbnails from 'expo-video-thumbnails'
import CameraSection from './components/CameraSection'
import { useIsFocused,useNavigation } from '@react-navigation/core';
import { useAuth } from '../hooks/useAuth';
import { useSaveClip } from '../hooks/useSaveClip';
import { FontAwesome } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';



const UploadClipScreen = () => {
    const navigation = useNavigation()
    const {height} = useCorrectHeight()
    const {user} = useAuth()
    const [loading,setLoading] =  useState(false)
    const [hasCameraPerimissions,setHasCameraPermissions] = useState(false)
    const [hasAudioPerimissions,setHasAudioPermissions] = useState(false)
    const [hasGalleryPerimissions,setHasGalleryPermissions] = useState(false)
    const [galleryItems,setGalleryItems] = useState([])
    const [cameraRef,setCameraRef] = useState(null)
    const [cameraType,setCameraType] = useState(Camera.Constants.Type.front)
    const [isCameraReady,setIsCameraReady] = useState(false)
    const [enableCamera,setEnableCamera] = useState(false)
    const [enableUploadFromGallery,setEnableUploadFromGalley] = useState(false)
    const [enablePreview,setEnablePreview] = useState(false)
    const [sourceVideoSelected,setSourceVideoSelected] = useState("")
    const [descriptionClip,setDescriptionClip] = useState("")
    const [preview,setPreview] = useState("")
    const [priceClip,setPriceClip] = useState(0)
    const {saveClip,saveClipSupa} = useSaveClip()

    const setPermissions = async() =>{
        const cameraStatus = await Camera.requestCameraPermissionsAsync()
        setHasCameraPermissions(cameraStatus.status == 'granted');

        const audioStatus = await Audio.requestPermissionsAsync()
        setHasAudioPermissions(audioStatus.status == 'granted');

        const galleryStatus = await ImagePicker.requestMediaLibraryPermissionsAsync()
        setHasGalleryPermissions(galleryStatus.status == 'granted');
    
    
        if(galleryStatus.status == 'granted'){
            const userGalleryMedia = await MediaLibrary.getAssetsAsync({sortBy:['creationTime'],mediaType:['video']})
            setGalleryItems(userGalleryMedia.assets);
        }
    }
    
    useLayoutEffect(()=>{
        setPermissions()
    },[])
    

    const recordVideo = async () => {
      
        if(cameraRef){
            try{
                const options = {maxDuration:180,quality:Camera.Constants.VideoQuality['720']}
                const videoRecordPromise = await cameraRef.recordAsync(options)
                if(videoRecordPromise){
                    const data = await videoRecordPromise;
                    const source = data.uri
                    setSourceVideoSelected(source)
                    await generatePreview(result?.uri)
                    setEnablePreview(!enablePreview)
                    
                    
                }
            }
            catch (err){
                console.warn("qui??",err)
            }
        }
    }

    const stopVideo = async () => {
        if(cameraRef) {
            cameraRef.stopRecording()
        }
    }

    const pickFromGallery = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes:ImagePicker.MediaTypeOptions.Videos,
            allowsEditing:true,
            aspect:[16,9],
            quality: 5
        })
        if(!result.cancelled){
            console.log('vediamo  ', result)
            setSourceVideoSelected(result?.uri) 
            await generatePreview(result?.uri)
            enableCamera ?? setEnableCamera(!enableCamera)
            setEnablePreview(!enablePreview)
            
            
        }
    }

    const generatePreview = async (source) => {
        try {
            const { uri } = await VideoThumbnails.getThumbnailAsync(
                source,
                {
                    time:1000,
                }
            );
            setPreview(uri)
            return uri
        }
        catch (e) {
            console.warn(e)
        }
    }
    
    const save = async (e) => {
        e.preventDefault()
        setEnablePreview(!enablePreview)
        setLoading(true);
        console.log("inizio");
        await saveClip(descriptionClip,priceClip,sourceVideoSelected,preview,setLoading);
        console.log("fine");
        //setLoading(false)
    }

    const isFocused = useIsFocused()


    
    return (
        <>
        <StatusBar barStyle="dark-content" backgroundColor="#68d391" />
        {!hasCameraPerimissions || !hasAudioPerimissions || !hasGalleryPerimissions ?
            
            <>
            <SafeAreaView style={[tw("flex-1 items-center bg-green-400"),{paddingTop:height-height+10}]}>
                <TouchableOpacity onPress={setPermissions} style={[tw("w-64 p-3 rounded-xl bg-yellow-500 items-center my-8")]} >
                    <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>Click here to enable Permissions</Text>
                </TouchableOpacity>
            </SafeAreaView>
            </>
            :
            <>
            <SafeAreaView style={[tw("flex-1 bg-green-400"),{paddingTop:height-height+10}]}>
                <View style={tw("flex-row justify-between items-center px-5")}>
                    <TouchableOpacity onPress={()=>navigation.navigate("Profile")}>
                        <Image style={tw("w-10 h-10 rounded-full")} source={{uri:user?.photoURL}}/>
                    </TouchableOpacity>
                    <View style={tw("flex-row justify-between items-center px-5")}>
                        <TouchableOpacity style={tw("mx-5")} onPress={pickFromGallery}>
                            <AntDesign name="pluscircle" size={28} color="#faf089" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={()=>setEnableCamera(!enableCamera)}>
                            <FontAwesome name="video-camera" size={28} color="#faf089" />
                        </TouchableOpacity>
                        
                    </View>

                </View>
            {(!enablePreview && !loading) && 
            <>
                <View style={tw("w-32 p-3 bg-yellow-300 rounded-xl items-center mt-5 self-center")}>
                    <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}> Insert a Clip!</Text>
                </View>
            
            
            
            </>
            }    
            {!enablePreview && loading &&
                <View style={tw("w-full h-full rounded-xl items-center items-center flex justify-center")}>
                    <ActivityIndicator size={50} color="white"/>
                </View>
            }
            {
            enablePreview &&
            <KeyboardAvoidingView>
                <View style={tw("mt-3")}>
                    <TextInput style={tw("mx-8 self-center border-2 w-5/6 border-yellow-300 rounded-lg p-2 text-lg")} placeholder='Description' onChangeText={setDescriptionClip}/>
                    <TextInput style={tw("mt-5 mx-8 self-center border-2 w-5/6 border-yellow-300 rounded-lg p-2 text-lg text-yellow-300")} placeholder='Price' onChangeText={setPriceClip}/>

                </View>
                <View style={tw("flex-col mt-10 h-3/5 justify-between overflow-hidden  bg-white mx-8 my-8 rounded-lg")}>
                    <Image style={tw("flex-1 h-full")} source={{uri:sourceVideoSelected}}/>
                </View>
                <TouchableOpacity style={tw("w-32 p-3 bg-yellow-300 rounded-xl items-center mt-2 self-center")} onPress={save}>
                    <Text style={[tw("text-center text-white text-xl"),{fontFamily:'Nunito_600SemiBold'}]}>Save</Text>
                </TouchableOpacity>
            </KeyboardAvoidingView>    
            }
            {enableCamera &&

            <CameraSection
                isFocused={isFocused}
                setCameraRef={setCameraRef}
                cameraType={cameraType}
                setIsCameraReady={setIsCameraReady}
                isCameraReady={isCameraReady}
                recordVideo={recordVideo}
                stopVideo={stopVideo}
                galleryItems={galleryItems}
                pickFromGallery={pickFromGallery}
            
            />

            }

            </SafeAreaView>
            </>
        }
        </>
    )
}

export default UploadClipScreen
