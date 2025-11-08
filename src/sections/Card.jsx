import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { carousalData } from '../utils';
import CardItem from '../components/CardItem';

const Card = () => {
  return (
    <Animated.View
      style={styles.container}
      entering={FadeInDown.duration(300).springify().delay(100)}
    >
      <Text style={styles.title}>Card</Text>

      <ScrollView
        style={styles.scrollView}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {carousalData.map((item) => (
          <CardItem key={item.id} item={item} />
        ))}
      </ScrollView>
    </Animated.View>
  );
};

export default Card;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginBottom: 25,
  },
  title: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 32,
  },
  scrollView: {
    marginTop: 10,
  },
});
