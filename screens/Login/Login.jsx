import { useState, useCallback } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import styles from './style';
import debounce from 'lodash.debounce';
import { useNavigation } from '@react-navigation/native';
import Title from '../../components/Title/Title';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Routes } from '../../navigation/Routes';
import Button from '../../components/Button/Button';
import SearchBar from '../../components/SearchBar/SearchBar';
import SingleDonation from '../../components/SingleDonation/SingleDonation';
import { useDispatch, useSelector } from 'react-redux';
import { setEmail, setPassword } from '../../redux/reducers/profile';
import Globalstyles from '../../styles/GlobalStyle';
const LoginScreen = () => {
  const email = useSelector(state => state.profile.email);
  const password = useSelector(state => state.profile.password);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const debouncedSetEmail = useCallback(
    debounce(value => {
      dispatch(setEmail(value));
    }, 300),
    [],
  );
  const handleLogin = () => {
    console.log('email:', email, ' Password:', password);
    navigation.navigate(Routes.Home);
  };

  return (
    <SafeAreaView style={Globalstyles.NavigationContainerTheme}>
      <View style={styles.LoginContainer}>
        <Title header={'1'} title={'Welcome Back'}></Title>
        <Text style={styles.Label}>Email</Text>
        <TextInput
          //autoFocus={true}
          keyboardType="email-address"
          value={email}
          onChangeText={value => debouncedSetEmail(value)}
          style={styles.Input}
        />

        <Text style={styles.Label}>Password</Text>
        <TextInput
          value={password}
          onChangeText={value => dispatch(setPassword(value))}
          secureTextEntry={true}
          style={[styles.Input, { color: '#969AA8' }]}
        />

        <Button Name={'Login'} onPress={handleLogin} />

        <Pressable
          onPress={() => navigation.navigate(Routes.Register)}
          style={styles.RegisterOptioncontainer}
        >
          <Text style={styles.RegisterOptionText}>Don't Have an account?</Text>
        </Pressable>
        
      </View>
      <View style={{ flex: 1 }} />
    </SafeAreaView>
  );
};

export default LoginScreen;


/*<SingleDonation
          title={'Bike imit'}
          badgeTitle={'Environment'}
          uri={
            'https://images.unsplash.com/photo-1750692115876-828f4f1b69e4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzOXx8fGVufDB8fHx8fA%3D%3D'
          }
          amount={44}
        />
        <SearchBar value="HEllo" />*/