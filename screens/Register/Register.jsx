import { useState, useCallback } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import styles from './style';
import getFontFamily from '../../assets/fonts/helper';
import debounce from 'lodash.debounce';
import Title from '../../components/Title/Title';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/Button/Button';


const RegisterScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const debouncedSetEmail = useCallback(
    debounce(value => {
      setEmail(value);
    }, 300), // 300ms delay
    [],
  );
  const debouncedSetName = useCallback(
    debounce(value => {
      setName(value);
    }, 300), // 300ms delay
    [],
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View>
      </View>
      <View style={styles.LoginContainer}>
        <Title title={'Hello and Welcome'}></Title>
        <Text style={styles.Label}>First & Last Name</Text>
        <TextInput
          //autoFocus={true}
          defaultValue={name}
          onChangeText={value => debouncedSetName(value)}
          style={styles.Input}
        />
        <Text style={styles.Label}>Email</Text>
        <TextInput
          //autoFocus={true}
          keyboardType="email-address"
          defaultValue={email}
          onChangeText={value => debouncedSetEmail(value)}
          style={styles.Input}
        />
        <Text style={styles.Label}>Password</Text>
        <TextInput
          value={password}
          onChangeText={value => setPassword(value)}
          secureTextEntry={true}
          keyboardType="name-phone-pad"
          style={[styles.Input, { color: '#969AA8' }]}
        />
        <Button Name={'Register'} />
      </View>
    </SafeAreaView>
  );
};

export default RegisterScreen;
