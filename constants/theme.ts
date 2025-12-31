/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */


const primaryPink = '#FF4D8D';
const lightPink = '#FFF0F5';
const fertileBlue = '#4AB9E6';
const ovulationPurple = '#9075D8';
const darkNavy = '#1E1E2D';

export const Colors = {
  light: {
    text: '#2D3436',
    subtext: '#8E8E93',
    background: '#FFF8FA',
    card: '#FFFFFF',
    border: '#F2F2F7',
    tint: primaryPink,
    icon: '#A0A0A0',
    tabIconDefault: '#A0A0A0',
    tabIconSelected: primaryPink,
    primary: primaryPink,
    secondary: fertileBlue,
    tertiary: ovulationPurple,
    accent: lightPink,
    dark: darkNavy,
  },
  dark: {
    text: '#FFFFFF',
    subtext: '#A0A0A0',
    background: '#0F0F1E',
    card: '#1E1E2D',
    border: '#2C2C3E',
    tint: primaryPink,
    icon: '#808080',
    tabIconDefault: '#808080',
    tabIconSelected: primaryPink,
    primary: primaryPink,
    secondary: fertileBlue,
    tertiary: ovulationPurple,
    accent: '#2D1F24',
    dark: '#FFFFFF', // In dark mode, 'dark' should probably be light text
  },
};

export const Fonts = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
  serif: 'Fraunces_700Bold',
  serifBlack: 'Fraunces_900Black',
};
