import { Provider as PaperProvider, Text, Tooltip,IconButton} from 'react-native-paper';
import { View, StyleSheet, Image,useWindowDimensions,Linking,Alert } from 'react-native';
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";


export default function Aboutme() {
  const { width } = useWindowDimensions();
  const imageSize = width > 900 ? 150 : width > 600 ? 80 : 60;
  const handleCall = () => {Linking.openURL('tel:+94754019752');};
  const openLinkedIn = () => {Linking.openURL('http://www.linkedin.com/in/janani-thavarajah-52987a1b2');};
  const viewResume = () => {Linking.openURL("https://drive.google.com/file/d/1h9yPsc9fWjVnvXmolCBLAxZBjrjLxIPI/view");};

  return (
    <PaperProvider>
    <View style={styles.container}>

      <View style={styles.aboutme1}>
        <Text variant="displayMedium" style={styles.titleText}>Hello, it's me, Janani Thavaraja</Text>
        <Text style={styles.text}>
          I am a motivated ICT graduate of the University of Vavuniya with a keen passion for front-end development and responsive design. As an analytical and inventive individual, I thrive in settings that harmoniously couple innovation and functionality. Equipped with excellent time management capabilities and versatility, I enjoy crafting seamless user experiences through streamlined and user-friendly web applications. Updating and enhancing knowledge constantly, I pledge to deliver valuable solutions in the ever-growing tech world.
        </Text>
        <View style={styles.iconbar}>
          <IconButton icon="phone" size={30} iconColor='black' onPress={handleCall} />
          <IconButton icon="linkedin" size={30} iconColor='black' onPress={openLinkedIn} />
          <IconButton icon="file-document" size={30} iconColor="black" onPress={viewResume} />
        </View>
      </View>

      <Text variant="displayLarge" style={styles.pexpertice}>Expertise</Text>
      <View style={{ marginVertical: 20 }} />
      <View style={styles.codinglist}>
        <Tooltip title="ReactJS">
          <Image source={require('../assets/react.png')} selected style={[styles.image, { width: imageSize, height: imageSize }]} onPress={() => {}}/>
        </Tooltip>
        <Tooltip title="React-Native(Expo)">
          <Image source={require('../assets/snackexpo.png')} selected style={[styles.image, { width: imageSize, height: imageSize }]}/>
        </Tooltip>
        <Tooltip title="Spring-Boot">
          <Image source={require('../assets/springboot.png')} selected style={[styles.image, { width: imageSize, height: imageSize }]} onPress={() => {}}  />
        </Tooltip>
        <Tooltip title="Bootstrap">
          <Image source={require('../assets/bootstrap.png')} selected style={[styles.image, { width: imageSize, height: imageSize }]} onPress={() => {}}  />
        </Tooltip>
      </View>

      <View style={styles.codinglist}>
        <Tooltip title="TailwindCSS">
          <Image source={require('../assets/tailwindcss.png')} selected style={[styles.image, { width: imageSize, height: imageSize }]} onPress={() => {}}  />
        </Tooltip>
        <Tooltip title="Javascript">
          <Image source={require('../assets/javascript.png')} selected style={[styles.image, { width: imageSize, height: imageSize }]} onPress={() => {}}  />
        </Tooltip>
        <Tooltip title="MySQL">
          <Image source={require('../assets/mysql.png')} selected style={[styles.image, { width: imageSize, height: imageSize }]} onPress={() => {}}  />
        </Tooltip>
        <Tooltip title="PHP">
          <Image source={require('../assets/php.png')} selected style={[styles.image, { width: imageSize, height: imageSize }]} onPress={() => {}}  />
        </Tooltip>
        
      </View>
<Tooltip title="BeautifulSoup Python">
          <Image source={require('../assets/beautiful-soup.png')} selected style={[styles.image, { width: 250, height: 100, alignSelf: 'center' }]} onPress={() => {}}  />
        </Tooltip>
    </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    fontFamily: "Roboto",
  },
  aboutme1: {
   marginVertical:30,
   marginHorizontal:30,
  },
   titleText:{
    color:'black',
    fontWeight:'bold',
    fontFamily:"Roboto",
    marginHorizontal: 10,
  },
  text: {
    flex: 1,
    marginHorizontal: 10,
    marginVertical:10,
    textAlign: 'justify',
    fontSize: 20,
    lineHeight: 20,
    fontFamily: "Roboto",
    color:'black'
  },
  iconbar: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    padding: 10,
  },
  pexpertice:{
    color:'black',
    textAlign:'center',
    fontWeight:'bold',
    fontFamily: "Roboto",
  },
  codinglist:{
    flexDirection: 'row',
    justifyContent: 'space-around', 
    alignItems: 'center',
  },
  image: {
    width: 70,
    height: 60,
  },
  
});


