import * as React from 'react';
import { Appbar, SegmentedButtons, Provider as PaperProvider } from 'react-native-paper';
import { View, StyleSheet, Text, ScrollView,Linking } from 'react-native';
import AboutMe from './components/Aboutme';
import Experience from './components/Experience';
import Projects from './components/Projects';

export default function App() {
  const [value, setValue] = React.useState('AboutMe');

  return (
    <PaperProvider>
      <View style={styles.container}>

        <Appbar.Header>
          <Appbar.Content title="My Portfolio" titleStyle={{ fontFamily: "Roboto", fontSize: 20, fontWeight: 'bold' }}/>
        </Appbar.Header>

        <View style={{ marginVertical: 10 }} />

        <View style={styles.segmentedbutton}>
          <SegmentedButtons value={value} onValueChange={setValue}
            buttons={[
              {value: 'AboutMe', label: 'About Me', labelStyle: { color: value === 'AboutMe' ? 'white' : 'black', fontWeight: 'bold', fontFamily: "Roboto",}, style: { backgroundColor: value === 'AboutMe' ? 'black' : 'none' },},
              {value: 'Projects', label: 'Projects', labelStyle: { color: value === 'Projects' ? 'white' : 'black', fontWeight: 'bold', fontFamily: "Roboto",}, style: { backgroundColor: value === 'Projects' ? 'black' : 'none' },},
              {value: 'Experience', label: 'Tenur', labelStyle: { color: value === 'Experience' ? 'white' : 'black', fontWeight: 'bold', fontFamily: "Roboto",}, style: { backgroundColor: value === 'Experience' ? 'black' : 'none' },}
          ]}/>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          {value === 'AboutMe' && <AboutMe />}
          {value === 'Projects' && <Projects />}
          {value === 'Experience' && <Experience />}
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 Janani Thavaraja | All Rights Reserved</Text>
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
  segmentedbutton:{
    marginHorizontal:20
  },
  scrollContent: {
    flexGrow: 1,
    padding: 10,
  },
  footer: {
    backgroundColor: 'black',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: "Roboto"
  },
});
