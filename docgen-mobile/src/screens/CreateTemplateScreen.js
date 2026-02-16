import React, { useState, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform, SafeAreaView, Alert } from 'react-native';
import { RichEditor, RichToolbar, actions } from 'react-native-pell-rich-editor';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { DocumentService } from '../services/storage';

const CreateTemplateScreen = () => {
    const navigation = useNavigation();
    const richText = useRef();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert("Error", "Please enter a template name");
            return;
        }

        setSaving(true);
        try {
            await DocumentService.saveCustomTemplate({
                title,
                content,
                subtitle: "User created template"
            });
            setSaving(false);
            navigation.goBack();
        } catch (e) {
            console.error("Save template failed", e);
            setSaving(false);
            Alert.alert("Error", "Failed to save template");
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialCommunityIcons name="close" size={24} color={COLORS.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New Template</Text>
                <TouchableOpacity onPress={handleSave} disabled={saving}>
                    <Text style={[styles.saveButton, { color: saving ? COLORS.textSecondary : COLORS.primary }]}>
                        {saving ? "Saving..." : "Save"}
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.metaContainer}>
                <Text style={styles.label}>Template Name</Text>
                <TextInput
                    style={styles.titleInput}
                    value={title}
                    onChangeText={setTitle}
                    placeholder="e.g. My Custom Contract"
                />
            </View>

            <ScrollView style={styles.editorContainer}>
                <RichEditor
                    ref={richText}
                    onChange={setContent}
                    placeholder="Design your template here..."
                    initialContentHTML={content}
                    editorStyle={{
                        backgroundColor: COLORS.editorBackground,
                        contentCSSText: 'font-size: 16px; min-height: 500px; padding: 20px;'
                    }}
                    useContainer={true}
                    initialHeight={400}
                />
            </ScrollView>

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
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        backgroundColor: COLORS.surface,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.text,
    },
    saveButton: {
        fontSize: 16,
        fontWeight: '600',
    },
    metaContainer: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    label: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    titleInput: {
        fontSize: 16,
        color: COLORS.text,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        paddingVertical: 4,
    },
    editorContainer: {
        flex: 1,
        backgroundColor: COLORS.editorBackground,
        padding: 16,
    },
});

export default CreateTemplateScreen;
