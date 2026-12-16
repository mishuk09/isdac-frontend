import { SymbolView, type AndroidSymbol } from "expo-symbols";

// Icon names come from https://fonts.google.com/icons
export type IconName = AndroidSymbol;

type Props = { name: IconName; color: string; size?: number };

/** Material icon for Android and web. */
export function Icon({ name, color, size = 24 }: Props) {
  return <SymbolView name={{ android: name, web: name }} tintColor={color} size={size} />;
}
