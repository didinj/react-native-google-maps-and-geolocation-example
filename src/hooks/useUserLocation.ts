import { useEffect, useState } from "react";
import { PermissionsAndroid, Platform } from "react-native";
import Geolocation, { GeoPosition } from "react-native-geolocation-service";
import { Region, LatLng } from "react-native-maps";

export function useUserLocationBare(): {
    region: Region | null;
    path: LatLng[];
} {
    const [region, setRegion] = useState<Region | null>(null);
    const [path, setPath] = useState<LatLng[]>([]);

    const requestPermission = async () => {
        if (Platform.OS === "ios") return true;

        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
    };

    useEffect(() => {
        (async () => {
            const hasPermission = await requestPermission();
            if (!hasPermission) return;

            const watchId = Geolocation.watchPosition(
                (pos: GeoPosition) => {
                    const { latitude, longitude } = pos.coords;
                    const newPoint = { latitude, longitude };

                    setPath((prev) => [...prev, newPoint]);

                    if (!region) {
                        setRegion({
                            latitude,
                            longitude,
                            latitudeDelta: 0.01,
                            longitudeDelta: 0.01,
                        });
                    }
                },
                console.log,
                {
                    enableHighAccuracy: true,
                    distanceFilter: 5,
                    interval: 2000,
                }
            );

            return () => Geolocation.clearWatch(watchId);
        })();
    }, []);

    return { region, path };
}
