import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import { Platform } from 'react-native';

/**
 * Downloads a file from the given URL and automatically saves it to the device's gallery.
 */
export async function downloadAndSaveFile(url: string, filename: string): Promise<boolean> {
  try {
    // 1. Request permission to access media library (write-only to avoid AUDIO permission error)
    const { status } = await MediaLibrary.requestPermissionsAsync(true);
    if (status !== 'granted') {
      console.error('[FileDownloader] Media library permission not granted');
      return false;
    }

    // 2. Define local file URI in the app's document directory
    const safeFilename = filename.replace(/[^a-zA-Z0-9.\-_]/g, '_');
    const localUri = `${FileSystem.documentDirectory}${safeFilename}`;

    // 3. Download the file from the API's downloadUrl to local storage
    const downloadRes = await FileSystem.downloadAsync(url, localUri);

    if (downloadRes.status !== 200) {
      console.error('[FileDownloader] Failed to download file HTTP Status:', downloadRes.status);
      return false;
    }

    // 4. Save directly to the device's main gallery/camera roll
    const asset = await MediaLibrary.createAssetAsync(downloadRes.uri);

    // Optional: If you want to save it into a specific custom-named folder/album, uncomment below:
    // await MediaLibrary.createAlbumAsync('Asaan Download', asset, false);

    console.log('[FileDownloader] File natively saved to gallery!', asset);
    return true;
  } catch (error) {
    console.error('[FileDownloader] Error downloading file:', error);
    return false;
  }
}
