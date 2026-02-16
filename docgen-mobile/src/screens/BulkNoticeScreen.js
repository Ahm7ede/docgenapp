import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    ActivityIndicator,
    Animated,
    Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { BulkGeneratorService } from '../services/bulkGenerator';
import NoticeCard from '../components/NoticeCard';

const BulkNoticeScreen = ({ navigation }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [progress, setProgress] = useState(new Animated.Value(0));
    const [generatedNotices, setGeneratedNotices] = useState([]);
    const [status, setStatus] = useState({ type: null, message: '' });

    const fadeAnim = useRef(new Animated.Value(0)).current;

    const showBanner = (type, message) => {
        setStatus({ type, message });
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start(() => {
            setTimeout(() => {
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: true,
                }).start(() => setStatus({ type: null, message: '' }));
            }, 3000);
        });
    };

    const handlePickFile = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: [
                    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                    'application/vnd.ms-excel',
                    'text/csv'
                ],
            });

            if (!result.canceled) {
                setSelectedFile(result.assets[0]);
                setGeneratedNotices([]);
                showBanner('success', 'File selected successfully');
            }
        } catch (err) {
            showBanner('error', 'Error picking file');
        }
    };

    const handleProcess = async () => {
        if (!selectedFile) return;

        setProcessing(true);
        setProgress(new Animated.Value(0));

        try {
            // Animate progress to 30% during parsing
            Animated.timing(progress, { toValue: 0.3, duration: 1000, useNativeDriver: false }).start();

            const data = await BulkGeneratorService.parseFile(selectedFile.uri);

            // Animate to 60% after parsing
            Animated.timing(progress, { toValue: 0.6, duration: 1000, useNativeDriver: false }).start();

            // Process each row
            const results = [];
            for (let i = 0; i < data.length; i++) {
                const row = data[i];
                const html = BulkGeneratorService.generateNoticeHTML(row);
                const filename = `Notice_${row.recipient_name || i}_${Date.now()}`;
                const pdfUri = await BulkGeneratorService.generatePDF(html, filename);

                results.push({
                    ...row,
                    pdfUri,
                    id: i.toString()
                });

                // Update progress based on completion
                const currentProgress = 0.6 + (0.4 * ((i + 1) / data.length));
                Animated.timing(progress, { toValue: currentProgress, duration: 200, useNativeDriver: false }).start();
            }

            setGeneratedNotices(results);
            showBanner('success', `Successfully processed ${results.length} notices!`);
        } catch (err) {
            console.error("BulkNoticeScreen: Process failed", err);
            showBanner('error', `Error: ${err.message}`);
        } finally {
            setProcessing(false);
        }
    };

    const handleDownloadTemplate = async () => {
        try {
            await BulkGeneratorService.downloadTemplate();
        } catch (err) {
            Alert.alert("Error", "Failed to download template");
        }
    };

    const handleShareNotice = async (notice) => {
        try {
            await BulkGeneratorService.shareFile(notice.pdfUri);
        } catch (err) {
            Alert.alert("Error", "Failed to share PDF");
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.headerTitle}>Bulk Notice Generator</Text>
                    <Text style={styles.headerSubtitle}>Generate Multiple Section 138 Notices</Text>
                </View>
            </View>

            <View style={styles.content}>
                {/* File Upload Zone */}
                <TouchableOpacity
                    style={[styles.uploadZone, selectedFile && styles.uploadZoneActive]}
                    onPress={handlePickFile}
                >
                    <MaterialCommunityIcons
                        name={selectedFile ? "file-check" : "file-excel-outline"}
                        size={48}
                        color={selectedFile ? "#4caf50" : COLORS.primary}
                    />
                    <Text style={styles.uploadTitle}>
                        {selectedFile ? selectedFile.name : "Tap to select your Excel or CSV file"}
                    </Text>
                    <Text style={styles.uploadSubTitle}>
                        {selectedFile ? `${(selectedFile.size / 1024).toFixed(2)} KB` : "Each row will generate one legal notice"}
                    </Text>
                </TouchableOpacity>

                {/* Batch Actions */}
                <View style={styles.actionsRow}>
                    <TouchableOpacity
                        style={[styles.actionButton, !selectedFile && styles.actionButtonDisabled]}
                        onPress={handleProcess}
                        disabled={!selectedFile || processing}
                    >
                        {processing ? (
                            <ActivityIndicator color="white" size="small" />
                        ) : (
                            <>
                                <MaterialCommunityIcons name="flash" size={20} color="white" style={styles.buttonIcon} />
                                <Text style={styles.actionButtonText}>Process File</Text>
                            </>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.outlineButton} onPress={handleDownloadTemplate}>
                        <MaterialCommunityIcons name="download" size={20} color={COLORS.primary} style={styles.buttonIcon} />
                        <Text style={styles.outlineButtonText}>Template</Text>
                    </TouchableOpacity>
                </View>

                {/* Progress Bar */}
                {processing && (
                    <View style={styles.progressContainer}>
                        <Animated.View
                            style={[
                                styles.progressBar,
                                {
                                    width: progress.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: ['0%', '100%']
                                    })
                                }
                            ]}
                        />
                    </View>
                )}

                {/* Status Banner */}
                {status.type && (
                    <Animated.View style={[
                        styles.banner,
                        status.type === 'error' ? styles.bannerError : styles.bannerSuccess,
                        { opacity: fadeAnim }
                    ]}>
                        <Text style={styles.bannerText}>{status.message}</Text>
                    </Animated.View>
                )}

                {/* Generated List */}
                {generatedNotices.length > 0 && (
                    <View style={styles.listContainer}>
                        <Text style={styles.sectionHeader}>Generated Notices</Text>
                        <FlatList
                            data={generatedNotices}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <NoticeCard
                                    notice={item}
                                    onDownload={() => handleShareNotice(item)}
                                />
                            )}
                            contentContainerStyle={styles.list}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                )}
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
        padding: 20,
        backgroundColor: '#1a1a1a',
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButton: {
        marginRight: 15,
    },
    headerTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    headerSubtitle: {
        color: '#aaa',
        fontSize: 12,
        marginTop: 2,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    uploadZone: {
        borderWidth: 2,
        borderColor: COLORS.primary,
        borderStyle: 'dashed',
        borderRadius: 12,
        padding: 30,
        alignItems: 'center',
        backgroundColor: '#f8f9ff',
    },
    uploadZoneActive: {
        borderColor: '#4caf50',
        backgroundColor: '#f1f8f1',
    },
    uploadTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
        marginTop: 10,
        textAlign: 'center',
    },
    uploadSubTitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginTop: 5,
    },
    actionsRow: {
        flexDirection: 'row',
        marginTop: 20,
        justifyContent: 'space-between',
    },
    actionButton: {
        flex: 1.5,
        backgroundColor: COLORS.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        borderRadius: 8,
        marginRight: 10,
    },
    actionButtonDisabled: {
        backgroundColor: COLORS.border,
    },
    actionButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    outlineButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: COLORS.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        borderRadius: 8,
    },
    outlineButtonText: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    buttonIcon: {
        marginRight: 5,
    },
    progressContainer: {
        height: 4,
        width: '100%',
        backgroundColor: '#eee',
        borderRadius: 2,
        marginTop: 20,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: COLORS.primary,
    },
    banner: {
        padding: 12,
        borderRadius: 8,
        marginTop: 20,
        alignItems: 'center',
    },
    bannerSuccess: {
        backgroundColor: '#e8f5e9',
    },
    bannerError: {
        backgroundColor: '#fbe9e7',
    },
    bannerText: {
        fontSize: 14,
        fontWeight: '500',
    },
    listContainer: {
        flex: 1,
        marginTop: 25,
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 10,
    },
    list: {
        paddingBottom: 20,
    },
});

export default BulkNoticeScreen;
