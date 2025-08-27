import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import Onboarding from 'react-native-onboarding-swiper';
import LottieView from 'lottie-react-native';

import { setItem } from '../components/AsyncStorage';

const { width, height } = Dimensions.get("window");

export default function OnboardingScreen() {
  const navigation = useNavigation();

  const handleDone = () => {
    setItem('onboarded', '1')
    navigation.navigate("Home")
  }

  const doneButton = ({ ...props }) => {
    return (
      <TouchableOpacity style={styles.doneButton} {...props}>
        <Text>Done</Text>
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>
      <Onboarding
        onDone={handleDone}
        onSkip={handleDone}
        DoneButtonComponent={doneButton}
        containerStyles={{ paddingHorizontal: 15 }}
        pages={[
          {
            backgroundColor: "red",
            image: (
              <View style={styles.lottie}>
                <LottieView source={require("../assets/images/cat.json")}
                  autoPlay
                  loop
                  style={{ width: '100%', height: '100%' }} />
              </View>
            ),
            title: "Bem-vindo ao app!",
            subtitle: "Descubra uma nova forma de organizar sua rotina!"
          },
          {
            backgroundColor: "yellow",
            image: (
              <View style={styles.lottie}>
                <LottieView source={require("../assets/images/cat.json")}
                  autoPlay
                  loop
                  style={{ width: '100%', height: '100%' }} />
              </View>
            ),
            title: "Tudo ao seu alcance.",
            subtitle: "Navegue de maneira intuitiva, encontre o que precisa em segundos!"
          },
          {
            backgroundColor: "orange",
            image: (
              <View style={styles.lottie}>
                <LottieView source={require("../assets/images/confeti.json")}
                  autoPlay
                  loop
                  style={{ width: '100%', height: '100%' }} />
              </View>
            ),
            title: "Aproveite!",
            subtitle: "Vá para o app."
          }
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  lottie: {
    width: width * 0.9,
    height: width
  },

  doneButton: {
    padding: 20,
    backgroundColor: "#fff",
    borderTopRightRadius: "100%",
    borderBottomLeftRadius: "100%",
  }
});
