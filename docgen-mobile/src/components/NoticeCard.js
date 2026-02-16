import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const NoticeCard = ({ notice, onDownload }) => {
    return (
        <View style={styles.card}>
            <View style={styles.iconContainer}>
                <MaterialCommunityIcons name="file-pdf-box" size={32} color="#f44336" />
            </View>
            <View style={styles.contentContainer}>
                <Text style={styles.title} numberOfLines={1}>{notice.recipient_name || "Recipient"}</Text>
                <Text style={styles.subtitle}>{notice.cheque_number ? `Cheque: ${notice.cheque_number}` : "Bulk Notice"}</Text>
            </View>
            <TouchableOpacity style={styles.downloadButton} onPress={onDownload}>
                <MaterialCommunityIcons name="download" size={24} color={COLORS.primary} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        padding: 12,
        marginVertical: 4,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    iconContainer: {
        padding: 8,
        backgroundColor: '#feebee',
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
    },
    subtitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    downloadButton: {
        padding: 8,
    },
});

export default NoticeCard;
