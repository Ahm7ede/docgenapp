import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const DocumentCard = ({ document, onPress }) => {
    const formattedDate = new Date(document.updatedAt).toLocaleDateString();

    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.iconContainer}>
                <MaterialCommunityIcons name="file-document-outline" size={32} color={COLORS.primary} />
            </View>
            <View style={styles.contentContainer}>
                <Text style={styles.title} numberOfLines={1}>{document.title || "Untitled Document"}</Text>
                <Text style={styles.subtitle}>Edited {formattedDate}</Text>
            </View>
            <View style={styles.menuContainer}>
                <MaterialCommunityIcons name="dots-vertical" size={20} color={COLORS.textSecondary} />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        padding: 12,
        marginVertical: 4,
        marginHorizontal: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.border,
        elevation: 1, // Android shadow
        shadowColor: COLORS.shadow, // iOS shadow
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    iconContainer: {
        padding: 8,
        backgroundColor: '#e8f0fe',
        borderRadius: 4,
        marginRight: 12,
    },
    contentContainer: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.text,
        marginBottom: 2,
    },
    subtitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    menuContainer: {
        padding: 4,
    },
});

export default DocumentCard;
