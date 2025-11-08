import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { transactionData } from '../utils';
import TransationCard from '../components/TransationCard';

const Transactions = ({ isDarkMode }) => {
  return (
    <Animated.View
      style={styles.container}
      entering={FadeInDown.duration(500).springify().delay(300)}
    >
      <Text
        style={[
          styles.title,
          { color: isDarkMode ? 'white' : 'black' },
        ]}
      >
        Last Transactions
      </Text>

      <FlatList
        data={transactionData}
        keyExtractor={(item) => item.id.toString()}
        initialNumToRender={20}
        contentContainerStyle={styles.listContent}
        removeClippedSubviews={false}
        renderItem={({ item }) => (
          <TransationCard {...item} isDarkMode={isDarkMode} />
        )}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </Animated.View>
  );
};

export default Transactions;

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },
  title: {
    fontSize: 32,
    fontFamily: 'SpaceGrotesk-Bold',
    marginBottom: 15,
  },
  listContent: {
    paddingBottom: 400,
    top:18

  },
  separator: {
    height: 30,
  },
});
