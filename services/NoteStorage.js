import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = '@MyNotesApp:notes';

/**
 * Loads all notes from AsyncStorage.
 * @returns {Promise<object[]>} Array of note objects.
 */
export const getNotes = async () => {
  try {
    const rawNotes = await AsyncStorage.getItem(NOTES_KEY);
    return rawNotes != null ? JSON.parse(rawNotes) : [];
  } catch (e) {
    console.error("Error loading notes:", e);
    return [];
  }
};

/**
 * Saves the entire notes list back to AsyncStorage.
 */
export const saveNotes = async (notesList) => {
  try {
    const jsonValue = JSON.stringify(notesList);
    await AsyncStorage.setItem(NOTES_KEY, jsonValue);
  } catch (e) {
    console.error("Error saving notes:", e);
  }
};

/**
 * Adds a new note to the list.
 */
export const addNote = async (newNote) => {
  try {
    let currentNotes = await getNotes();
    const updatedNotes = [newNote, ...currentNotes];
    await saveNotes(updatedNotes);
    return updatedNotes;
  } catch (e) {
    console.error("Error adding note:", e);
    return [];
  }
};

/**
 * Updates an existing note.
 */
export const updateNote = async (updatedNote) => {
  try {
    let currentNotes = await getNotes();
    const updatedNotes = currentNotes.map(note => 
      note.id === updatedNote.id ? updatedNote : note
    );
    await saveNotes(updatedNotes);
    return updatedNotes;
  } catch (e) {
    console.error("Error updating note:", e);
    return [];
  }
};

/**
 * Deletes a note by its ID.
 * @returns {Promise<object[]>} The updated list of notes.
 */
export const deleteNoteById = async (id) => {
  try {
    let currentNotes = await getNotes();
    const updatedNotes = currentNotes.filter(note => note.id !== id);
    await saveNotes(updatedNotes);
    return updatedNotes; // <-- This return value is key for the UI update
  } catch (e) {
    console.error("Error deleting note:", e);
    return [];
  }
};