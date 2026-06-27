import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type MainTabParamList = {
  Home: undefined;
  Garden: undefined;
  Journal: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  CreateMemorial: undefined;
};

export type HomeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export type GardenScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Garden'>,
  NativeStackScreenProps<RootStackParamList>
>;

export type JournalScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Journal'>,
  NativeStackScreenProps<RootStackParamList>
>;

export type ProfileScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Profile'>,
  NativeStackScreenProps<RootStackParamList>
>;

export type CreateMemorialScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'CreateMemorial'
>;
