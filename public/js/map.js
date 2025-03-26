mapboxgl.accessToken = mapToken;
    const map = new mapboxgl.Map({
        container: 'map', // container ID
        style:'mapbox://styles/mapbox/satellite-streets-v12',
        center:listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 10 // starting zoom
    });


    const marker1 = new mapboxgl.Marker({color: 'red'})
    .setLngLat(listing.geometry.coordinates)
    .setPopup(new mapboxgl.Popup()
    .setHTML(`<h4> ${listing.title}</h4><p><i><b>Exact Location Provided After Booking</b></i></p>`))
    .addTo(map);

    marker.togglePopup();