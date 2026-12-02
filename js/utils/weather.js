export default async function obtenerClima() {
    try {
        const { lat, lon, accuracy } = await obtenerUbicacion();
        const localidad = await obtenerLocalidad(lat, lon);

        const url = `https://api.weatherapi.com/v1/current.json?key=3a43d0099e7147338af125635262911&q=${lat},${lon}&aqi=no&lang=es`
        const res = await fetch(url);

        if (!res.ok) throw new Error(res.status);

        const data = await res.json();
        return {
            icono: data.current.condition.icon,
            temperatura: data.current.temp_c,
            localidad
        };;

    } catch (e) {
        console.error("No se pudo obtener el clima:", e);
        throw e;
    }
}

function obtenerUbicacion() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error("La geolocalización no está disponible en este navegador."));
            return;
        }

        const options = {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        };

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude, accuracy } = position.coords;

                resolve({
                    lat: latitude,
                    lon: longitude,
                    accuracy
                });
            },
            //Debo agregar error y precision 
            (error) => {
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        reject(new Error("Has denegado el permiso de ubicación."));
                        break;

                    case error.POSITION_UNAVAILABLE:
                        reject(new Error("No se pudo determinar tu ubicación."));
                        break;

                    case error.TIMEOUT:
                        reject(new Error("Se agotó el tiempo para obtener tu ubicación."));
                        break;

                    default:
                        reject(new Error("Error desconocido al obtener la ubicación."));
                }
            },
            options
        );
    });
}

async function obtenerLocalidad(lat, lon) {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=jsonv2&addressdetails=1&zoom=14&accept-language=es`;

    const res = await fetch(url);

    if (!res.ok) {
        throw new Error(`Error de geocodificación: ${res.status}`);
    }

    const data = await res.json();

    const address = data.address;

    return (
        address.village ||
        address.town ||
        address.city ||
        address.municipality ||
        address.suburb ||
        address.hamlet ||
        "Ubicación desconocida"
    );
}
