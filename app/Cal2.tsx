import { View, Text ,Button, TextInput } from 'react-native'
import React from 'react'
import { router, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { configRegExp } from 'expo-router/build/fork/getStateFromPath-forks'


export default function Cal2() {
   const [ on, seton] = useState(0)
   const [ under,setunder] =useState(0)
   const [ height, setheight] =useState(0)
   const [ cal, setcal]= useState(0)

   function Cal2() {
    var result = (on+under)/2*height
    setcal (result)
   }


  return (
    <SafeAreaView style={{flex : 1,justifyContent: 'center',padding: 20 ,gap: 10,backgroundColor : "pink"}}>
      <View style={{alignItems: 'center'}}><Text>คำนวนพื้นที่สี่เหลี่ยมคางหมู</Text>  </View>
       <View style={{alignItems:  "center"}}>
        <Text>พื้นที่ : {cal} ขนาดด้านหน้า : {on} ขนาดด้านหลัง : {under} สูง : {height}</Text>
      </View>

      
      <TextInput 
      style ={{borderWidth : 0.5}}
      placeholder='กรอกขนาดด้านหน้า'
      value={on.toString()}
      onChangeText={ (on) => seton(Number(on))}
      />
      <TextInput 
      style ={{borderWidth : 0.5}}
      placeholder='กรอกขนาดด้านหลัง'
      value={under.toString()}
      onChangeText={ (under) => setunder(Number(under))}
      />
      <TextInput 
      style ={{borderWidth : 0.5}}
      placeholder='กรอกสูง'
      value={height.toString()}
      onChangeText={ (height) => setheight(Number(height))}
      />
      


      <Button title='คำนวณ' onPress={() => Cal2()} color="#faa005"/>
      <Button title='หน้าพื้นที่สื่เหลี่ยมจัตุรัส' onPress={() => router.navigate('/Cal')} color="#faa005"/>

       </SafeAreaView>
       

       

      )


  
}
