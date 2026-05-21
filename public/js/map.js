    mapboxgl.accessToken = mapToken;
    if(coordinates.length <= 0 ){
        coordinates = [12.107614, 49.3303]
    }
    const map = new mapboxgl.Map({
        container: 'map', // container ID
        center: coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });
    const marker1 = new mapboxgl.Marker({ color: 'red'})
        .setLngLat(coordinates)
        .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(
        "<p>Exact Location will be display after booking</p>"))  // listing .geometry.coordinates
        .addTo(map);
