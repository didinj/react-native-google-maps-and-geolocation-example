import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import MapView, { Polyline, Marker } from 'react-native-maps';
import { useUserLocationBare } from '../hooks/useUserLocation';

export default function MapTracker() {
  const { region, path } = useUserLocationBare();

  if (!region) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <MapView
      style={styles.map}
      initialRegion={region}
      showsUserLocation={true}
      followsUserLocation={true}
    >
      {path.length > 1 && (
        <Polyline coordinates={path} strokeWidth={4} strokeColor="#e91e63" />
      )}

      {path.length > 0 && (
        <Marker coordinate={path[path.length - 1]} title="Current Position" />
      )}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
