var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://tile.osm.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'Адыгея',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> Адыгея'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1];
lyr__1.set('fieldAliases', {'ISO3166-2': 'ISO3166-2', 'addr_count': 'addr_count', 'admin_leve': 'admin_leve', 'alt_name_c': 'alt_name_c', 'alt_name_r': 'alt_name_r', 'border_typ': 'border_typ', 'boundary': 'boundary', 'gost_7_67-': 'gost_7_67-', 'int_ref': 'int_ref', 'name': 'name', 'name_ady': 'name_ady', 'name_av': 'name_av', 'name_az': 'name_az', 'name_ba': 'name_ba', 'name_be': 'name_be', 'name_be-ta': 'name_be-ta', 'name_ca': 'name_ca', 'name_ce': 'name_ce', 'name_cs': 'name_cs', 'name_de': 'name_de', 'name_el': 'name_el', 'name_en': 'name_en', 'name_es': 'name_es', 'name_fr': 'name_fr', 'name_hr': 'name_hr', 'name_hu': 'name_hu', 'name_hy': 'name_hy', 'name_it': 'name_it', 'name_ja': 'name_ja', 'name_ka': 'name_ka', 'name_kbd': 'name_kbd', 'name_krc': 'name_krc', 'name_nl': 'name_nl', 'name_pl': 'name_pl', 'name_ru': 'name_ru', 'name_sk': 'name_sk', 'name_sv': 'name_sv', 'name_tk': 'name_tk', 'name_tr': 'name_tr', 'name_tt': 'name_tt', 'name_uk': 'name_uk', 'name_zh': 'name_zh', 'name_zh-Ha': 'name_zh-Ha', 'name_zh-_1': 'name_zh-_1', 'official_n': 'official_n', 'official_1': 'official_1', 'official_2': 'official_2', 'official_3': 'official_3', 'official_4': 'official_4', 'official_5': 'official_5', 'official_s': 'official_s', 'oktmo_user': 'oktmo_user', 'population': 'population', 'ref': 'ref', 'short_name': 'short_name', 'type': 'type', 'wikidata': 'wikidata', 'wikipedia': 'wikipedia', });
lyr__1.set('fieldImages', {'ISO3166-2': 'TextEdit', 'addr_count': 'TextEdit', 'admin_leve': 'TextEdit', 'alt_name_c': 'TextEdit', 'alt_name_r': 'TextEdit', 'border_typ': 'TextEdit', 'boundary': 'TextEdit', 'gost_7_67-': 'TextEdit', 'int_ref': 'TextEdit', 'name': 'TextEdit', 'name_ady': 'TextEdit', 'name_av': 'TextEdit', 'name_az': 'TextEdit', 'name_ba': 'TextEdit', 'name_be': 'TextEdit', 'name_be-ta': 'TextEdit', 'name_ca': 'TextEdit', 'name_ce': 'TextEdit', 'name_cs': 'TextEdit', 'name_de': 'TextEdit', 'name_el': 'TextEdit', 'name_en': 'TextEdit', 'name_es': 'TextEdit', 'name_fr': 'TextEdit', 'name_hr': 'TextEdit', 'name_hu': 'TextEdit', 'name_hy': 'TextEdit', 'name_it': 'TextEdit', 'name_ja': 'TextEdit', 'name_ka': 'TextEdit', 'name_kbd': 'TextEdit', 'name_krc': 'TextEdit', 'name_nl': 'TextEdit', 'name_pl': 'TextEdit', 'name_ru': 'TextEdit', 'name_sk': 'TextEdit', 'name_sv': 'TextEdit', 'name_tk': 'TextEdit', 'name_tr': 'TextEdit', 'name_tt': 'TextEdit', 'name_uk': 'TextEdit', 'name_zh': 'TextEdit', 'name_zh-Ha': 'TextEdit', 'name_zh-_1': 'TextEdit', 'official_n': 'TextEdit', 'official_1': 'TextEdit', 'official_2': 'TextEdit', 'official_3': 'TextEdit', 'official_4': 'TextEdit', 'official_5': 'TextEdit', 'official_s': 'TextEdit', 'oktmo_user': 'TextEdit', 'population': 'TextEdit', 'ref': 'TextEdit', 'short_name': 'TextEdit', 'type': 'TextEdit', 'wikidata': 'TextEdit', 'wikipedia': 'TextEdit', });
lyr__1.set('fieldLabels', {'ISO3166-2': 'no label', 'addr_count': 'no label', 'admin_leve': 'no label', 'alt_name_c': 'no label', 'alt_name_r': 'no label', 'border_typ': 'no label', 'boundary': 'no label', 'gost_7_67-': 'no label', 'int_ref': 'no label', 'name': 'no label', 'name_ady': 'no label', 'name_av': 'no label', 'name_az': 'no label', 'name_ba': 'no label', 'name_be': 'no label', 'name_be-ta': 'no label', 'name_ca': 'no label', 'name_ce': 'no label', 'name_cs': 'no label', 'name_de': 'no label', 'name_el': 'no label', 'name_en': 'no label', 'name_es': 'no label', 'name_fr': 'no label', 'name_hr': 'no label', 'name_hu': 'no label', 'name_hy': 'no label', 'name_it': 'no label', 'name_ja': 'no label', 'name_ka': 'no label', 'name_kbd': 'no label', 'name_krc': 'no label', 'name_nl': 'no label', 'name_pl': 'no label', 'name_ru': 'no label', 'name_sk': 'no label', 'name_sv': 'no label', 'name_tk': 'no label', 'name_tr': 'no label', 'name_tt': 'no label', 'name_uk': 'no label', 'name_zh': 'no label', 'name_zh-Ha': 'no label', 'name_zh-_1': 'no label', 'official_n': 'no label', 'official_1': 'no label', 'official_2': 'no label', 'official_3': 'no label', 'official_4': 'no label', 'official_5': 'no label', 'official_s': 'no label', 'oktmo_user': 'no label', 'population': 'no label', 'ref': 'no label', 'short_name': 'no label', 'type': 'no label', 'wikidata': 'no label', 'wikipedia': 'no label', });
lyr__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});