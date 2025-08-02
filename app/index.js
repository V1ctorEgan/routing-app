import { Text, View, StyleSheet, Button, KeyboardAvoidingView, ScrollView, ActivityIndicator, TouchableOpacity, Platform,Image,TextInput   } from 'react-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function Index() {
    const [fullName, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isChecked, setChecked] = useState(false)
  const [view, setView] = useState(true)
  const [passwordview, setPasswordView] = useState(true)
  const [errorMessage, setErrorMessage] = useState('');


  let imageSource;
  let imageSource1;
    if (passwordview) {
    imageSource1 = require('../assets/eye-icon.png');
  } else {
    imageSource1 = require('../assets/closeEye.png');
  }
  if (view) {
    imageSource = require('../assets/eye-icon.png');
  } else {
    imageSource = require('../assets/closeEye.png');
  }
  return (
    <SafeAreaView style={[styles.container]}>
      <KeyboardAvoidingView
        style={{ flex: 1, width: "100%" }} 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView style={styles.scrollContent}>
          <View style={styles.containers}>

           


            <Text
              style={{
                fontSize: 24,
                fontWeight: "bold",
                color: "white",
                marginTop: 10,
              }}
            >
              Create Account 
            </Text>
            
            <Text style={styles.subText}>
              Join us to start your{" "}
              <Text style={{ color: "#4A6DDE" }}>SWYFTs</Text> journey
            </Text>
            <View style={styles.subContainer}>
              <Text style={{ marginBottom: 8, color: "white" }}>Full Name</Text>
              <TextInput
                placeholder="Enter your name"
                style={styles.inputdesign}
                placeholderTextColor={"#6B6B6B"}
                value={fullName}
                onChangeText={setFullname}
                autoCapitalize="words"
              />
              <Text style={{ marginBottom: 8, color: "white", marginTop: 16 }}>
                Email Address
              </Text>
              <TextInput
                placeholder="Enter your email"
                style={styles.inputdesign}
                placeholderTextColor={"#6B6B6B"}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
              />
              <Text
                style={[{ marginBottom: 8, marginTop: 16, color: "white" }]}
              >
                Password
              </Text>
              <View
                style={[
                  {
                    backgroundColor: "blue",
                    flexDirection: "row",
                    alignItems: "center",
                  },
                  styles.inputdesignContainer,
                ]}
              >
                <TextInput
                  placeholder="Create a password"
                  style={styles.forPassword}
                  placeholderTextColor={"#6B6B6B"}
                  secureTextEntry={passwordview}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={()=> setPasswordView(!passwordview)}>

                <Image source={imageSource1} />
                </TouchableOpacity>
              </View>
              <Text
                style={[{ marginBottom: 8, marginTop: 16, color: "white" }]}
              >
                Confirm Password
              </Text>
              <View
                style={[
                  {
                    backgroundColor: "blue",
                    flexDirection: "row",
                    alignItems: "center",
                  },
                  styles.inputdesignContainer,
                ]}
              >
                <TextInput
                  placeholder="Confirm your passwords"
                  style={styles.forPassword}
                  placeholderTextColor={"#6B6B6B"}
                  secureTextEntry={view}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  
                />
                <TouchableOpacity onPress={() => setView(!view)}>
                  <Image source={imageSource} onPress={() => console.log("here")}/>
                </TouchableOpacity>
              </View>
            </View>
            {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

            <View style={{ flexDirection: "row" }}>
             
              {/* <Checkbox style={{backgroundColor:"white", marginRight:5}} value={isChecked} onValueChange={setChecked} /> */}
              <Text style={styles.agree}>
                I agree to the 
                <Text style={styles.green}> Terms of Service</Text> ands{" "}
                <Text style={styles.green}>Privacy Policy</Text>
              </Text>
            </View>
            
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <TouchableOpacity
      style={styles.btn}
      
      disabled={loading} // Disable button when loading
    >
      {loading ? (
        <ActivityIndicator color="#fff" /> // Show indicator if button is loading
      ) : (
        <Text style={{ color:"white"}}>Create account</Text>
      )}
    </TouchableOpacity>
              )}
            
            {/* <Btn name={"Create Account"} route={"./Db"} /> */}
            <View
              style={{
                marginTop:10,
                justifyContent: "center",
                alignItems: "center",
                flexDirection:"row"
              }}
            >
              <Text style={{color:"#999999"}}>Already have an account? </Text>
              <TouchableOpacity onPress={() => router.navigate("./auth/login")}>
                <Text style={{ color: "#4A6DDE" }}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
     navbar:{
        width:"100%",
        height:64,
        backgroundColor:'#222222',
        
    },
    btn:{
        width:"90%",
        backgroundColor:"blue",
        height:60,
        borderRadius:8,
        marginTop:16,
        justifyContent:"center",
        alignItems:"center",
        
    },
    containers: {
    backgroundColor: "#111111",
    flex: 1,
    alignItems: "center",
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  container: {
    backgroundColor: "#111111",
    flex: 1,
    alignItems: "center",
  },
  errorText: {
    color: '#ff6b6b',
    marginTop: 10,
    textAlign: 'center',
    fontSize: 14,
    width: '90%',
  },
  green: {
    color: "#4A6DDE",
  },
  inputdesign: {
    color: "white",
    width: "100%",
    height: 50,
    backgroundColor: "#222222",
    borderRadius: 5,
    padding: 16,
  },
  inputdesignContainer: {
    width: "100%",
    height: 50,
    backgroundColor: "#222222",
    borderRadius: 5,
  },
  forPassword: {
    width: "100%",
    height: 50,
    width: "90%",
    paddingLeft: 16,
    color:"white"
  },
  subText: {
    fontSize: 16,
    color: "#999999",
    marginTop: 8,
  },
  subContainer: {
    borderColor: "blue",
    backgroundColor: "transparent",
    width: "100%",
    padding: 20,
  },
  scrollContent: {
    flexGrow: 1, // Allows content to grow within ScrollView
    backgroundColor: "#111111", // Background should apply to the Screen or here
  },
  agree: {
    color: "#999999",
    fontSize: 12,
  },
});