import React, { useState, useEffect, useCallback, useContext } from 'react';
import { 
  View, Text, FlatList, StyleSheet, TextInput, SafeAreaView,
  TouchableOpacity, ActivityIndicator, Alert, useColorScheme 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getNotes, deleteNoteById } from '../services/NoteStorage';
import { ThemeContext } from '../App'; // Import the Context

const DELETE_COLOR = '#FF6347'; // Tomato Red (Constant for destructive action)

const HomeScreen = ({ navigation }) => {
  const { theme } = useContext(ThemeContext); // Use the current theme
  const [allNotes, setAllNotes] = useState([]); 
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(true); 

  const loadNotes = useCallback(async () => {
    setIsLoading(true);
    const notesFromStorage = await getNotes();
    setAllNotes(notesFromStorage);
    setFilteredNotes(notesFromStorage); 
    setIsLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadNotes();
      return () => {};
    }, [loadNotes])
  );

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredNotes(allNotes);
      return;
    }

    const lowerSearch = searchText.toLowerCase();
    const results = allNotes.filter(note => 
      note.title.toLowerCase().includes(lowerSearch) || 
      note.content.toLowerCase().includes(lowerSearch)
    );
    setFilteredNotes(results);
  }, [searchText, allNotes]);

  /**
   * 🗑️ Function to Handle Note Deletion (CONFIRMED FIXED LOGIC)
   */
  const handleDeleteNote = (id) => {
    Alert.alert(
      "Delete Note",
      "Are you sure you want to delete this note?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          onPress: async () => {
            const updatedNotes = await deleteNoteById(id);
            setAllNotes(updatedNotes); 
          },
          style: 'destructive'
        },
      ]
    );
  };

  /**
   * 📝 Component to render each individual note item
   */
  const renderNoteItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.noteItem, { backgroundColor: theme.card }]}
      onPress={() => navigation.navigate('CreateEditNote', { note: item, isEdit: true })}
    >
      <View style={{ flex: 1 }}>
        <Text style={[styles.noteTitle, { color: theme.text }]}>{item.title}</Text>
        <Text style={[styles.noteContent, { color: theme.placeholder }]} numberOfLines={2}>{item.content}</Text>
        <Text style={[styles.noteDate, { color: theme.placeholder }]}>{new Date(item.date).toLocaleDateString()}</Text>
      </View>
      <TouchableOpacity 
        onPress={() => handleDeleteNote(item.id)} 
        style={styles.deleteButton}
      >
        <Text style={styles.deleteButtonText}>X</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  // --- Rendered Output ---
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>

      <TextInput
        style={[styles.searchInput, { backgroundColor: theme.inputBackground, color: theme.text, borderColor: theme.placeholder }]}
        placeholder="Search notes by keyword..."
        placeholderTextColor={theme.placeholder}
        value={searchText}
        onChangeText={setSearchText}
      />
      
      {isLoading ? (
        <ActivityIndicator size="large" color={theme.primary} style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          renderItem={renderNoteItem}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <Text style={[styles.emptyText, { color: theme.placeholder }]}>
              {searchText ? "No results found." : "You have no notes. Tap the ☀️/🌙 button to change the theme!"}
            </Text>
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchInput: { 
    height: 45, 
    borderWidth: 1, 
    borderRadius: 8, 
    marginHorizontal: 20, 
    marginBottom: 10, 
    paddingHorizontal: 15, 
    fontSize: 16,
  },
  listContainer: { paddingHorizontal: 20, paddingBottom: 20 },
  noteItem: {
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 10,
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 1 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 1, 
    elevation: 2,
  },
  noteTitle: { fontSize: 18, fontWeight: '600' },
  noteContent: { fontSize: 14, marginTop: 5 },
  noteDate: { fontSize: 12, marginTop: 5 },
  deleteButton: { 
    padding: 8, 
    borderRadius: 5, 
    backgroundColor: DELETE_COLOR, 
    marginLeft: 10 
  },
  deleteButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16 },
});

export default HomeScreen;