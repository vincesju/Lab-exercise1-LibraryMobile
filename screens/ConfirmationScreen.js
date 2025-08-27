import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';


export default function ConfirmationScreen({ route, navigation }) {
  const { data } = route.params;
  return (
    <View style={styles.container}>
      <Text>Submission Successful</Text>
      <Text>Title: {data.title}</Text>
      <Text>Author: {data.author}</Text>
      <Text>ISBN: {data.isbn}</Text>
      <Text>Published Date: {data.publishedDate}</Text>
      <Text>Genre: {data.genre}</Text>
      <Text>Date Added: {data.dateAdded}</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}


const styles = StyleSheet.create({
  container: { padding: 20 }
});