import React from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const CardItem = ({ item }) => {
  return (
    <TouchableOpacity style={styles.cardWrapper}>
      <View
        style={[
          styles.cardContainer,
          { backgroundColor: item.backgroundColor },
        ]}
      >
        <Image source={item.imgUrl} style={styles.image} resizeMode="contain" />

        <View style={styles.cardNumberContainer}>
          <Text style={styles.cardNumberText}>{item.cardNumber}</Text>
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.priceText}>{item.price}</Text>
        </View>

        <View style={styles.cardTypeContainer}>
          <Text style={styles.cardTypeText}>{item.cardType}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CardItem;

const styles = StyleSheet.create({
  cardWrapper: {
    marginRight: 12,
  },
  cardContainer: {
    width: width * 0.45,
    height: height * 0.3,
    paddingHorizontal: 16,
    paddingVertical: 9,
    justifyContent: 'space-between',
    borderRadius: 25,
  },
  image: {
    width: 75,
    height: 65,
  },
  cardNumberContainer: {
    marginHorizontal: 3,
    marginTop: 2,
  },
  cardNumberText: {
    color: 'white',
    fontSize: 18,
    fontFamily: 'SpaceGrotesk-Bold',
  },
  priceContainer: {
    marginHorizontal: 3,
    marginVertical: 6,
  },
  priceText: {
    color: 'white',
    fontSize: 18,
    fontFamily: 'SpaceGrotesk-Bold',
  },
  cardTypeContainer: {
    marginHorizontal: 3,
    marginTop: -12,
  },
  cardTypeText: {
    color: 'white',
    fontSize: 18,
  },
});
