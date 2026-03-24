import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet, Text,
  TouchableOpacity,
  View
} from 'react-native';

// Định nghĩa kiểu dữ liệu cho nút bấm
type ActionItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
};

// Component phụ: Nút bấm tròn (Tuyển dụng, Góc nhìn...)
const ActionItem = ({ icon, label, onPress }: any) => (
  <TouchableOpacity style={styles.actionItem} onPress={onPress}>
    <View style={styles.actionIconContainer}>
      <Ionicons name={icon} size={24} color="#EE0033" />
    </View>
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

// MÀN HÌNH CHÍNH
export default function HomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      
      {/* Mảng màu đỏ ở góc trên (Mô phỏng) */}
      <View style={styles.topBackgroundBlob} />
      
      {/* Header: Menu & Avatar */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Feather name="menu" size={28} color="#000" />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Feather name="bell" size={20} color="#000" />
          </TouchableOpacity>
          <Image 
            source={{ uri: 'https://i.pravatar.cc/100' }} 
            style={styles.avatar} 
          />
        </View>
      </View>

      {/* Lời chào */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>Chào mừng</Text>
        <Text style={styles.nameText}>Albert Duong!</Text>
      </View>

      {/* Nội dung cuộn được */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Khung chứa ảnh Illustration */}
        <View style={styles.illustrationCard}>
          {/* Khung chứa ảnh Illustration */}
        
          
          {/* Chèn trực tiếp ảnh của bạn vào đây */}
          <Image 
            source={require('@/assets/images/image.png')} 
            style={{ width: '100%', height: '100%', borderRadius: 20 }}
            resizeMode="cover"
          />

        
        </View>

        {/* Khối 1: Tuyển dụng nhân sự */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="account-search-outline" size={20} color="#EE0033" />
            <Text style={styles.sectionTitle}>Tuyển dụng nhân sự</Text>
          </View>
          <View style={styles.iconRow}>
            <ActionItem 
              icon="briefcase-outline" 
              label={`Tuyển dụng\nnội bộ`} 
              onPress={() => router.push('/recruitment')} 
            />
            <ActionItem icon="chatbubbles-outline" label={`Góc nhìn\nViettel`} />
            <View style={{ flex: 1 }} /> 
            <View style={{ flex: 1 }} />
          </View>
        </View>

        {/* Khối 2: Tuyển dụng nhân sự (Demo thêm) */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="account-search-outline" size={20} color="#EE0033" />
            <Text style={styles.sectionTitle}>Tuyển dụng nhân sự</Text>
          </View>
          <View style={styles.iconRow}>
            <ActionItem icon="briefcase-outline" label={`Tuyển dụng\nnội bộ`} />
            <ActionItem icon="chatbubbles-outline" label={`Góc nhìn\nViettel`} />
            <ActionItem icon="briefcase-outline" label={`Tuyển dụng\nnội bộ`} />
            <ActionItem icon="chatbubbles-outline" label={`Góc nhìn\nViettel`} />
          </View>
        </View>
        
        <View style={{height: 100}} /> {/* Khoảng trống để không bị thanh điều hướng che */}
      </ScrollView>

      {/* Thanh điều hướng bên dưới (Bottom Navigation) */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <Feather name="home" size={24} color="#EE0033" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="grid" size={24} color="#555" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="bell" size={24} color="#555" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="user" size={24} color="#555" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// CSS ĐỊNH DẠNG GIAO DIỆN
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  topBackgroundBlob: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 300,
    height: 300,
    backgroundColor: '#FF4B5C',
    borderRadius: 150,
    opacity: 0.8,
    zIndex: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 15,
    zIndex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  welcomeSection: {
    paddingHorizontal: 20,
    marginTop: 20,
    zIndex: 1,
  },
  welcomeText: {
    fontSize: 16,
    color: '#333',
  },
  nameText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 5,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  illustrationCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  illustrationPlaceholder: {
    alignItems: 'center',
  },
  sectionContainer: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionItem: {
    alignItems: 'center',
    flex: 1,
  },
  actionIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFF0F2', 
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 12,
    color: '#555',
    textAlign: 'center',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 70,
    backgroundColor: '#FFF',
    borderRadius: 35,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
  },
  navItem: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navItemActive: {
    backgroundColor: '#FFF0F2',
  }
});