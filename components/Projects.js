import { Provider as PaperProvider, Text, Card, TouchableRipple, Button } from 'react-native-paper';
import { View, StyleSheet, Linking, useWindowDimensions } from 'react-native';

export default function Projects() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 600; // Check if screen width is large

  return (
    <PaperProvider>
      <View style={styles.container}>
        <View style={[styles.codinglist, { flexDirection: isLargeScreen ? 'row' : 'column', flexWrap: isLargeScreen ? 'wrap' : 'nowrap' }]}>
          <Card style={[styles.cardbox, { width: isLargeScreen ? '45%' : '100%' }]}>
            <Text variant="titleMedium" style={styles.pexpertice}>Springboot</Text>
            <Text style={styles.projectdetail}>A simple Spring boot project to showcase GET,POST,PUT method using POSTMAN and MYSQL.</Text>
            <TouchableRipple style={styles.tripple}>
              <Button mode="contained" onPress={() => Linking.openURL("https://github.com/Jaanulittleluv/SpringBoot.git")} textColor='white' buttonColor='black' style={styles.tbutton}>View Project</Button>
            </TouchableRipple>
          </Card>

          <Card style={[styles.cardbox, { width: isLargeScreen ? '45%' : '100%' }]}>
            <Text variant="titleMedium" style={styles.pexpertice}>Veget Store</Text>
            <Text style={styles.projectdetail}>A web application made with html, tailwind CSS, CSS and SQL for marketing purpose.</Text>
            <TouchableRipple style={styles.tripple}>
              <Button mode="contained" onPress={() => Linking.openURL("https://github.com/Jaanulittleluv/Veget-store.git")} textColor='white' buttonColor='black' style={styles.tbutton}>View Project</Button>
            </TouchableRipple>
          </Card>

          <Card style={[styles.cardbox, { width: isLargeScreen ? '45%' : '100%' }]}>
            <Text variant="titleMedium" style={styles.pexpertice}>SQL Employee Data Management</Text>
            <Text style={styles.projectdetail}>This is a SQL work where web site is required to save its data to the database system. I created this webpage using php with HTML, Bootstrap and SQL.</Text>
            <TouchableRipple style={styles.tripple}>
              <Button mode="contained" onPress={() => Linking.openURL("https://github.com/Jaanulittleluv/sql-employee-data-management.git")} textColor='white' buttonColor='black' style={styles.tbutton}>View Project</Button>
            </TouchableRipple>
          </Card>

          <Card style={[styles.cardbox, { width: isLargeScreen ? '45%' : '100%' }]}>
            <Text variant="titleMedium" style={styles.pexpertice}>Portfolio</Text>
            <Text style={styles.projectdetail}>This is a small website that describe about me. I created this website using HTML, CSS, Tailwind CSS and Javascript.</Text>
            <TouchableRipple style={styles.tripple}>
              <Button mode="contained" onPress={() => Linking.openURL("https://github.com/Jaanulittleluv/Portfolio.git")} textColor='white' buttonColor='black' style={styles.tbutton}>View Project</Button>
            </TouchableRipple>
          </Card>

          <Card style={[styles.cardbox, { width: isLargeScreen ? '45%' : '100%' }]}>
            <Text variant="titleMedium" style={styles.pexpertice}>Bear Jump</Text>
            <Text style={styles.projectdetail}>This is a minigame i developed using JavaScript, HTML, CSS.</Text>
            <TouchableRipple style={styles.tripple}>
              <Button mode="contained" onPress={() => Linking.openURL("https://github.com/Jaanulittleluv/Bear-Jump.git")} textColor='white' buttonColor='black' style={styles.tbutton}>View Project</Button>
            </TouchableRipple>
          </Card>

          <Card style={[styles.cardbox, { width: isLargeScreen ? '45%' : '100%' }]}>
            <Text variant="titleMedium" style={styles.pexpertice}>Spring Boot Project</Text>
            <Text style={styles.projectdetail}>This is a simple Springboot project.</Text>
            <TouchableRipple style={styles.tripple}>
              <Button mode="contained" onPress={() => Linking.openURL("https://github.com/Jaanulittleluv/Springbootproject.git")} textColor='white' buttonColor='black' style={styles.tbutton}>View Project</Button>
            </TouchableRipple>
          </Card>
        </View>

        <TouchableRipple>
          <Button mode="contained" onPress={() => Linking.openURL("https://github.com/Jaanulittleluv")} textColor='white' buttonColor='black'>More Projects</Button>
        </TouchableRipple>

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
  codinglist: {
    flexDirection: 'column', // Default: Single column
    justifyContent: 'space-around', 
    alignItems: 'center',
    padding: 5,
    marginHorizontal: 30,
  },
  cardbox: {
    backgroundColor: 'white',
    padding: 10,
    marginVertical: 10,
  },
  pexpertice: {
    color: 'black',
    textAlign: 'center',
    fontWeight: 'bold',
    fontFamily: "Roboto",
    fontSize: 20,
    marginVertical: 4
  },
  projectdetail: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 18,
    fontFamily: "Roboto",
    color: 'black',
    marginVertical: 10,
    marginBottom: 15
  },
  tripple: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  tbutton: {
    width: 200,
    height: 40
  },
});
