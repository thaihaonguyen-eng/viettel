import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Sử dụng thư viện icon có sẵn của Expo
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

interface JobCardProps{
  job:any;
  onPress?:()=> void;
}
export default function JobCard({job,onPress}: JobCardProps) {
  return (

    <TouchableOpacity style={styles.cardContainer} onPress={() =>
      router.push({
        pathname: '/detailjob',
        params: { id: job.id }
      })
    } activeOpacity={0.8}>
      
      {/* Phần 1: Thông tin tiêu đề và Lương/Hạn nộp */}
      <View style={styles.topSection}>
        {/* Placeholder cho Logo (Vì data của bạn chưa có ảnh, mình dùng Icon làm đại diện) */}
        <View style={styles.logoBox}>
          <Image 
          source= {{uri: job.avatar}}
          style={{ width: 42, height: 42, borderRadius: 30 }}
          />
        </View>

        <View style={styles.mainInfo}>
          <Text style={styles.jobTitle} numberOfLines={2}>
            {job.title}
          </Text>
          
          <View style={styles.subInfoRow}>
            <View style={styles.iconText}>
              <Ionicons name="cash-outline" size={14} color="#555" />
              <Text style={styles.subText}>{job.salary}</Text>
            </View>
            <View style={styles.iconText}>
              <Ionicons name="calendar-outline" size={14} color="#555" />
              <Text style={styles.subText}>{job.deadline}</Text>
            </View>
          </View>
        </View>

        {/* Nút lưu (Bookmark) - tạm thời chỉ để trang trí cho giống Figma */}
        <TouchableOpacity>
          <Ionicons name="bookmark-outline" size={22} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* Đường kẻ ngang ngăn cách */}
      <View style={styles.divider} />

      {/* Phần 2: Tên công ty và Địa điểm */}
      <View style={styles.bottomSection}>
        <View style={styles.infoRow}>
          <MaterialCommunityIcons name="domain" size={16} color="#e60000" />
          <Text style={styles.bottomText} numberOfLines={1}>{job.company}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={16} color="#e60000" />
          <Text style={styles.bottomText} numberOfLines={1}>{job.location}</Text>
        </View>
      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    // Đổ bóng cho iOS & Android
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#efefef',
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  logoBox: {
    width: 45,
    height: 45,
    backgroundColor: '#f0f7ff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  mainInfo: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  subInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconText: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  subText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 12,
  },
  bottomSection: {
    gap: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomText: {
    fontSize: 13,
    color: '#444',
    marginLeft: 8,
    flex: 1,
  },
});