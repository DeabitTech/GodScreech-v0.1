import React from 'react'
import BottomSheet, {BottomSheetView} from '@gorhom/bottom-sheet'
const ReusableBottomSheet = ({sheetRef,snapPoints,setIsOpen,isOpen,children}) => {
  
  return (
    snapPoints &&
    <BottomSheet
        ref={sheetRef}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        onClose={()=> setIsOpen(false)}
        index={-1}
    >
        <BottomSheetView>
            {children}
        </BottomSheetView>
    </BottomSheet>
  )
}

export default ReusableBottomSheet