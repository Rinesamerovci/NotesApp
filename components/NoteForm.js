import React, { useState, useContext } from 'react';
import { View, TextInput, Button, StyleSheet, Text, Alert } from 'react-native';
import { ThemeContext } from '../App';

const NoteForm = ({ onSubmit, initialTitle, initialContent, isEdit }) => {
  const { theme } = useContext(ThemeContext);
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  const buttonText = isEdit ? 'Update Note' : 'Create Note';

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert("Missing Fields", "Please enter both a title and content for the note.");
      return;
    }
    onSubmit({ title, content });
  };

  return (
    <View style={[styles.formContainer, { backgroundColor: theme.background }]}>
      
      <Text style={[styles.header, { color: theme.text }]}>
        {isEdit ? 'Edit Note' : 'New Note'}
      </Text>
      
      <TextInput
        style={[
          styles.inputTitle, 
          { backgroundColor: theme.inputBackground, color: theme.text, borderColor: theme.placeholder }
        ]}
        placeholder="Title"
        placeholderTextColor={theme.placeholder}
        value={title}
        onChangeText={setTitle}
      />
      
      <TextInput
        style={[
          styles.inputContent, 
          { backgroundColor: theme.inputBackground, color: theme.text, borderColor: theme.placeholder }
        ]}
        placeholder="Note Content"
        placeholderTextColor={theme.placeholder}
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
      />
      
      {/* FIXED BUTTON PLACEMENT */}
      <View style={styles.saveButton}>
        <Button 
          title={buttonText} 
          onPress={handleSave} 
          color={theme.secondary} // Use secondary color for button
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    padding: 20,
    flex: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputTitle: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 18,
  },
  inputContent: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 15,
    flex: 1,
    marginBottom: 20,
    fontSize: 16,
  },
  saveButton: {
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 10,
    paddingHorizontal: 5,
    paddingBottom: 20, // Add padding for bottom safe area/keyboard
  }
});

export default NoteForm;