var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_MassShooting2024_1 = new ol.format.GeoJSON();
var features_MassShooting2024_1 = format_MassShooting2024_1.readFeatures(json_MassShooting2024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MassShooting2024_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MassShooting2024_1.addFeatures(features_MassShooting2024_1);
var lyr_MassShooting2024_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MassShooting2024_1, 
                style: style_MassShooting2024_1,
                popuplayertitle: "MassShooting2024",
                interactive: true,
                title: '<img src="styles/legend/MassShooting2024_1.png" /> MassShooting2024'
            });

lyr_OSMStandard_0.setVisible(true);lyr_MassShooting2024_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_MassShooting2024_1];
lyr_MassShooting2024_1.set('fieldAliases', {'Incident_D': 'Incident_D', 'State': 'State', 'City_Or_Co': 'City_Or_Co', 'Address': 'Address', 'Victims_Ki': 'Victims_Ki', 'Victims_In': 'Victims_In', 'Lat': 'Lat', 'Long': 'Long', });
lyr_MassShooting2024_1.set('fieldImages', {'Incident_D': 'DateTime', 'State': 'TextEdit', 'City_Or_Co': 'TextEdit', 'Address': 'TextEdit', 'Victims_Ki': 'TextEdit', 'Victims_In': 'TextEdit', 'Lat': 'TextEdit', 'Long': 'TextEdit', });
lyr_MassShooting2024_1.set('fieldLabels', {'Incident_D': 'inline label - visible with data', 'State': 'no label', 'City_Or_Co': 'no label', 'Address': 'no label', 'Victims_Ki': 'inline label - visible with data', 'Victims_In': 'inline label - visible with data', 'Lat': 'no label', 'Long': 'no label', });
lyr_MassShooting2024_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});