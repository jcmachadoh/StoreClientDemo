/* eslint-disable @typescript-eslint/no-unused-vars */
// App.tsx
import React from 'react';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context'; // <-- NUEVO IMPORT
import Icon from 'react-native-vector-icons/Ionicons';
import Toast from 'react-native-toast-message';

import { useAppStore } from './src/store/useAppStore';
import { useUIStore } from './src/store/useUIStore';

import HomeScreen from './src/screens/HomeScreen';
import CategoryScreen from './src/screens/CategoryScreen';
import CartScreen from './src/screens/CartScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import PaymentSuccessScreen from './src/screens/PaymentSuccessScreen';
import PaymentCancelScreen from './src/screens/PaymentCancelScreen';
import AppHeader from './src/components/AppHeader';
import SearchScreen from './src/screens/SearchScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const commonOptions = {
  header: (props: any) => <AppHeader {...props} />,
};

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={commonOptions}>
      <Stack.Screen name="HomeBase" component={HomeScreen} options={{ title: 'Inicio' }} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
    </Stack.Navigator>
  );
}

function CategoryStack() {
  return (
    <Stack.Navigator screenOptions={commonOptions}>
      <Stack.Screen name="CategoryBase" component={CategoryScreen} initialParams={{ categoryId: 'all' }} />
      <Stack.Screen name="CategoryDetail" component={CategoryScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
    </Stack.Navigator>
  );
}

function CartStack() {
  return (
    <Stack.Navigator screenOptions={commonOptions}>
      <Stack.Screen name="CartBase" component={CartScreen} />
      <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} options={{ headerShown: false }} />
      <Stack.Screen name="PaymentCancel" component={PaymentCancelScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Search" component={SearchScreen} />
    </Stack.Navigator>
  );
}

// --- SEPARAMOS LOS TABS EN UN COMPONENTE PARA PODER USAR EL HOOK ---
function MainTabs() {
  const { theme } = useUIStore();
  const { getTotalItems } = useAppStore();
  const isDark = theme === 'dark';
  
  // Obtenemos las medidas de los bordes del dispositivo
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: isDark ? '#1f2937' : '#ffffff',
          borderTopColor: isDark ? '#374151' : '#e5e7eb',
          // LA MAGIA ESTÁ AQUÍ: 40px base + lo que midan los botones del teléfono
          height: 40 + insets.bottom,
          paddingBottom: insets.bottom, 
        },
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: isDark ? '#9ca3af' : '#6b7280',
      })}
    >
      <Tab.Screen 
        name="Inicio" 
        component={HomeStack} 
        options={{ tabBarIcon: ({ color }) => <Icon name="home" size={28} color={color} /> }} 
      />
      <Tab.Screen 
        name="Categorias" 
        component={CategoryStack} 
        options={{ tabBarIcon: ({ color }) => <Icon name="grid" size={28} color={color} /> }} 
      />
      <Tab.Screen 
        name="Carrito" 
        component={CartStack} 
        options={{ 
          tabBarIcon: ({ color }) => <Icon name="cart" size={28} color={color} />,
          tabBarBadge: getTotalItems() > 0 ? getTotalItems() : undefined,
          tabBarBadgeStyle: { backgroundColor: '#ef4444', color: '#fff', fontSize: 11, top: -2 }
        }} 
      />
    </Tab.Navigator>
  );
}

// --- EL COMPONENTE RAÍZ AHORA ENVUELVE TODO EN EL PROVIDER ---
export default function App() {
  const linking: LinkingOptions<any> = {
    prefixes: ['multistore://'],
    config: { 
      screens: { 
        Carrito: { 
          screens: { 
            PaymentSuccess: 'pago-exitoso', 
            PaymentCancel: 'pago-cancelado' 
          } 
        } 
      } 
    },
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer linking={linking}>
        <MainTabs />
      </NavigationContainer>
      <Toast />
    </SafeAreaProvider>
  );
}