import React from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* PROFILE SECTION */}
      <View style={styles.profileSection}>
        <Image
          source={require('./assets/profile.jpg')}
          style={styles.profileImage}
        />
        <Text style={styles.username}>Dhiva Pertiwi</Text>
      </View>

      {/* TAB SECTION */}
      <View style={styles.tabSection}>
        <TouchableOpacity
          style={[styles.tabButton, styles.activeTab]}
          onPress={() => Alert.alert('Button 1 Pressed')}
        >
          <Text style={styles.tabText}>Button 1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => Alert.alert('Button 2 Pressed')}
        >
          <Text style={styles.tabText}>Button 2</Text>
        </TouchableOpacity>
      </View>

      {/* CONTENT SECTION */}
      <View style={styles.contentSection}>
        <Image source={require('./assets/img1.jpg')} style={styles.gridImage} />
        <Image source={require('./assets/img2.jpg')} style={styles.gridImage} />
        <Image source={require('./assets/img3.jpg')} style={styles.gridImage} />
        <Image source={require('./assets/img4.jpg')} style={styles.gridImage} />
        <Image source={require('./assets/img5.jpg')} style={styles.gridImage} />
        <Image source={require('./assets/img6.jpg')} style={styles.gridImage} />
      </View>

      {/* BOTTOM SECTION */}
      <TouchableOpacity
        style={styles.bottomButton}
        onPress={() => Alert.alert('Bottom Button Pressed')}
      >
        <Text style={styles.bottomButtonText}>Bottom Button</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },

  /* PROFILE */
  profileSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
  },
  username: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },

  /* TAB */
  tabSection: {
    flexDirection: 'row',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: '#4a90e2',
  },
  activeTab: {
    backgroundColor: '#8e2de2',
  },
  tabText: {
    color: 'white',
    fontWeight: 'bold',
  },

  /* CONTENT */
  contentSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 10,
  },
  gridImage: {
    width: '30%',
    height: 100,
    marginBottom: 15,
  },

  /* BOTTOM */
  bottomButton: {
    backgroundColor: '#4a90e2',
    padding: 18,
    alignItems: 'center',
  },
  bottomButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
