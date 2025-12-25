import React from 'react';
import { Text, View, Pressable } from 'react-native';
import styles from './style';

const Tab = ({ Name, isInactive = false, onPress }) => {
  return (
    <Pressable onPress={onPress}>
      <View
        style={[styles.TabContainer, isInactive && styles.TabContainerInactive]}
      >
        <Text style={[styles.TabText, isInactive && styles.TabTextInactive]}>
          {Name}
        </Text>
      </View>
    </Pressable>
  );
};

export default Tab;
