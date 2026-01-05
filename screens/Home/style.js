import { StyleSheet } from 'react-native';
import { scaleFontSize, verticalScaling } from '../../styles/scaling';
import getFontFamily from '../../assets/fonts/helper';
import { horizontalScaling } from '../../styles/scaling';

const style = StyleSheet.create({
  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScaling(20),
  },
  greetText: {
    color: '#636776',
    fontSize: scaleFontSize(16),
    fontFamily: getFontFamily('Inter', '400'),
  },
  highlightedImageContainer: { marginVertical: verticalScaling(20) },
  highlightedImage: {
    width: '100%',
    height: verticalScaling(160),
    borderRadius: horizontalScaling(20),
  },

  DonationItemsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: verticalScaling(20),
  },
});

export default style;
