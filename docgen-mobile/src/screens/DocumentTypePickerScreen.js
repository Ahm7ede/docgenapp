import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { getTemplateList } from '../templates';
import { DocumentService } from '../services/storage';

const DocumentTypePickerScreen = ({ navigation }) => {
    const [templates, setTemplates] = useState([]);

    useEffect(() => {
        loadTemplates();
    }, []);

    const loadTemplates = async () => {
        // Standard templates
        const standardTemplates = getTemplateList().map(t => ({ ...t, isCustom: false }));

        // Custom templates
        const customTemplates = await DocumentService.getCustomTemplates();
        const formattedCustom = customTemplates.map(t => ({ ...t, isCustom: true, icon: 'file-edit-outline' }));

        setTemplates([...standardTemplates, ...formattedCustom]);
    };

    const handleSelectTemplate = (template) => {
        navigation.navigate('Editor', { templateId: template.id, isNew: true });
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.item} onPress={() => handleSelectTemplate(item)}>
            <View style={[styles.iconBox, { backgroundColor: item.isCustom ? '#fce8e6' : '#e8f0fe' }]}>
                <MaterialCommunityIcons
                    name={item.icon || 'file-document-outline'}
                    size={28}
                    color={item.isCustom ? COLORS.error : COLORS.primary}
                />
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle || "Custom template"}</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color={COLORS.border} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New Document</Text>
            </View>

            <FlatList
                data={templates}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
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
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        backgroundColor: COLORS.surface,
    },
    backButton: {
        padding: 4,
        marginRight: 16,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: COLORS.text,
    },
    list: {
        padding: 16,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.text,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
});

export default DocumentTypePickerScreen;
