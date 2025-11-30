// Zego SDK Service - Handles conditional loading for Expo compatibility

let ZegoExpressEngine = null;
let zegoAvailable = false;

// Try to load Zego SDK conditionally
try {
  // Use dynamic require to avoid loading issues
  const zegoModule = require('zego-express-engine-reactnative');
  if (zegoModule && zegoModule.default) {
    ZegoExpressEngine = zegoModule.default;
    zegoAvailable = true;
  } else if (zegoModule) {
    ZegoExpressEngine = zegoModule;
    zegoAvailable = true;
  }
} catch (error) {
  console.warn('Zego SDK not available. This is normal in Expo Go. Video calling requires a development build:', error.message);
  zegoAvailable = false;
}

export const isZegoAvailable = () => zegoAvailable;

export const getZegoEngine = () => {
  if (!zegoAvailable || !ZegoExpressEngine) {
    throw new Error('Zego SDK is not available. Please configure native modules.');
  }
  return ZegoExpressEngine;
};

export const createZegoEngine = async (appID) => {
  if (!zegoAvailable) {
    throw new Error('Zego SDK is not available');
  }
  return await ZegoExpressEngine.create(appID);
};

