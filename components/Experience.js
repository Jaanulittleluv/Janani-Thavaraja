import { Provider as PaperProvider, Text } from 'react-native-paper';
import { View, StyleSheet, useWindowDimensions } from 'react-native';

export default function Aboutme() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 600;

  return (
    <PaperProvider>
      <View style={styles.container}>

        <View style={[styles.aboutme1, isLargeScreen ? styles.leftAligned : styles.centerAligned]}>
          <View style={[styles.worktitle, isLargeScreen ? styles.leftMargin : styles.centeredTitle]}>
            <Text variant="displaySmall" style={styles.titleText}>Loonslab (pvt) ltd</Text>
            <Text variant="headlineLarge" style={styles.titleText}>Trainee Software Engineer</Text>
            <Text variant="titleLarge" style={styles.titleText}>February 2024 - August 2024</Text>
          </View>
          
          <View style={isLargeScreen ? styles.leftMargin : styles.centeredText}>
            <Text style={styles.title}>Crypto Tracker Web App</Text>
            <Text style={styles.bullet}>• Helped design the Crypto Tracker web app, enhancing user experience and accurate real-time cryptocurrency price predictions.</Text>
            <Text style={styles.bullet}>• Designed responsive front-end features using HTML, CSS, and JavaScript to ensure seamless performance across devices.</Text>
            <Text style={styles.bullet}>• Focused on clean, optimized coding and minimal UI/UX design to maximize functionality and usability.</Text>
            <Text style={styles.bullet}>•Create scripts to scrape web format data using python , selenium create python scripts exe to update data sets time to time.</Text>

            <Text style={styles.title}>Chrome Extension Project</Text>
            <Text style={styles.bullet}>• Developed and optimized a Chrome extension with a user-friendly set of features for improving accessibility and providing a seamless user experience.</Text>
            <Text style={styles.bullet}>• Added interactive UI components to deliver a smooth experience and responsiveness.</Text>

            <Text style={styles.title}>Daily Diary Web App</Text>
            <Text style={styles.bullet}>• Developed an easy-to-use Daily Diary web app with theme customization and improved text formatting features for a personalized writing experience.</Text>
            <Text style={styles.bullet}>• Integrated CKEditor for rich-text editing support, providing easier usability and content customization.</Text>
            <Text style={styles.bullet}>• Supported cross-device compatibility through a responsive layout for seamless user experiences.</Text>
          </View>
        </View>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  aboutme1: {
    padding: 10,
  },
  leftAligned: {
    alignItems: 'flex-start',
    marginVertical:50
  },
  centerAligned: {
    alignItems: 'center',
  },
  worktitle: {
    marginVertical: 10,
  },
  leftMargin: {
    marginLeft: 100,
    alignItems: 'flex-start',
  },
  centeredTitle: {
    alignItems: 'center',
  },
  centeredText: {
    alignItems: 'center',
    textAlign: 'center',
  },
  titleText: {
    color: 'black',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
    color: 'black',
  },
  bullet: {
    fontSize: 16,
    lineHeight: 18,
    marginLeft: 10,
    color: 'black',
  },
});
