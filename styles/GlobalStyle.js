import { Platform, StatusBar, StyleSheet } from 'react-native';
import { colors } from './colors';
import { horizontalScaling, scaleFontSize, verticalScaling } from './scaling';
import getFontFamily from '../assets/fonts/helper';

const Globalstyles = StyleSheet.create({
  NavigationContainerTheme: {
    colors: { background: '#ffffff' },
    marginTop:Platform.OS == 'android' ? StatusBar.currentHeight : 0,
    marginHorizontal: horizontalScaling(20),
    flex:1,
  },
});

export default Globalstyles;
