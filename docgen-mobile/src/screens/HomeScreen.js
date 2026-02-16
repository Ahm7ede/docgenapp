import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS } from '../constants/colors';
import DocumentCard from '../components/DocumentCard';
import FAB from '../components/FAB';
import OptionSheet from '../components/OptionSheet';
import { DocumentService } from '../services/storage';

const HomeScreen = ({ navigation }) => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sheetVisible, setSheetVisible] = useState(false);

    const loadDocuments = async () => {
        setLoading(true);
        console.log("HomeScreen: Loading documents...");
        const docs = await DocumentService.getDocuments();
        console.log("HomeScreen: Documents fetched:", docs.length);
        // Sort by updatedAt desc
        docs.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
        setDocuments(docs);
        setLoading(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadDocuments();
        }, [])
    );

    const handleOpenDocument = (doc) => {
        navigation.navigate('Editor', { documentId: doc.id });
    };

    const handleNewDocument = () => {
        setSheetVisible(false);
        navigation.navigate('DocumentTypePicker');
    };

    const handleCreateTemplate = () => {
        setSheetVisible(false);
        navigation.navigate('CreateTemplate');
    };

    const handleBulkNotice = () => {
        setSheetVisible(false);
        navigation.navigate('BulkNotice');
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            <View style={styles.appBar}>
                <Text style={styles.appTitle}>Docs</Text>
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            ) : (
                <FlatList
                    data={documents}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <DocumentCard
                            document={item}
                            onPress={() => handleOpenDocument(item)}
                        />
                    )}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No documents yet.</Text>
                            <Text style={styles.emptySubText}>Tap + to create one.</Text>
                        </View>
                    }
                />
            )}

            <FAB onPress={() => setSheetVisible(true)} />

            <OptionSheet
                visible={sheetVisible}
                onClose={() => setSheetVisible(false)}
                onNewDocument={handleNewDocument}
                onCreateTemplate={handleCreateTemplate}
                onBulkGenerate={handleBulkNotice}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    appBar: {
        height: 60,
        paddingHorizontal: 16,
        justifyContent: 'center',
        backgroundColor: COLORS.surface,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    appTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        paddingTop: 16,
        paddingBottom: 80, // Space for FAB
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 64,
    },
    emptyText: {
        fontSize: 18,
        color: COLORS.text,
        fontWeight: '500',
    },
    emptySubText: {
        marginTop: 8,
        color: COLORS.textSecondary,
    },
});

export default HomeScreen;
