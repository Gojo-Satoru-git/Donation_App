import React, { use } from 'react';
import Category from '../CategoryLabel/Category';
import { Image, Pressable, View } from 'react-native';
import Title from '../Title/Title';
import { colors } from '../../styles/colors';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
import { horizontalScaling } from '../../styles/scaling';
import { useDispatch } from 'react-redux';
import { updateSelectedDonationId } from '../../redux/reducers/SingleDonation';
const SingleDonation = ({ id, uri, badgeTitle, title, amount }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  return (
    <Pressable
      style={styles.DonationCardcontainer}
      onPress={() => {
        dispatch(updateSelectedDonationId(id));
        navigation.navigate('DonationDetails')
      }}
    >
      <View style={styles.cardContainer}>
        <Category Name={badgeTitle} />
      </View>
      <Image source={{ uri }} style={styles.CardImage} />
      <Title title={title} header={'3'} numberOfLines={1} />
      <Title title={`$ ${amount}`} header={'3'} color={colors.Button} />
    </Pressable>
  );
};

export default SingleDonation;
