import { File } from "expo-file-system";
import * as ImagePicker from "expo-image-picker";

/** Opens the gallery. Returns undefined when no photo was chosen. */
export async function pickPhoto(): Promise<Blob | undefined> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    // Let people crop the photo to a square
    allowsEditing: true,
    aspect: [1, 1],
    // A little compression keeps the file small
    quality: 0.7,
  });
  if (result.canceled) return;

  // The browser preview gives a ready file. Phones give the address of the file.
  const photo = result.assets[0];
  return photo.file ?? (new File(photo.uri) as unknown as Blob);
}
