import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';

type TLegacyFileSystemDownloadResult = {
  status: number;
  uri: string;
};

type TLegacyFileSystem = {
  documentDirectory: string | null;
  downloadAsync: (url: string, fileUri: string) => Promise<TLegacyFileSystemDownloadResult>;
};

type TModernDirectory = {
  uri: string;
};

type TModernFile = {
  uri: string;
};

type TModernFileConstructor = {
  new (...uris: (string | TModernFile | TModernDirectory)[]): TModernFile;
  downloadFileAsync: (
    url: string,
    destination: TModernDirectory | TModernFile,
    options?: {
      idempotent?: boolean;
    }
  ) => Promise<TModernFile>;
};

type TModernFileSystem = {
  File: TModernFileConstructor;
  Paths: {
    document: TModernDirectory;
  };
};

function isLegacyFileSystem(fileSystem: unknown): fileSystem is TLegacyFileSystem {
  if (typeof fileSystem !== 'object' || fileSystem === null) {
    return false;
  }

  const maybeLegacy = fileSystem as Partial<TLegacyFileSystem>;

  return 'documentDirectory' in maybeLegacy && typeof maybeLegacy.downloadAsync === 'function';
}

function isModernFileSystem(fileSystem: unknown): fileSystem is TModernFileSystem {
  if (typeof fileSystem !== 'object' || fileSystem === null) {
    return false;
  }

  const maybeModern = fileSystem as Partial<TModernFileSystem>;

  return (
    typeof maybeModern.File === 'function' &&
    typeof maybeModern.Paths === 'object' &&
    maybeModern.Paths !== null &&
    typeof maybeModern.Paths.document === 'object' &&
    maybeModern.Paths.document !== null &&
    typeof maybeModern.File.downloadFileAsync === 'function'
  );
}

/**
 * Downloads a file from the given URL and automatically saves it to the device's gallery.
 */
export async function downloadAndSaveFile(url: string, filename: string): Promise<boolean> {
  try {
    const fileSystemModule: unknown = FileSystem;

    // 1. Request permission to access media library (write-only to avoid AUDIO permission error)
    const { status } = await MediaLibrary.requestPermissionsAsync(true);
    if (status !== 'granted') {
      console.error('[FileDownloader] Media library permission not granted');
      return false;
    }

    // 2. Define local file URI in the app's document directory
    const safeFilename = filename.replace(/[^a-zA-Z0-9.\-_]/g, '_');
    let downloadedFileUri: string | null = null;

    // 3. Download file with API compatibility for both modern and legacy expo-file-system.
    if (isModernFileSystem(fileSystemModule)) {
      const targetFile = new fileSystemModule.File(fileSystemModule.Paths.document, safeFilename);
      const downloadedFile = await fileSystemModule.File.downloadFileAsync(url, targetFile, {
        idempotent: true,
      });

      downloadedFileUri = downloadedFile.uri;
    } else if (isLegacyFileSystem(fileSystemModule)) {
      const documentDirectory = fileSystemModule.documentDirectory;
      if (!documentDirectory) {
        console.error('[FileDownloader] Document directory is not available');
        return false;
      }

      const localUri = `${documentDirectory}${safeFilename}`;
      const downloadRes = await fileSystemModule.downloadAsync(url, localUri);

      if (downloadRes.status !== 200) {
        console.error('[FileDownloader] Failed to download file HTTP Status:', downloadRes.status);
        return false;
      }

      downloadedFileUri = downloadRes.uri;
    } else {
      console.error('[FileDownloader] Unsupported expo-file-system API detected');
      return false;
    }

    if (!downloadedFileUri) {
      console.error('[FileDownloader] Download succeeded but no file URI was returned');
      return false;
    }

    // 4. Save directly to the device's main gallery/camera roll
    const asset = await MediaLibrary.createAssetAsync(downloadedFileUri);

    // Optional: If you want to save it into a specific custom-named folder/album, uncomment below:
    // await MediaLibrary.createAlbumAsync('Asaan Download', asset, false);

    console.log('[FileDownloader] File natively saved to gallery!', asset);
    return true;
  } catch (error) {
    console.error('[FileDownloader] Error downloading file:', error);
    return false;
  }
}
