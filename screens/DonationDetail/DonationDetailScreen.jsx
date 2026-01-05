import React, { startTransition } from 'react';
import { Image, Text, View } from 'react-native';
import style from './style';
import Category from '../../components/CategoryLabel/Category';
import { scaleFontSize, verticalScaling } from '../../styles/scaling';
import Title from '../../components/Title/Title';
import { ScrollView } from 'react-native-gesture-handler';
import Button from '../../components/Button/Button';
import { useSelector } from 'react-redux';
const DonationDetails = () => {
  const SelectedDonationItem = useSelector(state => state.donations.selectedDonationInformation);
  const category = useSelector(state => state.category);
  const title = SelectedDonationItem.name;
  const uri = SelectedDonationItem.image;
  const badgeTitle = category.activeTab.category;
  const textContent = SelectedDonationItem.description;
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: verticalScaling(20) }}
      >
        <View style={style.DonationDetailsContainer}>
          <Image
            source={{ uri }}
            resizeMode="contain"
            style={style.DonationImage}
          />
          <Category Name={badgeTitle} big />
          <View style={style.TitleContainer}>
            <Title title={title} />
          </View>
          <Text style={style.TextContent}>{textContent}</Text>
        </View>
      </ScrollView>
      <View style={style.Button}>
        <Button Name={'Donate'} onPress={() => {}} />
      </View>
    </View>
  );
};

export default DonationDetails;
