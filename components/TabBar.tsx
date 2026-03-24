import { Feather } from '@expo/vector-icons';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

export default function TabBar({ state, descriptors, navigation }: any) {
  const primaryColor = '#EE0033';
  const greyColor = '#555555';

  // Khai báo Icon tương ứng với tên file trong thư mục (tabs)
  const icons: any = {
    index: (props: any) => <Feather name="home" size={24} {...props} />,
    explore: (props: any) => <Feather name="grid" size={24} {...props} />,
    notifications: (props: any) => <Feather name="bell" size={24} {...props} />,
    profile: (props: any) => <Feather name="user" size={24} {...props} />,
  };

  return (
    <View style={styles.tabbar}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];

        // Ẩn các file tự động của hệ thống
        if (['_sitemap', '+not-found'].includes(route.name)) return null;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <TouchableOpacity
            key={route.name}
            onPress={onPress}
            style={styles.tabbarItem}
            activeOpacity={0.8}
          >
            {/* THÊM KHUNG NỀN HỒNG CHO ICON Ở ĐÂY */}
            <View style={[
              styles.iconContainer, 
              isFocused && styles.activeIconContainer // Nếu đang chọn thì áp dụng CSS nền hồng
            ]}>
              {icons[route.name] ? (
                icons[route.name]({
                  color: isFocused ? primaryColor : greyColor,
                })
              ) : (
                <Feather name="help-circle" size={24} color={isFocused ? primaryColor : greyColor} />
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabbar: {
    position: 'absolute',
    bottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 35,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    shadowOpacity: 0.1,
    elevation: 5,
  },
  tabbarItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    padding: 10,
    borderRadius: 20, // Bo góc cho nền hồng
  },
  activeIconContainer: {
    backgroundColor: '#FFF0F2', // Màu nền hồng siêu nhạt giống Figma
  }
});