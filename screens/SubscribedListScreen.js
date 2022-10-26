import { View, Text, SafeAreaView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { collection, doc, getDoc, onSnapshot, serverTimestamp, setDoc } from '@firebase/firestore';
import { db } from '../firebase';
import tw from 'tailwind-rn'
import { useAuth } from '../hooks/useAuth';
import { useCorrectHeight } from '../hooks/useCorrectHeader';
import HeaderProfile from './components/HeaderProfile';
import SubscribedList from './components/SubscribedList';

const SubscribedListScreen = () => {
    const {height} = useCorrectHeight();

    
    return (
        <SafeAreaView style={[tw("flex-1"),{paddingTop:height-height+10}]}>
            <HeaderProfile title="Profile"/>
            <SubscribedList />
        </SafeAreaView>
    )
}

export default SubscribedListScreen