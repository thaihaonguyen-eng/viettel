import { Tabs } from "expo-router";
import React from "react";
import TabBar from "../../components/TabBar";

const _layout = ()=>{
  return(
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="notifications" />
      <Tabs.Screen name="profile" />
    </Tabs>
  )
}

export default _layout;