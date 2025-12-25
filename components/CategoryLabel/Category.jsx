import React, { useRef } from 'react';
import { Text, Pressable } from 'react-native';
import styles from './style';
import { useState } from 'react';
import { verticalScaling, scaleFontSize } from '../../styles/scaling';
import getFontFamily from '../../assets/fonts/helper';
const Category = ({ Name, big = false }) => {
  const [textWidth, setTextWidth] = useState(0);
  const horizontalpadding = big ? 40 : 30;
  return (
    <Pressable
      style={[
        styles.CatergoryContainer,
        big && {
          height: verticalScaling(27),
        },
        { width: horizontalpadding + textWidth },
      ]}
    >
      <Text
        onLayout={event => {
          setTextWidth(event.nativeEvent.layout.width);
          console.log(event.nativeEvent);
        }}
        style={[styles.CategoryText, big && { fontSize: scaleFontSize(14) }]}
      >
        {Name}
      </Text>
    </Pressable>
  );
};

export default Category;
