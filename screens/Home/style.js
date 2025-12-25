import { StyleSheet } from 'react-native';
import { scaleFontSize, verticalScaling } from '../../styles/scaling';
import getFontFamily from '../../assets/fonts/helper';
import { Header } from '@react-navigation/stack';

const style = StyleSheet.create({
  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:'center',
    marginBottom:verticalScaling(20),
  },
  greetText: {
    color: '#636776',
    fontSize: scaleFontSize(16),
    fontFamily: getFontFamily('Inter', '400'),
  },
});

export default style;
