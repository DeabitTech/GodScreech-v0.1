import { View,FlatList, Image, TouchableOpacity, SafeAreaView} from 'react-native'
import React,{useRef,useState} from 'react'
import tw from 'tailwind-rn'
import BottomSheet, {BottomSheetView} from '@gorhom/bottom-sheet'

import ClipDetailComponent from './ClipDetailComponent'
import ReusableBottomSheet from './ReusableBottomSheet'

const ArtistClips = ({clips,height,isSubscribed,isLoggedUser}) => {
  const sheetRef = useRef(null)
  const [isOpen,setIsOpen] = useState(false)
  const [clipSelected,setClipSelected] = useState({})
  const snapPoints = ["75%","100%"]

  

    const renderItem = ({item}) => {
      
        return (
            <>
            <TouchableOpacity  style={tw(" bg-white rounded-xl w-44 h-48 mx-2 my-2")} onPress={()=>{sheetRef.current?.snapToIndex(0); setIsOpen(true); setClipSelected(item)}} disabled={!(isSubscribed || isLoggedUser)}>
                <Image style={[tw("w-44 h-48 rounded-xl")]} blurRadius={Number(`${isSubscribed || isLoggedUser ? 0:8}`)} source={{uri:item.preview}}/>
            </TouchableOpacity>
            </>
            )    
    
    }
    
   

  return (
    <SafeAreaView style={[tw("flex-1"),{paddingTop:height}]}>
    <View style={tw("flex-1")}>
        <FlatList
              initialNumToRender={2}
              maxToRenderPerBatch={2}
              numColumns={
                2}
              data={clips}
              renderItem={renderItem}
              keyExtractor={item=>item.id}
              />
        
    </View>
      <ReusableBottomSheet 
          sheetRef={sheetRef}
          snapPoints={snapPoints}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
         
      >
       
          <ClipDetailComponent clip={clipSelected?.video}/>
       
      </ReusableBottomSheet>
    </SafeAreaView>  
  )
}



export default ArtistClips