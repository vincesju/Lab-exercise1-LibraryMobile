import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';


export default function FormScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [genre, setGenre] = useState('');
  const [dateAdded, setDateAdded] = useState('');


  const onSubmit = () => {
  if (!title || !author || !isbn || !publishedDate || !genre || !dateAdded) {
    alert("Please fill all required fields!");
    return;
  }
    navigation.navigate('Confirmation', {
        data: { title, author, isbn, publishedDate, genre, dateAdded }
    });
};




  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />
      <Text>Author</Text>
      <TextInput style={styles.input} value={author} onChangeText={setAuthor} />
      <Text>ISBN</Text>
      <TextInput style={styles.input} value={isbn} onChangeText={setIsbn} />
      <Text>Published Date</Text>
      <TextInput style={styles.input} value={publishedDate} onChangeText={setPublishedDate} />
      <Text>Genre</Text>
      <TextInput style={styles.input} value={genre} onChangeText={setGenre} />
      <Text>Date Added</Text>
      <TextInput style={styles.input} value={dateAdded} onChangeText={setDateAdded} />    
      <Button title="Submit" onPress={onSubmit} />
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, padding: 8, marginVertical: 5 }
});