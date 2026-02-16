import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import EditorScreen from '../screens/EditorScreen';
import DocumentTypePickerScreen from '../screens/DocumentTypePickerScreen';
import CreateTemplateScreen from '../screens/CreateTemplateScreen';
import BulkNoticeScreen from '../screens/BulkNoticeScreen';
import { COLORS } from '../constants/colors';

const Stack = createStackNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Home"
                screenOptions={{
                    headerShown: false,
                    cardStyle: { backgroundColor: COLORS.background },
                    ...TransitionPresets.SlideFromRightIOS,
                }}
            >
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Editor" component={EditorScreen} />
                <Stack.Screen
                    name="DocumentTypePicker"
                    component={DocumentTypePickerScreen}
                    options={{
                        ...TransitionPresets.ModalSlideFromBottomIOS
                    }}
                />
                <Stack.Screen
                    name="CreateTemplate"
                    component={CreateTemplateScreen}
                    options={{
                        ...TransitionPresets.ModalSlideFromBottomIOS
                    }}
                />
                <Stack.Screen
                    name="BulkNotice"
                    component={BulkNoticeScreen}
                    options={{
                        ...TransitionPresets.SlideFromRightIOS
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
