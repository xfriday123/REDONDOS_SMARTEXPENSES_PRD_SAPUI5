sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/util/Export",
    "sap/ui/core/util/ExportTypeCSV",
    "sap/ui/export/Spreadsheet"
], function (Controller, Export, ExportTypeCSV, Spreadsheet) {
    "use strict";

    return Controller.extend("nsrdos.uientregasrend.controller.Vista_Bandeja_Anticipo", {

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

        onInit: function () {
            this.getRouter().getRoute("Vista_Bandeja_Anticipo").attachMatched(this._onRouteMatched, this);
            this.getView().addStyleClass("sapUiSizeCompact");
        },
        pressVolver: function () {
            this.getRouter().navTo("Vista_Menu_Principal");
        },
        pressBandSoli: function () {
            this.getRouter().navTo("Vista_Bandeja_Solicitud");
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

                llave.BELNR = objeto.BELNR;
                llave.BUKRS = objeto.BUKRS;
                llave.COM_SAR = objeto.COM_SAR;
                llave.DET_PAGO = objeto.DET_PAGO;
                llave.DOC_PAGO = objeto.DOC_PAGO;
                llave.EST_SAR = this.tipoSolicitudEstado2(objeto.EST_SAR);
                llave.FEC_LIB = this.fecSolicitudFormato(objeto.FEC_LIB);
                llave.FEC_SAR = this.fecSolicitudFormato(objeto.FEC_SAR);
                llave.GJAHR = objeto.GJAHR;
                llave.GRP_LIB = objeto.GRP_LIB;
                llave.IMP_SAR = objeto.IMP_SAR;
                llave.MON_SAR = objeto.MON_SAR;
                llave.MOTIVO = objeto.MOTIVO;
                llave.NRO_LIQ = objeto.NRO_LIQ;
                llave.NRO_SAR = objeto.NRO_SAR;
                llave.NRO_SOL = objeto.NRO_SOL;
                llave.TIP_SAR = this.tipoSolicitudFormato2(objeto.TIP_SAR);
                llave.TIP_SOL = this.tipoSolicitudFormato2(objeto.TIP_SOL);
                llave.USR_APR = objeto.USR_APR;
                llave.USR_SAR = objeto.USR_SAR;
                llave.VIA_PAGO = this.viaPagoFormato(objeto.VIA_PAGO);
                llave.WERKS = this.areaFormato(objeto.WERKS);
                vector.push(llave);
            }
            this.getView().getModel("myParam").setProperty('/tablaExcel', vector);
            this.onExport();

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
        viaPagoFormato: function (pago) {
            var oModelMyParam = this.getView().getModel("myParam");
            var tipSoli = oModelMyParam.getProperty("/tipSoli");
            if (pago !== null && pago !== undefined && pago !== "") {
                for (var i = 0; i < tipSoli.length; i++) {
                    if (tipSoli[i].id === pago) {
                        return tipSoli[i].id + " - " + tipSoli[i].descripcion;
                    }
                }
                return "";
            } else {
                return "";
            }
        },
        onExport: function () {
            var aCols, aProducts, oSettings, oSheet;

            aCols = this.createColumnConfig();
            aProducts = this.getView().getModel("myParam").getProperty('/tablaExcel');

            oSettings = {
                workbook: { columns: aCols },
                dataSource: aProducts,
                fileName: "ReporteBandejaAnticipo.xlsx"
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
                label: 'Cabecera del anticipo',
                property: 'COM_SAR',
                type: 'string'
            });
            aCols.push({
                label: 'Detalle del pago',
                property: 'DET_PAGO',
                type: 'string'
            });
            aCols.push({
                label: 'Estado del anticipo',
                property: 'EST_SAR',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha del anticipo',
                property: 'FEC_SAR',
                type: 'string'
            });
            aCols.push({
                label: 'Importe del anticipo',
                property: 'IMP_SAR',
                type: 'string'
            });
            aCols.push({
                label: 'Moneda del anticipo',
                property: 'MON_SAR',
                type: 'string'
            });
            aCols.push({
                label: 'Número de anticipo',
                property: 'NRO_SAR',
                type: 'string'
            });
            aCols.push({
                label: 'Número de solicitud',
                property: 'NRO_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Número de liquidación',
                property: 'NRO_LIQ',
                type: 'string'
            });
            aCols.push({
                label: 'Tipo de anticipo',
                property: 'TIP_SAR',
                type: 'string'
            });
            aCols.push({
                label: 'Tipo de solicitud',
                property: 'TIP_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Usuario aprobador',
                property: 'USR_APR',
                type: 'string'
            });
            aCols.push({
                label: 'Usuario anticipo',
                property: 'USR_SAR',
                type: 'string'
            });
            aCols.push({
                label: 'Vía de pago',
                property: 'VIA_PAGO',
                type: 'string'
            });
            aCols.push({
                label: 'Área',
                property: 'WERKS',
                type: 'string'
            });

            return aCols;
        },
        onSelectEstado: function (oEvt) {
            var aFilters = [];
            var aFiltersG = [];
            var realizarFiltro = true;
            var item = oEvt.getSource().getSelectedItem();
            var sQuery = this.getView().byId("idFiltroBusq").getValue();
            if (sQuery && sQuery.length > 0) {
                aFilters = [];
                var filter = new sap.ui.model.Filter("USR_SAR", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("COM_SAR", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("NRO_SAR", sap.ui.model.FilterOperator.Contains, sQuery);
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
                    var filter = new sap.ui.model.Filter("EST_SAR", sap.ui.model.FilterOperator.EQ, item);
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
        onSearchAnti: function (oEvt) {
            var aFilters = [];
            var aFiltersG = [];
            var realizarFiltro = true;
            var item = this.getView().byId("idTipoDoc").getSelectedItem();
            var sQuery = oEvt.getSource().getValue();
            var list = this.byId("idTablaSolicitud");
            var binding = list.getBinding("items");
            if (sQuery && sQuery.length > 0) {
                var filter = new sap.ui.model.Filter("USR_SAR", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("COM_SAR", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("NRO_SAR", sap.ui.model.FilterOperator.Contains, sQuery);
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
                    var filter = new sap.ui.model.Filter("EST_SAR", sap.ui.model.FilterOperator.EQ, item);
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
        onAfterRendering: function (oEvent) {

            var oModel = this.getView().getModel("myParam");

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
            this.onObtenerAnticipo();
        },

        metHabilitacionUsuRen: function () {

            var oModel = this.getView().getModel("myParam");
            var oUsuario = oModel.getProperty("/oGlobalUsuRen");
            var oPermiso = oModel.getProperty("/oGlobalPermisoUsuRen");

            if (oPermiso === "X") {
                console.log("OK1");
                this.getView().byId("idBanSolicitudes").setEnabled(true);
                this.getView().byId("idVerSolicitudes").setEnabled(true);
                this.getView().byId("idEditarAnticipo").setEnabled(true);
                this.getView().byId("idEliminarAnticipo").setEnabled(true);
                this.getView().byId("idExcel").setEnabled(true);
            } else {
                console.log("OK2");
                this.getView().byId("idBanSolicitudes").setEnabled(false);
                this.getView().byId("idVerSolicitudes").setEnabled(false);
                this.getView().byId("idEditarAnticipo").setEnabled(false);
                this.getView().byId("idEliminarAnticipo").setEnabled(false);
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
            this.onObtenerAnticipo();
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
        onEditarAnticipo: function (evt) {
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();
            if (items.length !== 0) {
                var objeto = items[0].getBindingContext("myParam").getObject();
                if (objeto.EST_SAR === "C") {
                    var model = this.getView().getModel("myParam");
                    sap.ui.getCore().setModel(model);

                    var dialogBandeja = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        icon: "sap-icon://edit",
                        title: "Editar anticipo " + objeto.NRO_SAR,
                        contentWidth: "700px",
                        content: [
                            new sap.ui.layout.VerticalLayout({
                                width: "100%",
                                content: [
                                    new sap.m.Toolbar({
                                        width: "100%",
                                        content: [
                                            new sap.m.Label({
                                                text: "Nro. Anticipo :",
                                                width: "40%"
                                            }),
                                            new sap.m.Label({
                                                id: "idnroAnticipo",
                                                text: objeto.NRO_SAR,
                                                width: "60%",
                                                design: "Bold"
                                            })
                                        ]
                                    }),
                                    new sap.m.Toolbar({
                                        width: "100%",
                                        content: [
                                            new sap.m.Label({
                                                text: "Nro. Solicitud :",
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
                                                text: "Estado Anticipo :",
                                                width: "40%"
                                            }),
                                            new sap.m.Label({
                                                text: this.tipoSolicitudEstado2(objeto.EST_SAR),
                                                width: "60%",
                                                design: "Bold"
                                            })
                                        ]
                                    }),
                                    new sap.m.Toolbar({
                                        width: "100%",
                                        content: [
                                            new sap.m.Label({
                                                text: "Usuario Anticipo :",
                                                width: "40%"
                                            }),
                                            new sap.m.Label({
                                                text: objeto.USR_SAR,
                                                width: "60%",
                                                design: "Bold"
                                            })
                                        ]
                                    }),
                                    new sap.m.Toolbar({
                                        width: "100%",
                                        content: [
                                            new sap.m.Label({
                                                text: "Descripción :",
                                                width: "40%"
                                            }),
                                            new sap.m.Input({
                                                maxLength: 100,
                                                id: "idDes",
                                                value: objeto.COM_SAR,
                                                valueStateText: "El campo descripción no debe estar vacío.",
                                                placeholder: "Ingrese descripción (100)...",
                                                width: "60%"
                                            })
                                        ]
                                    }),
                                    new sap.m.Toolbar({
                                        width: "100%",
                                        content: [
                                            new sap.m.Label({
                                                text: "Fecha de anticipo :",
                                                width: "40%"
                                            }),
                                            new sap.m.DatePicker("idFecAnticipo", {
                                                valueStateText: "El campo fecha de anticipo no debe estar vacío.",
                                                valueFormat: "yyyyMMdd",
                                                displayFormat: "dd/MM/yyyy",
                                                dateValue: this.onFormatoFechaDialog(objeto.FEC_SAR),
                                                required: true,
                                                width: "60%"
                                            })
                                        ]
                                    }),
                                    new sap.m.Toolbar({
                                        width: "100%",
                                        content: [
                                            new sap.m.Label({
                                                text: "Importe Anticipo :",
                                                width: "40%"
                                            }),
                                            new sap.m.Input({
                                                maxLength: 10,
                                                id: "idImporte",
                                                type: "Number",
                                                value: objeto.IMP_SAR,
                                                valueStateText: "El campo importe no debe estar vacío.",
                                                placeholder: "Ingrese importe (10)...",
                                                width: "40%"
                                            }),
                                            new sap.m.ComboBox({
                                                id: "idMoneda",
                                                valueStateText: "Se requiere seleccionar una moneda.",
                                                placeholder: "Seleccione moneda ...", // string
                                                items: {
                                                    path: "/moneda",
                                                    template: new sap.ui.core.Item({
                                                        key: "{id}",
                                                        text: "{id} - {descripcion}"
                                                    })
                                                },
                                                width: "20%"
                                            })
                                        ]
                                    }),

                                    new sap.m.Toolbar({
                                        width: "100%",
                                        height: "auto",
                                        content: [new sap.m.Label({
                                            text: "Detalle Requerimiento",
                                            width: "40%"
                                        }), new sap.m.TextArea({
                                            maxLength: 200,
                                            id: "idDetallePago",
                                            value: objeto.DET_PAGO,
                                            placeholder: "Ingrese detalle de pago (200)...",
                                            width: "60%"
                                        })]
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
                                    sap.ui.getCore().byId("idFecAnticipo"),
                                    sap.ui.getCore().byId("idDes"),
                                    sap.ui.getCore().byId("idImporte")
                                ];
                                var selects = [
                                    sap.ui.getCore().byId("idMoneda")
                                ];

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

                                    llave.MON_SAR = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                    llave.FEC_SAR = sap.ui.getCore().byId("idFecAnticipo").getValue();
                                    var importe = parseFloat(sap.ui.getCore().byId("idImporte").getValue().toString());
                                    llave.IMP_SAR = importe.toFixed(2);
                                    llave.DET_PAGO = sap.ui.getCore().byId("idDetallePago").getValue();
                                    llave.COM_SAR = sap.ui.getCore().byId("idDes").getValue();
                                    var url = "/odataent/odata2.svc/";
                                    var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                                    /*oModel.update("/T_RG_SAR_PRDs('" + objeto.NRO_SAR + "')", llave, {*/
                                    var oVectorJSON = JSON.stringify(llave);
                                    var oHeaders = { 'X-CSRF-Token': this.token }
                                    $.ajax(this.varTableURL + "/" + this.varTableT_RG_SAR + "(NRO_SAR='" + objeto.NRO_SAR + "')", {
                                        type: 'PATCH',
                                        data: oVectorJSON,		
                                        headers: oHeaders,						
                                        contentType: "application/json",
                                        dataType: "json",
                                        success: function (data) {
                                            sap.m.MessageToast.show("Se actualizó correctamente el anticipo " + objeto.NRO_SAR + " .");
                                            dialogBandeja.close();
                                            dialogBandeja.setBusy(false);
                                            this.onObtenerAnticipo();
                                        }.bind(this),
                                        error: function (oError) {
                                            this.obtenerErrorOdata(oError, "Erro oData T_RG_SAR_PRDs", "No se pudo actualizar el anticipo " + objeto.NRO_SAR +
                                                " en la tabla T_RG_SAR_PRDs.");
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
                                sap.ui.getCore().byId("idMoneda")
                            ];
                            var firstItem;
                            jQuery.each(selects, function (i, select) {
                                select.getBinding("items").refresh(true);
                                firstItem = select.getItems()[0];
                                select.setSelectedItem(firstItem, true);
                            });
                            sap.ui.getCore().byId("idMoneda").setSelectedKey(objeto.MON_SAR);

							/*if (objeto.moneda !== "") {
									sap.ui.getCore().byId("idMoneda").setSelectedKey(objeto.moneda);
								}*/
                        }.bind(this),
                        verticalScrolling: true
                    }).addStyleClass("sapUiSizeCompact");
                    dialogBandeja.open();
                } else {
                    sap.m.MessageToast.show("El anticipo ha sido liberado. No se puede editar.");
                }
            } else {
                sap.m.MessageToast.show("Se requiere seleccionar un anticipo.");
            }
        },
        eliminarAnticipo: function (evt) {
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();
            if (items.length !== 0) {
                var objeto = items[0].getBindingContext("myParam").getObject();
                if (objeto.EST_SAR === "C") {
                    var dialogMensaje = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "400px",
                        icon: "sap-icon://delete",
                        title: "Eliminar Anticipo " + objeto.NRO_SAR,
                        content: [
                            new sap.m.Label({
                                text: "¿Seguro que desea realizar la eliminación del anticipo?",
                                width: "100%"
                            }),
                        ],
                        state: "Warning",
                        type: "Message",
                        beginButton: new sap.m.Button({
                            press: function () {
                                this.getView().setBusy(true);
                                var url = "/odataent/odata2.svc/";
                                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                                /*oModel.remove("/T_RG_SAR_PRDs('" + objeto.NRO_SAR + "')", {*/
                                var oHeaders = { 'X-CSRF-Token': this.token }
                                $.ajax(this.varTableURL + "/" + this.varTableT_RG_SAR + "(NRO_SAR='" + objeto.NRO_SAR + "')", {
                                    type: 'DELETE',						
                                    headers: oHeaders,
                                    contentType: "application/json",
                                    dataType: "json",
                                    success: function (data) {
                                        if (objeto.TIP_SOL !== "CCH") {
                                            var llaveSol = {};
                                            llaveSol.EST_SOL = "C";
                                            /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", llaveSol, {*/
                                            var oVectorJSON = JSON.stringify(llaveSol);
                                            var oHeaders = { 'X-CSRF-Token': this.token }
                                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL + "(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", {
                                                type: 'PATCH',
                                                data: oVectorJSON,		
                                                headers: oHeaders,						
                                                contentType: "application/json",
                                                dataType: "json",
                                                success: function (data) { }.bind(this),
                                                error: function (oError) { }.bind(this)

                                            });
                                        } else if (objeto.TIP_SOL === "CCH" && objeto.TIP_SAR === "A") {
                                            var llaveSol = {};
                                            llaveSol.EST_SOL = "C";
                                            /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", llaveSol, {*/
                                            var oVectorJSON = JSON.stringify(llaveSol);
                                            var oHeaders = { 'X-CSRF-Token': this.token }
                                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL + "(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", {
                                                type: 'PATCH',
                                                data: oVectorJSON,		
                                                headers: oHeaders,						
                                                contentType: "application/json",
                                                dataType: "json",
                                                success: function (data) { }.bind(this),
                                                error: function (oError) { }.bind(this)

                                            });
                                        }
                                        sap.m.MessageToast.show("Se eliminó correctamente el anticipo " + objeto.NRO_SAR + " de la solicitud " + objeto.NRO_SOL +
                                            ".");

                                        this.onObtenerAnticipo();
                                        this.getView().setBusy(false);
                                    }.bind(this),
                                    error: function (oError) {
                                        this.getView().setBusy(false);
                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_SAR_PRDs", "No se pudo eliminar el anticipo " + objeto.NRO_SAR +
                                            " en la tabla T_RG_SAR_PRDs.");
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
                    //	}else if (objeto.EST_SAR === "P" && objeto.TIP_SAR === "R") {
                } else if (objeto.TIP_SAR === "R") {
                    var dialogMensaje = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "400px",
                        icon: "sap-icon://delete",
                        title: "Eliminar Anticipo " + objeto.NRO_SAR,
                        content: [
                            new sap.m.Label({
                                text: "¿Seguro que desea realizar la eliminación del anticipo?",
                                width: "100%"
                            }),
                        ],
                        state: "Warning",
                        type: "Message",
                        beginButton: new sap.m.Button({
                            press: function () {
                                this.getView().setBusy(true);
                                var url = "/odataent/odata2.svc/";
                                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                                /*oModel.remove("/T_RG_SAR_PRDs('" + objeto.NRO_SAR + "')", {*/
                                var oHeaders = { 'X-CSRF-Token': this.token }
                                $.ajax(this.varTableURL + "/" + this.varTableT_RG_SAR + "(NRO_SAR='" + objeto.NRO_SAR + "')", {
                                    type: 'DELETE',						
                                    headers: oHeaders,
                                    contentType: "application/json",
                                    dataType: "json",
                                    success: function (data) {
                                        if (objeto.TIP_SOL !== "CCH") {
                                            var llaveSol = {};
                                            llaveSol.EST_SOL = "C";
                                            /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", llaveSol, {*/
                                            var oVectorJSON = JSON.stringify(llaveSol);
                                            var oHeaders = { 'X-CSRF-Token': this.token }
                                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL + "(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", {
                                                type: 'PATCH',
                                                data: oVectorJSON,		
                                                headers: oHeaders,						
                                                contentType: "application/json",
                                                dataType: "json",
                                                success: function (data) { }.bind(this),
                                                error: function (oError) { }.bind(this)

                                            });
                                        } else if (objeto.TIP_SOL === "CCH" && objeto.TIP_SAR === "A") {
                                            var llaveSol = {};
                                            llaveSol.EST_SOL = "C";
                                            /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", llaveSol, {*/
                                            var oVectorJSON = JSON.stringify(llaveSol);
                                            var oHeaders = { 'X-CSRF-Token': this.token }
                                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL + "(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", {
                                                type: 'PATCH',
                                                data: oVectorJSON,		
                                                headers: oHeaders,						
                                                contentType: "application/json",
                                                dataType: "json",
                                                success: function (data) { }.bind(this),
                                                error: function (oError) { }.bind(this)

                                            });
                                        }
                                        sap.m.MessageToast.show("Se eliminó correctamente el anticipo " + objeto.NRO_SAR + " de la solicitud " + objeto.NRO_SOL +
                                            ".");

                                        this.onObtenerAnticipo();
                                        this.getView().setBusy(false);
                                    }.bind(this),
                                    error: function (oError) {
                                        this.getView().setBusy(false);
                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_SAR_PRDs", "No se pudo eliminar el anticipo " + objeto.NRO_SAR +
                                            " en la tabla T_RG_SAR_PRDs.");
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
                } else if (objeto.TIP_SOL === "REE") {
                    var dialogMensaje = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "400px",
                        icon: "sap-icon://delete",
                        title: "Eliminar Anticipo " + objeto.NRO_SAR,
                        content: [
                            new sap.m.Label({
                                text: "¿Seguro que desea realizar la eliminación del anticipo?",
                                width: "100%"
                            }),
                        ],
                        state: "Warning",
                        type: "Message",
                        beginButton: new sap.m.Button({
                            press: function () {
                                this.getView().setBusy(true);
                                var url = "/odataent/odata2.svc/";
                                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                                /*oModel.remove("/T_RG_SAR_PRDs('" + objeto.NRO_SAR + "')", {*/
                                var oHeaders = { 'X-CSRF-Token': this.token }
                                $.ajax(this.varTableURL + "/" + this.varTableT_RG_SAR + "(NRO_SAR='" + objeto.NRO_SAR + "')", {
                                    type: 'DELETE',						
                                    headers: oHeaders,
                                    contentType: "application/json",
                                    dataType: "json",
                                    success: function (data) {
                                        var llaveSol = {};
                                        llaveSol.EST_SOL = "C";
                                        /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", llaveSol, {*/
                                        var oVectorJSON = JSON.stringify(llaveSol);
                                        var oHeaders = { 'X-CSRF-Token': this.token }
                                        $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL + "(NRO_SOL='" + objeto.NRO_SOL + "',TIP_SOL='" + objeto.TIP_SOL + "')", {
                                            type: 'PATCH',
                                            data: oVectorJSON,		
                                            headers: oHeaders,						
                                            contentType: "application/json",
                                            dataType: "json",
                                            success: function (data) { }.bind(this),
                                            error: function (oError) { }.bind(this)

                                        });
                                        sap.m.MessageToast.show("Se eliminó correctamente el anticipo " + objeto.NRO_SAR + " de la solicitud " + objeto.NRO_SOL +
                                            ".");

                                        this.onObtenerAnticipo();
                                        this.getView().setBusy(false);
                                    }.bind(this),
                                    error: function (oError) {
                                        this.getView().setBusy(false);
                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_SAR_PRDs", "No se pudo eliminar el anticipo " + objeto.NRO_SAR +
                                            " en la tabla T_RG_SAR_PRDs.");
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
                } else {
                    sap.m.MessageToast.show("El anticipo ha sido liberado. No se puede eliminar.");
                }
            } else {
                sap.m.MessageToast.show("Se requiere seleccionar un anticipo.");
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

        },
        onPressSolicitud: function () {
            this.getView().setBusy(true);
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();
            if (items.length !== 0) {
                var objeto = items[0].getBindingContext("myParam").getObject();

                var num = objeto.NRO_SOL.toString();
                var tip = objeto.TIP_SOL.toString();
                var url = "/odataent/odata2.svc/";
                var oModelMyParam = this.getView().getModel("myParam");
                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                /*oModel.read("/T_RG_SOL_PRDs(NRO_SOL='" + num + "',TIP_SOL='" + tip + "')", {*/
                $.ajax({
                    type: "GET",
                    url: this.varTableURL + "/" + this.varTableT_RG_SOL + "?$format=json&$filter=NRO_SOL eq '" + num + "' and TIP_SOL eq '" + tip + "'",
                    success: function (response) {
                        console.log(response.value);
                        oModelMyParam.setProperty("/solicitudSeleccionada", response.value[0]);
                        oModelMyParam.setProperty("/direccionDetalle", "ANTICIPO");
                        this.getRouter().navTo("Vista_Detalle_Solicitud");
                        this.getView().setBusy(false);
                    }.bind(this),
                    error: function (oError) {
                        this.obtenerErrorOdata(oError, "Erro oData T_RG_SOLs",
                            "No se pudo obtener la solicitud de la tabla T_RG_SOLs.");
                        this.getView().setBusy(false);
                    }.bind(this)
                });
            } else {
                this.getView().setBusy(false);
                sap.m.MessageToast.show("Se requiere seleccionar un anticipo.");
            }

        },
        onObtenerAnticipo: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            var usuarioSelect = oModelMyParam.getProperty("/usuarioSelect");
            var filters = [];
            var filter;
            filter = new sap.ui.model.Filter("USR_SAR", sap.ui.model.FilterOperator.EQ, usuarioSelect);
            filters.push(filter);
            /*oModel.read("/T_RG_SAR_PRDs", {
                filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$filter=USR_SAR eq '" + usuarioSelect + "'",
                success: function (response) {
                    console.log(response.value);
                    oModelMyParam.setProperty("/badejaAnticipo", response.value);
                    this.getView().byId("idTablaSolicitud").getBinding("items").refresh(true);
                    this.getView().byId("idTablaSolicitud").removeSelections(true);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_SAR_PRDs", "No se pudo obtener los anticipos de la tabla T_RG_SAR_PRDs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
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
        }

    });

});