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
  const SDonations =
    useSelector(state => state.SingleDonation.SingleDonations) || [];
  const dispatch = useDispatch();
  const [categoryPage, setCategoryPage] = useState(1);
  const [categoryList, setCategoryList] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const categoryPageSize = 4;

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
                onPress={() => dispatch(setActiveTab(cat))}
              />
            </View>
          )}
        />
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            marginTop: verticalScaling(20),
          }}
        >
          {SDonations.map(SD => (
            <View
              key={SD.id}
              style={{ width: '48%', marginBottom: verticalScaling(16) }}
            >
              <SingleDonation
                uri={SD.uri}
                title={SD.title}
                badgeTitle={SD.badgeTitle}
                amount={SD.amount}
                textContent={SD.textContent}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
