import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';
import {
  horizontalScaling,
  scaleFontSize,
  verticalScaling,
} from '../../styles/scaling';
import getFontFamily from '../../assets/fonts/helper';

const styles = StyleSheet.create({
  TabContainer: {
    backgroundColor: colors.Tab,
    alignItems: 'center',
    justifyContent: 'center',
    height: verticalScaling(50),
    width: horizontalScaling(134),
    borderRadius: horizontalScaling(50),
  },
  TabText: {
    color: 'white',
    fontSize: scaleFontSize(14),
    fontFamily: getFontFamily('Inter', '500'),
  },
  TabContainerInactive: {
    backgroundColor: colors.TabInactive,
  },
  TabTextInactive: {
    color: colors.TabTextInactive,
  },
});

export default styles;
