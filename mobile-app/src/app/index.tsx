import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <View style={s.page}>
      <StatusBar barStyle="light-content" />
      <View style={s.top}><Text style={s.home}>HOME</Text><TouchableOpacity style={s.profile} onPress={() => router.push('/profile')}><Text style={s.profileIcon}>○</Text></TouchableOpacity></View>
      <View style={s.hero}>
        <View style={s.vertical}><Text style={s.verticalBrand}>NIGRUM</Text></View>
        <View style={s.model}>
          <Text style={s.modelMark}>N.</Text>
          <Text style={s.modelCaption}>YOUR EDGE. YOUR IDENTITY.</Text>
        </View>
        <View style={s.copy}><Text style={s.subBrand}>S T A R E   F A S H I O N</Text><Text style={s.description}>The brand believes in simplicity, natural colours and details that speak without shouting.</Text></View>
      </View>
      <TouchableOpacity style={s.shopButton} onPress={() => router.push('/store')}><Text style={s.shopText}>DISCOVER THE COLLECTION  ↗</Text></TouchableOpacity>
      <Text style={s.footer}>NIGRUM STARE  ·  WEAR YOUR EDGE</Text>
    </View>
  );
}
const s = StyleSheet.create({
 page:{flex:1,backgroundColor:'#00251C',paddingHorizontal:26,paddingTop:62,paddingBottom:112,justifyContent:'space-between'},
 top:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
 home:{color:'#fff',fontSize:34,fontWeight:'900',letterSpacing:-1},
 profile:{width:58,height:58,borderRadius:30,backgroundColor:'#47796C',alignItems:'center',justifyContent:'center'},
 profileIcon:{color:'#00251C',fontSize:38,lineHeight:42},
 hero:{flex:1,flexDirection:'row',alignItems:'center',marginTop:18,marginBottom:12},
 vertical:{width:105,height:'86%',backgroundColor:'#064638',borderRadius:38,alignItems:'center',justifyContent:'center',marginRight:-8,zIndex:1},
 verticalBrand:{color:'#fff',fontSize:39,fontWeight:'900',letterSpacing:-2,transform:[{rotate:'-90deg'}],width:310,textAlign:'center'},
 model:{flex:1,height:'88%',backgroundColor:'#173A32',borderTopLeftRadius:150,borderBottomLeftRadius:34,borderTopRightRadius:28,borderBottomRightRadius:28,alignItems:'center',justifyContent:'center',overflow:'hidden'},
 modelMark:{color:'#dce5df',fontSize:100,fontWeight:'900',opacity:0.8},
 modelCaption:{color:'#b7c8bf',fontSize:8,letterSpacing:2,position:'absolute',bottom:20},
 copy:{position:'absolute',bottom:18,left:112,right:4},
 subBrand:{color:'#d8e2dc',fontSize:8,letterSpacing:2,marginBottom:8},
 description:{color:'#e1e9e4',fontSize:11,lineHeight:17,fontStyle:'italic'},
 shopButton:{backgroundColor:'#07513F',borderRadius:28,padding:18,alignItems:'center',marginBottom:14},
 shopText:{color:'#fff',fontSize:10,fontWeight:'900',letterSpacing:1.5},
 footer:{color:'#8ca79c',fontSize:8,letterSpacing:2,textAlign:'center'}
});