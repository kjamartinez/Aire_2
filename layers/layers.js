var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Inv_DistraccionCenso_Distraccion_Final_1 = new ol.format.GeoJSON();
var features_Inv_DistraccionCenso_Distraccion_Final_1 = format_Inv_DistraccionCenso_Distraccion_Final_1.readFeatures(json_Inv_DistraccionCenso_Distraccion_Final_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Inv_DistraccionCenso_Distraccion_Final_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Inv_DistraccionCenso_Distraccion_Final_1.addFeatures(features_Inv_DistraccionCenso_Distraccion_Final_1);
var lyr_Inv_DistraccionCenso_Distraccion_Final_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Inv_DistraccionCenso_Distraccion_Final_1, 
                style: style_Inv_DistraccionCenso_Distraccion_Final_1,
                popuplayertitle: 'Inv_Distraccion — Censo_Distraccion_Final',
                interactive: true,
                title: '<img src="styles/legend/Inv_DistraccionCenso_Distraccion_Final_1.png" /> Inv_Distraccion — Censo_Distraccion_Final'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Inv_DistraccionCenso_Distraccion_Final_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Inv_DistraccionCenso_Distraccion_Final_1];
lyr_Inv_DistraccionCenso_Distraccion_Final_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ÍTEMs': 'ÍTEMs', 'FECHA_Y_HORA': 'FECHA_Y_HORA', 'CÓDIGO__LUMINARIA': 'CÓDIGO__LUMINARIA', 'LATITUD': 'LATITUD', 'LONGITUD': 'LONGITUD', 'TIPO_DE_VÍA': 'TIPO_DE_VÍA', 'NOMBRE_DE_VÍA': 'NOMBRE_DE_VÍA', 'DUPLICADOR': 'DUPLICADOR', 'NÚMERO_DE_PUERTA': 'NÚMERO_DE_PUERTA', 'BARRIO': 'BARRIO', 'ID_TRAFO': 'ID_TRAFO', 'MT': 'MT', 'MT_X': 'MT_X', 'MT_Y': 'MT_Y', 'CT': 'CT', 'TIPO_USO': 'TIPO_USO', 'POTENCIA_KVA': 'POTENCIA_KVA', 'VOLTAJE_KV': 'VOLTAJE_KV', 'Cant': 'Cant', 'Tecnología': 'Tecnología', 'Potencia': 'Potencia', 'FUNCIONAMIENTO_DE_LA_LUMINARIA': 'FUNCIONAMIENTO_DE_LA_LUMINARIA', 'SISTEMA_DE_ENCENDIDO': 'SISTEMA_DE_ENCENDIDO', 'POSICIÓN': 'POSICIÓN', 'ZONA': 'ZONA', 'TIPO_DE_MERCADO': 'TIPO_DE_MERCADO', 'CARÁCTER': 'CARÁCTER', 'ESTADO': 'ESTADO', 'INFRAESTRUCTURA': 'INFRAESTRUCTURA', 'OBSERVACIONES': 'OBSERVACIONES', 'Foto': 'Foto', 'MEDIDOR': 'MEDIDOR', 'NOMBRE_EQUIPO': 'NOMBRE_EQUIPO', 'NOMBRE_TRABAJO': 'NOMBRE_TRABAJO', 'Usuario': 'Usuario', 'ID': 'ID', 'NOMBRE_CIRCUITO': 'NOMBRE_CIRCUITO', 'Asociado_': 'Asociado', 'Código_Interno': 'Código_Interno', 'globalid': 'globalid', 'F_Tiene_AP': 'F_Tiene_AP', 'Conectado_a_la_Red_de_Manera': 'Conectado_a_la_Red_de_Manera', 'Pérdida_Técnica': 'Pérdida_Técnica', 'Consumo_Fotocontrol': 'Consumo_Fotocontrol', 'Potencia_Total': 'Potencia_Total', 'Aceptada': 'Aceptada', 'RF1': 'RF1', 'RF2': 'RF2', 'RF3': 'RF3', 'RF4': 'RF4', 'RF5': 'RF5', 'RF6': 'RF6', 'RF7': 'RF7', 'Agrupación': 'Agrupación', 'Datelle_de_No_Aceptada': 'Datelle_de_No_Aceptada', });
lyr_Inv_DistraccionCenso_Distraccion_Final_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'ÍTEMs': 'Range', 'FECHA_Y_HORA': 'DateTime', 'CÓDIGO__LUMINARIA': 'TextEdit', 'LATITUD': 'TextEdit', 'LONGITUD': 'TextEdit', 'TIPO_DE_VÍA': 'TextEdit', 'NOMBRE_DE_VÍA': 'TextEdit', 'DUPLICADOR': 'TextEdit', 'NÚMERO_DE_PUERTA': 'Range', 'BARRIO': 'TextEdit', 'ID_TRAFO': 'Range', 'MT': 'TextEdit', 'MT_X': 'TextEdit', 'MT_Y': 'TextEdit', 'CT': 'TextEdit', 'TIPO_USO': 'TextEdit', 'POTENCIA_KVA': 'TextEdit', 'VOLTAJE_KV': 'TextEdit', 'Cant': 'Range', 'Tecnología': 'TextEdit', 'Potencia': 'Range', 'FUNCIONAMIENTO_DE_LA_LUMINARIA': 'TextEdit', 'SISTEMA_DE_ENCENDIDO': 'TextEdit', 'POSICIÓN': 'TextEdit', 'ZONA': 'TextEdit', 'TIPO_DE_MERCADO': 'TextEdit', 'CARÁCTER': 'TextEdit', 'ESTADO': 'TextEdit', 'INFRAESTRUCTURA': 'TextEdit', 'OBSERVACIONES': 'TextEdit', 'Foto': 'TextEdit', 'MEDIDOR': 'TextEdit', 'NOMBRE_EQUIPO': 'TextEdit', 'NOMBRE_TRABAJO': 'TextEdit', 'Usuario': 'TextEdit', 'ID': 'Range', 'NOMBRE_CIRCUITO': 'TextEdit', 'Asociado_': 'ValueMap', 'Código_Interno': 'TextEdit', 'globalid': 'TextEdit', 'F_Tiene_AP': 'TextEdit', 'Conectado_a_la_Red_de_Manera': 'TextEdit', 'Pérdida_Técnica': 'Range', 'Consumo_Fotocontrol': 'TextEdit', 'Potencia_Total': 'TextEdit', 'Aceptada': 'TextEdit', 'RF1': 'TextEdit', 'RF2': 'TextEdit', 'RF3': 'TextEdit', 'RF4': 'TextEdit', 'RF5': 'TextEdit', 'RF6': 'TextEdit', 'RF7': 'TextEdit', 'Agrupación': 'TextEdit', 'Datelle_de_No_Aceptada': 'TextEdit', });
lyr_Inv_DistraccionCenso_Distraccion_Final_1.set('fieldLabels', {'OBJECTID': 'no label', 'ÍTEMs': 'no label', 'FECHA_Y_HORA': 'no label', 'CÓDIGO__LUMINARIA': 'no label', 'LATITUD': 'no label', 'LONGITUD': 'no label', 'TIPO_DE_VÍA': 'no label', 'NOMBRE_DE_VÍA': 'no label', 'DUPLICADOR': 'no label', 'NÚMERO_DE_PUERTA': 'no label', 'BARRIO': 'no label', 'ID_TRAFO': 'no label', 'MT': 'no label', 'MT_X': 'no label', 'MT_Y': 'no label', 'CT': 'no label', 'TIPO_USO': 'no label', 'POTENCIA_KVA': 'no label', 'VOLTAJE_KV': 'no label', 'Cant': 'no label', 'Tecnología': 'no label', 'Potencia': 'no label', 'FUNCIONAMIENTO_DE_LA_LUMINARIA': 'no label', 'SISTEMA_DE_ENCENDIDO': 'no label', 'POSICIÓN': 'no label', 'ZONA': 'no label', 'TIPO_DE_MERCADO': 'no label', 'CARÁCTER': 'no label', 'ESTADO': 'no label', 'INFRAESTRUCTURA': 'no label', 'OBSERVACIONES': 'no label', 'Foto': 'no label', 'MEDIDOR': 'no label', 'NOMBRE_EQUIPO': 'no label', 'NOMBRE_TRABAJO': 'no label', 'Usuario': 'no label', 'ID': 'no label', 'NOMBRE_CIRCUITO': 'no label', 'Asociado_': 'no label', 'Código_Interno': 'no label', 'globalid': 'no label', 'F_Tiene_AP': 'no label', 'Conectado_a_la_Red_de_Manera': 'no label', 'Pérdida_Técnica': 'no label', 'Consumo_Fotocontrol': 'no label', 'Potencia_Total': 'no label', 'Aceptada': 'no label', 'RF1': 'no label', 'RF2': 'no label', 'RF3': 'no label', 'RF4': 'no label', 'RF5': 'no label', 'RF6': 'no label', 'RF7': 'no label', 'Agrupación': 'no label', 'Datelle_de_No_Aceptada': 'no label', });
lyr_Inv_DistraccionCenso_Distraccion_Final_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});