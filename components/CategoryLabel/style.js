import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';
import {
  horizontalScaling,
  scaleFontSize,
  verticalScaling,
} from '../../styles/scaling';
import getFontFamily from '../../assets/fonts/helper';

const styles = StyleSheet.create({
  CatergoryContainer: {
    backgroundColor: colors.CatergoryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    height: verticalScaling(22),
    borderRadius: horizontalScaling(100),
    marginTop: horizontalScaling(10),
  },
  CategoryText: {
    color: 'white',
    fontSize: scaleFontSize(10),
    fontFamily: getFontFamily('Inter', '600'),
  },
});

export default styles;
