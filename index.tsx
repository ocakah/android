import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image"; 
export default function HomeScreen() {
  return (
    //komponen view
    <SafeAreaView>
      <View>
        <Text style={{ fontSize: 28, fontWeight: "bold",backgroundColor: 'blue'}}>fitrah ikan </Text>
      </View>
     <Image 
        source={require("@/assets/images/splash-icon.png")} 
        style={{width:120,height: 120}
        }
      />
    </SafeAreaView>
  );
}
