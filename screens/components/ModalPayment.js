import React from 'react'
import tw from 'tailwind-rn'
import { View, Text,StyleSheet,TouchableOpacity, Button } from 'react-native'
import Modal from 'react-native-modal';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SubscriptionModule from './SubscriptionModule';
import PaymentStandAloneModule from './PaymentStandAloneModule';

const Tab = createMaterialTopTabNavigator();

const Tabs = ({amount,setIsVisible,isVisible,amountFee,totalAmount,setPayed,buyClip}) => {
    return (
      <Tab.Navigator screenOptions={{tabBarLabelStyle: { fontSize: 16,fontFamily:'Nunito_600SemiBold' }}}>
        <Tab.Screen name="Subscribe">
          {()=><SubscriptionModule buyClip={buyClip} amount={amount} amountFee={amountFee} setIsVisible={setIsVisible} isVisible={isVisible} setPayed={setPayed}/>}
        </Tab.Screen>
        <Tab.Screen name="Pay Just a Clip">
        {()=><PaymentStandAloneModule amount={amount} amountFee={amountFee} setIsVisible={setIsVisible} isVisible={isVisible}/>}
        </Tab.Screen>
      </Tab.Navigator>
    );
  }

const ModalPayment = ({isVisible,setIsVisible,amount,amountFee,totalAmount,setPayed,buyClip}) => {

  
   
    const _renderModalContent = () => (
        <View style={styles.modalContent}>
          <Tabs buyClip={buyClip} amount={amount} setIsVisible={setIsVisible} isVisible={isVisible} amountFee={amountFee} totalAmount={totalAmount} setPayed={setPayed} />
          
        </View>
    )

    return (
        <Modal
        isVisible={isVisible}
        style={styles.bottomModal}
        animationIn="slideInUp"
        animationOut="slideOutDown"
        
        >
          {_renderModalContent()}
        </Modal>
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
        height: 320,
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