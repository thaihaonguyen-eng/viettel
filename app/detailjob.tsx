import { useJobs } from '@/components/context/JobContext';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from "react";
import { 
  Image, Platform, SafeAreaView, ScrollView, 
  StatusBar, StyleSheet, Text, TouchableOpacity, View 
} from "react-native";

// --- 1. COMPONENT CON (Helper Components) ---

// Vẽ dấu chấm tròn dựa trên mảng dữ liệu
const BulletPoint = ({ text }: { text: string }) => (
  <View style={styles.bulletRow}>
    <Text style={styles.bulletDot}>•</Text>
    <Text style={styles.bulletText}>{text}</Text>
  </View>
);

// Vẽ khối thông tin có icon (Đơn vị, Ngành nghề...)
const InfoBlock = ({ iconname, label, value }: { iconname: any, label: string, value: string }) => (
  <View style={styles.infoBlock}>
    <View style={styles.infoIconBox}>
      <MaterialCommunityIcons name={iconname} size={22} color="#EE0033" />
    </View>
    <View style={styles.infoTextGroup}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

// --- 2. MÀN HÌNH CHÍNH ---

export default function JobDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const jobs = useJobs();
  
  // Lấy dữ liệu công việc dựa trên ID truyền sang
  const job = jobs.find((item) => item.id === id);
  
  // State quản lý 3 Tab: 'Mô tả', 'Đãi ngộ', 'Ứng tuyển'
  const [activeTab, setActiveTab] = useState('Mô tả');

  if (!job) return <View style={styles.centered}><Text>Đang tải...</Text></View>;

  // Hàm render nội dung linh hoạt theo Tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'Mô tả':
        return (
          <View style={styles.tabContentCard}>
            <Text style={styles.sectionTitle}>Thông tin công việc</Text>
            {/* Dữ liệu lấy từ file Data bạn gửi */}
            <InfoBlock iconname="office-building-outline" label="Đơn vị tuyển dụng" value={job.company} />
            <InfoBlock iconname="briefcase-outline" label="Ngành nghề" value={job.industry} />
            <InfoBlock iconname="clock-outline" label="Hình thức làm việc" value={job.employmentType} />
            <InfoBlock iconname="account-group-outline" label="Số lượng cần tuyển" value={job.recruitAmount} />

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Mô tả công việc</Text>
            {job.description.map((item, index) => (
              <BulletPoint key={index} text={item} />
            ))}

            <Text style={[styles.sectionTitle, { marginTop: 15 }]}>Yêu cầu</Text>
            {job.requirements.map((item, index) => (
              <BulletPoint key={index} text={item} />
            ))}
          </View>
        );
      case 'Đãi ngộ':
        return (
          <View style={styles.tabContentCard}>
            <Text style={styles.sectionTitle}>Chế độ đãi ngộ</Text>
            {job.benefits.map((item, index) => (
              <BulletPoint key={index} text={item} />
            ))}
          </View>
        );
      case 'Ứng tuyển':
        return (
          <View style={styles.tabContentCard}>
            <Text style={styles.sectionTitle}>Cách thức ứng tuyển</Text>
            <Text style={styles.plainText}>1. Nộp trực tiếp qua ứng dụng nội bộ.</Text>
            <Text style={styles.plainText}>2. Gửi CV về email: tuyendung@viettel.com.vn</Text>
            <Text style={[styles.plainText, {fontWeight: 'bold', marginTop: 15}]}>Lưu ý:</Text>
            <Text style={styles.plainText}>Tiêu đề ghi rõ: Họ tên - Vị trí ứng tuyển.</Text>
          </View>
        );
      default: return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      {/* HEADER ĐỎ CỐ ĐỊNH */}
      <View style={styles.redHeader}>
        <View style={styles.headerNav}>
          <TouchableOpacity onPress={() => router.back()}><Feather name="arrow-left" size={24} color="#FFF" /></TouchableOpacity>
          <Text style={styles.headerTitle}>Chi Tiết Công Việc</Text>
          <TouchableOpacity><Ionicons name="share-social-outline" size={24} color="#FFF" /></TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        
        {/* CARD TRẮNG ĐÈ LÊN NỀN ĐỎ */}
        <View style={styles.overlapCard}>
          <View style={styles.jobMainInfo}>
            <Image source={{ uri: job.avatar }} style={styles.avatar} />
            <View style={styles.titleGroup}>
              <Text style={styles.jobTitleText} numberOfLines={2}>{job.title}</Text>
              <View style={styles.badgeRow}>
                <View style={styles.badge}><Ionicons name="cash-outline" size={14} color="#666" /><Text style={styles.badgeText}>{job.salary}</Text></View>
                <View style={styles.badge}><Ionicons name="calendar-outline" size={14} color="#666" /><Text style={styles.badgeText}>{job.deadline}</Text></View>
              </View>
              <View style={styles.locationRow}>
                <Ionicons name="location-outline" size={14} color="#EE0033" />
                <Text style={styles.locationText}>{job.location}</Text>
              </View>
            </View>
          </View>

          {/* THANH TABS GIỮA MÀN HÌNH */}
          <View style={styles.tabBar}>
            {['Mô tả', 'Đãi ngộ', 'Ứng tuyển'].map((tab) => (
              <TouchableOpacity 
                key={tab} 
                style={[styles.tabItem, activeTab === tab && styles.tabActive]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabLabel, activeTab === tab && styles.tabLabelActive]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* HIỂN THỊ NỘI DUNG THEO TAB ĐÃ CHỌN */}
        {renderTabContent()}

        {/* Khoảng trống cuối để không bị Bottom Bar che nội dung */}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* BOTTOM BAR (Bookmark - Ứng tuyển - Giới thiệu) */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.btnBookmark}>
          <Ionicons name="bookmark-outline" size={22} color="#EE0033" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnApply}>
          <Text style={styles.btnApplyText}>Ứng tuyển</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnRefer}>
          <Text style={styles.btnReferText}>Giới thiệu ứng viên</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// --- 3. STYLESHEET ---

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  
  redHeader: { 
    backgroundColor: '#EE0033', 
    height: 140, 
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 10,
    paddingHorizontal: 15 
  },
  headerNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },

  scrollView: { flex: 1 },

  overlapCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    marginTop: -50, // Tạo hiệu ứng đè lên header đỏ
    borderRadius: 12,
    padding: 15,
    elevation: 4,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }
  },
  jobMainInfo: { flexDirection: 'row', marginBottom: 20 },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  titleGroup: { flex: 1 },
  jobTitleText: { fontSize: 17, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  badgeRow: { flexDirection: 'row', marginBottom: 8 },
  badge: { flexDirection: 'row', alignItems: 'center', marginRight: 15 },
  badgeText: { fontSize: 13, color: '#666', marginLeft: 4 },
  locationRow: { flexDirection: 'row', alignItems: 'center' },
  locationText: { fontSize: 13, color: '#444', marginLeft: 4 },

  tabBar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#F0F0F0', marginTop: 10 },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabActive: { borderBottomWidth: 2, borderBottomColor: '#EE0033' },
  tabLabel: { fontSize: 14, color: '#888' },
  tabLabelActive: { color: '#EE0033', fontWeight: 'bold' },

  tabContentCard: { backgroundColor: '#FFF', marginHorizontal: 15, marginTop: 15, borderRadius: 12, padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#000', marginBottom: 15 },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 20 },
  plainText: { fontSize: 14, color: '#444', marginBottom: 10, lineHeight: 22 },

  infoBlock: { flexDirection: 'row', marginBottom: 15 },
  infoIconBox: { width: 35, alignItems: 'center' },
  infoTextGroup: { marginLeft: 10 },
  infoLabel: { fontSize: 12, color: '#999' },
  infoValue: { fontSize: 14, color: '#333', fontWeight: '500' },

  bulletRow: { flexDirection: 'row', marginBottom: 8, paddingLeft: 5 },
  bulletDot: { color: '#EE0033', fontSize: 18, marginRight: 10, lineHeight: 22 },
  bulletText: { flex: 1, fontSize: 14, color: '#444', lineHeight: 22 },

  bottomBar: { 
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#FFF', flexDirection: 'row', padding: 12, 
    paddingBottom: Platform.OS === 'ios' ? 30 : 12,
    borderTopWidth: 1, borderTopColor: '#EEE', alignItems: 'center'
  },
  btnBookmark: { 
    width: 45, height: 45, borderRadius: 8, borderWidth: 1, borderColor: '#FFD1D8',
    backgroundColor: '#FFF0F2', justifyContent: 'center', alignItems: 'center', marginRight: 10 
  },
  btnApply: { 
    flex: 1, backgroundColor: '#EE0033', height: 45, borderRadius: 8, 
    justifyContent: 'center', alignItems: 'center', marginRight: 10 
  },
  btnApplyText: { color: '#FFF', fontWeight: 'bold' },
  btnRefer: { 
    flex: 1.2, backgroundColor: '#FFF', height: 45, borderRadius: 8, 
    borderWidth: 1, borderColor: '#EE0033', justifyContent: 'center', alignItems: 'center' 
  },
  btnReferText: { color: '#EE0033', fontWeight: 'bold' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});