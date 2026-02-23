import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
} from 'react-native';

export default function App() {

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState<'text' | 'list'>('text');
  const [modalText, setModalText] = useState('');

  // STATE CHECKLIST
  const [activities, setActivities] = useState([
    { id: 1, name: 'Mengaji', checked: false },
    { id: 2, name: 'Ikut Kajian', checked: false },
    { id: 3, name: 'Olahraga', checked: false },
    { id: 4, name: 'Memasak', checked: false },
    { id: 5, name: 'War Takjil', checked: false },
  ]);

  // STATE PUASA
  const [puasaDays, setPuasaDays] = useState(
    Array.from({ length: 30 }, (_, i) => ({
      day: i + 1,
      status: 'none', // 'none', 'checked', 'crossed'
    }))
  );

  const menuItems = [
    { id: 0, name: 'Minuman Segar', image: require('../../assets/images/minuman.jpg') },
    { id: 1, name: 'Kurma', image: require('../../assets/images/kurma.jpg') },
    { id: 2, name: 'Pisang Ijo', image: require('../../assets/images/pisang ijo.jpg') },
    { id: 3, name: 'Jalangkote', image: require('../../assets/images/jalangkote.jpg') },
    { id: 4, name: 'Lumpia', image: require('../../assets/images/lumpia.jpg') },
    { id: 5, name: 'Tahu Isi', image: require('../../assets/images/tahu isi.jpg') },
  ];

  const showModal = (message: string) => {
    setModalContent('text');
    setModalText(message);
    setModalVisible(true);
  };

  const showListModal = () => {
    setModalContent('list');
    setModalVisible(true);
  };

  const toggleCheck = (id: number) => {
    const updated = activities.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setActivities(updated);
  };

  const togglePuasaDay = (day: number) => {
    const updated = puasaDays.map(item => {
      if (item.day === day) {
        if (item.status === 'none') {
          return { ...item, status: 'crossed' }; // Silang (gagal/bolong)
        } else if (item.status === 'crossed') {
          return { ...item, status: 'checked' }; // Centang (berhasil)
        } else {
          return { ...item, status: 'none' }; // Kembali normal
        }
      }
      return item;
    });
    setPuasaDays(updated);
  };

  const getReactionEmoji = (status: string) => {
    if (status === 'checked') return '😊'; // Gembira
    if (status === 'crossed') return '😢'; // Sedih
    return '';
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* PROFILE */}
      <View style={styles.profileSection}>
        <Image
          source={require('../../assets/images/dhiva.jpg')}
          style={styles.profileImage}
        />
        <Text style={styles.username}>Happy Iftar</Text>
      </View>

      {/* BUTTONS */}
      <View style={styles.tabSection}>
        <TouchableOpacity
          style={styles.tabLeft}
          onPress={showListModal}>
          <Text style={styles.tabText}>Ngebuburit yukk!</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabRight}
          onPress={() => showModal('Waktu berbuka puasa sekitar pukul 18.23 WITA')}>
          <Text style={styles.tabText}>Kapan Waktu Berbuka Puasa?</Text>
        </TouchableOpacity>
      </View>

      {/* CONTENT */}
      <View style={styles.contentSection}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.cardContainer,
              hoveredCard === item.id && styles.cardContainerHovered,
            ]}
            onPressIn={() => setHoveredCard(item.id)}
            onPressOut={() => setHoveredCard(null)}
          >
            <Image 
              source={item.image} 
              style={styles.gridImage} 
            />
            {hoveredCard === item.id && (
              <View style={styles.overlay}>
                <Text style={styles.menuName}>{item.name}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* BOTTOM BUTTON */}
      <TouchableOpacity
        style={styles.bottomButton}
        onPress={() => showModal('Alhamdulillah, sudah 15 hari puasa nih! Semangat terus ya sampai akhir Ramadhan!')}>
        <Text style={styles.bottomText}>Sudah Berapakah Puasa Kamu Hingga Hari Ini?</Text>
      </TouchableOpacity>

      {/* MODAL */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="fade">

        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>

            {modalContent === 'text' ? (
              <Text style={styles.modalText}>{modalText}</Text>
            ) : (
              <View>
                <Text style={styles.modalTitle}>Daftar Kegiatan Ngebuburit</Text>

                {activities.map(item => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.listRow}
                    onPress={() => toggleCheck(item.id)}
                  >
                    <View style={[
                      styles.checkbox,
                      item.checked && styles.checkedBox
                    ]}>
                      {item.checked && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                    <Text style={styles.listText}>{item.name}</Text>
                  </TouchableOpacity>
                ))}

              </View>
            )}

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}>
              <Text style={styles.closeText}>Tutup</Text>
            </TouchableOpacity>

          </View>
        </View>

      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EBF4DD',
  },

  profileSection: {
    alignItems: 'center',
    marginTop: 70,
    marginBottom: 30,
  },

  profileImage: {
    width: 110,
    height: 110,
  },

  username: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: 'bold',
  },

  tabSection: {
    flexDirection: 'row',
  },

  tabLeft: {
    flex: 1,
    padding: 18,
    alignItems: 'center',
    backgroundColor: '#5A7863',
  },

  tabRight: {
    flex: 1,
    padding: 18,
    alignItems: 'center',
    backgroundColor: '#90AB8B',
  },

  tabText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  contentSection: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingVertical: 20,
  },

  gridImage: {
    width: '90%',
    height: 110,
    marginVertical: 12,
  },

  cardContainer: {
    width: '30%',
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
  },

  cardContainerHovered: {
    opacity: 0.8,
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  menuName: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  bottomButton: {
    backgroundColor: '#41644A',
    padding: 20,
    alignItems: 'center',
  },

  bottomText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    width: 300,
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },

  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#5A7863',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkedBox: {
    backgroundColor: '#90AB8B',
  },

  checkmark: {
    color: 'white',
    fontWeight: 'bold',
  },

  listText: {
    fontSize: 16,
  },

  modalText: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },

  closeButton: {
    marginTop: 20,
    backgroundColor: '#41644A',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },

  closeText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
