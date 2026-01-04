import React, { useState, useEffect } from 'react';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  FlatList,
} from 'react-native';
import style from './style';
import Globalstyles from '../../styles/GlobalStyle';
import Title from '../../components/Title/Title';
import SearchBar from '../../components/SearchBar/SearchBar';
import { horizontalScaling, verticalScaling } from '../../styles/scaling';
import Tab from '../../components/Tab/Tab';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveTab } from '../../redux/reducers/category';
import SingleDonation from '../../components/SingleDonation/SingleDonation';

const Home = () => {
  const categories = useSelector(state => state.category.categories) || [];
  const activeTab = useSelector(state => state.category.activeTab);
  const donations = useSelector(state => state.donations);
  const dispatch = useDispatch();
  const [categoryPage, setCategoryPage] = useState(1);
  const [categoryList, setCategoryList] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [donationItems, setDonationItems] = useState([]);
  const categoryPageSize = 4;
  //console.log(donations);
  console.log(donationItems);
  useEffect(() => {
    console.log('run this function');
    const items = donations.items;
    const filteredItems = items.filter(e =>
      e.categoryIds.includes(activeTab.id),
    );
    setDonationItems(filteredItems);
    //console.log(filteredItems);
  }, [activeTab]);

  useEffect(() => {
    setCategoryList(pagination(categories, 1, categoryPageSize));
    setCategoryPage(1);
  }, [categories]);

  const pagination = (items = [], pageNumber, pageSize) => {
    const startIndex = (pageNumber - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return startIndex < items.length ? items.slice(startIndex, endIndex) : [];
  };

  return (
    <SafeAreaView style={Globalstyles.NavigationContainerTheme}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={style.HeaderContainer}>
          <View>
            <Text style={style.greetText}>Hello,</Text>
            <Title title="Mr.Praveen Kumar" header="1"></Title>
          </View>
          <Image source={require('../../assets/Images/pic.png')}></Image>
        </View>
        <SearchBar></SearchBar>
        <View style={{ marginVertical: verticalScaling(20) }}>
          <Image
            style={{
              width: '100%',
              height: verticalScaling(160),
              borderRadius: horizontalScaling(20),
            }}
            source={require('../../assets/Images/Highlightedimage.png')}
            resizeMethod="contain"
          ></Image>
        </View>
        <Title title="Select Category" header={'2'}></Title>
        <FlatList
          onEndReachedThreshold={0.5}
          onEndReached={() => {
            console.log(categoryList.length);
            if (isFetching) return;
            const nextPage = categoryPage + 1;
            const newData = pagination(categories, nextPage, categoryPageSize);
            if (newData.length > 0) {
              setIsFetching(true);
              setCategoryList(prevState => [...prevState, ...newData]);
              setCategoryPage(nextPage);
              setIsFetching(false);
            }
          }}
          data={categoryList}
          keyExtractor={item => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ marginTop: horizontalScaling(20) }}
          renderItem={({ item: cat }) => (
            <View key={cat.id} style={{ marginRight: horizontalScaling(10) }}>
              <Tab
                Name={cat.category}
                isInactive={activeTab.id !== cat.id}
                onPress={() => {
                  dispatch(setActiveTab(cat));
                }}
              />
            </View>
          )}
        />
        {donationItems.length > 0 && (
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              marginTop: verticalScaling(20),
            }}
          >
            {donationItems.map(e => (
              <SingleDonation
                key={e.donationItemId}
                title={e.name}
                uri={e.image}
                amount={e.price}
                badgeTitle={
                  categories.filter(val => val.id === activeTab.id)[0]
                    .category
                }
              ></SingleDonation>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
