import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Cal2() {

    const router = useRouter()

  return (
    <SafeAreaView style={{flex : 1,justifyContent: 'center',padding: 20 ,gap: 10, backgroundColor : "pink"}}>
     
       <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส' onPress={() => router.navigate("/Cal")} color="#faa005"/>
      <Button title='พื้นที่สี่เหลี่ยมคางหมู'onPress={() => router.navigate("/Cal2")} color="#b005fa"/>
     
     
    </SafeAreaView>
  )
}