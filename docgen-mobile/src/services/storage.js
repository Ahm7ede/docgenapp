import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';

const STORAGE_KEY_DOCUMENTS = '@documents';
const STORAGE_KEY_TEMPLATES = '@custom_templates';

// Document Structure:
// {
//   id: string,
//   title: string,
//   type: string, (template id)
//   content: string, (html)
//   createdAt: string, (ISO)
//   updatedAt: string, (ISO)
// }

export const DocumentService = {
    // Get all documents
    getDocuments: async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY_DOCUMENTS);
            let docs = jsonValue != null ? JSON.parse(jsonValue) : [];

            // SANITIZE: Remove any nulls, duplicates, or invalid entries
            const seenIds = new Set();
            const validDocs = docs.filter(doc => {
                if (!doc || !doc.id || seenIds.has(doc.id)) return false;
                seenIds.add(doc.id);
                return true;
            });

            if (validDocs.length !== docs.length) {
                console.log(`Storage: Sanitized ${docs.length - validDocs.length} invalid/duplicate documents`);
                await AsyncStorage.setItem(STORAGE_KEY_DOCUMENTS, JSON.stringify(validDocs));
            }

            return validDocs;
        } catch (e) {
            console.error("Storage: Failed to fetch documents", e);
            return [];
        }
    },

    // Save or Update a document
    saveDocument: async (doc) => {
        const docId = doc.id || uuid.v4();
        console.log("Storage: Attempting to save document", { id: docId, title: doc.title, contentLength: doc.content?.length });

        try {
            const docs = await DocumentService.getDocuments();
            const timestamp = new Date().toISOString();

            let newDocs;
            const existingIndex = docs.findIndex(d => d.id === docId);

            if (existingIndex >= 0) {
                console.log("Storage: Updating existing document at index", existingIndex);
                const updatedDoc = {
                    ...docs[existingIndex],
                    ...doc,
                    id: docId, // explicitly ensure id isn't overwritten by mistake
                    updatedAt: timestamp
                };
                newDocs = [...docs];
                newDocs[existingIndex] = updatedDoc;
                await AsyncStorage.setItem(STORAGE_KEY_DOCUMENTS, JSON.stringify(newDocs));
                return updatedDoc;
            } else {
                console.log("Storage: Creating new document");
                const newDoc = {
                    createdAt: timestamp,
                    updatedAt: timestamp,
                    ...doc,
                    id: docId
                };
                newDocs = [newDoc, ...docs];
                await AsyncStorage.setItem(STORAGE_KEY_DOCUMENTS, JSON.stringify(newDocs));
                return newDoc;
            }
        } catch (e) {
            console.error("Storage: Failed to save document", e);
            throw e;
        }
    },

    // Delete a document
    deleteDocument: async (id) => {
        try {
            const docs = await DocumentService.getDocuments();
            const newDocs = docs.filter(d => d.id !== id);
            await AsyncStorage.setItem(STORAGE_KEY_DOCUMENTS, JSON.stringify(newDocs));
        } catch (e) {
            console.error("Failed to delete document", e);
            throw e;
        }
    },

    // Get Custom Templates
    getCustomTemplates: async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY_TEMPLATES);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error("Failed to fetch custom templates", e);
            return [];
        }
    },

    // Save Custom Template
    saveCustomTemplate: async (template) => {
        try {
            const templates = await DocumentService.getCustomTemplates();
            const newTemplate = {
                id: uuid.v4(),
                ...template
            };
            const newTemplates = [...templates, newTemplate];
            await AsyncStorage.setItem(STORAGE_KEY_TEMPLATES, JSON.stringify(newTemplates));
            return newTemplate;
        } catch (e) {
            console.error("Failed to save custom template", e);
            throw e;
        }
    }
};
