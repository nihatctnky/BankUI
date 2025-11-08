import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const TransationCard = ({
  isDarkMode,
  name,
  type,
  amount,
  date,
  imageSource,
}) => {
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#1c1c1c' : '#e5e5e5' },
      ]}
    >
      {/* Sol taraf (ikon + bilgi) */}
      <View style={styles.leftSection}>
        <Image source={imageSource} style={styles.image} resizeMode="contain" />

        <View style={styles.textContainer}>
          <Text style={[styles.nameText, { color: isDarkMode ? 'white' : 'black' }]}>
            {name}
          </Text>

          <Text style={styles.typeText}>{type}</Text>
        </View>
      </View>

      {/* Sağ taraf (miktar + tarih) */}
      <View style={styles.rightSection}>
        <Text style={[styles.amountText, { color: isDarkMode ? 'white' : 'black' }]}>
          {amount}
        </Text>

        <Text style={styles.dateText}>{date}</Text>
      </View>
    </View>
  );
};

export default TransationCard;

const styles = StyleSheet.create({
  container: {
    padding: 25,
    borderRadius: 21,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 65,
    height: 65,
  },
  textContainer: {
    paddingHorizontal: 19,
  },
  nameText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 18,
    marginBottom: 4,
  },
  typeText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 15,
    color: 'gray',
    marginTop: 2,
  },
  rightSection: {
    paddingHorizontal: 19,

  },
  amountText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 18,
    marginBottom: 4,
  },
  dateText: {
    fontFamily: 'SpaceGrotesk-Bold',
    fontSize: 15,
    color: 'gray',
    marginTop: 2,
  },
});
