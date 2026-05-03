var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_Clippedmask_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Clipped (mask)<br />\
    <img src="styles/legend/Clippedmask_1_0.png" /> Water<br />\
    <img src="styles/legend/Clippedmask_1_1.png" /> Trees<br />\
    <img src="styles/legend/Clippedmask_1_2.png" /> Flooded vegetation<br />\
    <img src="styles/legend/Clippedmask_1_3.png" /> Crops<br />\
    <img src="styles/legend/Clippedmask_1_4.png" /> Built Area <br />\
    <img src="styles/legend/Clippedmask_1_5.png" /> Bare ground<br />\
    <img src="styles/legend/Clippedmask_1_6.png" /> Rangeland<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Clippedmask_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [11971709.062238, -777878.094093, 11993543.580057, -762811.018970]
        })
    });

lyr_OSMStandard_0.setVisible(true);lyr_Clippedmask_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Clippedmask_1];
