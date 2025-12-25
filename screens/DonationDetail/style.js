import React from 'react';
import { Platform, StatusBar, StyleSheet } from 'react-native';
import {
  horizontalScaling,
  scaleFontSize,
  verticalScaling,
} from '../../styles/scaling';
import getFontFamily from '../../assets/fonts/helper';
import Button from '../../components/Button/Button';

const style = StyleSheet.create({
  DonationDetailsContainer: {
    marginTop: Platform.OS == 'android' ? StatusBar.currentHeight : 0,
    marginHorizontal: horizontalScaling(20),
  },
  DonationImage: { width: '100%', height: verticalScaling(300) },
  TitleContainer: { marginVertical: verticalScaling(7) },
  TextContent: {
    lineHeight: 22,
    fontFamily: getFontFamily('Inter', '500'),
    fontSize: scaleFontSize(14),
  },
  Button: {
    alignItems: 'center',
    paddingBottom: verticalScaling(20),
  },
});

export default style;
