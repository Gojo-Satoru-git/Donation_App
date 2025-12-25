import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';
import { scaleFontSize } from '../../styles/scaling';
import getFontFamily from '../../assets/fonts/helper';

const styles = StyleSheet.create({
  GreetingTitle1: {
    color: colors.Title,
    fontSize: scaleFontSize(24),
    fontFamily: getFontFamily('Inter', '600'),
  },
  GreetingTitle2: {
    color: colors.Title,
    fontSize: scaleFontSize(18),
    fontFamily: getFontFamily('Inter', '600'),
  },
  GreetingTitle3: {
    color: colors.Title,
    fontSize: scaleFontSize(16),
    fontFamily: getFontFamily('Inter', '600'),
  },
});

export default styles;
