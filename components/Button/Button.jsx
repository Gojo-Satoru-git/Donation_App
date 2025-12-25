import React from 'react';
import { Text, Pressable } from 'react-native';
import styles from './style';

const Button = ({ Name ,onPress}) => {
  return (
    <Pressable style={styles.Button} onPress={onPress}>
      <Text style={styles.ButtonText}>{Name}</Text>
    </Pressable>
  );
};

export default Button;
