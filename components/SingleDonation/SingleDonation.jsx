import React from 'react';
import Category from '../CategoryLabel/Category';
import { Image, Pressable, View } from 'react-native';
import Title from '../Title/Title';
import { colors } from '../../styles/colors';
import styles from './style';
import { useNavigation } from '@react-navigation/native';

const SingleDonation = ({ uri, badgeTitle, title, amount, textContent }) => {
  const navigation = useNavigation();
  return (
    <Pressable
      onPress={() => {
        navigation.navigate('DonationDetails', {
          uri: uri,
          badgeTitle: badgeTitle,
          title: title,
          amount: amount,
          textContent: textContent,
        });
      }}
    >
      <View style={styles.cardContainer}>
        <Category Name={badgeTitle} />
      </View>
      <Image source={{ uri }} style={styles.CardImage} />
      <Title title={title} header={'3'} />
      <Title
        title={`$ ${amount.toFixed(2)}`}
        header={'3'}
        color={colors.Button}
      />
    </Pressable>
  );
};

export default SingleDonation;
