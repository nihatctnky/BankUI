import React from 'react';
import { View, Switch, Image, StyleSheet } from 'react-native';
import { Augur } from 'iconsax-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

const Header = ({ isDarkMode, toggleTheme }) => {
  return (
    <Animated.View
      style={styles.container}
      entering={FadeInDown.duration(500).springify().delay(300)}
    >
      <Image
        source={require('../../assets/images/avatar.png')}
        style={styles.avatar}
      />

      <View style={styles.rightSection}>
        <Augur size={32} color={isDarkMode ? 'white' : 'black'} />
        <Switch value={isDarkMode} onValueChange={toggleTheme} />
      </View>
    </Animated.View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'white',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
});
