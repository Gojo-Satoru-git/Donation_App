import { View, Text } from 'react-native';
import styles from './style';

const Title = ({ title, header, color , numberOfLines }) => {
  const stylesToappy = header => {
    switch (header) {
      case '1':
        return styles.GreetingTitle1;
      case '2':
        return styles.GreetingTitle2;
      case '3':
        return styles.GreetingTitle3;
      default:
        return styles.GreetingTitle1;
    }
  };
  return (
    <Text style={[stylesToappy(header), color && { color:  color  }]} numberOfLines={numberOfLines || null}>
      {title}
    </Text>
  );
};

export default Title;
