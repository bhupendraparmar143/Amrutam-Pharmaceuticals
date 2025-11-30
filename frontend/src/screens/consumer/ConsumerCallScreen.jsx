import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useApp } from '../../context/AppContext';
import { ZEGO_CONFIG } from '../../config/zegoConfig';
import { isZegoAvailable, createZegoEngine } from '../../services/zegoService';

export default function ConsumerCallScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { user } = useApp();
  const { doctorId, doctorName } = params;

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [zegoEngine, setZegoEngine] = useState(null);

  useEffect(() => {
    initializeZego();
    return () => {
      if (zegoEngine) {
        zegoEngine.logoutRoom();
        zegoEngine.destroyEngine();
      }
    };
  }, []);

  const initializeZego = async () => {
    try {
      if (!isZegoAvailable()) {
        Alert.alert(
          'Video Call Unavailable',
          'Zego SDK is not configured. Video calling requires native module setup.'
        );
        return;
      }

      const engine = await createZegoEngine(ZEGO_CONFIG.appID);
      setZegoEngine(engine);

      engine.on('roomStateUpdate', (roomID, state, errorCode, extendedData) => {
        if (state === 'CONNECTED') {
          setIsConnected(true);
        } else if (state === 'DISCONNECTED') {
          setIsConnected(false);
        }
      });

      engine.on('roomStreamUpdate', (roomID, updateType, streamList, extendedData) => {
        if (updateType === 'ADD') {
          streamList.forEach(stream => {
            engine.startPlayingStream(stream.streamID);
          });
        }
      });

      const roomID = `room_${doctorId}`;
      const userID = user?.id || 'consumer_' + Date.now();
      const userName = user?.name || 'Consumer';

      await engine.loginRoom(roomID, {
        userID,
        userName,
      });

      await engine.startPublishingStream(`stream_${userID}`);
      await engine.startPreview();
    } catch (error) {
      console.error('Zego initialization error:', error);
      Alert.alert('Error', 'Failed to initialize video call');
    }
  };

  const toggleMute = async () => {
    if (!zegoEngine) return;
    try {
      await zegoEngine.muteMicrophone(!isMuted);
      setIsMuted(!isMuted);
    } catch (error) {
      console.error('Toggle mute error:', error);
    }
  };

  const toggleVideo = async () => {
    if (!zegoEngine) return;
    try {
      await zegoEngine.enableCamera(!isVideoOn);
      setIsVideoOn(!isVideoOn);
    } catch (error) {
      console.error('Toggle video error:', error);
    }
  };

  const endCall = async () => {
    Alert.alert('End Call', 'Are you sure you want to end the call?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'End Call',
        onPress: async () => {
          try {
            if (zegoEngine) {
              await zegoEngine.stopPublishingStream();
              await zegoEngine.stopPreview();
              await zegoEngine.logoutRoom();
              await zegoEngine.destroyEngine();
            }
            router.back();
          } catch (error) {
            console.error('End call error:', error);
            router.back();
          }
        },
        style: 'destructive',
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.videoContainer}>
        <Text style={styles.doctorName}>Calling: {doctorName || 'Doctor'}</Text>
        <Text style={styles.status}>
          {isConnected ? 'Connected' : 'Connecting...'}
        </Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.controlButton, isMuted && styles.controlButtonActive]}
          onPress={toggleMute}
        >
          <Text style={styles.controlButtonText}>
            {isMuted ? '🔇' : '🎤'}
          </Text>
          <Text style={styles.controlLabel}>
            {isMuted ? 'Unmute' : 'Mute'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, !isVideoOn && styles.controlButtonActive]}
          onPress={toggleVideo}
        >
          <Text style={styles.controlButtonText}>
            {isVideoOn ? '📹' : '📷'}
          </Text>
          <Text style={styles.controlLabel}>
            {isVideoOn ? 'Video Off' : 'Video On'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, styles.endCallButton]}
          onPress={endCall}
        >
          <Text style={styles.controlButtonText}>📞</Text>
          <Text style={styles.controlLabel}>End Call</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  videoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  doctorName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  status: {
    fontSize: 16,
    color: '#ccc',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 30,
    backgroundColor: '#000',
  },
  controlButton: {
    alignItems: 'center',
    padding: 15,
    borderRadius: 50,
    backgroundColor: '#333',
    minWidth: 80,
  },
  controlButtonActive: {
    backgroundColor: '#e74c3c',
  },
  endCallButton: {
    backgroundColor: '#e74c3c',
  },
  controlButtonText: {
    fontSize: 30,
    marginBottom: 5,
  },
  controlLabel: {
    color: '#fff',
    fontSize: 12,
  },
});
