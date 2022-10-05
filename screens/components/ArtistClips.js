import { View,FlatList, Image, TouchableOpacity, ScrollView} from 'react-native'
import React,{useRef,useState} from 'react'
import tw from 'tailwind-rn'
import BottomSheet, {BottomSheetView} from '@gorhom/bottom-sheet'
import {Video} from 'expo-av'
import ClipDetailComponent from './ClipDetailComponent'

const ArtistClips = ({clips}) => {
  const sheetRef = useRef(null)
  const [isOpen,setIsOpen] = useState(false)
  const [clipSelected,setClipSelected] = useState({})
  const snapPoints = ["95%"]

  

    const renderItem = ({item}) => {
      
        return (
            <>
            <TouchableOpacity  style={tw(" bg-white rounded-xl w-44 h-48 mx-2 my-2")} onPress={()=>{sheetRef.current?.snapToIndex(0); setIsOpen(true); setClipSelected(item)}}>
                <Image style={tw("w-44 h-48 rounded-xl")} source={{uri:item.preview}}/>
            </TouchableOpacity>
            </>
            )    
    
    }
    
   

  return (
    <>
    <View style={tw("flex-1 ")}>
        <FlatList
              initialNumToRender={2}
              maxToRenderPerBatch={2}
              numColumns={
                2}
              data={clips}
              renderItem={renderItem}
              keyExtractor={item=>item.id}
              />
      <BottomSheet 
          ref={sheetRef}
          snapPoints={snapPoints}
          enablePanDownToClose={true}
          onClose={()=> setIsOpen(!isOpen)}
          
      >
        <BottomSheetView>
          <ClipDetailComponent clip={clipSelected?.video}/>
        </BottomSheetView>
      </BottomSheet>
        
    </View>
    </>  
  )
}



export default ArtistClips