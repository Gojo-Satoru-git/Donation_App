import { StyleSheet } from 'react-native';
import {
  horizontalScaling,
  scaleFontSize,
  verticalScaling,
} from '../../styles/scaling';
import getFontFamily from '../../assets/fonts/helper';
import { colors } from '../../styles/colors';

const styles = StyleSheet.create({
  SearchBarContainer: {
    backgroundColor: '#F3F5F9',
    flexDirection: 'row',
    borderRadius: horizontalScaling(16),
    width: horizontalScaling(327),
    height: verticalScaling(50),
    alignItems: 'center',
  },
  SearchIcon: {
    marginHorizontal: horizontalScaling(10),
  },
  SearchInput: {
    fontFamily: getFontFamily('Inter', '500'),
    height: '100%',
    color: colors.Title,
    fontSize: scaleFontSize(14),
  },
});

export default styles;
