import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import React, { useRef, useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';
import styles from './style';
import PropTypes from 'prop-types';
import { horizontalScaling } from '../../styles/scaling';
const SearchBar = props => {
  const TextInputRef = useRef(null);
  const [search, setSearch] = useState('');
  const handleFocus = () => {
    TextInputRef.current.focus();
  };
  const handleSearch = value => {
    setSearch(value);
    props.onSearch(value);
  };
  return (
    <Pressable style={styles.SearchBarContainer} onPress={handleFocus}>
      <FontAwesomeIcon
        size={horizontalScaling(20)}
        color="#25C0FF"
        icon={faSearch}
        style={styles.SearchIcon}
      />
      <TextInput
        ref={TextInputRef}
        style={styles.SearchInput}
        placeholder="Search"
        value={search}
        onChangeText={handleSearch}
      ></TextInput>
    </Pressable>
  );
};

SearchBar.PropTypes = {
  onSearch: PropTypes.func,
};

export default SearchBar;
