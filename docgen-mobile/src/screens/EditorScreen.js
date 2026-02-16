import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RichEditor, RichToolbar, actions } from 'react-native-pell-rich-editor';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { DocumentService } from '../services/storage';
import { getTemplateById } from '../templates';

const EditorScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const richText = useRef();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [initialHTML, setInitialHTML] = useState("");
    const [documentId, setDocumentId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [wordCount, setWordCount] = useState(0);
    const [isEditorReady, setIsEditorReady] = useState(false);

    const { documentId: existingId, templateId, isNew } = route.params || {};

    useEffect(() => {
        loadDocument();
    }, [existingId, templateId]); // Reload when params change

    const loadDocument = async () => {
        setLoading(true);
        try {
            let loadedTitle = "Untitled Document";
            let loadedContent = "";

            if (existingId) {
                const docs = await DocumentService.getDocuments();
                const doc = docs.find(d => d.id === existingId);
                if (doc) {
                    setDocumentId(doc.id);
                    loadedTitle = doc.title;
                    loadedContent = doc.content;
                }
            } else if (templateId) {
                let tmpl = getTemplateById(templateId);
                if (!tmpl) {
                    const customTemplates = await DocumentService.getCustomTemplates();
                    tmpl = customTemplates.find(t => t.id === templateId);
                }

                if (tmpl) {
                    loadedTitle = tmpl.title;
                    loadedContent = tmpl.content;
                }
            }

            setDocumentId(existingId || null); // Explicitly reset/set ID
            setTitle(loadedTitle);
            setContent(loadedContent);
            setInitialHTML(loadedContent);

            // Calculate initial word count
            const words = loadedContent.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(w => w.length > 0).length;
            setWordCount(words);

            // Google Docs behavior: If it's a new document, save it immediately 
            // so it exists in storage and has an ID from the start.
            if (!existingId) {
                console.log("EditorScreen: Performing initial save for new document");
                const initialDoc = await DocumentService.saveDocument({
                    id: null,
                    title: loadedTitle,
                    content: loadedContent,
                    type: templateId || 'custom'
                });
                setDocumentId(initialDoc.id);
            }

            // Give WebView extra time to mount before we set content
            setTimeout(async () => {
                if (richText.current) {
                    console.log("EditorScreen: Force setting content after delay");
                    await richText.current.setContentHTML(loadedContent);
                }
            }, 1000);

        } catch (e) {
            console.error("EditorScreen: Failed to load document", e);
            Alert.alert("Error", "Could not load document content.");
        } finally {
            setLoading(false);
        }
    };

    const handleEditorInit = () => {
        console.log("EditorScreen: Editor initialized callback triggered");
        setIsEditorReady(true);
        // Safety: Ensure initial content is present
        if (initialHTML && richText.current) {
            richText.current.setContentHTML(initialHTML);
        }
    };

    const handleSave = useCallback(async () => {
        if (saving) return;

        let currentContent = content;

        // Reliability: Pull directly from the editor ref if possible
        if (richText.current) {
            try {
                const html = await richText.current.getContentHtml();
                // Safety: Don't overwrite state with empty content if the editor isn't ready
                // or if we have state content and the editor reports absolutely nothing
                if (html !== undefined && html !== null) {
                    if (html === "" && content !== "" && !isEditorReady) {
                        console.warn("EditorScreen: Ref reported empty content but editor isn't ready. Skipping ref sync.");
                    } else {
                        currentContent = html;
                        setContent(html); // sync state
                    }
                }
            } catch (err) {
                console.warn("EditorScreen: Could not get content from ref, using state", err);
            }
        }

        console.log("EditorScreen: Attempting to save...", { documentId, title, contentLength: currentContent?.length });

        if (!title && (!currentContent || currentContent === "")) {
            console.warn("EditorScreen: Title and content are empty, skipping save");
            return;
        }

        setSaving(true);
        const docData = {
            id: documentId,
            title: title || "Untitled Document",
            content: currentContent || "",
            type: templateId || 'custom'
        };

        try {
            const savedDoc = await DocumentService.saveDocument(docData);
            console.log("EditorScreen: Document saved successfully", { id: savedDoc.id, length: savedDoc.content.length });

            if (!documentId) {
                setDocumentId(savedDoc.id);
            }
            setSaving(false);
            return savedDoc;
        } catch (e) {
            console.error("EditorScreen: Save failed", e);
            setSaving(false);
            throw e;
        }
    }, [documentId, title, content, templateId, saving]);

    const handleBack = async () => {
        console.log("EditorScreen: Back pressed, saving document...");
        try {
            await handleSave();
            navigation.goBack();
        } catch (e) {
            console.error("EditorScreen: Back save failed", e);
            navigation.goBack();
        }
    };

    // Auto-save every 10 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            if (content && content.length > 0 && !loading) {
                console.log("EditorScreen: Running auto-save...");
                handleSave();
            }
        }, 10000);
        return () => clearInterval(interval);
    }, [handleSave, content, loading]);

    const handleChange = (html) => {
        // Only update if it's not a mount/empty event resetting valid content
        if (html !== undefined && html !== null) {
            // If the editor just initialized and reports empty but we have initialHTML, ignore it
            if (html === "" && initialHTML !== "" && !isEditorReady) {
                console.log("EditorScreen: Ignoring empty content during initialization");
                return;
            }

            setContent(html);
            // Better word count
            const words = html.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(w => w.length > 0).length;
            setWordCount(words);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
                </TouchableOpacity>
                <TextInput
                    style={styles.titleInput}
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Document Title"
                />
                <View style={styles.actions}>
                    {saving ? (
                        <ActivityIndicator size="small" color={COLORS.primary} style={{ marginRight: 10 }} />
                    ) : (
                        <TouchableOpacity
                            onPress={async () => {
                                try {
                                    const saved = await handleSave();
                                    if (saved) {
                                        Alert.alert("Success", "Document saved successfully!");
                                    }
                                } catch (e) {
                                    Alert.alert("Error", "Failed to save document.");
                                }
                            }}
                            style={styles.saveBtn}
                        >
                            <Text style={styles.saveBtnText}>Save</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                    <Text style={styles.loadingText}>Loading editor...</Text>
                </View>
            ) : (
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.editorContainer}
                >
                    <RichEditor
                        ref={richText}
                        onChange={handleChange}
                        editorInitializedCallback={handleEditorInit}
                        placeholder="Start typing..."
                        initialContentHTML={initialHTML}
                        editorStyle={{
                            backgroundColor: COLORS.editorBackground,
                            contentCSSText: 'font-size: 16px; min-height: 500px; padding: 20px;'
                        }}
                        useContainer={true}
                        initialHeight={500}
                    />
                </KeyboardAvoidingView>
            )}

            <RichToolbar
                editor={richText}
                actions={[
                    actions.setBold,
                    actions.setItalic,
                    actions.setUnderline,
                    actions.heading1,
                    actions.heading2,
                    actions.insertBulletsList,
                    actions.insertOrderedList,
                    actions.undo,
                    actions.redo,
                ]}
                iconTint={COLORS.text}
                selectedIconTint={COLORS.primary}
            />

            <View style={styles.footer}>
                <Text style={styles.wordCount}>{wordCount} words</Text>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        backgroundColor: COLORS.surface,
    },
    backButton: {
        padding: 4,
        marginRight: 8,
    },
    titleInput: {
        flex: 1,
        fontSize: 18,
        fontWeight: '500',
        color: COLORS.text,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    saveStatus: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginRight: 12,
    },
    saveBtn: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 4,
    },
    saveBtnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    editorContainer: {
        flex: 1,
        backgroundColor: COLORS.editorBackground,
        padding: 16, // Simulate margins
    },
    footer: {
        padding: 8,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        alignItems: 'flex-end',
        backgroundColor: COLORS.surface,
    },
    wordCount: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.editorBackground,
    },
    loadingText: {
        marginTop: 10,
        color: COLORS.textSecondary,
    }
});

export default EditorScreen;
