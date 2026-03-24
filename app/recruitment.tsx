import { useJobs } from '@/components/context/JobContext';
import JobCard from '@/components/JobCard';
import { Feather, Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
// Dữ liệu mẫu


export default function RecruitmentScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Tin tuyển dụng');
  
  // State để bật/tắt khung Bộ lọc
  const [showFilter, setShowFilter] = useState(false);
  
  // State quản lý danh sách (bạn có thể set thành [] để xem thử trạng thái trống)
  const jobs=useJobs();
  
  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tuyển dụng nội bộ</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* TABS */}
      <View style={styles.tabsContainer}>
        {['Tin tuyển dụng', 'Đã lưu', 'Đã ứng tuyển'].map((tab) => (
          <TouchableOpacity 
            key={tab} 
            style={[styles.tabItem, activeTab === tab && styles.tabItemActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* THANH TÌM KIẾM */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color="#888" />
          <TextInput style={styles.searchInput} placeholder="Tìm kiếm" placeholderTextColor="#888" />
        </View>
        <TouchableOpacity onPress={() => setShowFilter(!showFilter)} style={styles.filterButton}>
          <Ionicons name="options-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* KHUNG BỘ LỌC MỞ RỘNG (Chỉ hiện khi showFilter = true) */}
      {showFilter && (
        <View style={styles.expandedFilterContainer}>
          <TouchableOpacity style={styles.dropdownButton}>
            <Text style={styles.dropdownText}>--Đơn vị--</Text>
            <Feather name="chevron-right" size={20} color="#888" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.redSearchButton}>
            <Text style={styles.redSearchButtonText}>Tìm kiếm</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* DANH SÁCH HOẶC TRẠNG THÁI TRỐNG */}
      {jobs.length === 0 ? (
        // Trạng thái trống (Empty State)
        <View style={styles.emptyState}>
          {/* Tạm dùng icon, bạn có thể thay bằng Image từ Figma sau */}
          <Ionicons name="clipboard-outline" size={80} color="#FFD1D8" />
          <Text style={styles.emptyStateText}>Chưa có tin tuyển dụng</Text>
        </View>
      ) : (
        // Danh sách công việc
        <ScrollView style={styles.listContainer} showsVerticalScrollIndicator={false}>
          {jobs.map((item)=>
          <JobCard key={item.id} job={item} onPress={()=>router.push('/detailjob')}/>
        )}
          <View style={{ height: 30 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  tabsContainer: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  tabItem: { flex: 1, paddingVertical: 15, alignItems: 'center' },
  tabItemActive: { borderBottomWidth: 2, borderBottomColor: '#EE0033' },
  tabText: { fontSize: 14, color: '#666' },
  tabTextActive: { color: '#EE0033', fontWeight: 'bold' },
  searchSection: { flexDirection: 'row', padding: 15, alignItems: 'center' },
  searchBar: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 8, paddingHorizontal: 10, height: 42, marginRight: 10, borderWidth: 1, borderColor: '#E0E0E0' },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: '#000' },
  filterButton: { padding: 5 },
  
  // Khung bộ lọc xổ xuống
  expandedFilterContainer: { paddingHorizontal: 15, paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', marginBottom: 10 },
  dropdownButton: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 8, paddingHorizontal: 15, paddingVertical: 12, marginBottom: 15 },
  dropdownText: { color: '#666', fontSize: 14 },
  redSearchButton: { backgroundColor: '#EE0033', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  redSearchButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },

  // Trạng thái trống
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 50 },
  emptyStateText: { marginTop: 15, color: '#EE0033', fontSize: 16, fontWeight: '500' },

  listContainer: { flex: 1, paddingHorizontal: 15 },
  
  detailText: { fontSize: 13, color: '#555', marginLeft: 8, flex: 1 }
});