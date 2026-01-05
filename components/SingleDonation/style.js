import { StyleSheet } from 'react-native';
import { verticalScaling, horizontalScaling } from '../../styles/scaling';
const styles = StyleSheet.create({
  DonationCardcontainer: {
    width: horizontalScaling(155),
    marginTop: verticalScaling(10),
  },
  cardContainer: {
    position: 'absolute',
    zIndex: 1,
    top: verticalScaling(2),
    left: horizontalScaling(10),
  },
  CardImage: {
    width: horizontalScaling(155),
    height: verticalScaling(170),
    borderRadius: horizontalScaling(20),
    marginBottom: verticalScaling(16),
  },
});

export default styles;
