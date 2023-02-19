import React,{useRef,useState} from 'react'
import { View, Text,StyleSheet,TouchableOpacity, Button } from 'react-native'
import ReusableBottomSheet from './ReusableBottomSheet';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SubscriptionModule from './SubscriptionModule';
import PaymentStandAloneModule from './PaymentStandAloneModule';

const Tab = createMaterialTopTabNavigator();

const Tabs = ({amount,amountFee,totalAmount, sheetRef,setPayed,buyClip, modalPaymentLabels, subscriptionModuleLabels, rentModuleLabels,artistId}) => {
  
    return (
      <Tab.Navigator screenOptions={{tabBarLabelStyle: { fontSize: 16,fontFamily:'Nunito_600SemiBold' }}}>
        <Tab.Screen name={modalPaymentLabels?.subsTitle}>
          {()=><SubscriptionModule buyClip={buyClip} amount={amount} amountFee={amountFee} sheetRef={sheetRef} setPayed={setPayed} subscriptionModuleLabels={subscriptionModuleLabels} artistId={artistId}/>}
        </Tab.Screen>
        <Tab.Screen name={modalPaymentLabels?.rentTitle}>
        {()=><PaymentStandAloneModule amount={amount} amountFee={amountFee} rentModuleLabels={rentModuleLabels} />}
        </Tab.Screen>
      </Tab.Navigator>
    );
  }

const ModalPayment = ({
                        sheetRef,
                        isOpen,
                        setIsOpen,
                        amount,
                        amountFee,
                        totalAmount,
                        setPayed,
                        buyClip,
                        modalPaymentLabels,
                        subscriptionModuleLabels, 
                        rentModuleLabels, artistId}) => {
  


  amount = 0.02;
  const snapPoints = ["42%","75%"]
  
   
    const _renderModalContent = (modalPaymentLabels) => (
        <View style={styles.modalContent}>
          <Tabs buyClip={buyClip} amount={amount} sheetRef={sheetRef} amountFee={amountFee} totalAmount={totalAmount} setPayed={setPayed} modalPaymentLabels={modalPaymentLabels} subscriptionModuleLabels={subscriptionModuleLabels} rentModuleLabels={rentModuleLabels} artistId={artistId}/>
          
        </View>
    )

    return (
        <ReusableBottomSheet
        sheetRef={sheetRef}
        snapPoints={snapPoints}
        isOpen={isOpen}
        setIsOpen={setIsOpen} 
        
        >
          {_renderModalContent(modalPaymentLabels)}
        </ReusableBottomSheet>
    )
}

export default ModalPayment

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      modalContent: {
        height: 900,
        width: '100%',
        backgroundColor: 'whitesmoke',
        padding: 22,
        justifyContent: 'center',
        borderRadius: 12,
        borderColor: 'rgba(0, 0, 0, 0.1)',
      },
      bottomModal: {
        justifyContent: 'flex-end',
        margin: 0,
        
      }
})