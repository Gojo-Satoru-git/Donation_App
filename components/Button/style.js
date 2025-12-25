import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';
import {
  horizontalScaling,
  scaleFontSize,
  verticalScaling,
} from '../../styles/scaling';
import getFontFamily from '../../assets/fonts/helper';

const styles = StyleSheet.create({
  Button: {
    backgroundColor: colors.Button,
    alignItems: 'center',
    justifyContent: 'center',
    height: verticalScaling(55),
    width: horizontalScaling(327),
    borderRadius: horizontalScaling(50),
    marginTop: horizontalScaling(40),
  },
  ButtonText: {
    color: 'white',
    fontSize: scaleFontSize(16),
    fontFamily: getFontFamily('Inter', '500'),
  },
});

export default styles;
