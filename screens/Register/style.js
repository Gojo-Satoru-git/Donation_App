import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';
import {
  horizontalScaling,
  scaleFontSize,
  verticalScaling,
} from '../../styles/scaling';
import getFontFamily from '../../assets/fonts/helper';

const styles = StyleSheet.create({
  LoginContainer: {
    flex: 9,
    justifyContent: 'center',
    marginHorizontal: horizontalScaling(20),
    backgroundColor: '#ffffff',
  },
  Label: {
    marginTop: verticalScaling(20),
    color: colors.Label,
    fontFamily: getFontFamily('Inter', '500'),
    fontSize: scaleFontSize(12),
  },
  Input: {
    borderBottomWidth: 1,
    borderBottomColor: '#A7A7A7',
    color: '#022150',
    fontSize: scaleFontSize(16),
  },
  RegisterOptioncontainer: {
    alignItems: 'center',
    marginTop: verticalScaling(50),
  },
  RegisterOptionText: {
    color: '#156CF7',
    fontSize: scaleFontSize(16),
    fontFamily: getFontFamily('Inter', '600'),
  },
});

export default styles;
