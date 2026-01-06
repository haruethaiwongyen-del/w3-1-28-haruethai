import { View, Text , Button, TextInput} from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {

  const router = useRouter()
  const [side, setSide] = useState(0)
  const [area, setArea] = useState(0)

  function CalArea() {
    var result = side * side
    setArea(result)
  }

  return (
    <SafeAreaView style={{display: 'flex', height: '100%', width:'100%', justifyContent: 'center', backgroundColor: 'lightpink', padding: 25}} >
      <View style={{display: 'flex', height: '40%', backgroundColor: 'white', justifyContent: 'center', padding: 20, borderRadius: 15}}>
      <Text>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
      <Text>ขนาดของด้าน : {side} , พื้นที่เหลี่ยมจัตุรัส : {area}</Text>

      <TextInput 
          style={{borderWidth : 1}} 
          placeholder='กรอกขนาดของด้าน'
          value={side.toString()}
          onChangeText={(e) => setSide(Number(e))}
      /> 

      <View style={{width: '80%', alignSelf: 'center', marginTop: 15}}>
        <Button title="คำนวณ"  onPress={CalArea} color="#faa005"/>
        </View>

       <View style={{width: '80%', alignSelf: 'center', marginTop: 15}}>
         <Button title='กลับมาหน้าหลัก' onPress={() => router.navigate("/")} color="#faa005"/>
        </View>
        
        <View style={{width: '80%', alignSelf: 'center', marginTop: 1}}>

        </View>
        </View>
        </SafeAreaView>
  )
}