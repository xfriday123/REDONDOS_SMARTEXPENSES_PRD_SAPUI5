sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/util/Export",
    "sap/ui/core/util/ExportTypeCSV",
    "sap/ui/export/Spreadsheet"
], function (Controller, Export, ExportTypeCSV, Spreadsheet) {
    "use strict";

    return Controller.extend("nsrdos.uientregasrend.controller.Vista_Bandeja_Solicitud", {

        varTableURL: "",
        varTableT_SERVICIO_RUC: "",
        varTableT_USUARIO: "",
        varTableT_CENTRO_COSTO: "",
        varTableT_AREA: "",
        varTableT_CAJA_CHICA: "",
        varTableT_COMPROBANTE: "",
        varTableT_CONCEPTO_PAGO: "",
        varTableT_RG_SAR: "",
        varTableT_RG_LIQ_CAB: "",
        varTableT_RG_SOL: "",
        varTableT_RG_LIQ: "",
        varTableT_RG_LIQ_DET: "",
        varTableT_RG_MAXIMO: "",
        varTableT_PROV: "",
        token: "",

        idSolicitud: 0,
        onInit: function () {
            this.getRouter().getRoute("Vista_Bandeja_Solicitud").attachMatched(this._onRouteMatched, this);
            this.getView().addStyleClass("sapUiSizeCompact");
        },
        pressVolver: function () {
            this.getRouter().navTo("Vista_Menu_Principal");
        },
        getRouter: function () {

            return sap.ui.core.UIComponent.getRouterFor(this);
        },
        onPressExcel: function () {
            var items = this.getView().byId("idTablaSolicitud").getItems();
            var objeto;
            var vector = [];
            var llave = {};
            for (var i = 0; i < items.length; i++) {
                llave = {};
                objeto = items[i].getBindingContext("myParam").getObject();

                llave.CECO_SOL = objeto.CECO_SOL;
                llave.COD_CCH = objeto.COD_CCH;
                llave.EST_SOL = this.tipoSolicitudEstado2(objeto.EST_SOL);
                llave.FEC_SOL = this.fecSolicitudFormato(objeto.FEC_SOL);
                llave.MOT_SOL = objeto.MOT_SOL;
                llave.NRO_SOL = objeto.NRO_SOL;
                llave.TIP_SOL = this.tipoSolicitudFormato2(objeto.TIP_SOL);
                llave.USR_APR = objeto.USR_APR;
                llave.USR_SOL = objeto.USR_SOL;
                llave.VI_CARGO = objeto.VI_CARGO;
                llave.VI_COD = objeto.VI_COD;
                llave.VI_COD_GTO = objeto.VI_COD_GTO;
                llave.VI_DEST = objeto.VI_DEST;
                llave.VI_DNI = objeto.VI_DNI;
                llave.VI_FEC_DE = this.fecSolicitudFormato(objeto.VI_FEC_DE);
                llave.VI_FEC_GTO = this.fecSolicitudFormato(objeto.VI_FEC_GTO);
                llave.VI_FEC_HA = this.fecSolicitudFormato(objeto.VI_FEC_HA);
                llave.VI_GER = objeto.VI_GER;
                llave.VI_OFI = objeto.VI_OFI;
                llave.VI_ORIG = objeto.VI_ORIG;
                llave.WERKS = this.areaFormato(objeto.WERKS);

                vector.push(llave);
            }
            this.getView().getModel("myParam").setProperty('/tablaExcel', vector);
            this.onExport();
        },
        onExport: function () {
            var aCols, aProducts, oSettings, oSheet;

            aCols = this.createColumnConfig();
            aProducts = this.getView().getModel("myParam").getProperty('/tablaExcel');

            oSettings = {
                workbook: { columns: aCols },
                dataSource: aProducts,
                fileName: "ReporteBandejaSolicitud.xlsx"
            };

            oSheet = new Spreadsheet(oSettings);
            oSheet.build()
                .then(function () {
                    this.getView().setBusy(false);
                    sap.m.MessageToast.show("Se realizó la exportación del reporte con éxito.");
                }.bind(this))
                .finally(function () {
                    this.getView().setBusy(false);
                    oSheet.destroy();
                }.bind(this));
        },
        createColumnConfig: function () {
            var aCols = [];
            aCols.push({
                label: 'Centro de costo',
                property: 'CECO_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Caja chica',
                property: 'COD_CCH',
                type: 'string'
            });
            aCols.push({
                label: 'Estado de la solicitud',
                property: 'EST_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha de solicitud',
                property: 'FEC_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Texto cabecera',
                property: 'MOT_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Número de solicitud',
                property: 'NRO_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Tipo de solictud',
                property: 'TIP_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Usuario solicitante',
                property: 'USR_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Usuario aprobador',
                property: 'USR_APR',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha inicio',
                property: 'VI_FEC_DE',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha fin',
                property: 'VI_FEC_HA',
                type: 'string'
            });
            aCols.push({
                label: 'Área',
                property: 'WERKS',
                type: 'string'
            });

            return aCols;
        },
        onValidarEntregas: function () {
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            var usuarioSelect = oModelMyParam.getProperty("/usuarioSelect");
            var limiteSelect = oModelMyParam.getProperty("/limiteSelect");
            oModelMyParam.setProperty("/limiteEntVia", false);
            limiteSelect = parseInt(limiteSelect);
            //var usuarioSelect = "0060000037";
            var filters = [];
            var aFiltersG = [];
            var filter;
            filter = new sap.ui.model.Filter("TIP_SOL", sap.ui.model.FilterOperator.EQ, "VJE");
            filters.push(filter);
            filter = new sap.ui.model.Filter("TIP_SOL", sap.ui.model.FilterOperator.EQ, "ERE");
            filters.push(filter);
            aFiltersG.push(new sap.ui.model.Filter(filters, false));
            filter = new sap.ui.model.Filter("USR_SOL", sap.ui.model.FilterOperator.EQ, usuarioSelect);
            aFiltersG.push(filter);
            filters = [];
            filter = new sap.ui.model.Filter("EST_SOL", sap.ui.model.FilterOperator.EQ, "C");
            filters.push(filter);
            filter = new sap.ui.model.Filter("EST_SOL", sap.ui.model.FilterOperator.EQ, "A");
            filters.push(filter);
            filter = new sap.ui.model.Filter("EST_SOL", sap.ui.model.FilterOperator.EQ, "G");
            filters.push(filter);
            aFiltersG.push(new sap.ui.model.Filter(filters, false));
            // 	aFiltersG2.push(new sap.ui.model.Filter(aFiltersG, true));
            /*oModel.read("/T_RG_SOL_PRDs", {
                filters: aFiltersG,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_SOL + "?$format=json&$filter=(TIP_SOL eq '" + "VJE" + "' or TIP_SOL eq '" + "ERE" + "') and USR_SOL eq '" + usuarioSelect + "' and (EST_SOL eq '" + "C" + "' or EST_SOL eq '" + "A" + "' or EST_SOL eq '" + "G" + "')",
                success: function (response) {
                    console.log(response.value);
                    var contador = 0;
                    filters = [];
                    aFiltersG = [];
                    var oTexto1 = "";
                    var oTexto2 = "";
                    var kk = 0;
                    for (var i = 0; i < response.value.length; i++) {
                        if (response.value[i].EST_SOL === "G") {
                            filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, response.value[i].NRO_SOL);
                            filters.push(filter);
                            if (i !== (response.value.length - 1)) {
                                oTexto2 = oTexto2 + "TIP_SOL eq '" + response.value[i].NRO_SOL + "' or ";
                            } else {
                                oTexto2 = oTexto2 + "TIP_SOL eq '" + response.value[i].NRO_SOL + "'";
                            }
                            //oTexto2 = oTexto2 + oTexto1;
                        } else {
                            contador++;
                        }
                    }

                    console.log(oTexto2.substring(oTexto2.length - 3, oTexto2.length));
                    if (oTexto2.substring(oTexto2.length - 3, oTexto2.length) === "or ") {
                        oTexto2 = oTexto2.substring(0, oTexto2.length - 4);
                    }
                    console.log(oTexto2);

                    if (filters.length !== 0) {
                        aFiltersG.push(new sap.ui.model.Filter(filters, false));
                        /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                            filters: aFiltersG,*/
                        $.ajax({
                            type: "GET",
                            url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=(" + oTexto2 + ")",
                            success: function (response2) {
                                for (var j = 0; j < response2.value.length; j++) {
                                    if (response2.value[j].EST_SAR !== "P" && response2.value[j].EST_SAR !== "X") {
                                        contador++;
                                    }
                                }
                                if (contador >= limiteSelect) {
                                    oModelMyParam.setProperty("/limiteEntVia", true);
                                    var dialog = new sap.m.Dialog({
                                        title: "Alerta",
                                        type: "Message",
                                        state: "Warning",
                                        content: new sap.m.Label({
                                            wrapping: true,
                                            text: "El usuario " + usuarioSelect + " no puede generar más entregas/viáticos: Tiene " + contador + " entregas/viáticos pendientes."

                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "Aceptar",
                                            type: "Emphasized",
                                            press: function () {
                                                dialog.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function () {
                                            dialog.destroy();
                                        }
                                    });
                                    dialog.open();
                                }


                            }.bind(this),
                            error: function (oError) {
                                this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo obtener las liquidaciones de la tabla T_RG_LIQ_CABs.");
                                this.getView().setBusy(false);
                            }.bind(this)
                        });
                    } else if (contador >= limiteSelect) {
                        oModelMyParam.setProperty("/limiteEntVia", true);
                        var dialog = new sap.m.Dialog({
                            title: "Alerta",
                            type: "Message",
                            state: "Warning",
                            content: new sap.m.Label({
                                wrapping: true,
                                text: "El usuario " + usuarioSelect + " no puede generar más entregas/viáticos: Tiene " + contador + " entregas/viáticos pendientes."

                            }),
                            beginButton: new sap.m.Button({
                                text: "Aceptar",
                                type: "Emphasized",
                                press: function () {
                                    dialog.close();
                                }.bind(this)
                            }),
                            afterClose: function () {
                                dialog.destroy();
                            }
                        });
                        dialog.open();
                    }

                }.bind(this),
                error: function (oError) {

                    this.obtenerErrorOdata(oError, "Erro oData TBL_SOLICITUD_ERE",
                        "No se pudo obtener las solicitudes de la tabla TBL_SOLICITUD_ERE.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        onSearchSol: function (oEvt) {
            var aFilters = [];
            var aFiltersG = [];
            var realizarFiltro = true;
            var item = this.getView().byId("idTipoDoc").getSelectedItem();
            var sQuery = oEvt.getSource().getValue();
            var list = this.byId("idTablaSolicitud");
            var binding = list.getBinding("items");
            if (sQuery && sQuery.length > 0) {
                var filter = new sap.ui.model.Filter("USR_SOL", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("MOT_SOL", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                aFiltersG.push(new sap.ui.model.Filter(aFilters, false));
                realizarFiltro = false;
            }
            aFilters = [];
            if (item !== null && item !== undefined && item !== "") {
                item = item.getKey();
                if (item !== "T") {
                    var filter = new sap.ui.model.Filter("EST_SOL", sap.ui.model.FilterOperator.EQ, item);
                    aFilters.push(filter);
                    aFiltersG.push(new sap.ui.model.Filter(aFilters, true));
                    realizarFiltro = false;
                }
            }
            if (!realizarFiltro) {
                binding.filter(new sap.ui.model.Filter(aFiltersG, true));
            } else {
                binding.filter([]);
            }
            // Actualiza la lista

        },
        onAgregarSolicitud: function (evt) {
            this.onObtenerBandejaSolicitud();
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);
            var limiteEntVia = model.getProperty("/limiteEntVia");
            // var segmentButton = new sap.m.SegmentedButton({
            // 	id: "idSegButton",
            // 	width: "60%",
            // 	selectedKey: "orden",
            // 	selectionChange: function (evt) {
            // 		var key = sap.ui.getCore().byId("idSegButton").getSelectedKey();
            // 		if (key.toString() === "orden") {
            // 			sap.ui.getCore().byId("idOrdenToolbar").setVisible(true);
            // 			sap.ui.getCore().byId("idCentroCostoToolbar").setVisible(false);
            // 			sap.m.MessageToast.show("Campo Orden visible.");
            // 		} else {
            // 			sap.ui.getCore().byId("idOrdenToolbar").setVisible(false);
            // 			sap.ui.getCore().byId("idCentroCostoToolbar").setVisible(true);
            // 			sap.m.MessageToast.show("Campo Centro de costo visible.");
            // 		}
            // 	}.bind(this)
            // });
            // var itemButton = new sap.m.SegmentedButtonItem({
            // 	key: "orden",
            // 	icon: "sap-icon://course-book",
            // 	text: "Orden"
            // });
            // segmentButton.addItem(itemButton);
            // itemButton = new sap.m.SegmentedButtonItem({
            // 	key: "centro",
            // 	icon: "sap-icon://lead",
            // 	text: "Centro de costo"
            // });
            // segmentButton.addItem(itemButton);

            var dialogBandeja = new sap.m.Dialog({
                draggable: true,
                resizable: true,
                icon: "sap-icon://create-form",
                title: "Ingresar solicitud",
                contentWidth: "700px",
                content: [
                    new sap.ui.layout.VerticalLayout({
                        width: "100%",
                        content: [
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Nro. solicitud :",
                                        width: "40%"
                                    }),
                                    new sap.m.Label({
                                        id: "idnroSolicitud",
                                        text: this.idSolicitud,
                                        width: "60%",
                                        design: "Bold"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Tipo de solicitud :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idTipoSolicitud",
                                        valueStateText: "Se requiere seleccionar el tipo de solicitud.",
                                        placeholder: "Seleccione tipo de solicitud ...", // string
                                        items: {
                                            path: "/tipoSolicitud",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        selectionChange: function (evt) {
                                            var valor = evt.getSource().getSelectedItem().getKey().toString();
                                            sap.ui.getCore().byId("idTipoSolicitud").setValueState("None");
                                            sap.ui.getCore().byId("idTipoSolicitud").setValueStateText("Se requiere seleccionar el tipo de solicitud.");
                                            sap.ui.getCore().byId("idButtonAgregar").setEnabled(true);
                                            if (valor === "VJE") {
                                                sap.ui.getCore().byId("idDestinoToolbar").setVisible(true);
                                                sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(true);
                                                sap.ui.getCore().byId("idCajaChicaToolbar").setVisible(false);
                                                sap.m.MessageToast.show("Tipo de solicitud 'VIAJE' seleccionado.");
                                                if (limiteEntVia) {
                                                    sap.ui.getCore().byId("idTipoSolicitud").setValueState("Warning");
                                                    sap.ui.getCore().byId("idTipoSolicitud").setValueStateText("Tiene entregas/viáticos pendientes.");
                                                    sap.ui.getCore().byId("idButtonAgregar").setEnabled(false);

                                                }
                                            } else if (valor === "CCH") {
                                                sap.ui.getCore().byId("idDestinoToolbar").setVisible(false);
                                                sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(false);
                                                sap.ui.getCore().byId("idCajaChicaToolbar").setVisible(true);
                                                sap.m.MessageToast.show("Tipo de solicitud 'CAJA CHICA' seleccionado.");
                                            } else if (valor === "ERE") {
                                                sap.ui.getCore().byId("idDestinoToolbar").setVisible(false);
                                                sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(false);
                                                sap.ui.getCore().byId("idCajaChicaToolbar").setVisible(false);
                                                if (limiteEntVia) {
                                                    sap.ui.getCore().byId("idTipoSolicitud").setValueState("Warning");
                                                    sap.ui.getCore().byId("idTipoSolicitud").setValueStateText("Tiene entregas/viáticos pendientes.");
                                                    sap.ui.getCore().byId("idButtonAgregar").setEnabled(false);

                                                }
                                                sap.m.MessageToast.show("Se ocultaron ciertos campos: Destino, tipo de viaje y caja chica.");
                                            } else {
                                                sap.ui.getCore().byId("idDestinoToolbar").setVisible(false);
                                                sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(false);
                                                sap.ui.getCore().byId("idCajaChicaToolbar").setVisible(false);
                                                sap.m.MessageToast.show("Se ocultaron ciertos campos: Destino, tipo de viaje y caja chica.");
                                            }

                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Fecha de solicitud :",
                                        width: "40%"
                                    }),
                                    new sap.m.DatePicker("idFecSolicitud", {
                                        valueStateText: "El campo fecha de solicitud no debe estar vacío.",
                                        valueFormat: "yyyyMMdd",
                                        displayFormat: "dd/MM/yyyy",
                                        dateValue: new Date(),
                                        required: true,
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Solicitante :",
                                        width: "40%"
                                    }), new sap.m.Label({
                                        id: "idSolicitante",
                                        text: model.getProperty("/usuarioSelect"),
                                        width: "60%",
                                        design: "Bold"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [new sap.m.Label({
                                    text: "Texto Cabecera :",
                                    width: "40%"
                                }), new sap.m.Input({
                                    maxLength: 50,
                                    id: "idTexCab",
                                    valueStateText: "El campo texto cabecera no debe estar vacío.",
                                    placeholder: "Ingrese texto cabecera (50)...",
                                    width: "60%"
                                })]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Área :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idArea",
                                        valueStateText: "Se requiere seleccionar un área.",
                                        placeholder: "Seleccione área ...", // string
                                        items: {
                                            path: "/areaSolicitud",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            // new sap.m.Toolbar({
                            // 	width: "100%",
                            // 	content: [
                            // 		new sap.m.Label({
                            // 			text: "",
                            // 			width: "40%"
                            // 		}),
                            // 		segmentButton
                            // 	]
                            // }),
                            new sap.m.Toolbar({
                                id: "idCentroCostoToolbar",
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Centro de costo :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idCentroCosto",
                                        valueStateText: "Se requiere seleccionar un centro de costo.",
                                        placeholder: "Seleccione centro de costo ...", // string
                                        items: {
                                            path: "/centroCostoSolicitud",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            // new sap.m.Toolbar({
                            // 	id: "idOrdenToolbar",
                            // 	visible: true,
                            // 	width: "100%",
                            // 	content: [
                            // 		new sap.m.Label({
                            // 			text: "Orden :",
                            // 			width: "40%"
                            // 		}),
                            // 		new sap.m.ComboBox({
                            // 			id: "idOrden",
                            // 			valueStateText: "Se requiere seleccionar una orden.",
                            // 			placeholder: "Seleccione orden ...", // string
                            // 			items: {
                            // 				path: "/ordenSolicitud",
                            // 				template: new sap.ui.core.Item({
                            // 					key: "{id}",
                            // 					text: "{id} - {descripcion}"
                            // 				})
                            // 			},
                            // 			width: "60%"
                            // 		})
                            // 	]
                            // }),
                            new sap.m.Toolbar({
                                id: "idCajaChicaToolbar",
                                visible: false,
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Caja chica :",
                                        width: "40%",
                                        labelFor: "idCajaChica"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idCajaChica",
                                        required: true,
                                        valueStateText: "Se requiere seleccionar una caja chica.",
                                        placeholder: "Seleccione caja chica ...", // string
                                        items: {
                                            path: "/cajaChica",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {des}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idDestinoToolbar",
                                width: "100%",
                                content: [new sap.m.Label({
                                    text: "Destino viaje :",
                                    width: "40%",
                                    labelFor: "idDestViaje"
                                }), new sap.m.Input({
                                    maxLength: 25,
                                    required: true,
                                    id: "idDestViaje",
                                    valueStateText: "El campo destino de viaje no debe estar vacío.",
                                    placeholder: "Ingrese el destino del viaje (25)...",
                                    width: "60%"
                                })]
                            }),
                            new sap.m.Toolbar({
                                id: "idTipoViajeToolbar",
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Tipo de viaje :",
                                        width: "40%",
                                        labelFor: "idTipoViaje"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idTipoViaje",
                                        required: true,
                                        valueStateText: "Se requiere seleccionar un tipo de viaje.",
                                        placeholder: "Seleccione tipo de viaje ...", // string
                                        items: {
                                            path: "/tipoViaje",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Fecha inicio :",
                                        width: "40%"
                                    }),
                                    new sap.m.DatePicker("idFecInicio", {
                                        valueStateText: "El campo fecha inicio no debe estar vacío.",
                                        valueFormat: "yyyyMMdd",
                                        displayFormat: "dd/MM/yyyy",
                                        dateValue: new Date(),
                                        required: true,
                                        width: "60%"
                                    })
                                ]
                            }), new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Fecha fin :",
                                        width: "40%"
                                    }),
                                    new sap.m.DatePicker("idFecFin", {
                                        valueStateText: "El campo fecha fin no debe estar vacío.",
                                        valueFormat: "yyyyMMdd",
                                        displayFormat: "dd/MM/yyyy",
                                        dateValue: new Date(),
                                        required: true,
                                        width: "60%"
                                    })
                                ]
                            })
                        ]
                    })
                ],
                type: "Message",
                state: "Error",
                beginButton: new sap.m.Button({
                    id: "idButtonAgregar",
                    text: "Agregar",
                    type: "Emphasized",
                    icon: "sap-icon://add",
                    press: function () {
                        dialogBandeja.setBusy(true);
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idTexCab"),
                            sap.ui.getCore().byId("idFecSolicitud"),
                            sap.ui.getCore().byId("idFecInicio"),
                            sap.ui.getCore().byId("idFecFin")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idTipoSolicitud"),
                            sap.ui.getCore().byId("idArea"),
                            sap.ui.getCore().byId("idCentroCosto")
                        ];

                        try {
                            var valor = sap.ui.getCore().byId("idTipoSolicitud").getSelectedItem().getKey().toString();
                            if (valor === "VJE") {
                                inputs.push(sap.ui.getCore().byId("idDestViaje"));
                                selects.push(sap.ui.getCore().byId("idTipoViaje"));
                            } else if (valor === "CCH") {
                                selects.push(sap.ui.getCore().byId("idCajaChica"));
                            }

                        } catch (err) {

                        }

                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                select.setValueState("Error");
                                canContinue = false;
                            } else {
                                select.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            var url = "/odataent/odata2.svc";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            /*oModel.read("/T_RG_MAXIMO_PRDs", {*/
                            $.ajax({
                                type: "GET",
                                url: this.varTableURL + "/" + this.varTableT_RG_MAXIMO + "?$format=json",
                                success: function (response) {
                                    var maximo = parseInt(response.value[0].NRO_SOL_MAX.toString());
                                    maximo++;
                                    this.idSolicitud = maximo;
                                    var llave = {};
                                    llave.NRO_SOL = this.idSolicitud.toString();
                                    var valor = this.idSolicitud;
                                    llave.TIP_SOL = sap.ui.getCore().byId("idTipoSolicitud").getSelectedItem().getKey().toString();
                                    var tipoSol = sap.ui.getCore().byId("idTipoSolicitud").getSelectedItem().getKey().toString();
                                    if (tipoSol === "CCH") {
                                        llave.COD_CCH = sap.ui.getCore().byId("idCajaChica").getSelectedItem().getKey().toString();
                                    } else {
                                        llave.COD_CCH = "";
                                    }
                                    llave.EST_SOL = "C";
                                    llave.FEC_SOL = sap.ui.getCore().byId("idFecSolicitud").getValue();
                                    llave.MOT_SOL = sap.ui.getCore().byId("idTexCab").getValue();
                                    llave.USR_APR = "";
                                    llave.USR_SOL = sap.ui.getCore().byId("idSolicitante").getText();
                                    llave.VI_CARGO = "";

                                    llave.VI_COD_GTO = "";

                                    llave.VI_DNI = "";
                                    llave.VI_FEC_DE = sap.ui.getCore().byId("idFecInicio").getValue();
                                    llave.VI_FEC_GTO = "";
                                    llave.VI_FEC_HA = sap.ui.getCore().byId("idFecFin").getValue();
                                    llave.VI_GER = "";
                                    llave.VI_OFI = "";
                                    llave.VI_ORIG = "";
                                    llave.WERKS = sap.ui.getCore().byId("idArea").getSelectedItem().getKey().toString();

                                    if (tipoSol === "VJE") {
                                        llave.VI_DEST = sap.ui.getCore().byId("idDestViaje").getValue();
                                        llave.VI_COD = sap.ui.getCore().byId("idTipoViaje").getSelectedItem().getKey().toString();
                                    } else {
                                        llave.VI_DEST = "";
                                        llave.VI_COD = "";
                                    }
                                    llave.CECO_SOL = sap.ui.getCore().byId("idCentroCosto").getSelectedItem().getKey().toString();
                                    var url = "/odataent/odata2.svc";
                                    var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                                    /*oModel.create("/T_RG_SOL_PRDs", llave, {*/
                                    var oVectorJSON = JSON.stringify(llave);	
                                    var oHeaders = { 'X-CSRF-Token': this.token };
                                    $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL, {
                                        headers: oHeaders,
                                        data: oVectorJSON,
                                        type: "POST",
                                        contentType: "application/json",
                                        dataType: "json",
                                        success: function (data) {
                                            sap.m.MessageToast.show("Se ingresó correctamente la solicitud " + llave.NRO_SOL + " en la bandeja .");
                                            dialogBandeja.close();
                                            dialogBandeja.setBusy(false);
                                            this.onActualizarMaximo(valor);
                                        }.bind(this),
                                        error: function (oError) {
                                            this.obtenerErrorOdata(oError, "Erro oData TBL_SOLICITUD_ERE", "No se pudo registrar la solicitud " + llave.num_solicitud +
                                                " en la tabla TBL_SOLICITUD_ERE.");
                                            dialogBandeja.setBusy(false);
                                        }.bind(this)

                                    });
                                }.bind(this),
                                error: function (oError) {
                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_MAXIMO",
                                        "No se pudo obtener el código autogenerado de la tabla T_RG_MAXIMO.");
                                    dialogBandeja.setBusy(false);
                                    this.idSolicitud = 0;
                                }.bind(this)
                            });


                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere seleccionar todos los campos."

                                }),
                                beginButton: new sap.m.Button({
                                    text: "Aceptar",
                                    type: "Emphasized",
                                    press: function () {
                                        dialog.close();
                                        dialog.destroy();

                                    }
                                }),
                                afterClose: function () {
                                    dialog.destroy();
                                }
                            });

                            dialog.open();
                            dialogBandeja.setBusy(false);
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: "Cerrar",
                    type: "Emphasized",
                    icon: "sap-icon://decline",
                    press: function () {
                        dialogBandeja.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialogBandeja.destroy();
                },
                afterOpen: function () {
                    var selects = [
                        sap.ui.getCore().byId("idTipoSolicitud"),
                        sap.ui.getCore().byId("idCentroCosto"),
                        sap.ui.getCore().byId("idArea"),
                        sap.ui.getCore().byId("idTipoViaje"),
                        sap.ui.getCore().byId("idCajaChica")
                    ];
                    var firstItem;
                    jQuery.each(selects, function (i, select) {
                        select.getBinding("items").refresh(true);
                        firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);
                    });
                    if (limiteEntVia) {
                        sap.ui.getCore().byId("idTipoSolicitud").setValueState("Warning");
                        sap.ui.getCore().byId("idTipoSolicitud").setValueStateText("Tiene entregas/viáticos pendientes.");
                        sap.ui.getCore().byId("idButtonAgregar").setEnabled(false);

                    }
                }.bind(this),
                verticalScrolling: true
            }).addStyleClass("sapUiSizeCompact");
            dialogBandeja.open();
        },
        onFormatoFechaDialog: function (fecha) {
            try {
                var ano = fecha.substring(0, 4);
                var mes = fecha.substring(4, 6);
                var dia = fecha.substring(6, 8);
                var fechaPicker = new Date();
                mes = parseInt(mes.toString()) - 1;
                fechaPicker.setFullYear(parseInt(ano.toString()), mes, parseInt(dia.toString()));
                return fechaPicker;
            } catch (err) {
                var fechaPicker = new Date();
                return fechaPicker;
            }
        },
        onEditarSolicitud: function (evt) {
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();
            //var objeto = evt.getSource().getBindingContext("myParam").getObject();
            var objeto = items[0].getBindingContext("myParam").getObject();
            var path = items[0].getBindingContext("myParam").getPath();
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);
            // var ordenSegment = "";
            // if (objeto.CECO_SOL === "0000300121") {
            // 	ordenSegment = "orden";
            // } else {
            // 	ordenSegment = "centro";
            // }
            // var segmentButton = new sap.m.SegmentedButton({
            // 	id: "idSegButton",
            // 	width: "60%",
            // 	selectedKey: "orden",
            // 	selectionChange: function (evt) {
            // 		var key = sap.ui.getCore().byId("idSegButton").getSelectedKey();
            // 		if (key.toString() === "orden") {
            // 			sap.ui.getCore().byId("idOrdenToolbar").setVisible(true);
            // 			sap.ui.getCore().byId("idCentroCostoToolbar").setVisible(false);
            // 			sap.m.MessageToast.show("Campo Orden visible.");

            // 		} else {
            // 			sap.ui.getCore().byId("idOrdenToolbar").setVisible(false);
            // 			sap.ui.getCore().byId("idCentroCostoToolbar").setVisible(true);
            // 			sap.m.MessageToast.show("Campo Centro de costo visible.");
            // 		}
            // 	}.bind(this)
            // });
            // var itemButton = new sap.m.SegmentedButtonItem({
            // 	key: "orden",
            // 	icon: "sap-icon://course-book",
            // 	text: "Orden"
            // });
            // segmentButton.addItem(itemButton);
            // itemButton = new sap.m.SegmentedButtonItem({
            // 	key: "centro",
            // 	icon: "sap-icon://lead",
            // 	text: "Centro de costo"
            // });
            // segmentButton.addItem(itemButton);

            var dialogBandeja = new sap.m.Dialog({
                draggable: true,
                resizable: true,
                icon: "sap-icon://edit",
                title: "Editar solicitud " + objeto.NRO_SOL,
                contentWidth: "700px",
                content: [
                    new sap.ui.layout.VerticalLayout({
                        width: "100%",
                        content: [
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Nro. solicitud :",
                                        width: "40%"
                                    }),
                                    new sap.m.Label({
                                        id: "idnroSolicitud",
                                        text: objeto.NRO_SOL,
                                        width: "60%",
                                        design: "Bold"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Tipo de solicitud :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idTipoSolicitud",
                                        editable: false,
                                        valueStateText: "Se requiere seleccionar el tipo de solicitud.",
                                        placeholder: "Seleccione tipo de solicitud ...", // string
                                        items: {
                                            path: "/tipoSolicitud",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        selectionChange: function (evt) {
                                            var valor = evt.getSource().getSelectedItem().getKey().toString();
                                            if (valor === "VJE") {
                                                sap.ui.getCore().byId("idDestinoToolbar").setVisible(true);
                                                sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(true);

                                                sap.m.MessageToast.show(
                                                    "Se mostraron los campos el destino y tipo de viaje.");
                                            } else {
                                                sap.ui.getCore().byId("idDestinoToolbar").setVisible(false);
                                                sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(false);
                                                sap.m.MessageToast.show(
                                                    "Se ocultaron los campos el destino y tipo de viaje");
                                            }
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Fecha de solicitud :",
                                        width: "40%"
                                    }),
                                    new sap.m.DatePicker("idFecSolicitud", {
                                        valueStateText: "El campo fecha de solicitud no debe estar vacío.",
                                        valueFormat: "yyyyMMdd",
                                        displayFormat: "dd/MM/yyyy",
                                        dateValue: this.onFormatoFechaDialog(objeto.FEC_SOL),
                                        required: true,
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Solicitante :",
                                        width: "40%"
                                    }), new sap.m.Label({
                                        id: "idSolicitante",
                                        text: objeto.USR_SOL,
                                        width: "60%",
                                        design: "Bold"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [new sap.m.Label({
                                    text: "Texto Cabecera :",
                                    width: "40%"
                                }), new sap.m.Input({
                                    maxLength: 50,
                                    id: "idTexCab",
                                    value: objeto.MOT_SOL,
                                    valueStateText: "El campo texto cabecera no debe estar vacío.",
                                    placeholder: "Ingrese texto cabecera (50)...",
                                    width: "60%"
                                })]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Área :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idArea",
                                        valueStateText: "Se requiere seleccionar un área.",
                                        placeholder: "Seleccione área ...", // string
                                        items: {
                                            path: "/areaSolicitud",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idCentroCostoToolbar",
                                visible: false,
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Centro de costo :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idCentroCosto",
                                        valueStateText: "Se requiere seleccionar un centro de costo.",
                                        placeholder: "Seleccione centro de costo ...", // string
                                        items: {
                                            path: "/centroCostoSolicitud",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idTipoViajeToolbar",
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Tipo de viaje :",
                                        width: "40%",
                                        labelFor: "idTipoViaje"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idTipoViaje",
                                        required: true,
                                        valueStateText: "Se requiere seleccionar un tipo de viaje.",
                                        placeholder: "Seleccione tipo de viaje ...", // string
                                        items: {
                                            path: "/tipoViaje",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),

                            new sap.m.Toolbar({
                                id: "idCajaChicaToolbar",
                                visible: false,
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Caja chica :",
                                        width: "40%",
                                        labelFor: "idCajaChica"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idCajaChica",
                                        required: true,
                                        valueStateText: "Se requiere seleccionar una caja chica.",
                                        placeholder: "Seleccione caja chica ...", // string
                                        items: {
                                            path: "/cajaChica",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {des}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idDestinoToolbar",
                                width: "100%",
                                content: [new sap.m.Label({
                                    text: "Destino viaje :",
                                    width: "40%",
                                    labelFor: "idDestViaje"
                                }), new sap.m.Input({
                                    maxLength: 25,
                                    required: true,
                                    id: "idDestViaje",
                                    value: objeto.VI_DEST,
                                    valueStateText: "El campo destino de viaje no debe estar vacío.",
                                    placeholder: "Ingrese el destino del viaje (25)...",
                                    width: "60%"
                                })]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Fecha inicio :",
                                        width: "40%"
                                    }),
                                    new sap.m.DatePicker("idFecInicio", {
                                        valueStateText: "El campo fecha inicio no debe estar vacío.",
                                        valueFormat: "yyyyMMdd",
                                        displayFormat: "dd/MM/yyyy",
                                        dateValue: this.onFormatoFechaDialog(objeto.VI_FEC_DE),
                                        required: true,
                                        width: "60%"
                                    })
                                ]
                            }), new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Fecha fin :",
                                        width: "40%"
                                    }),
                                    new sap.m.DatePicker("idFecFin", {
                                        valueStateText: "El campo fecha fin no debe estar vacío.",
                                        valueFormat: "yyyyMMdd",
                                        displayFormat: "dd/MM/yyyy",
                                        dateValue: this.onFormatoFechaDialog(objeto.VI_FEC_HA),
                                        required: true,
                                        width: "60%"
                                    })
                                ]
                            })
                        ]
                    })
                ],
                type: "Message",
                state: "Error",
                beginButton: new sap.m.Button({
                    text: "Guardar",
                    type: "Emphasized",
                    icon: "sap-icon://save",
                    press: function () {
                        dialogBandeja.setBusy(true);
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idTexCab"),
                            sap.ui.getCore().byId("idFecSolicitud"),
                            sap.ui.getCore().byId("idFecInicio"),
                            sap.ui.getCore().byId("idFecFin")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idTipoSolicitud"),
                            sap.ui.getCore().byId("idArea"),
                            sap.ui.getCore().byId("idCentroCosto")
                        ];

                        try {
                            var valor = evt.getSource().getSelectedItem().getKey().toString();
                            if (valor === "VJE") {
                                selects.push(sap.ui.getCore().byId("idTipoViaje"));
                                inputs.push(sap.ui.getCore().byId("idDestViaje"));
                            } else if (valor === "CCH") {
                                selects.push(sap.ui.getCore().byId("idCajaChica"));
                            }
                        } catch (err) {

                        }

                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                select.setValueState("Error");
                                canContinue = false;
                            } else {
                                select.setValueState("None");
                            }
                        });
                        if (canContinue) {

                            var llave = {};
                            llave.FEC_SOL = sap.ui.getCore().byId("idFecSolicitud").getValue();
                            llave.MOT_SOL = sap.ui.getCore().byId("idTexCab").getValue();
                            llave.USR_SOL = sap.ui.getCore().byId("idSolicitante").getText();
                            llave.VI_FEC_DE = sap.ui.getCore().byId("idFecInicio").getValue();
                            llave.VI_FEC_HA = sap.ui.getCore().byId("idFecFin").getValue();
                            llave.WERKS = sap.ui.getCore().byId("idArea").getSelectedItem().getKey().toString();
                            var tipoSol = sap.ui.getCore().byId("idTipoSolicitud").getSelectedItem().getKey().toString();
                            if (tipoSol === "VJE") {
                                llave.VI_DEST = sap.ui.getCore().byId("idDestViaje").getValue();
                                llave.VI_COD = sap.ui.getCore().byId("idTipoViaje").getSelectedItem().getKey().toString();
                            } else if (tipoSol === "CCH") {
                                llave.COD_CCH = sap.ui.getCore().byId("idCajaChica").getSelectedItem().getKey().toString();
                            }
                            llave.CECO_SOL = sap.ui.getCore().byId("idCentroCosto").getSelectedItem().getKey().toString();
                            var url = "/odataent/odata2.svc";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);
                            var oHeaders = { 'X-CSRF-Token': this.token }
                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL + "(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", {
                                type: 'PATCH',
                                data: oVectorJSON,		
                                headers: oHeaders,						
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    sap.m.MessageToast.show("Se actualizó correctamente la solicitud " + objeto.NRO_SOL + " en la bandeja .");
                                    dialogBandeja.close();
                                    dialogBandeja.setBusy(false);
                                    this.onObtenerBandejaSolicitud();
                                }.bind(this),
                                error: function (oError) {
                                    this.obtenerErrorOdata(oError, "Erro oData TBL_SOLICITUD_ERE", "No se pudo actualizar la solicitud " + objeto.NRO_SOL +
                                        " en la tabla TBL_SOLICITUD_ERE.");
                                    dialogBandeja.setBusy(false);
                                }.bind(this)

                            });

                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere seleccionar todos los campos."

                                }),
                                beginButton: new sap.m.Button({
                                    text: "Aceptar",
                                    type: "Emphasized",
                                    press: function () {
                                        dialog.close();
                                        dialog.destroy();

                                    }
                                }),
                                afterClose: function () {
                                    dialog.destroy();
                                }
                            });

                            dialog.open();
                            dialogBandeja.setBusy(false);
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: "Cerrar",
                    type: "Emphasized",
                    icon: "sap-icon://decline",
                    press: function () {
                        dialogBandeja.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialogBandeja.destroy();
                },
                afterOpen: function () {

                    var selects = [
                        sap.ui.getCore().byId("idTipoSolicitud"),
                        sap.ui.getCore().byId("idCentroCosto"),
                        sap.ui.getCore().byId("idArea"),
                        sap.ui.getCore().byId("idTipoViaje"),
                        sap.ui.getCore().byId("idCajaChica")
                    ];
                    var firstItem;
                    jQuery.each(selects, function (i, select) {
                        select.getBinding("items").refresh(true);
                        firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);
                    });
                    if (objeto.VI_COD !== "") {
                        sap.ui.getCore().byId("idTipoViaje").setSelectedKey(objeto.VI_COD);
                    }
                    sap.ui.getCore().byId("idTipoSolicitud").setSelectedKey(objeto.TIP_SOL);
                    var valor = sap.ui.getCore().byId("idTipoSolicitud").getSelectedItem().getKey().toString();
                    if (valor === "VJE") {
                        sap.ui.getCore().byId("idDestinoToolbar").setVisible(true);
                        sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(true);
                    } else if (valor === "CCH") {
                        sap.ui.getCore().byId("idCajaChicaToolbar").setVisible(true);
                        sap.ui.getCore().byId("idCajaChica").setSelectedKey(objeto.COD_CCH);
                        sap.ui.getCore().byId("idDestinoToolbar").setVisible(false);
                        sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(false);
                    } else {
                        sap.ui.getCore().byId("idDestinoToolbar").setVisible(false);
                        sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(false);
                    }
                    sap.ui.getCore().byId("idArea").setSelectedKey(objeto.WERKS);
                    sap.ui.getCore().byId("idCentroCostoToolbar").setVisible(true);
                    sap.ui.getCore().byId("idCentroCosto").setSelectedKey(objeto.CECO_SOL);
                }.bind(this),
                verticalScrolling: true
            }).addStyleClass("sapUiSizeCompact");
            dialogBandeja.open();
        },
        onVisualizarSolicitud: function (evt) {
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();
            //var objeto = evt.getSource().getBindingContext("myParam").getObject();
            var objeto = items[0].getBindingContext("myParam").getObject();
            var path = items[0].getBindingContext("myParam").getPath();
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);
            var dialogBandeja = new sap.m.Dialog({
                draggable: true,
                resizable: true,
                icon: "sap-icon://edit",
                title: "Editar solicitud " + objeto.NRO_SOL,
                contentWidth: "700px",
                content: [
                    new sap.ui.layout.VerticalLayout({
                        width: "100%",
                        content: [
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Nro. solicitud :",
                                        width: "40%"
                                    }),
                                    new sap.m.Label({
                                        id: "idnroSolicitud",
                                        text: objeto.NRO_SOL,
                                        width: "60%",
                                        design: "Bold"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Tipo de solicitud :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idTipoSolicitud",
                                        editable: false,
                                        valueStateText: "Se requiere seleccionar el tipo de solicitud.",
                                        placeholder: "Seleccione tipo de solicitud ...", // string
                                        items: {
                                            path: "/tipoSolicitud",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        selectionChange: function (evt) {
                                            var valor = evt.getSource().getSelectedItem().getKey().toString();
                                            if (valor === "VJE") {
                                                sap.ui.getCore().byId("idDestinoToolbar").setVisible(true);
                                                sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(true);

                                                sap.m.MessageToast.show(
                                                    "Se mostraron los campos el destino y tipo de viaje.");
                                            } else {
                                                sap.ui.getCore().byId("idDestinoToolbar").setVisible(false);
                                                sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(false);
                                                sap.m.MessageToast.show(
                                                    "Se ocultaron los campos el destino y tipo de viaje");
                                            }
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Fecha de solicitud :",
                                        width: "40%"
                                    }),
                                    new sap.m.DatePicker("idFecSolicitud", {
                                        editable: false,
                                        valueStateText: "El campo fecha de solicitud no debe estar vacío.",
                                        valueFormat: "yyyyMMdd",
                                        displayFormat: "dd/MM/yyyy",
                                        dateValue: this.onFormatoFechaDialog(objeto.FEC_SOL),
                                        required: true,
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Solicitante :",
                                        width: "40%"
                                    }), new sap.m.Label({
                                        id: "idSolicitante",
                                        text: objeto.USR_SOL,
                                        width: "60%",
                                        design: "Bold"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [new sap.m.Label({
                                    text: "Texto Cabecera :",
                                    width: "40%"
                                }), new sap.m.Input({
                                    editable: false,
                                    maxLength: 50,
                                    id: "idTexCab",
                                    value: objeto.MOT_SOL,
                                    valueStateText: "El campo texto cabecera no debe estar vacío.",
                                    placeholder: "Ingrese texto cabecera (50)...",
                                    width: "60%"
                                })]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Área :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        editable: false,
                                        id: "idArea",
                                        valueStateText: "Se requiere seleccionar un área.",
                                        placeholder: "Seleccione área ...", // string
                                        items: {
                                            path: "/areaSolicitud",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idCentroCostoToolbar",
                                visible: false,
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Centro de costo :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        editable: false,
                                        id: "idCentroCosto",
                                        valueStateText: "Se requiere seleccionar un centro de costo.",
                                        placeholder: "Seleccione centro de costo ...", // string
                                        items: {
                                            path: "/centroCostoSolicitud",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idTipoViajeToolbar",
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Tipo de viaje :",
                                        width: "40%",
                                        labelFor: "idTipoViaje"
                                    }),
                                    new sap.m.ComboBox({
                                        editable: false,
                                        id: "idTipoViaje",
                                        required: true,
                                        valueStateText: "Se requiere seleccionar un tipo de viaje.",
                                        placeholder: "Seleccione tipo de viaje ...", // string
                                        items: {
                                            path: "/tipoViaje",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),

                            new sap.m.Toolbar({
                                id: "idCajaChicaToolbar",
                                visible: false,
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Caja chica :",
                                        width: "40%",
                                        labelFor: "idCajaChica"
                                    }),
                                    new sap.m.ComboBox({
                                        editable: false,
                                        id: "idCajaChica",
                                        required: true,
                                        valueStateText: "Se requiere seleccionar una caja chica.",
                                        placeholder: "Seleccione caja chica ...", // string
                                        items: {
                                            path: "/cajaChica",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {des}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idDestinoToolbar",
                                width: "100%",
                                content: [new sap.m.Label({
                                    text: "Destino viaje :",
                                    width: "40%",
                                    labelFor: "idDestViaje"
                                }), new sap.m.Input({
                                    editable: false,
                                    maxLength: 25,
                                    required: true,
                                    id: "idDestViaje",
                                    value: objeto.VI_DEST,
                                    valueStateText: "El campo destino de viaje no debe estar vacío.",
                                    placeholder: "Ingrese el destino del viaje (25)...",
                                    width: "60%"
                                })]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Fecha inicio :",
                                        width: "40%"
                                    }),
                                    new sap.m.DatePicker("idFecInicio", {
                                        editable: false,
                                        valueStateText: "El campo fecha inicio no debe estar vacío.",
                                        valueFormat: "yyyyMMdd",
                                        displayFormat: "dd/MM/yyyy",
                                        dateValue: this.onFormatoFechaDialog(objeto.VI_FEC_DE),
                                        required: true,
                                        width: "60%"
                                    })
                                ]
                            }), new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Fecha fin :",
                                        width: "40%"
                                    }),
                                    new sap.m.DatePicker("idFecFin", {
                                        editable: false,
                                        valueStateText: "El campo fecha fin no debe estar vacío.",
                                        valueFormat: "yyyyMMdd",
                                        displayFormat: "dd/MM/yyyy",
                                        dateValue: this.onFormatoFechaDialog(objeto.VI_FEC_HA),
                                        required: true,
                                        width: "60%"
                                    })
                                ]
                            })
                        ]
                    })
                ],
                type: "Message",
                state: "Error",
                beginButton: new sap.m.Button({
                    text: "Guardar",
                    visible: false,
                    type: "Emphasized",
                    icon: "sap-icon://save",
                    press: function () {
                        dialogBandeja.setBusy(true);
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idTexCab"),
                            sap.ui.getCore().byId("idFecSolicitud"),
                            sap.ui.getCore().byId("idFecInicio"),
                            sap.ui.getCore().byId("idFecFin")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idTipoSolicitud"),
                            sap.ui.getCore().byId("idArea"),
                            sap.ui.getCore().byId("idCentroCosto")
                        ];

                        try {
                            var valor = evt.getSource().getSelectedItem().getKey().toString();
                            if (valor === "VJE") {
                                selects.push(sap.ui.getCore().byId("idTipoViaje"));
                                inputs.push(sap.ui.getCore().byId("idDestViaje"));
                            } else if (valor === "CCH") {
                                selects.push(sap.ui.getCore().byId("idCajaChica"));
                            }
                        } catch (err) {

                        }

                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                select.setValueState("Error");
                                canContinue = false;
                            } else {
                                select.setValueState("None");
                            }
                        });
                        if (canContinue) {

                            var llave = {};
                            llave.FEC_SOL = sap.ui.getCore().byId("idFecSolicitud").getValue();
                            llave.MOT_SOL = sap.ui.getCore().byId("idTexCab").getValue();
                            llave.USR_SOL = sap.ui.getCore().byId("idSolicitante").getText();
                            llave.VI_FEC_DE = sap.ui.getCore().byId("idFecInicio").getValue();
                            llave.VI_FEC_HA = sap.ui.getCore().byId("idFecFin").getValue();
                            llave.WERKS = sap.ui.getCore().byId("idArea").getSelectedItem().getKey().toString();
                            var tipoSol = sap.ui.getCore().byId("idTipoSolicitud").getSelectedItem().getKey().toString();
                            if (tipoSol === "VJE") {
                                llave.VI_DEST = sap.ui.getCore().byId("idDestViaje").getValue();
                                llave.VI_COD = sap.ui.getCore().byId("idTipoViaje").getSelectedItem().getKey().toString();
                            } else if (tipoSol === "CCH") {
                                llave.COD_CCH = sap.ui.getCore().byId("idCajaChica").getSelectedItem().getKey().toString();
                            }
                            llave.CECO_SOL = sap.ui.getCore().byId("idCentroCosto").getSelectedItem().getKey().toString();
                            var url = "/odataent/odata2.svc";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);
                            var oHeaders = { 'X-CSRF-Token': this.token }
                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL + "(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", {
                                type: 'PATCH',
                                data: oVectorJSON,		
                                headers: oHeaders,						
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    sap.m.MessageToast.show("Se actualizó correctamente la solicitud " + objeto.NRO_SOL + " en la bandeja .");
                                    dialogBandeja.close();
                                    dialogBandeja.setBusy(false);
                                    this.onObtenerBandejaSolicitud();
                                }.bind(this),
                                error: function (oError) {
                                    this.obtenerErrorOdata(oError, "Erro oData TBL_SOLICITUD_ERE", "No se pudo actualizar la solicitud " + objeto.NRO_SOL +
                                        " en la tabla TBL_SOLICITUD_ERE.");
                                    dialogBandeja.setBusy(false);
                                }.bind(this)

                            });

                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere seleccionar todos los campos."

                                }),
                                beginButton: new sap.m.Button({
                                    text: "Aceptar",
                                    type: "Emphasized",
                                    press: function () {
                                        dialog.close();
                                        dialog.destroy();

                                    }
                                }),
                                afterClose: function () {
                                    dialog.destroy();
                                }
                            });

                            dialog.open();
                            dialogBandeja.setBusy(false);
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: "Cerrar",
                    type: "Emphasized",
                    icon: "sap-icon://decline",
                    press: function () {
                        dialogBandeja.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialogBandeja.destroy();
                },
                afterOpen: function () {

                    var selects = [
                        sap.ui.getCore().byId("idTipoSolicitud"),
                        sap.ui.getCore().byId("idCentroCosto"),
                        sap.ui.getCore().byId("idArea"),
                        sap.ui.getCore().byId("idTipoViaje"),
                        sap.ui.getCore().byId("idCajaChica")
                    ];
                    var firstItem;
                    jQuery.each(selects, function (i, select) {
                        select.getBinding("items").refresh(true);
                        firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);
                    });
                    if (objeto.VI_COD !== "") {
                        sap.ui.getCore().byId("idTipoViaje").setSelectedKey(objeto.VI_COD);
                    }
                    sap.ui.getCore().byId("idTipoSolicitud").setSelectedKey(objeto.TIP_SOL);
                    var valor = sap.ui.getCore().byId("idTipoSolicitud").getSelectedItem().getKey().toString();
                    if (valor === "VJE") {
                        sap.ui.getCore().byId("idDestinoToolbar").setVisible(true);
                        sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(true);
                    } else if (valor === "CCH") {
                        sap.ui.getCore().byId("idCajaChicaToolbar").setVisible(true);
                        sap.ui.getCore().byId("idCajaChica").setSelectedKey(objeto.COD_CCH);
                        sap.ui.getCore().byId("idDestinoToolbar").setVisible(false);
                        sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(false);
                    } else {
                        sap.ui.getCore().byId("idDestinoToolbar").setVisible(false);
                        sap.ui.getCore().byId("idTipoViajeToolbar").setVisible(false);
                    }
                    sap.ui.getCore().byId("idArea").setSelectedKey(objeto.WERKS);
                    sap.ui.getCore().byId("idCentroCostoToolbar").setVisible(true);
                    sap.ui.getCore().byId("idCentroCosto").setSelectedKey(objeto.CECO_SOL);
                }.bind(this),
                verticalScrolling: true
            }).addStyleClass("sapUiSizeCompact");
            dialogBandeja.open();
        },
        onVerificarAccion: function (accion) {
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();

            if (items.length !== 0) {

                if (accion === "eliminar") {
                    if (items.length === 1) {
                        var estado = items[0].getBindingContext("myParam").getObject().EST_SOL;

                        if (estado === "C") {
                            this.eliminarSolicitud();
                        } else {
                            sap.m.MessageToast.show("La solicitud tiene un anticipo generado. No se puede eliminar.");
                        }
                    } else {
                        sap.m.MessageToast.show("Se requiere seleccionar solo una solicitud.");
                    }
                } else if (accion === "editar") {
                    if (items.length === 1) {
                        var estado = items[0].getBindingContext("myParam").getObject().EST_SOL;
                        var tipo = items[0].getBindingContext("myParam").getObject().TIP_SOL;
                        if (estado === "C") {
                            this.onEditarSolicitud();
                        } else {
                            sap.m.MessageToast.show("La solicitud tiene un anticipo generado. No se puede editar.");
                        }
                    } else {
                        sap.m.MessageToast.show("Se requiere seleccionar solo una solicitud.");
                    }
                } else if (accion === "detalle") {
                    if (items.length === 1) {
                        this.pressSolicitudDetalle(accion);
                    } else {
                        sap.m.MessageToast.show("Se requiere seleccionar solo una solicitud.");
                    }
                } else if (accion === "crear") {
                    if (items.length === 1) {
                        var estado = items[0].getBindingContext("myParam").getObject().EST_SOL;
                        var tipo = items[0].getBindingContext("myParam").getObject().TIP_SOL;
                        if (estado === "C" || tipo === "CCH") {
                            this.pressSolicitudDetalle(accion);
                        } else {
                            sap.m.MessageToast.show("La solicitud tiene un anticipo generado. No se puede crear otro.");
                        }
                    } else {
                        sap.m.MessageToast.show("Se requiere seleccionar solo una solicitud.");
                    }
                }
            } else {
                sap.m.MessageToast.show("Se requiere seleccionar una solicitud.");
            }
        },
        eliminarSolicitud: function (evt) {
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();
            //var objeto = evt.getSource().getBindingContext("myParam").getObject();
            var objeto = items[0].getBindingContext("myParam").getObject();
            var dialogMensaje = new sap.m.Dialog({
                draggable: true,
                resizable: true,
                contentWidth: "400px",
                icon: "sap-icon://delete",
                title: "Eliminar Solicitud " + objeto.NRO_SOL,
                content: [
                    new sap.m.Label({
                        text: "¿Seguro que desea realizar la eliminación de la solicitud?",
                        width: "100%"
                    }),
                ],
                state: "Warning",
                type: "Message",
                beginButton: new sap.m.Button({
                    press: function () {
                        this.getView().setBusy(true);
                        var url = "/odataent/odata2.svc";
                        var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                        var NRO_SOL = objeto.NRO_SOL.toString();
                        var TIP_SOL = objeto.TIP_SOL.toString();
                        /*oModel.remove("/T_RG_SOL_PRDs(NRO_SOL='" + NRO_SOL + "',TIP_SOL='" + TIP_SOL + "')", {*/
                        var oHeaders = { 'X-CSRF-Token': this.token }
                        $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL + "(NRO_SOL='" + NRO_SOL + "',TIP_SOL='" + TIP_SOL + "')", {
                            type: 'DELETE',						
                            headers: oHeaders,
                            contentType: "application/json",
                            dataType: "json",
                            success: function (data) {
                                sap.m.MessageToast.show("Se eliminó correctamente la solicitud " + objeto.NRO_SOL + " en la bandeja .");
                                this.onObtenerBandejaSolicitud();
                                this.getView().setBusy(false);
                            }.bind(this),
                            error: function (oError) {
                                this.getView().setBusy(false);
                                this.obtenerErrorOdata(oError, "Erro oData T_RG_SOLs", "No se pudo eliminar la solicitud " + objeto.NRO_SOL +
                                    " en la tabla T_RG_SOLs.");
                            }.bind(this)

                        });

                        dialogMensaje.close();

                    }.bind(this),
                    type: "Emphasized",
                    text: "Sí"
                }),
                endButton: new sap.m.Button({
                    press: function () {
                        dialogMensaje.close();
                    }.bind(this),
                    type: "Emphasized",
                    text: "No"
                }),
                afterClose: function () {
                    dialogMensaje.destroy();
                },

                verticalScrolling: false
            });
            dialogMensaje.open();

        },
        onAfterRendering: function (oEvent) {

            var oModel = this.getView().getModel("myParam");
            console.log("OK1");

            this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
            this.varTableT_SERVICIO_RUC = oModel.getProperty("/listTablasOData/clistTablasODataT_SERVICIO_RUC");
            this.varTableT_USUARIO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO");
            this.varTableT_CENTRO_COSTO = oModel.getProperty("/listTablasOData/clistTablasODataT_CENTRO_COSTO");
            this.varTableT_AREA = oModel.getProperty("/listTablasOData/clistTablasODataT_AREA");
            this.varTableT_CAJA_CHICA = oModel.getProperty("/listTablasOData/clistTablasODataT_CAJA_CHICA");
            this.varTableT_COMPROBANTE = oModel.getProperty("/listTablasOData/clistTablasODataT_COMPROBANTE");
            this.varTableT_CONCEPTO_PAGO = oModel.getProperty("/listTablasOData/clistTablasODataT_CONCEPTO_PAGO");
            this.varTableT_RG_SAR = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_SAR");
            this.varTableT_RG_LIQ_CAB = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_LIQ_CAB");
            this.varTableT_RG_SOL = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_SOL");
            this.varTableT_RG_LIQ = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_LIQ");
            this.varTableT_RG_LIQ_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_LIQ_DET");
            this.varTableT_RG_MAXIMO = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_MAXIMO");
            this.varTableT_PROV = oModel.getProperty("/listTablasOData/clistTablasODataT_PROV");	

            this.token = oModel.getProperty("/varUsuarioPrincipalTokken");

            var select = this.getView().byId("idTipoDoc");
            select.getBinding("items").refresh(true);
            select.setSelectedKey("T");
            var list = this.byId("idTablaSolicitud");
            var binding = list.getBinding("items");
            binding.filter([]);
            this.onValidarEntregas();
            this.onObtenerBandejaSolicitud();
        },

        metHabilitacionUsuRen: function () {

            var oModel = this.getView().getModel("myParam");
            var oUsuario = oModel.getProperty("/oGlobalUsuRen");
            var oPermiso = oModel.getProperty("/oGlobalPermisoUsuRen");

            if (oPermiso === "X") {
                console.log("OK1");
                this.getView().byId("idBotonDetalle").setEnabled(true);
                this.getView().byId("idBotonCrearAnt").setEnabled(true);
                this.getView().byId("idBotonEditar").setEnabled(true);
                this.getView().byId("idBotonEliminar").setEnabled(true);
                this.getView().byId("idBotonNuevo").setEnabled(true);
                this.getView().byId("idExcel").setEnabled(true);
            } else {
                console.log("OK2");
                this.getView().byId("idBotonDetalle").setEnabled(false);
                this.getView().byId("idBotonCrearAnt").setEnabled(false);
                this.getView().byId("idBotonEditar").setEnabled(false);
                this.getView().byId("idBotonEliminar").setEnabled(false);
                this.getView().byId("idBotonNuevo").setEnabled(false);
                this.getView().byId("idExcel").setEnabled(false);

                var dialog = new sap.m.Dialog({
                    title: "Error en el anticipo",
                    type: "Message",
                    state: "Error",
                    content: new sap.m.Text({
                        text: "No se puede realizar ninguna acción ya que el usuario rendidor " + oUsuario + " está bloqueado."
                    }),
                    beginButton: new sap.m.Button({
                        text: "Aceptar",
                        type: "Emphasized",
                        press: function () {
                            dialog.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });
                dialog.open();
            }
        },

        _onRouteMatched: function () {
            var oModel = this.getView().getModel("myParam");
            console.log("OK2");

            this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
            this.varTableT_SERVICIO_RUC = oModel.getProperty("/listTablasOData/clistTablasODataT_SERVICIO_RUC");
            this.varTableT_USUARIO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO");
            this.varTableT_CENTRO_COSTO = oModel.getProperty("/listTablasOData/clistTablasODataT_CENTRO_COSTO");
            this.varTableT_AREA = oModel.getProperty("/listTablasOData/clistTablasODataT_AREA");
            this.varTableT_CAJA_CHICA = oModel.getProperty("/listTablasOData/clistTablasODataT_CAJA_CHICA");
            this.varTableT_COMPROBANTE = oModel.getProperty("/listTablasOData/clistTablasODataT_COMPROBANTE");
            this.varTableT_CONCEPTO_PAGO = oModel.getProperty("/listTablasOData/clistTablasODataT_CONCEPTO_PAGO");
            this.varTableT_RG_SAR = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_SAR");
            this.varTableT_RG_LIQ_CAB = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_LIQ_CAB");
            this.varTableT_RG_SOL = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_SOL");
            this.varTableT_RG_LIQ = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_LIQ");
            this.varTableT_RG_LIQ_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_LIQ_DET");
            this.varTableT_RG_MAXIMO = oModel.getProperty("/listTablasOData/clistTablasODataT_RG_MAXIMO");
            this.varTableT_PROV = oModel.getProperty("/listTablasOData/clistTablasODataT_PROV");	

            this.token = oModel.getProperty("/varUsuarioPrincipalTokken");

            this.metHabilitacionUsuRen();

            var select = this.getView().byId("idTipoDoc");
            select.getBinding("items").refresh(true);
            select.setSelectedKey("T");
            var list = this.byId("idTablaSolicitud");
            var binding = list.getBinding("items");
            binding.filter([]);
            this.onValidarEntregas();
            this.onObtenerBandejaSolicitud();
        },
        onSelectEstado: function (oEvt) {
            var aFilters = [];
            var aFiltersG = [];
            var realizarFiltro = true;
            var item = oEvt.getSource().getSelectedItem();
            var sQuery = this.getView().byId("idFiltroBusq").getValue();
            if (sQuery && sQuery.length > 0) {
                aFilters = [];
                var filter = new sap.ui.model.Filter("USR_SOL", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("MOT_SOL", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                aFiltersG.push(new sap.ui.model.Filter(aFilters, false));
                realizarFiltro = false;
            }

            aFilters = [];
            var list = this.byId("idTablaSolicitud");
            var binding = list.getBinding("items");
            if (item !== null && item !== undefined && item !== "") {
                item = item.getKey();
                if (item !== "T") {
                    var filter = new sap.ui.model.Filter("EST_SOL", sap.ui.model.FilterOperator.EQ, item);
                    aFilters.push(filter);
                    aFiltersG.push(new sap.ui.model.Filter(aFilters, true));
                    realizarFiltro = false;
                }
            }
            if (!realizarFiltro) {
                binding.filter(new sap.ui.model.Filter(aFiltersG, true));
            } else {
                binding.filter([]);
            }
        },
        pressSolicitudDetalle: function (destino) {
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();
            var objeto = items[0].getBindingContext("myParam").getObject();
            var llave = objeto;
            this.getView().getModel("myParam").setProperty("/solicitudSeleccionada", llave);
            if (destino === "detalle") {
                this.getView().getModel("myParam").setProperty("/direccionDetalle", "BANDEJA");
                this.getRouter().navTo("Vista_Detalle_Solicitud");
            } else {
                this.getRouter().navTo("Vista_Crear_Anticipo");
            }
        },
        tipoSolicitudFormato1: function (tipo) {
            if (tipo !== null && tipo !== undefined && tipo !== "") {
                if (tipo === "VJE") {
                    return "Information";
                } else if (tipo === "ERE") {
                    return "Warning";
                } else if (tipo === "CCH") {
                    return "Success";
                } else {
                    return "Error";
                }
            } else {
                return "None";
            }
        },
        tipoSolicitudFormato2: function (tipo) {
            if (tipo !== null && tipo !== undefined && tipo !== "") {
                if (tipo === "VJE") {
                    return "Viático";
                } else if (tipo === "ERE") {
                    return "Entrega a rendir";
                } else if (tipo === "CCH") {
                    return "Caja chica";
                } else {
                    return "Reembolso";
                }
            } else {
                return "-Sin dato-";
            }
        },
        fecSolicitudFormato: function (fecha) {
            if (fecha !== null && fecha !== undefined && fecha !== "") {
                var ano = fecha.substring(0, 4);
                var mes = fecha.substring(4, 6);
                var dia = fecha.substring(6, 8);
                return dia + "/" + mes + "/" + ano;
            } else {
                return "-Sin fecha-";
            }
        },
        tipoSolicitudEstado: function (estado) {
            if (estado !== null && estado !== undefined && estado !== "") {
                if (estado === "C") {
                    return "Success";
                } else if (estado === "A") {
                    return "Warning";
                } else if (estado === "G") {
                    return "Information";
                } else if (estado === "V") {
                    return "Warning";
                } else if (estado === "X") {
                    return "Information";
                } else if (estado === "L") {
                    return "Success";
                } else if (estado === "B") {
                    return "Error";
                } else if (estado === "P") {
                    return "Success";
                } else if (estado === "R") {
                    return "Error";
                } else {
                    return "None";
                }
            } else {
                return "None";
            }
        },
        tipoSolicitudEstado2: function (estado) {
            if (estado !== null && estado !== undefined && estado !== "") {
                if (estado === "C") {
                    return "Creado";
                } else if (estado === "A") {
                    return "Con Anticipo";
                } else if (estado === "G") {
                    return "Con Liquidación";
                } else if (estado === "X") {
                    return "Liquidado";
                } else if (estado === "V") {
                    return "Guardado para verificar";
                } else if (estado === "L") {
                    return "Liberado";
                } else if (estado === "B") {
                    return "Borrado";
                } else if (estado === "P") {
                    return "Lib. Prelim.";
                } else if (estado === "R") {
                    return "Rechazado";
                } else {
                    return "Sin estado";
                }
            } else {
                return "Sin estado";
            }
        },
        onObtenerBandejaSolicitud: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            var usuarioSelect = oModelMyParam.getProperty("/usuarioSelect");
            var filters = [];
            var filter;

            filter = new sap.ui.model.Filter("USR_SOL", sap.ui.model.FilterOperator.EQ, usuarioSelect);
            filters.push(filter);
            /*oModel.read("/T_RG_SOL_PRDs", {
                filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_SOL + "?$format=json&$filter=USR_SOL eq '" + usuarioSelect + "'",
                success: function (response) {
                    oModelMyParam.setProperty("/badejaSolicitud", response.value);
                    this.getView().byId("idTablaSolicitud").getBinding("items").refresh(true);
                    this.getView().byId("idTablaSolicitud").removeSelections(true);
                    var badejaSolicitud = response.value;
                    this.onObtenerMaximo();
                }.bind(this),
                error: function (oError) {
                    this.obtenerErrorOdata(oError, "Erro oData TBL_SOLICITUD_ERE",
                        "No se pudo obtener las solicitudes de la tabla TBL_SOLICITUD_ERE.");
                    this.getView().setBusy(false);
                    this.idSolicitud = 0;
                }.bind(this)
            });
        },
        onObtenerMaximo: function () {
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_RG_MAXIMO_PRDs", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_MAXIMO + "?$format=json",
                success: function (response) {
                    if (response.value.length !== 0) {
                        var maximo = parseInt(response.value[0].NRO_SOL_MAX);
                        maximo++;
                        this.idSolicitud = maximo;
                    }
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_MAXIMO",
                        "No se pudo obtener el código autogenerado de la tabla T_RG_MAXIMO.");
                    this.getView().setBusy(false);
                    this.idSolicitud = 0;
                }.bind(this)
            });
        },
        onActualizarMaximo: function (valor) {
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var llave = {};
            llave.NRO_SOL_MAX = valor.toString();
            /*oModel.update("/T_RG_MAXIMO_PRDs('1')", llave, {*/
            var oVectorJSON = JSON.stringify(llave);
            var oHeaders = { 'X-CSRF-Token': this.token }
            $.ajax(this.varTableURL + "/" + this.varTableT_RG_MAXIMO + "(ID_UNICO='" + "1" + "')", {
                type: 'PATCH',
                data: oVectorJSON,		
                headers: oHeaders,						
                contentType: "application/json",
                dataType: "json",
                success: function (response) {
                    this.onObtenerBandejaSolicitud();
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_MAXIMO",
                        "No se pudo obtener el código autogenerado de la tabla T_RG_MAXIMO.");
                    this.getView().setBusy(false);
                    this.idSolicitud = 0;
                }.bind(this)
            });
        },
        areaFormato: function (pago) {
            var oModelMyParam = this.getView().getModel("myParam");
            var areaSolicitud = oModelMyParam.getProperty("/areaSolicitud");
            if (pago !== null && pago !== undefined && pago !== "") {
                for (var i = 0; i < areaSolicitud.length; i++) {
                    if (areaSolicitud[i].id === pago) {
                        return areaSolicitud[i].id + " - " + areaSolicitud[i].descripcion;
                    }
                }
                return "";
            } else {
                return "";
            }
        },
        obtenerErrorOdata: function (response, titulo2, mensaje2) {
            var cabecera = "";
            var cuerpo = "";
            var realizar = false;
            try {
                var responseText = response.responseText;
                var parser = new DOMParser();
                var xmlDoc = parser.parseFromString(responseText, "text/xml");
                var message = xmlDoc.getElementsByTagName("error")[0].textContent;
                cabecera = "(" + response.statusCode + ") " + response.statusText;
                cuerpo = message;
            } catch (err) {
                try {
                    var responseText = response.responseText;
                    var jsonFormat = JSON.parse(responseText);
                    cabecera = "(" + response.statusCode + ") " + response.statusText;
                    cuerpo = jsonFormat.error.message.value;
                } catch (err) {
                    cabecera = titulo2;
                    cuerpo = mensaje2;
                }
            }
            try {
                var contenido = response.responseText;
                if (contenido.includes("HTTP Status 503")) {
                    cabecera = "Session Timeout";
                    cuerpo = "Se ha cerrado la sesión debio a que se ha superado el tiempo de inactividad.";
                    realizar = true;
                } else {
                    realizar = false;
                }
            } catch (err) {
                realizar = false;
            }
            if (!realizar) {
                var dialog = new sap.m.Dialog({
                    title: cabecera,
                    type: "Message",
                    state: "Error",
                    icon: "sap-icon://message-error",
                    content: new sap.m.Text({
                        text: cuerpo
                    }),
                    beginButton: new sap.m.Button({
                        text: "Aceptar",
                        icon: "sap-icon://accept",
                        press: function () {
                            dialog.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });
                dialog.open();
            } else {
                var dialog = new sap.m.Dialog({
                    title: cabecera,
                    type: "Message",
                    state: "Error",
                    icon: "sap-icon://fob-watch",
                    content: new sap.m.Text({
                        text: cuerpo
                    }),
                    beginButton: new sap.m.Button({
                        text: "Reiniciar",
                        icon: "sap-icon://synchronize",
                        press: function () {
                            //window.location.href = 'https://entregasrendirprd-beaeaf19a.dispatcher.us1.hana.ondemand.com/?hc_reset';
                            dialog.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });
                dialog.open();
            }

        }

    });

});