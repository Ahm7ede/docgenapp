import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, TouchableWithoutFeedback, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const OptionSheet = ({ visible, onClose, onNewDocument, onCreateTemplate, onBulkGenerate }) => {
    return (
        <Modal
            transparent={true}
            visible={visible}
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.sheet}>
                            <Text style={styles.header}>Create New</Text>

                            <TouchableOpacity style={styles.option} onPress={onNewDocument}>
                                <View style={[styles.iconBox, { backgroundColor: '#e8f0fe' }]}>
                                    <MaterialCommunityIcons name="file-document-plus-outline" size={24} color={COLORS.primary} />
                                </View>
                                <View>
                                    <Text style={styles.optionTitle}>New Document</Text>
                                    <Text style={styles.optionSubtitle}>Select from templates</Text>
                                </View>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.option} onPress={onCreateTemplate}>
                                <View style={[styles.iconBox, { backgroundColor: '#fce8e6' }]}>
                                    <MaterialCommunityIcons name="file-cog-outline" size={24} color={COLORS.error} />
                                </View>
                                <View>
                                    <Text style={styles.optionTitle}>Create Template</Text>
                                    <Text style={styles.optionSubtitle}>Design a custom template</Text>
                                </View>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.option} onPress={onBulkGenerate}>
                                <View style={[styles.iconBox, { backgroundColor: '#e6fffa' }]}>
                                    <MaterialCommunityIcons name="flash-outline" size={24} color="#00897b" />
                                </View>
                                <View>
                                    <Text style={styles.optionTitle}>Bulk Generate</Text>
                                    <Text style={styles.optionSubtitle}>Generate from Excel/CSV</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: COLORS.surface,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        padding: 16,
        paddingBottom: 32,
    },
    header: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 16,
        textAlign: 'center',
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    optionTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.text,
    },
    optionSubtitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
});

export default OptionSheet;
