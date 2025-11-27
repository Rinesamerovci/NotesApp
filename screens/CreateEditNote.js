import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import NoteForm from '../components/NoteForm';
import { addNote, updateNote } from '../services/NoteStorage';

const CreateEditNoteScreen = ({ navigation, route }) => {
  // Get parameters passed from HomeScreen
  const { note, isEdit } = route.params || {};

  // Function called when the form is submitted
  const handleSubmit = async (formData) => {
    if (isEdit) {
      // Logic for Update
      await updateNote({ ...formData, id: note.id, date: new Date().toISOString() });
    } else {
      // Logic for Create
      const newNote = {
        id: Date.now().toString(), // AI Generated ID creation
        title: formData.title,
        content: formData.content,
        date: new Date().toISOString(),
        // tags: [] // Add tags if implementing bonus feature
      };
      await addNote(newNote);
    }
    
    // Go back to the main list screen after saving
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <NoteForm 
        onSubmit={handleSubmit} 
        initialTitle={isEdit ? note.title : ''}
        initialContent={isEdit ? note.content : ''}
        isEdit={isEdit}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default CreateEditNoteScreen;