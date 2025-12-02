document.onmousemove = reset;
document.onkeypress = reset;
this.valor;

// jQuery.sap.declare("com.spyvee.Component");

// (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
//     (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
//     m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
// })(window,document,'script','//www.google-analytics.com/analytics.js','ga');

// ga('create', 'UA--', 'auto');


function reset() {
    clearTimeout(this.valor);
    this.valor = setTimeout(function () {
        window.location.replace('./logout');
        var dialog = new sap.m.Dialog({
            title: "Tiempo de sesión terminado ",
            type: "Message",
            state: "Warning",
            icon: "sap-icon://fob-watch",
            content: new sap.m.Text({
                text: "Se ha cerrado la sesión debido a que se ha superado el tiempo de inactividad.",
                wrapping: true
            }),
            beginButton: new sap.m.Button({
                text: "Aceptar",
                press: function () {
                    // sap.m.URLHelper.redirect("./index.html", false);
                    window.location.replace('./logout');
                    dialog.close();
                }
            }).addStyleClass("btnGen"),
            afterClose: function () {
                dialog.destroy();
            }
        });
        dialog.open();
    }.bind(this), 900000);
}
sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/Device",
    "nsrdos/uientregasrend/model/models"
],
    function (UIComponent, Device, models) {
        "use strict";

        return UIComponent.extend("nsrdos.uientregasrend.Component", {
            metadata: {
                manifest: "json"
            },

            /**
             * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
             * @public
             * @override
             */
            init: function () {
                // call the base component's init function
                UIComponent.prototype.init.apply(this, arguments);
                sap.ui.getCore().getConfiguration().setLanguage("ES");
                var oData = {

                    "listUsuPrincipal": {
                        "cUsuPrincipal": true,
                    },

                    "listurlBD": {
                        "bdClientes": "cpbl/browse/",
                        "bdClientes2": "cpdb/mydb/",
                    },

                    "listTablasOData": {
                        "clistTablasODataURL": "/odataent/odata2.svc/mydb",
                        "clistTablasODataT_SERVICIO_RUC": "T_SERVICIO_RUC",
                        "clistTablasODataT_USUARIO": "T_USUARIO",
                        "clistTablasODataT_USUARIO_REND": "T_USUARIO_REND",
                        "clistTablasODataT_USUARIO_REND_UNI": "T_USUARIO_REND_UNI",
                        "clistTablasODataT_CENTRO_COSTO": "T_CENTRO_COSTO",
                        "clistTablasODataT_AREA": "T_AREA",
                        "clistTablasODataT_CAJA_CHICA": "T_CAJA_CHICA",
                        "clistTablasODataT_COMPROBANTE": "T_COMPROBANTE",
                        "clistTablasODataT_CONCEPTO_PAGO": "T_CONCEPTO_PAGO",
                        "clistTablasODataT_RG_SAR": "T_RG_SAR",
                        "clistTablasODataT_RG_LIQ_CAB": "T_RG_LIQ_CAB",
                        "clistTablasODataT_RG_SOL": "T_RG_SOL",
                        "clistTablasODataT_RG_LIQ": "T_RG_LIQ",
                        "clistTablasODataT_RG_LIQ_DET": "T_RG_LIQ_DET",
                        "clistTablasODataT_RG_MAXIMO": "T_RG_MAXIMO",
                        "clistTablasODataT_PROV": "T_PROV",
                        "clistTablasODataV_RG_LIQ": "V_RG_LIQ"
                    },

                    "redireccion": true,
                    "limiteEntVia": false,
                    "limiteSelect": "",
                    "usuariosTotales": [],
                    "liquidacionDetDet": [],
                    "realizarAdmin": false,
                    "realizarAdmin2": false,
                    "realizarAfter": true,
                    "usuariosADM": [],
                    "liquidacionCab": [],
                    "usuarioSelect": "",
                    "loginSelect": "",
                    "objetoSeleccionada": "",
                    "usuariosLogin": [{
                        "usaurio": "P1942693738",
                        "login": "0060000000"
                    },
                    {
                        "usaurio": "P2001924431",
                        "login": "0060000000"
                    },
                    {
                        "usaurio": "P2001924589",
                        "login": "0060000006"
                    }
                    ],
                    "conceptoPagoCCH": [],
                    "estadoBandejaS": [{
                        "id": "C",
                        "des": "Creado"
                    }, {
                        "id": "A",
                        "des": "Con Anticipo"
                    }, {
                        "id": "G",
                        "des": "Con Liquidación"
                    }, {
                        "id": "X",
                        "des": "Liquidado"
                    }, {
                        "id": "B",
                        "des": "Borrado"
                    }, {
                        "id": "T",
                        "des": "Todos"
                    }],
                    "estadoBandejaL": [{
                        "id": "C",
                        "des": "Creado"
                    }, {
                        "id": "P",
                        "des": "Lib. Prelim."
                    }, {
                        "id": "X",
                        "des": "Liquidado"
                    }, {
                        "id": "V",
                        "des": "Guardado para verificar"
                    }, {
                        "id": "T",
                        "des": "Todos"
                    }],
                    "estadoBandejaA": [{
                        "id": "C",
                        "des": "Creado"
                    }, {
                        "id": "P",
                        "des": "Lib. Prelim."
                    }, {
                        "id": "L",
                        "des": "Liberado"
                    }, {
                        "id": "R",
                        "des": "Rechazado"
                    }, {
                        "id": "G",
                        "des": "Con Liquidación"
                    }, {
                        "id": "X",
                        "des": "Liquidado"
                    }, {
                        "id": "T",
                        "des": "Todos"
                    }],
                    "tipoAntCajaChica": [{
                        "id": "A",
                        "des": "Apertura"
                    }, {
                        "id": "R",
                        "des": "Reposición"
                    }, {
                        "id": "D",
                        "des": "Disminución"
                    }, {
                        "id": "I",
                        "des": "Incremento"
                    }],
                    "cajaChica": [],
                    "indiceIGV": [{
                        "id": "C0",
                        "des": "Compras 0% extentas de IGV"
                    }, {
                        "id": "C1",
                        "des": "Compras gravadas con IGV (18%)"
                    }, {
                        "id": "C2",
                        "des": "Compras 18% no reducibles"
                    }, {
                        "id": "C7",
                        "des": "Compras Gravadas con IGV (10%)"
                    }],
                    "conceptoPago": [],
                    "comprobante": [],
                    "NUMERO_SOL_SELECT": "",
                    "ANTICIPO_SELECT": "",
                    "tipSoli": [{
                        "id": "T",
                        "descripcion": "Transferencia"
                    }, {
                        "id": "C",
                        "descripcion": "Cheque"
                    }],
                    "detaalleTabla": [],
                    "bandejaLiquidacion": [
                    ],
                    "tablaCrearAnticipo1": [{}, {}, {}, {}],
                    "tablaCrearAnticipo2": [{}, {}, {}],
                    "badejaAnticipo": [],
                    "medioTrans": [{
                        "id": "BUS"
                    },
                    {
                        "id": "AVIÓN"
                    },
                    {
                        "id": "CAMIONETA"
                    }],
                    "moneda": [{
                        "id": "PEN",
                        "descripcion": "Nuevos Soles"
                    }, {
                        "id": "USD",
                        "descripcion": "Dólares"
                    }],
                    "monedaCCH": [{
                        "id": "PEN",
                        "descripcion": "Nuevos Soles"
                    }],
                    "anticipoDet": [],
                    "liquidacionCab1": [],
                    "liquidacionDet": [{}],
                    "badejaSolicitud": [],
                    "tipoSolicitud": [{
                        "id": "VJE",
                        "descripcion": "Viático"
                    }, {
                        "id": "ERE",
                        "descripcion": "Entregas a rendir"
                    }, {
                        "id": "REE",
                        "descripcion": "Reenbolso"
                    }, {
                        "id": "CCH",
                        "descripcion": "Caja chica"
                    }],
                    "areaSolicitud": [],
                    "centroCostoSolicitud": [],
                    "ordenSolicitud": [{
                        "id": "0000300121",
                        "descripcion": "OrdenCO Eventos Internos"
                    }],
                    "tipoViaje": [{
                        "id": "NAC",
                        "descripcion": "Nacional"
                    }, {
                        "id": "INT",
                        "descripcion": "Internacional"
                    }],
                    "motivoViaje": [{
                        "id": "CAP",
                        "descripcion": "Capacitación"
                    }]
                };
                var oModel = new sap.ui.model.json.JSONModel(oData);
                this.setModel(oModel, "myParam");

                // enable routing
                this.getRouter().initialize();

                // set the device model
                this.setModel(models.createDeviceModel(), "device");
            }
        });
    }
);