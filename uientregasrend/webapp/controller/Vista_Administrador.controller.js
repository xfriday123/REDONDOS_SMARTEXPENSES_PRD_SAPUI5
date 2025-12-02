sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/util/Export",
    "sap/ui/core/util/ExportTypeCSV",
    "sap/ui/export/Spreadsheet"
], function (Controller, Export, ExportTypeCSV, Spreadsheet) {
    "use strict";

    return Controller.extend("nsrdos.uientregasrend.controller.Vista_Administrador", {

        varTableURL: "",
        varTableT_SERVICIO_RUC: "",
        varTableT_USUARIO: "",
        varTableT_USUARIOREND: "",
        varTableT_USUARIORENDUNI: "",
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

        validarUsuarioBD: "",
        onInit: function () {
            this.getRouter().getRoute("Vista_Administrador").attachMatched(this._onRouteMatched, this);
            this.getView().addStyleClass("sapUiSizeCompact");
            this.getView().byId("idTableArea").setSelectionMode("None");
            this.getView().byId("idTableArea").setSelectionBehavior("RowOnly");
            this.getView().byId("idTablaCentroCost").setSelectionMode("None");
            this.getView().byId("idTablaCentroCost").setSelectionBehavior("RowOnly");
            this.getView().byId("idTableCaja").setSelectionMode("None");
            this.getView().byId("idTableCaja").setSelectionBehavior("RowOnly");
            this.getView().byId("idTableComprobante").setSelectionMode("None");
            this.getView().byId("idTableComprobante").setSelectionBehavior("RowOnly");
            this.getView().byId("idTableConceptoPago").setSelectionMode("None");
            this.getView().byId("idTableConceptoPago").setSelectionBehavior("RowOnly");
            this.getView().byId("idTableUsuarios").setSelectionMode("None");
            this.getView().byId("idTableUsuarios").setSelectionBehavior("RowOnly");
        },
        _onRouteMatched: function () {
            var oModel = this.getView().getModel("myParam");

            this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
            this.varTableT_SERVICIO_RUC = oModel.getProperty("/listTablasOData/clistTablasODataT_SERVICIO_RUC");
            this.varTableT_USUARIO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO");
            this.varTableT_USUARIOREND = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_REND");
            this.varTableT_USUARIORENDUNI = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_REND_UNI");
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

            /*var realizarAdmin = oModel.getProperty("/redireccion");
            if (!realizarAdmin) {*/
            this.obtenerCentroCosto();
            this.obtenerArea();
            this.obtenerCajaChica();
            this.obtenerComprobante();
            this.obtenerConceptoPago();
            this.obtenerUsuarios();
            this.obtenerUsuariosREND();
            this.habilitarServicioRUC();
            /*} else {
                window.location.href = "https://entregasrendirprd-beaeaf19a.dispatcher.us1.hana.ondemand.com/?hc_reset";
            }*/
        },

        onAfterRendering: function () {
            var oModel = this.getView().getModel("myParam");

            this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
            this.varTableT_SERVICIO_RUC = oModel.getProperty("/listTablasOData/clistTablasODataT_SERVICIO_RUC");
            this.varTableT_USUARIO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO");
            this.varTableT_USUARIOREND = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_REND");
            this.varTableT_USUARIORENDUNI = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_REND_UNI");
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

            /*var realizarAdmin = oModel.getProperty("/redireccion");
            if (!realizarAdmin) {*/
            this.obtenerCentroCosto();
            this.obtenerArea();
            this.obtenerCajaChica();
            this.obtenerComprobante();
            this.obtenerConceptoPago();
            this.obtenerUsuarios();
            this.obtenerUsuariosREND();
            this.habilitarServicioRUC();
            /*} else {
                window.location.href = "https://entregasrendirprd-beaeaf19a.dispatcher.us1.hana.ondemand.com/?hc_reset";
            }*/
        },

        onPressExcelCentroCosto: function (propiedad, nombre) {
            var items = this.getView().getModel("myParam").getProperty(propiedad + "");
            var objeto;
            var vector = [];
            var llave = {};
            for (var i = 0; i < items.length; i++) {
                llave = {};
                objeto = items[i];
                llave.id = objeto.id;
                llave.des = objeto.des;
                vector.push(llave);
            }
            this.getView().getModel("myParam").setProperty('/tablaExcel', vector);
            this.onExportCentroCosto(nombre);
        },
        onPressExcelUsuarios: function () {
            var items = this.getView().getModel("myParam").getProperty("/usuariosADM");
            var objeto;
            var vector = [];
            var llave = {};
            for (var i = 0; i < items.length; i++) {
                llave = {};
                objeto = items[i];
                objeto.AREA = this.areaFormato(items[i].AREA);
                llave = objeto;
                vector.push(llave);
            }
            this.getView().getModel("myParam").setProperty('/tablaExcel', vector);
            this.onExportUsuarios();
        },
        onPressExcelUsuariosrend: function() {

            var e = this.getView().getModel("myParam").getProperty("/usuariosADMREND");
            var t;
            var a = [];
            var s = {};
            for (var n = 0; n < e.length; n++) {
                s = {};
                t = e[n];
                s = t;
                a.push(s)
            }
            this.getView().getModel("myParam").setProperty("/tablaExcel", a);
            this.onExportUsuariosrend()
        },
        onExportUsuarios: function () {
            var aCols, aProducts, oSettings, oSheet;
            aCols = this.createColumnConfigUser();
            aProducts = this.getView().getModel("myParam").getProperty('/tablaExcel');
            oSettings = {
                workbook: { columns: aCols },
                dataSource: aProducts,
                fileName: "ReporteUsuarios.xlsx"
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
        onExportUsuariosrend: function() {

            var e, t, a, n;
            e = this.createColumnConfigUserrend();
            t = this.getView().getModel("myParam").getProperty("/tablaExcel");

            a = {
                workbook: {
                    columns: e
                },
                dataSource: t,
                fileName: "ReporteUsuariosrend.xlsx"
            };

            n = new s(a);
            n.build().then(function() {
                this.getView().setBusy(false);
                sap.m.MessageToast.show("Se realizó la exportación del reporte con éxito.")
            }.bind(this))
            .finally(function() {
                this.getView().setBusy(false);
                n.destroy()
            }.bind(this))
        },
        onExportCentroCosto: function (nombre) {
            var aCols, aProducts, oSettings, oSheet;

            aCols = this.createColumnConfigCentro();
            aProducts = this.getView().getModel("myParam").getProperty('/tablaExcel');
            oSettings = {
                workbook: { columns: aCols },
                dataSource: aProducts,
                fileName: nombre + ".xlsx"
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
        createColumnConfigUser: function () {
            var aCols = [];
            aCols.push({
                label: 'Login web',
                property: 'USR_LOGIN',
                type: 'string'
            });
            aCols.push({
                label: 'Área',
                property: 'AREA',
                type: 'string'
            });
            aCols.push({
                label: 'Bandeja de solicitudes',
                property: 'BAND_S_CHECK',
                type: 'string'
            });
            aCols.push({
                label: 'Bandeja de anticipos',
                property: 'BAND_A_CHECK',
                type: 'string'
            });
            aCols.push({
                label: 'Liberador de anticipos/liquidaciones',
                property: 'LIB_CHECK',
                type: 'string'
            });
            aCols.push({
                label: 'Bandeja de liquidaciones',
                property: 'BAND_L_CHECK',
                type: 'string'
            });
            aCols.push({
                label: 'Administrador de datos',
                property: 'ADM_DATOS',
                type: 'string'
            });
            aCols.push({
                label: 'Email',
                property: 'EMAI',
                type: 'string'
            });
            return aCols;
        },
        createColumnConfigCentro: function () {
            var aCols = [];
            aCols.push({
                label: 'ID',
                property: 'id',
                type: 'string'
            });
            aCols.push({
                label: 'Descripción',
                property: 'des',
                type: 'string'
            });
            return aCols;
        },
        habilitarServicioRUC: function () {
            this.getView().byId("idSegmentRuc").setBusy(true);
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_SERVICIO_RUCs('1')", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_SERVICIO_RUC + "?$format=json&$filter=ID eq '" + "1" + "'",
                success: function (response) {
                    var habilitarRuc = response.value[0].HABILITARPRD;
                    oModelMyParam.setProperty("/habilitarRUC", habilitarRuc);
                    if (habilitarRuc === "x") {
                        this.getView().byId("idSegmentRuc").setSelectedKey("hab");
                    } else {
                        this.getView().byId("idSegmentRuc").setSelectedKey("inh");
                    }
                    this.getView().byId("idSegmentRuc").setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/habilitarRUC", "");
                    this.getView().byId("idSegmentRuc").setSelectedKey("inh");
                    this.getView().byId("idSegmentRuc").setBusy(false);
                }.bind(this)
            });
        },
        changeServicioRUC: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var habilitarRuc = this.getView().byId("idSegmentRuc").getSelectedKey();
            var oModelMyParam = this.getView().getModel("myParam");
            if (habilitarRuc === "hab") {
                habilitarRuc = "x";
            } else {
                habilitarRuc = "";
            }
            var llave = {};
            llave.HABILITARPRD = habilitarRuc;
            /*oModel.update("/T_SERVICIO_RUCs('1')", llave, {*/
            var oVectorJSON = JSON.stringify(llave);
            var oHeaders = { 'X-CSRF-Token': this.token }
            $.ajax(this.varTableURL + "/" + this.varTableT_SERVICIO_RUC + "(ID='" + "1" + "')", {
                type: 'PATCH',
                data: oVectorJSON,
                headers: oHeaders,
                contentType: "application/json",
                dataType: "json",
                success: function (data) {
                    oModelMyParam.setProperty("/habilitarRUC", habilitarRuc);
                    if (habilitarRuc === "x") {
                        sap.m.MessageToast.show("Validación RUC habilitado.");
                    } else {
                        sap.m.MessageToast.show("Validación RUC deshabilitado.");
                    }
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/habilitarRUC", "");
                    sap.m.MessageToast.show("Validación RUC deshabilitado.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        onSearchCentro: function (oEvt) {
            var aFilters = [];
            var aFiltersG = [];
            var realizarFiltro = true;
            var sQuery = oEvt.getSource().getValue();
            var list = this.byId("idTablaCentroCost");
            var binding = list.getBinding("rows");
            if (sQuery && sQuery.length > 0) {
                var filter = new sap.ui.model.Filter("id", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("descripcion", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                aFiltersG.push(new sap.ui.model.Filter(aFilters, false));
                realizarFiltro = false;
            }
            if (!realizarFiltro) {
                binding.filter(new sap.ui.model.Filter(aFiltersG, true));
            } else {
                binding.filter([]);
            }
            // Actualiza la lista

        },
        onSearchUsuario: function (oEvt) {
            var aFilters = [];
            var aFiltersG = [];
            var realizarFiltro = true;
            var sQuery = oEvt.getSource().getValue();
            var list = this.byId("idTableUsuarios");
            var binding = list.getBinding("rows");
            if (sQuery && sQuery.length > 0) {
                var filter = new sap.ui.model.Filter("USR_LOGIN", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("USR_SAP", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                aFiltersG.push(new sap.ui.model.Filter(aFilters, false));
                realizarFiltro = false;
            }
            if (!realizarFiltro) {
                binding.filter(new sap.ui.model.Filter(aFiltersG, true));
            } else {
                binding.filter([]);
            }
            // Actualiza la lista

        },
        onSearchUsuariorend: function(e) {

            var t = [];
            var a = [];
            var s = true;
            var n = e.getSource().getValue();
            var o = this.byId("idTableUsuariosrend");
            var i = o.getBinding("rows");

            if (n && n.length > 0) {
                var r = new sap.ui.model.Filter("USR_SAP",sap.ui.model.FilterOperator.Contains,n);
                t.push(r);
                a.push(new sap.ui.model.Filter(t,false));
                s = false
            }

            if (!s) {
                i.filter(new sap.ui.model.Filter(a,true))
            } else {
                i.filter([])
            }
        },
        areaFormato: function (pago) {
            var oModelMyParam = this.getView().getModel("myParam");
            var areaSolicitud = oModelMyParam.getProperty("/areaSolicitud");
            if (pago !== null && pago !== undefined && pago !== "") {
                for (var i = 0; i < areaSolicitud.length; i++) {
                    if (areaSolicitud[i].id === pago) {
                        return areaSolicitud[i].id + " - " + areaSolicitud[i].des;
                    }
                }
                return "";
            } else {
                return "";
            }
        },
        getRouter: function () {
            return sap.ui.core.UIComponent.getRouterFor(this);
        },
        pressEliminarCentroCosto: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var dialogD = new sap.m.Dialog({
                title: "Mensaje de confirmación",
                type: "Message",
                state: "Information",
                content: new sap.m.Text({
                    text: "¿Seguró que desea eliminar el centro de costo " + objeto.id + " - " + objeto.descripcion + "?"
                }),
                beginButton: new sap.m.Button({
                    text: "Sí",
                    type: "Accept",
                    press: function () {
                        dialogD.setBusy(true);
                        var url = "/odataent/odata2.svc/";
                        var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                        /*oModel.remove("/T_CENTRO_COSTO_PRDs('" + objeto.id + "')", {*/
                        var oHeaders = { 'X-CSRF-Token': this.token }
                        $.ajax(this.varTableURL + "/" + this.varTableT_CENTRO_COSTO + "(ID_CENTRO='" + objeto.id + "')", {
                            type: 'DELETE',						
                            headers: oHeaders,
                            contentType: "application/json",
                            dataType: "json",
                            success: function (data) {
                                dialogD.setBusy(false);
                                dialogD.close();
                                var dialogA = new sap.m.Dialog({
                                    title: "Se eliminó con éxito",
                                    type: "Message",
                                    state: "Success",
                                    content: new sap.m.Text({
                                        text: "Se eliminó correctamente el centro de costo " + objeto.id + " - " + objeto.descripcion + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            this.obtenerCentroCosto();
                                            dialogA.close();
                                        }.bind(this)
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)

                                });
                                dialogA.open();
                            }.bind(this),
                            error: function (data) {
                                dialogD.setBusy(false);
                                var dialogA = new sap.m.Dialog({
                                    title: "Se ha generado un error",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "No se actualizó correctamente el centro de costo " + objeto.id + " - " + objeto.descripcion + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            dialogA.close();
                                        }
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)
                                });
                                dialogA.open();

                                dialogD.close();
                            }.bind(this)
                        });

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: "No",
                    type: "Accept",
                    press: function () {
                        dialogD.close();
                    }
                }),
                afterClose: function (response) {
                    dialogD.destroy();
                }.bind(this)

            });
            dialogD.open();

        },
        pressEliminarUsuario: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var dialogD = new sap.m.Dialog({
                title: "Mensaje de confirmación",
                type: "Message",
                state: "Information",
                content: new sap.m.Text({
                    text: "¿Seguró que desea eliminar el usuario " + objeto.USR_LOGIN + " - " + objeto.USR_SAP + "?"
                }),
                beginButton: new sap.m.Button({
                    text: "Sí",
                    type: "Accept",
                    press: function () {
                        dialogD.setBusy(true);
                        var url = "/odataent/odata2.svc/";
                        var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                        /*oModel.remove("/T_USUARIO_PRDs(USR_LOGIN='" + objeto.USR_LOGIN + "',USR_SAP='" + objeto.USR_SAP + "')", {*/
                        var oHeaders = { 'X-CSRF-Token': this.token }
                        $.ajax(this.varTableURL + "/" + this.varTableT_USUARIO + "(USR_LOGIN='" + objeto.USR_LOGIN + "',USR_SAP='" + objeto.USR_SAP + "')", {
                            type: 'DELETE',						
                            headers: oHeaders,
                            contentType: "application/json",
                            dataType: "json",
                            success: function (data) {
                                this.obtenerUsuarios();
                                dialogD.setBusy(false);
                                dialogD.close();
                                var dialogA = new sap.m.Dialog({
                                    title: "Se eliminó con éxito",
                                    type: "Message",
                                    state: "Success",
                                    content: new sap.m.Text({
                                        text: "Se eliminó correctamente el usuario " + objeto.USR_LOGIN + " - " + objeto.USR_SAP + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {

                                            dialogA.close();
                                        }.bind(this)
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)

                                });
                                dialogA.open();
                            }.bind(this),
                            error: function (data) {
                                dialogD.setBusy(false);
                                var dialogA = new sap.m.Dialog({
                                    title: "Se ha generado un error",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "No se actualizó correctamente el usuario " + objeto.USR_LOGIN + " - " + objeto.USR_SAP + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            dialogA.close();
                                        }
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)
                                });
                                dialogA.open();

                                dialogD.close();
                            }.bind(this)
                        });

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: "No",
                    type: "Accept",
                    press: function () {
                        dialogD.close();
                    }
                }),
                afterClose: function (response) {
                    dialogD.destroy();
                }.bind(this)

            });
            dialogD.open();

        },
        pressEliminarUsuariorend: function(e) {

            var t = e.getSource();
            var a = t.getBindingContext("myParam");
            var s = a.getObject();
            var n = new sap.m.Dialog({
                title: "Mensaje de confirmación",
                type: "Message",
                state: "Information",
                content: new sap.m.Text({
                    text: "¿Seguró que desea eliminar el usuario rendidor " + s.USR_SAP + "?"
                }),
                beginButton: new sap.m.Button({
                    text: "Sí",
                    type: "Accept",
                    press: function() {

                        n.setBusy(true);
                        var e = "/odataent/odata2.svc/";
                        var t = new sap.ui.model.odata.v2.ODataModel(e,true);
                        var a = {
                            "X-CSRF-Token": this.token
                        };

                        $.ajax(this.varTableURL + "/" + this.varTableT_USUARIOREND + "(USR_SAP='" + s.USR_SAP + "')", {
                            type: "DELETE",
                            headers: a,
                            contentType: "application/json",
                            dataType: "json",
                            success: function(e) {
                                this.obtenerUsuariosREND();
                                n.setBusy(false);
                                n.close();
                                var t = new sap.m.Dialog({
                                    title: "Se eliminó con éxito",
                                    type: "Message",
                                    state: "Success",
                                    content: new sap.m.Text({
                                        text: "Se eliminó correctamente el usuario " + s.USR_SAP + "."
                                    }),

                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function() {
                                            t.close()
                                        }
                                        .bind(this)
                                    }),
                                    afterClose: function(e) {
                                        t.destroy()
                                    }
                                    .bind(this)
                                });
                                t.open()
                            }
                            .bind(this),
                            error: function(e) {
                                n.setBusy(false);
                                var t = new sap.m.Dialog({
                                    title: "Se ha generado un error",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "No se actualizó correctamente el usuario " + s.USR_SAP + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function() {
                                            t.close()
                                        }
                                    }),
                                    afterClose: function(e) {
                                        t.destroy()
                                    }
                                    .bind(this)
                                });
                                t.open();
                                n.close()
                            }
                            .bind(this)
                        })
                    }
                    .bind(this)
                }),

                endButton: new sap.m.Button({
                    text: "No",
                    type: "Accept",
                    press: function() {
                        n.close()
                    }
                }),
                afterClose: function(e) {
                    n.destroy()
                }
                .bind(this)
            });
            n.open()
        },
        pressEliminarArea: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var dialogD = new sap.m.Dialog({
                title: "Mensaje de confirmación",
                type: "Message",
                state: "Information",
                content: new sap.m.Text({
                    text: "¿Seguró que desea eliminar el área " + objeto.id + " - " + objeto.descripcion + "?"
                }),
                beginButton: new sap.m.Button({
                    text: "Sí",
                    type: "Accept",
                    press: function () {
                        dialogD.setBusy(true);
                        var url = "/odataent/odata2.svc/";
                        var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                        /*oModel.remove("/T_AREA_PRDs('" + objeto.id + "')", {*/
                        var oHeaders = { 'X-CSRF-Token': this.token }
                        $.ajax(this.varTableURL + "/" + this.varTableT_AREA + "(ID_AREA='" + objeto.id + "')", {
                            type: 'DELETE',						
                            headers: oHeaders,
                            contentType: "application/json",
                            dataType: "json",
                            success: function (data) {
                                dialogD.setBusy(false);
                                dialogD.close();
                                var dialogA = new sap.m.Dialog({
                                    title: "Se eliminó con éxito",
                                    type: "Message",
                                    state: "Success",
                                    content: new sap.m.Text({
                                        text: "Se eliminó correctamente el área " + objeto.id + " - " + objeto.descripcion + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            this.obtenerArea();
                                            dialogA.close();
                                        }.bind(this)
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)

                                });
                                dialogA.open();
                            }.bind(this),
                            error: function (data) {
                                dialogD.setBusy(false);
                                var dialogA = new sap.m.Dialog({
                                    title: "Se ha generado un error",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "No se actualizó correctamente el área " + objeto.id + " - " + objeto.descripcion + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            dialogA.close();
                                        }
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)
                                });
                                dialogA.open();

                                dialogD.close();
                            }.bind(this)
                        });

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: "No",
                    type: "Accept",
                    press: function () {
                        dialogD.close();
                    }
                }),
                afterClose: function (response) {
                    dialogD.destroy();
                }.bind(this)

            });
            dialogD.open();

        },
        pressEliminarCaja: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var dialogD = new sap.m.Dialog({
                title: "Mensaje de confirmación",
                type: "Message",
                state: "Information",
                content: new sap.m.Text({
                    text: "¿Seguró que desea eliminar la caja chica " + objeto.id + " - " + objeto.des + "?"
                }),
                beginButton: new sap.m.Button({
                    text: "Sí",
                    type: "Accept",
                    press: function () {
                        dialogD.setBusy(true);
                        var url = "/odataent/odata2.svc/";
                        var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                        /*oModel.remove("/T_CAJA_CHICA_PRDs('" + objeto.id + "')", {*/
                        var oHeaders = { 'X-CSRF-Token': this.token }
                        $.ajax(this.varTableURL + "/" + this.varTableT_CAJA_CHICA + "(ID_CAJA='" + objeto.id + "')", {
                            type: 'DELETE',						
                            headers: oHeaders,
                            contentType: "application/json",
                            dataType: "json",
                            success: function (data) {
                                dialogD.setBusy(false);
                                dialogD.close();
                                var dialogA = new sap.m.Dialog({
                                    title: "Se eliminó con éxito",
                                    type: "Message",
                                    state: "Success",
                                    content: new sap.m.Text({
                                        text: "Se eliminó correctamente la caja chica " + objeto.id + " - " + objeto.des + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            this.obtenerCajaChica();
                                            dialogA.close();
                                        }.bind(this)
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)

                                });
                                dialogA.open();
                            }.bind(this),
                            error: function (data) {
                                dialogD.setBusy(false);
                                var dialogA = new sap.m.Dialog({
                                    title: "Se ha generado un error",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "No se actualizó correctamente la caja chica " + objeto.id + " - " + objeto.des + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            dialogA.close();
                                        }
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)
                                });
                                dialogA.open();

                                dialogD.close();
                            }.bind(this)
                        });

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: "No",
                    type: "Accept",
                    press: function () {
                        dialogD.close();
                    }
                }),
                afterClose: function (response) {
                    dialogD.destroy();
                }.bind(this)

            });
            dialogD.open();

        },
        pressEliminarComprobante: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var dialogD = new sap.m.Dialog({
                title: "Mensaje de confirmación",
                type: "Message",
                state: "Information",
                content: new sap.m.Text({
                    text: "¿Seguró que desea eliminar el comprobante " + objeto.id + " - " + objeto.des + "?"
                }),
                beginButton: new sap.m.Button({
                    text: "Sí",
                    type: "Accept",
                    press: function () {
                        dialogD.setBusy(true);
                        var url = "/odataent/odata2.svc/";
                        var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                        /*oModel.remove("/T_COMPROBANTE_PRDs('" + objeto.id + "')", {*/
                        var oHeaders = { 'X-CSRF-Token': this.token }
                        $.ajax(this.varTableURL + "/" + this.varTableT_COMPROBANTE + "(ID_COMPROBANTE='" + objeto.id + "')", {
                            type: 'DELETE',						
                            headers: oHeaders,
                            contentType: "application/json",
                            dataType: "json",
                            success: function (data) {
                                dialogD.setBusy(false);
                                dialogD.close();
                                var dialogA = new sap.m.Dialog({
                                    title: "Se eliminó con éxito",
                                    type: "Message",
                                    state: "Success",
                                    content: new sap.m.Text({
                                        text: "Se eliminó correctamente el comprobante " + objeto.id + " - " + objeto.des + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            this.obtenerComprobante();
                                            dialogA.close();
                                        }.bind(this)
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)

                                });
                                dialogA.open();
                            }.bind(this),
                            error: function (data) {
                                dialogD.setBusy(false);
                                var dialogA = new sap.m.Dialog({
                                    title: "Se ha generado un error",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "No se actualizó correctamente el comprobante " + objeto.id + " - " + objeto.des + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            dialogA.close();
                                        }
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)
                                });
                                dialogA.open();

                                dialogD.close();
                            }.bind(this)
                        });

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: "No",
                    type: "Accept",
                    press: function () {
                        dialogD.close();
                    }
                }),
                afterClose: function (response) {
                    dialogD.destroy();
                }.bind(this)

            });
            dialogD.open();

        },
        pressEliminarConceptoPago: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            //objeto.id !== "D001" &&
            if (objeto.id !== "R001") {
                var dialogD = new sap.m.Dialog({
                    title: "Mensaje de confirmación",
                    type: "Message",
                    state: "Information",
                    content: new sap.m.Text({
                        text: "¿Seguró que desea eliminar el concepto de pago " + objeto.id + " - " + objeto.des + "?"
                    }),
                    beginButton: new sap.m.Button({
                        text: "Sí",
                        type: "Accept",
                        press: function () {
                            dialogD.setBusy(true);
                            var url = "/odataent/odata2.svc/";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            /*oModel.remove("/T_CONCEPTO_PAGO_PRDs('" + objeto.id + "')", {*/
                            var oHeaders = { 'X-CSRF-Token': this.token }
                            $.ajax(this.varTableURL + "/" + this.varTableT_CONCEPTO_PAGO + "(ID_CONCEPTO='" + objeto.id + "')", {
                                type: 'DELETE',						
                                headers: oHeaders,
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    dialogD.setBusy(false);
                                    dialogD.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se eliminó con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se eliminó correctamente el concepto de pago " + objeto.id + " - " + objeto.des + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.obtenerConceptoPago();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    dialogD.setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se actualizó correctamente el concepto de pago " + objeto.id + " - " + objeto.des + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();

                                    dialogD.close();
                                }.bind(this)
                            });

                        }.bind(this)
                    }),
                    endButton: new sap.m.Button({
                        text: "No",
                        type: "Accept",
                        press: function () {
                            dialogD.close();
                        }
                    }),
                    afterClose: function (response) {
                        dialogD.destroy();
                    }.bind(this)

                });
                dialogD.open();
            } else {
                sap.m.MessageToast.show("El concepto de pago " + objeto.id + " - " + objeto.des +
                    " es un valor pre-definido. No se puede eliminar.");
            }

        },
        onPressCrearCentroCosto: function (evt) {
            var dialog2 = new sap.m.Dialog({
                title: 'Crear Centro de Costos',
                icon: "sap-icon://lead",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "ID Centro de costos : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idID",
                            placeholder: "Ingrese ID de centro de costos (10) ...",
                            maxLength: 11,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            placeholder: "Ingrese descripción (100) ...",
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idDes"),
                            sap.ui.getCore().byId("idID")
                        ];
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            dialog2.setBusy(true);
                            var llave = {};
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();
                            var id = sap.ui.getCore().byId("idID").getValue();
                            llave.ID_CENTRO = id;
                            llave.DES_CENTRO = descripcion;

                            var url = "/odataent/odata2.svc/";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            /*oModel.create("/T_CENTRO_COSTO_PRDs", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);	
                            var oHeaders = { 'X-CSRF-Token': this.token };
                            $.ajax(this.varTableURL + "/" + this.varTableT_CENTRO_COSTO, {
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    dialog2.setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se registró con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se ingresó correctamente el centro de costo " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.obtenerCentroCosto();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    dialog2.setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se registró el centro de costo " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            });
                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere ingresar todos los campos."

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
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: 'Cancelar',
                    icon: "sap-icon://sys-cancel",
                    press: function () {
                        dialog2.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
        onPressCrearArea: function (evt) {
            var dialog2 = new sap.m.Dialog({
                title: 'Crear Área',
                icon: "sap-icon://citizen-connect",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "ID Área : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idID",
                            placeholder: "Ingrese ID de área (10) ...",
                            maxLength: 11,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            placeholder: "Ingrese descripción (100) ...",
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idDes"),
                            sap.ui.getCore().byId("idID")
                        ];
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            dialog2.setBusy(true);
                            var llave = {};
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();
                            var id = sap.ui.getCore().byId("idID").getValue();
                            llave.ID_AREA = id;
                            llave.DES_AREA = descripcion;

                            var url = "/odataent/odata2.svc/";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            /*oModel.create("/T_AREA_PRDs", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);	
                            var oHeaders = { 'X-CSRF-Token': this.token };
                            $.ajax(this.varTableURL + "/" + this.varTableT_AREA, {
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    dialog2.setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se registró con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se ingresó correctamente el área " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.obtenerArea();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    dialog2.setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se registró el área " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            });
                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere ingresar todos los campos."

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
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: 'Cancelar',
                    icon: "sap-icon://sys-cancel",
                    press: function () {
                        dialog2.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
        onPressCrearCajaChica: function (evt) {
            var dialog2 = new sap.m.Dialog({
                title: 'Crear Caja Chica',
                icon: "sap-icon://sap-box",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "ID Caja chica : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idID",
                            placeholder: "Ingrese ID de caja chica (4) ...",
                            maxLength: 4,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            placeholder: "Ingrese descripción (100) ...",
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idDes"),
                            sap.ui.getCore().byId("idID")
                        ];
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            dialog2.setBusy(true);
                            var llave = {};
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();
                            var id = sap.ui.getCore().byId("idID").getValue();
                            llave.ID_CAJA = id;
                            llave.DES_CAJA = descripcion;

                            var url = "/odataent/odata2.svc/";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            /*oModel.create("/T_CAJA_CHICA_PRDs", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);	
                            var oHeaders = { 'X-CSRF-Token': this.token };
                            $.ajax(this.varTableURL + "/" + this.varTableT_CAJA_CHICA, {
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    dialog2.setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se registró con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se ingresó correctamente la caja chica " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.obtenerCajaChica();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    dialog2.setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se registró la caja chica " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            });
                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere ingresar todos los campos."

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
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: 'Cancelar',
                    icon: "sap-icon://sys-cancel",
                    press: function () {
                        dialog2.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
        onPressCreaComprobante: function (evt) {
            var dialog2 = new sap.m.Dialog({
                title: 'Crear Comprobante',
                icon: "sap-icon://sales-order-item",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "ID Comprobante : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idID",
                            placeholder: "Ingrese ID de Comprobante (2) ...",
                            maxLength: 4,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            placeholder: "Ingrese descripción (100) ...",
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idDes"),
                            sap.ui.getCore().byId("idID")
                        ];
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            dialog2.setBusy(true);
                            var llave = {};
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();
                            var id = sap.ui.getCore().byId("idID").getValue();
                            llave.ID_COMPROBANTE = id;
                            llave.DES_COMPROBANTE = descripcion;

                            var url = "/odataent/odata2.svc/";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            /*oModel.create("/T_COMPROBANTE_PRDs", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);	
                            var oHeaders = { 'X-CSRF-Token': this.token };
                            $.ajax(this.varTableURL + "/" + this.varTableT_COMPROBANTE, {
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    dialog2.setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se registró con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se ingresó correctamente el comprobante " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.obtenerComprobante();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    dialog2.setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se registró el comprobante " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            });
                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere ingresar todos los campos."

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
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: 'Cancelar',
                    icon: "sap-icon://sys-cancel",
                    press: function () {
                        dialog2.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
        onPressCreaConceptoPago: function (evt) {
            var dialog2 = new sap.m.Dialog({
                title: 'Crear Concepto de pago',
                icon: "sap-icon://travel-expense-report",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "ID Concepto de pago : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idID",
                            placeholder: "Ingrese ID de Concepto de pago (4) ...",
                            maxLength: 4,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            placeholder: "Ingrese descripción (100) ...",
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idDes"),
                            sap.ui.getCore().byId("idID")
                        ];
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            dialog2.setBusy(true);
                            var llave = {};
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();
                            var id = sap.ui.getCore().byId("idID").getValue();
                            llave.ID_CONCEPTO = id;
                            llave.DES_CONCEPTO = descripcion;

                            var url = "/odataent/odata2.svc/";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            /*oModel.create("/T_CONCEPTO_PAGO_PRDs", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);	
                            var oHeaders = { 'X-CSRF-Token': this.token };
                            $.ajax(this.varTableURL + "/" + this.varTableT_CONCEPTO_PAGO, {
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    dialog2.setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se registró con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se ingresó correctamente el concepto de pago " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.obtenerConceptoPago();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    dialog2.setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se registró el concepto de pago " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            });
                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere ingresar todos los campos."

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
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: 'Cancelar',
                    icon: "sap-icon://sys-cancel",
                    press: function () {
                        dialog2.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
        onPressCreaUsuarios: function (evt) {
            var model = this.getView().getModel("myParam");

            var checkBox03 = new sap.m.CheckBox({
                id: "idCheckBox03",
                text: "Activo",
                valueState: "Warning",
                selected: true,
                width: "200px",
                select: function (evt) {
                    var key = evt.getSource().getSelected();
                    if (key) {
                        sap.ui.getCore().byId("idCheckBox04").setSelected(false);
                    } else {
                        sap.ui.getCore().byId("idCheckBox04").setSelected(true);
                    }
                }
            });

            var checkBox04 = new sap.m.CheckBox({
                id: "idCheckBox04",
                text: "No Activo",
                valueState: "Warning",
                selected: false,
                width: "auto",
                select: function (evt) {
                    var key = evt.getSource().getSelected();
                    if (key) {
                        sap.ui.getCore().byId("idCheckBox03").setSelected(false);
                    } else {
                        sap.ui.getCore().byId("idCheckBox03").setSelected(true);
                    }
                }
            });

            sap.ui.getCore().setModel(model);
            var buttonSeccion1 = new sap.m.SegmentedButton({
                selectedKey: "idOcultar",
                width: "70%"
            });
            var buttonSeccion2 = new sap.m.SegmentedButton({
                selectedKey: "idOcultar",
                width: "70%"
            });
            var buttonSeccion3 = new sap.m.SegmentedButton({
                selectedKey: "idOcultar",
                width: "70%"
            });
            var buttonSeccion4 = new sap.m.SegmentedButton({
                selectedKey: "idOcultar",
                width: "70%"
            });
            var buttonSeccion5 = new sap.m.SegmentedButton({
                selectedKey: "idOcultar",
                width: "70%"
            });
            var item = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://unlocked",
                text: "Dar acceso",
                key: "idMostrar"
            });
            var item2 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://unlocked",
                text: "Dar acceso",
                key: "idMostrar"
            });
            var item3 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://unlocked",
                text: "Dar acceso",
                key: "idMostrar"
            });
            var item4 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://unlocked",
                text: "Dar acceso",
                key: "idMostrar"
            });
            var item5 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://unlocked",
                text: "Dar acceso",
                key: "idMostrar"
            });
            buttonSeccion1.addItem(item);
            buttonSeccion2.addItem(item2);
            buttonSeccion3.addItem(item3);
            buttonSeccion4.addItem(item4);
            buttonSeccion5.addItem(item5);
            item = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://locked",
                text: "Restringir",
                key: "idOcultar"
            });
            item2 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://locked",
                text: "Restringir",
                key: "idOcultar"
            });
            item3 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://locked",
                text: "Restringir",
                key: "idOcultar"
            });
            item4 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://locked",
                text: "Restringir",
                key: "idOcultar"
            });
            item5 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://locked",
                text: "Restringir",
                key: "idOcultar"
            });
            buttonSeccion1.addItem(item);
            buttonSeccion2.addItem(item2);
            buttonSeccion3.addItem(item3);
            buttonSeccion4.addItem(item4);
            buttonSeccion5.addItem(item5);
            var dialog2 = new sap.m.Dialog({
                title: 'Crear usuario',
                icon: "sap-icon://customer-and-supplier",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "950px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Login web : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idLogin",
                            placeholder: "Ingrese login web (30) ...",
                            maxLength: 30,
                            width: "70%",
                            editable: true,
                            liveChange: function (evt) {
                                var varUsuario = sap.ui.getCore().byId("idLogin").getValue();
                                var filters = [];
                                var filter;
                                filter = new sap.ui.model.Filter("USR_LOGIN", sap.ui.model.FilterOperator.EQ, varUsuario);
                                filters.push(filter);
                                var url = "/odataent/odata2.svc";
                                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                                /*oModel.read("/T_USUARIO_PRDs?$format=json", {
                                    filters: filters,*/
                                $.ajax({
                                    type: "GET",
                                    url: this.varTableURL + "/" + this.varTableT_USUARIO + "?$format=json&$filter=USR_LOGIN eq '" + varUsuario + "'",
                                    success: function (response) {

                                        var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                                        var tamTabla = oModelJSON.getData().length;

                                        if (tamTabla === 0) {
                                            sap.ui.getCore().byId("idLogin").setValueState("None");
                                            this.validarUsuarioBD = "0";
                                        } else {
                                            sap.ui.getCore().byId("idLogin").setValueState("Error");
                                            sap.ui.getCore().byId("idLogin").setValueStateText("Este usuario ya existe en la base de datos");
                                            this.validarUsuarioBD = "1";
                                        }
                                    }.bind(this),
                                    error: function (oError) {
                                    }.bind(this)
                                });
                            }.bind(this),
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Nombre Usu. : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idNomUsu",
                            placeholder: "Ingrese Nombre de usuario (30) ...",
                            maxLength: 30,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Email : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idCorreo",
                            value: "",
                            width: "45%",
                            editable: true
                        }),
                        new sap.m.Button({
                            type: "Emphasized",
                            text: "Reiniciar envío",
                            width: "25%",
                            icon: "sap-icon://refresh",
                            visible: true,
                            enabled: false,
                            press: function () {

                            }.bind(this)
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Estado : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            checkBox03,
                            checkBox04
                        ]
                    }),
                    new sap.m.Toolbar({
                        width: "100%",
                        content: [
                            new sap.m.Label({
                                text: "Área :",
                                textAlign: "Right",
                                width: "30%"
                            }),
                            new sap.m.ComboBox({
                                id: "idArea",
                                valueStateText: "Se requiere seleccionar un área.",
                                placeholder: "Seleccione área ...", // string
                                items: {
                                    path: "/areaSolicitud",
                                    template: new sap.ui.core.Item({
                                        key: "{id}",
                                        text: "{id} - {des}"
                                    })
                                },
                                width: "70%"
                            })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Entregas/viáticos pendientes máximos : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idMontoEnt",
                            type: "Number",
                            value: 2,
                            placeholder: "Ingrese límite pendiente ...",
                            maxLength: 3,
                            width: "10%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Bandeja de solicitudes : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            buttonSeccion1
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Bandeja de anticipos : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            buttonSeccion2
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Liberador de anticipos/liquidaciones : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            buttonSeccion3
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Bandeja de liquidaciones : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            buttonSeccion4
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Administrador de datos : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            buttonSeccion5
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idLogin"),
                            sap.ui.getCore().byId("idNomUsu"),
                            sap.ui.getCore().byId("idCorreo"),
                            sap.ui.getCore().byId("idMontoEnt")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idArea")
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
                            if (this.validarUsuarioBD === "0") {

                                dialog2.setBusy(true);
                                var llave = {};
                                var key01 = buttonSeccion1.getSelectedKey();
                                if (key01 === "idMostrar") {
                                    llave.BAND_S_CHECK = "x";
                                } else {
                                    llave.BAND_S_CHECK = "";
                                }
                                var key02 = buttonSeccion2.getSelectedKey();
                                if (key02 === "idMostrar") {
                                    llave.BAND_A_CHECK = "x";
                                } else {
                                    llave.BAND_A_CHECK = "";
                                }
                                var key03 = buttonSeccion3.getSelectedKey();
                                if (key03 === "idMostrar") {
                                    llave.LIB_CHECK = "x";
                                } else {
                                    llave.LIB_CHECK = "";
                                }
                                var key04 = buttonSeccion3.getSelectedKey();
                                if (key04 === "idMostrar") {
                                    llave.BAND_L_CHECK = "x";
                                } else {
                                    llave.BAND_L_CHECK = "";
                                }
                                var key05 = buttonSeccion5.getSelectedKey();
                                if (key05 === "idMostrar") {
                                    llave.ADM_DATOS = "x";
                                } else {
                                    llave.ADM_DATOS = "";
                                }

                                var box03 = checkBox03.getSelected();
                                if (box03) {
                                    llave.ESTADO_USER = "A";
                                } else {
                                    llave.ESTADO_USER = "I";
                                }

                                llave.NOMBRE = sap.ui.getCore().byId("idNomUsu").getValue();
                                llave.E_MAIL = sap.ui.getCore().byId("idCorreo").getValue();
                                llave.ESTADO_PASS = "0";

                                var USR_LOGIN = sap.ui.getCore().byId("idLogin").getValue().trim();
                                var USR_SAP = "1";
                                llave.USR_LOGIN = sap.ui.getCore().byId("idLogin").getValue().trim();
                                llave.USR_SAP = "1";
                                llave.MONTO_ENT = sap.ui.getCore().byId("idMontoEnt").getValue();
                                llave.AREA = sap.ui.getCore().byId("idArea").getSelectedItem().getKey();
                                var url = "/odataent/odata2.svc";
                                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                                /*oModel.create("/T_USUARIO_PRDs", llave, {*/
                                var oVectorJSON = JSON.stringify(llave);	
                                var oHeaders = { 'X-CSRF-Token': this.token };
                                $.ajax(this.varTableURL + "/" + this.varTableT_USUARIO, {
                                    headers: oHeaders,
                                    data: oVectorJSON,
                                    type: "POST",
                                    contentType: "application/json",
                                    dataType: "json",
                                    success: function (data) {
                                        dialog2.setBusy(false);
                                        this.obtenerUsuarios();
                                        dialog2.close();
                                        var dialogA = new sap.m.Dialog({
                                            title: "Se registró con éxito",
                                            type: "Message",
                                            state: "Success",
                                            content: new sap.m.Text({
                                                text: "Se ingresó correctamente el usuario " + USR_LOGIN + "."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "OK",
                                                type: "Accept",
                                                press: function () {
                                                    dialogA.close();
                                                }.bind(this)
                                            }),
                                            afterClose: function (response) {
                                                dialogA.destroy();
                                            }.bind(this)

                                        });
                                        dialogA.open();
                                    }.bind(this),
                                    error: function (data) {
                                        dialog2.setBusy(false);
                                        var dialogA = new sap.m.Dialog({
                                            title: "Se ha generado un error",
                                            type: "Message",
                                            state: "Error",
                                            content: new sap.m.Text({
                                                text: "No se ingresó correctamente el usuario " + USR_LOGIN + "."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "OK",
                                                type: "Accept",
                                                press: function () {
                                                    dialogA.close();
                                                }
                                            }),
                                            afterClose: function (response) {
                                                dialogA.destroy();
                                            }.bind(this)
                                        });
                                        dialogA.open();
                                    }.bind(this)
                                });
                            } else {
                                var dialog = new sap.m.Dialog({
                                    title: "Alerta",
                                    type: "Message",
                                    state: "Warning",
                                    content: new sap.m.Text({
                                        text: "El usuario ya existe en la base de datos."

                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "Aceptar",
                                        type: "Emphasized",
                                        press: function () {
                                            sap.ui.getCore().byId("idLogin").setValueState("Error");
                                            sap.ui.getCore().byId("idLogin").setValueStateText("Este usuario ya existe en la base de datos");
                                            dialog.close();
                                            dialog.destroy();

                                        }
                                    }),
                                    afterClose: function () {
                                        dialog.destroy();
                                    }
                                });

                                dialog.open();
                            }
                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere seleccionar/ingresar todos los campos."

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
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: 'Cancelar',
                    icon: "sap-icon://sys-cancel",
                    press: function () {
                        dialog2.close();
                    }.bind(this)
                }),
                afterOpen: function () {
                    var selects = [
                        sap.ui.getCore().byId("idArea")
                    ];
                    var firstItem;
                    jQuery.each(selects, function (i, select) {
                        select.getBinding("items").refresh(true);
                        firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);
                    });
                }.bind(this),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
        onPressCreaUsuariosrend: function(e) {

            var t = this.getView().getModel("myParam");

            sap.ui.getCore().setModel(t);

            var a = new sap.m.Dialog({

                title: "Crear usuario rendidor",

                icon: "sap-icon://customer-and-supplier",

                type: "Message",

                draggable: true,

                resizable: true,

                contentWidth: "950px",

                content: [new sap.m.Toolbar({

                    height: "auto",

                    width: "100%",

                    content: [new sap.m.Label({

                        text: "Usuario : ",

                        textAlign: "Right",

                        width: "30%"

                    }), new sap.m.Input({

                        id: "idUsuario",

                        placeholder: "Ingrese usuario (30) ...",

                        maxLength: 30,

                        width: "70%",

                        editable: true,

                        liveChange: function(e) {

                            var t = sap.ui.getCore().byId("idUsuario").getValue();

                            var a = [];

                            var s;

                            s = new sap.ui.model.Filter("USR_SAP",sap.ui.model.FilterOperator.EQ,t);

                            a.push(s);

                            var n = "/odataent/odata2.svc";

                            var o = new sap.ui.model.odata.v2.ODataModel(n,true);

                            $.ajax({

                                type: "GET",

                                url: this.varTableURL + "/" + this.varTableT_USUARIOREND + "?$format=json&$filter=USR_SAP eq '" + t + "'",

                                success: function(e) {

                                    var t = new sap.ui.model.json.JSONModel(e.value);

                                    var a = t.getData().length;

                                    if (a === 0) {

                                        sap.ui.getCore().byId("idUsuario").setValueState("None");

                                        this.validarUsuarioBD = "0"

                                    } else {

                                        sap.ui.getCore().byId("idUsuario").setValueState("Error");

                                        sap.ui.getCore().byId("idUsuario").setValueStateText("Este usuario ya existe en la base de datos");

                                        this.validarUsuarioBD = "1"

                                    }

                                }

                                .bind(this),

                                error: function(e) {}

                                .bind(this)

                            })

                        }

                        .bind(this)

                    })]

                })],

                beginButton: new sap.m.Button({

                    text: "Guardar",

                    icon: "sap-icon://save",

                    press: function() {

                        var e = true;

                        var t = [sap.ui.getCore().byId("idUsuario")];

                        jQuery.each(t, function(t, a) {

                            if (!a.getValue()) {

                                a.setValueState("Error");

                                e = false

                            } else {

                                a.setValueState("None")

                            }

                        });

                        if (e) {

                            if (this.validarUsuarioBD === "0") {

                                a.setBusy(true);

                                var s = {};

                                var n = sap.ui.getCore().byId("idUsuario").getValue().trim();

                                s.USR_SAP = sap.ui.getCore().byId("idUsuario").getValue().trim();

                                var o = "/odataent/odata2.svc";

                                var i = new sap.ui.model.odata.v2.ODataModel(o,true);

                                var r = JSON.stringify(s);

                                var l = {

                                    "X-CSRF-Token": this.token

                                };

                                $.ajax(this.varTableURL + "/" + this.varTableT_USUARIOREND, {

                                    headers: l,

                                    data: r,

                                    type: "POST",

                                    contentType: "application/json",

                                    dataType: "json",

                                    success: function(e) {

                                        a.setBusy(false);

                                        this.obtenerUsuarios();

                                        a.close();

                                        var t = new sap.m.Dialog({

                                            title: "Se registró con éxito",

                                            type: "Message",

                                            state: "Success",

                                            content: new sap.m.Text({

                                                text: "Se ingresó correctamente el usuario " + n + "."

                                            }),

                                            beginButton: new sap.m.Button({

                                                text: "OK",

                                                type: "Accept",

                                                press: function() {

                                                    this.obtenerUsuariosREND();

                                                    t.close()

                                                }

                                                .bind(this)

                                            }),

                                            afterClose: function(e) {

                                                t.destroy()

                                            }

                                            .bind(this)

                                        });

                                        t.open()

                                    }

                                    .bind(this),

                                    error: function(e) {

                                        a.setBusy(false);

                                        var t = new sap.m.Dialog({

                                            title: "Se ha generado un error",

                                            type: "Message",

                                            state: "Error",

                                            content: new sap.m.Text({

                                                text: "No se ingresó correctamente el usuario " + n + "."

                                            }),

                                            beginButton: new sap.m.Button({

                                                text: "OK",

                                                type: "Accept",

                                                press: function() {

                                                    t.close()

                                                }

                                            }),

                                            afterClose: function(e) {

                                                t.destroy()

                                            }

                                            .bind(this)

                                        });

                                        t.open()

                                    }

                                    .bind(this)

                                })

                            } else {

                                var c = new sap.m.Dialog({

                                    title: "Alerta",

                                    type: "Message",

                                    state: "Warning",

                                    content: new sap.m.Text({

                                        text: "El usuario ya existe en la base de datos."

                                    }),

                                    beginButton: new sap.m.Button({

                                        text: "Aceptar",

                                        type: "Emphasized",

                                        press: function() {

                                            sap.ui.getCore().byId("idLogin").setValueState("Error");

                                            sap.ui.getCore().byId("idLogin").setValueStateText("Este usuario ya existe en la base de datos");

                                            c.close();

                                            c.destroy()

                                        }

                                    }),

                                    afterClose: function() {

                                        c.destroy()

                                    }

                                });

                                c.open()

                            }

                        } else {

                            var c = new sap.m.Dialog({

                                title: "Alerta",

                                type: "Message",

                                state: "Warning",

                                content: new sap.m.Text({

                                    text: "Se requiere seleccionar/ingresar todos los campos."

                                }),

                                beginButton: new sap.m.Button({

                                    text: "Aceptar",

                                    type: "Emphasized",

                                    press: function() {

                                        c.close();

                                        c.destroy()

                                    }

                                }),

                                afterClose: function() {

                                    c.destroy()

                                }

                            });

                            c.open()

                        }

                    }

                    .bind(this)

                }),

                endButton: new sap.m.Button({

                    text: "Cancelar",

                    icon: "sap-icon://sys-cancel",

                    press: function() {

                        a.close()

                    }

                    .bind(this)

                }),

                afterOpen: function() {}

                .bind(this),

                afterClose: function() {

                    a.destroy()

                }

            });

            a.open()

        },
        pressAgreUsuariorenduni: function(e) {

            var t = this.getView().getModel("myParam");
            var a = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(t);
            var s = new sap.ui.table.Table({

                visibleRowCount: 7,

                alternateRowColors: true,

                selectionMode: "None",

                width: "100%",

                rows: "{myParam>/listTablaUseruni}"

            });

            s.addColumn(new sap.ui.table.Column({

                width: "50%",

                hAlign: "Center",

                label: new sap.m.Text({

                    text: "Usuario rendidor"

                }),

                template: new sap.m.Text({

                    text: "{myParam>USR_SAP}"

                })

            }));

            s.addColumn(new sap.ui.table.Column({

                width: "50%",

                hAlign: "Center",

                label: new sap.m.Text({

                    text: ""

                }),

                template: new sap.m.Button({

                    width: "100%",

                    text: "Eliminar",

                    type: "Reject",

                    icon: "sap-icon://delete",

                    press: function(e) {

                        n.setBusy(true);

                        var t = e.getSource();

                        var a = t.getBindingContext("myParam");

                        var s = a.getObject();

                        var o = s.USR_LOGIN;

                        var i = s.ID;

                        var r = "/odataent/odata2.svc/";

                        var l = new sap.ui.model.odata.v2.ODataModel(r,true);

                        var c = {

                            "X-CSRF-Token": this.token

                        };

                        var r = "/odataent/odata2.svc/";

                        var d = this.getView().getModel("myParam");

                        var l = new sap.ui.model.odata.v2.ODataModel(r,true);

                        var t = e.getSource();

                        var a = t.getBindingContext("myParam");

                        var s = a.getObject();

                        var u = new sap.m.Dialog({

                            title: "Mensaje de confirmación",

                            type: "Message",

                            state: "Information",

                            content: new sap.m.Text({

                                text: "¿Seguró que desea eliminar el usuario rendidor " + s.USR_SAP + "?"

                            }),

                            beginButton: new sap.m.Button({

                                text: "Sí",

                                type: "Accept",

                                press: function() {

                                    u.close();

                                    $.ajax(this.varTableURL + "/" + this.varTableT_USUARIORENDUNI + "(ID=" + s.ID + ")", {

                                        type: "DELETE",

                                        headers: c,

                                        contentType: "application/json",

                                        dataType: "json",

                                        success: function(e) {

                                            this.obtenerUsuariosRENDUNI2(o);

                                            n.setBusy(false);

                                            n.close();

                                            var t = new sap.m.Dialog({

                                                title: "Se eliminó con éxito",

                                                type: "Message",

                                                state: "Success",

                                                content: new sap.m.Text({

                                                    text: "Se eliminó correctamente el usuario " + s.USR_SAP + "."

                                                }),

                                                beginButton: new sap.m.Button({

                                                    text: "OK",

                                                    type: "Accept",

                                                    press: function() {

                                                        t.close()

                                                    }

                                                    .bind(this)

                                                }),

                                                afterClose: function(e) {

                                                    t.destroy()

                                                }

                                                .bind(this)

                                            });

                                            t.open()

                                        }

                                        .bind(this),

                                        error: function(e) {

                                            n.setBusy(false);

                                            var t = new sap.m.Dialog({

                                                title: "Se ha generado un error",

                                                type: "Message",

                                                state: "Error",

                                                content: new sap.m.Text({

                                                    text: "No se actualizó correctamente el usuario " + s.USR_LOGIN + "."

                                                }),

                                                beginButton: new sap.m.Button({

                                                    text: "OK",

                                                    type: "Accept",

                                                    press: function() {

                                                        t.close()

                                                    }

                                                }),

                                                afterClose: function(e) {

                                                    t.destroy()

                                                }

                                                .bind(this)

                                            });

                                            t.open();

                                            n.close()

                                        }

                                        .bind(this)

                                    })

                                }

                                .bind(this)

                            }),

                            endButton: new sap.m.Button({

                                text: "No",

                                type: "Accept",

                                press: function() {

                                    u.close()

                                }

                            }),

                            afterClose: function(e) {

                                u.destroy()

                            }
                            .bind(this)
                        });
                        u.open()
                    }
                    .bind(this)
                })
            }));
            s.setModel(a, "myParam");
            var n = new sap.m.Dialog({
                title: "Ingresar usuario rendidor",
                icon: "sap-icon://customer-and-supplier",
                type: "Message",
                draggable: true,
                resizable: true,
                contentWidth: "490px",
                content: [new sap.m.Toolbar({
                    height: "auto",
                    width: "100%",
                    content: [new sap.m.Label({
                        text: "Login web : ",
                        textAlign: "Right",
                        width: "30%"
                    }), new sap.m.Input({
                        id: "idLogin",
                        placeholder: "Ingrese login web (30) ...",
                        maxLength: 30,
                        width: "70%",
                        editable: false,
                        value: e
                    })]
                }), new sap.m.Toolbar({
                    width: "100%",
                    content: [new sap.m.Label({
                        text: "Usuario Rendidor :",
                        textAlign: "Right",
                        width: "30%"
                    }), new sap.m.ComboBox({
                        id: "idUdserR",
                        valueStateText: "Se requiere Usuario Rendidor.",
                        placeholder: "Seleccione área ...",
                        items: {
                            path: "/usuariosADMREND",
                            template: new sap.ui.core.Item({
                                key: "{USR_SAP}",
                                text: "{USR_SAP}"
                            })
                        },
                        width: "45%"
                    }), new sap.m.Button({
                        type: "Emphasized",
                        text: "Añadir Usuario",
                        width: "25%",
                        icon: "sap-icon://add",
                        visible: true,
                        press: function() {
                            n.setBusy(true);
                            var e = true;
                            var t = [sap.ui.getCore().byId("idLogin")];
                            var a = [sap.ui.getCore().byId("idUdserR")];
                            jQuery.each(t, function(t, a) {
                                if (!a.getValue()) {
                                    a.setValueState("Error");
                                    e = false
                                } else {
                                    a.setValueState("None")
                                }
                            });
                            jQuery.each(a, function(t, a) {
                                if (!a.getSelectedItem()) {
                                    a.setValueState("Error");
                                    e = false
                                } else {
                                    a.setValueState("None")
                                }
                            });
                            if (e) {
                                var s = {};
                                s.USR_LOGIN = sap.ui.getCore().byId("idUdserR").getSelectedItem().getKey();
                                s.USR_SAP = sap.ui.getCore().byId("idLogin").getValue();
                                var o = sap.ui.getCore().byId("idLogin").getValue();
                                var i = sap.ui.getCore().byId("idUdserR").getSelectedItem().getKey();
                                var r = "/odataent/odata2.svc";
                                var l = new sap.ui.model.odata.v2.ODataModel(r,true);
                                var c = JSON.stringify(s);
                                var d = {
                                    "X-CSRF-Token": this.token
                                };

                                $.ajax({
                                    type: "GET",
                                    url: this.varTableURL + "/" + this.varTableT_USUARIORENDUNI + "?$top=1&$orderby=ID desc",
                                    success: function(e) {
                                        console.log(e.value);
                                        var t = e.value;
                                        var a = parseInt(t[0].ID) + 1;
                                        var s = {};
                                        s.ID = a;
                                        s.USR_LOGIN = o;
                                        s.USR_SAP = i;
                                        var r = JSON.stringify(s);
                                        var l = {
                                            "X-CSRF-Token": this.token
                                        };
                                        $.ajax(this.varTableURL + "/" + this.varTableT_USUARIORENDUNI, {
                                            headers: l,
                                            data: r,
                                            type: "POST",
                                            contentType: "application/json",
                                            dataType: "json",
                                            success: function(e) {
                                                n.setBusy(false);
                                                this.obtenerUsuariosRENDUNI2(o);
                                                var t = new sap.m.Dialog({
                                                    title: "Se registró con éxito",
                                                    type: "Message",
                                                    state: "Success",
                                                    content: new sap.m.Text({
                                                        text: "Se ingresó correctamente el usuario " + o + " - " + i + "."
                                                    }),
                                                    beginButton: new sap.m.Button({
                                                        text: "OK",
                                                        type: "Accept",
                                                        press: function() {
                                                            t.close()
                                                        }
                                                        .bind(this)
                                                    }),
                                                    afterClose: function(e) {
                                                        t.destroy()
                                                    }
                                                    .bind(this)
                                                });
                                                t.open()
                                            }
                                            .bind(this),
                                            error: function(e) {
                                                n.setBusy(false);
                                                var t = new sap.m.Dialog({
                                                    title: "Se ha generado un error",
                                                    type: "Message",
                                                    state: "Error",
                                                    content: new sap.m.Text({
                                                        text: "No se ingresó correctamente el usuario " + o + " - " + i + "."
                                                    }),
                                                    beginButton: new sap.m.Button({
                                                        text: "OK",
                                                        type: "Accept",
                                                        press: function() {
                                                            t.close()
                                                        }
                                                    }),
                                                    afterClose: function(e) {
                                                        t.destroy()
                                                    }
                                                    .bind(this)
                                                });
                                                t.open()
                                            }
                                            .bind(this)
                                        })
                                    }
                                    .bind(this),
                                    error: function(e) {}
                                    .bind(this)
                                })
                            } else {
                                var u = new sap.m.Dialog({
                                    title: "Alerta",
                                    type: "Message",
                                    state: "Warning",
                                    content: new sap.m.Text({
                                        text: "Se requiere seleccionar/ingresar todos los campos."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "Aceptar",
                                        type: "Emphasized",
                                        press: function() {
                                            u.close();
                                            u.destroy()
                                        }
                                    }),
                                    afterClose: function() {
                                        u.destroy()
                                    }
                                });
                                u.open()
                            }
                        }
                        .bind(this)
                    })]
                }), s],
                endButton: new sap.m.Button({
                    text: "Cancelar",
                    icon: "sap-icon://sys-cancel",
                    press: function() {
                        n.close()
                    }
                    .bind(this)
                }),
                afterOpen: function() {
                    var e = [sap.ui.getCore().byId("idUdserR")];
                    var t;
                    jQuery.each(e, function(e, a) {
                        a.getBinding("items").refresh(true);
                        t = a.getItems()[0];
                        a.setSelectedItem(t, true)
                    })
                }
                .bind(this),
                afterClose: function() {
                    n.destroy()
                }
            });
            n.open()
        },
        onPressEditarUsuarios: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);

            var selectedCheck03, selectedCheck04;
            if (objeto.ESTADO_USER === "A") {
                selectedCheck03 = true;
                selectedCheck04 = false;
            } else {
                selectedCheck03 = false;
                selectedCheck04 = true;
            }

            var checkBox03 = new sap.m.CheckBox({
                id: "idCheckBox03",
                text: "Activo",
                valueState: "Warning",
                selected: selectedCheck03,
                width: "200px",
                select: function (evt) {
                    var key = evt.getSource().getSelected();
                    if (key) {
                        sap.ui.getCore().byId("idCheckBox04").setSelected(false);
                    } else {
                        sap.ui.getCore().byId("idCheckBox04").setSelected(true);
                    }
                }
            });

            var checkBox04 = new sap.m.CheckBox({
                id: "idCheckBox04",
                text: "No Activo",
                valueState: "Warning",
                selected: selectedCheck04,
                width: "auto",
                select: function (evt) {
                    var key = evt.getSource().getSelected();
                    if (key) {
                        sap.ui.getCore().byId("idCheckBox03").setSelected(false);
                    } else {
                        sap.ui.getCore().byId("idCheckBox03").setSelected(true);
                    }
                }
            });

            var seccion1 = "";
            if (objeto.BAND_S_CHECK === "x") {
                seccion1 = "idMostrar";
            } else {
                seccion1 = "idOcultar";
            }
            var seccion2 = "";
            if (objeto.BAND_A_CHECK === "x") {
                seccion2 = "idMostrar";
            } else {
                seccion2 = "idOcultar";
            }
            var seccion3 = "";
            if (objeto.LIB_CHECK === "x") {
                seccion3 = "idMostrar";
            } else {
                seccion3 = "idOcultar";
            }
            var seccion4 = "";
            if (objeto.BAND_L_CHECK === "x") {
                seccion4 = "idMostrar";
            } else {
                seccion4 = "idOcultar";
            }
            var seccion5 = "";
            if (objeto.ADM_DATOS === "x") {
                seccion5 = "idMostrar";
            } else {
                seccion5 = "idOcultar";
            }
            var buttonSeccion1 = new sap.m.SegmentedButton({
                selectedKey: seccion1,
                width: "70%"
            });
            var buttonSeccion2 = new sap.m.SegmentedButton({
                selectedKey: seccion2,
                width: "70%"
            });
            var buttonSeccion3 = new sap.m.SegmentedButton({
                selectedKey: seccion3,
                width: "70%"
            });
            var buttonSeccion4 = new sap.m.SegmentedButton({
                selectedKey: seccion4,
                width: "70%"
            });
            var buttonSeccion5 = new sap.m.SegmentedButton({
                selectedKey: seccion5,
                width: "70%"
            });
            var item = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://unlocked",
                text: "Dar acceso",
                key: "idMostrar"
            });
            var item2 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://unlocked",
                text: "Dar acceso",
                key: "idMostrar"
            });
            var item3 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://unlocked",
                text: "Dar acceso",
                key: "idMostrar"
            });
            var item4 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://unlocked",
                text: "Dar acceso",
                key: "idMostrar"
            });
            var item5 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://unlocked",
                text: "Dar acceso",
                key: "idMostrar"
            });
            buttonSeccion1.addItem(item);
            buttonSeccion2.addItem(item2);
            buttonSeccion3.addItem(item3);
            buttonSeccion4.addItem(item4);
            buttonSeccion5.addItem(item5);
            item = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://locked",
                text: "Restringir",
                key: "idOcultar"
            });
            item2 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://locked",
                text: "Restringir",
                key: "idOcultar"
            });
            item3 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://locked",
                text: "Restringir",
                key: "idOcultar"
            });
            item4 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://locked",
                text: "Restringir",
                key: "idOcultar"
            });
            item5 = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://locked",
                text: "Restringir",
                key: "idOcultar"
            });
            buttonSeccion1.addItem(item);
            buttonSeccion2.addItem(item2);
            buttonSeccion3.addItem(item3);
            buttonSeccion4.addItem(item4);
            buttonSeccion5.addItem(item5);
            var dialog2 = new sap.m.Dialog({
                title: 'Editar usuario ' + objeto.USR_LOGIN + ' - ' + objeto.USR_SAP,
                icon: "sap-icon://customer-and-supplier",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "950px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Login web : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idLogin",
                            value: objeto.USR_LOGIN,
                            placeholder: "Ingrese login web (30) ...",
                            maxLength: 30,
                            width: "70%",
                            editable: false
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Nombre Usu. : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idNomUsu",
                            value: objeto.NOMBRE,
                            placeholder: "Ingrese Nombre de usuario (30) ...",
                            maxLength: 30,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Email : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idCorreo",
                            value: objeto.E_MAIL,
                            width: "45%",
                            editable: true
                        }),
                        new sap.m.Button({
                            type: "Emphasized",
                            text: "Reiniciar envío",
                            width: "25%",
                            icon: "sap-icon://refresh",
                            visible: true,
                            enabled: true,
                            press: function () {

                                this.getView().setBusy(true);

                                var llave = {};
                                llave.ESTADO_PASS = "1";

                                var USR_LOGIN = sap.ui.getCore().byId("idLogin").getValue();
                                var USR_SAP = objeto.USR_SAP;;

                                var url = "/odataent/odata2.svc";
                                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                                /*oModel.update("/T_USUARIO_PRDs(USR_LOGIN='" + USR_LOGIN + "',USR_SAP='" + USR_SAP + "')", llave, {*/
                                var oVectorJSON = JSON.stringify(llave);
                                var oHeaders = { 'X-CSRF-Token': this.token }
                                $.ajax(this.varTableURL + "/" + this.varTableT_USUARIO + "(USR_LOGIN='" + USR_LOGIN + "',USR_SAP='" + USR_SAP + "')", {
                                    type: 'PATCH',
                                    data: oVectorJSON,		
                                    headers: oHeaders,						
                                    contentType: "application/json",
                                    dataType: "json",
                                    success: function (data) {
                                        this.getView().setBusy(false);
                                        var dialogA = new sap.m.Dialog({
                                            title: "Se reinició con éxito",
                                            type: "Message",
                                            state: "Success",
                                            content: new sap.m.Text({
                                                text: "El usuario " + objeto.USR_LOGIN + " puede nuevamente generar su contraseña."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "OK",
                                                type: "Accept",
                                                press: function () {
                                                    this.obtenerUsuarios();
                                                    dialogA.close();
                                                }.bind(this)
                                            }),
                                            afterClose: function (response) {
                                                dialogA.destroy();
                                            }.bind(this)
                                        });
                                        dialogA.open();
                                    }.bind(this),
                                    error: function (data) {
                                        this.getView().setBusy(false);
                                        var dialogA = new sap.m.Dialog({
                                            title: "Se ha generado un error",
                                            type: "Message",
                                            state: "Error",
                                            content: new sap.m.Text({
                                                text: "No se reinició con exito."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "OK",
                                                type: "Accept",
                                                press: function () {
                                                    dialogA.close();
                                                }
                                            }),
                                            afterClose: function (response) {
                                                dialogA.destroy();
                                            }.bind(this)
                                        });
                                        dialogA.open();
                                    }.bind(this)
                                });
                            }.bind(this)
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Estado : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            checkBox03,
                            checkBox04
                        ]
                    }),
                    new sap.m.Toolbar({
                        width: "100%",
                        content: [
                            new sap.m.Label({
                                text: "Área :",
                                textAlign: "Right",
                                width: "30%"
                            }),
                            new sap.m.ComboBox({
                                id: "idArea",
                                valueStateText: "Se requiere seleccionar un área.",
                                placeholder: "Seleccione área ...", // string
                                items: {
                                    path: "/areaSolicitud",
                                    template: new sap.ui.core.Item({
                                        key: "{id}",
                                        text: "{id} - {des}"
                                    })
                                },
                                width: "70%"
                            })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Entregas/viáticos pendientes máximos : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idMontoEnt",
                            type: "Number",
                            value: parseInt(objeto.MONTO_ENT),
                            placeholder: "Ingrese límite pendiente ...",
                            maxLength: 3,
                            width: "10%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Bandeja de solicitudes : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            buttonSeccion1
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Bandeja de anticipos : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            buttonSeccion2
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Liberador de anticipos/liquidaciones : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            buttonSeccion3
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Bandeja de liquidaciones : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            buttonSeccion4
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Administrador de datos : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            buttonSeccion5
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var selects = [
                            sap.ui.getCore().byId("idArea")
                        ];
                        var inputs = [
                            sap.ui.getCore().byId("idMontoEnt")
                        ];
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                select.setValueState("Error");
                                canContinue = false;
                            } else {
                                select.setValueState("None");
                            }
                        });
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            dialog2.setBusy(true);
                            var llave = {};
                            var key01 = buttonSeccion1.getSelectedKey();
                            if (key01 === "idMostrar") {
                                llave.BAND_S_CHECK = "x";
                            } else {
                                llave.BAND_S_CHECK = "";
                            }
                            var key02 = buttonSeccion2.getSelectedKey();
                            if (key02 === "idMostrar") {
                                llave.BAND_A_CHECK = "x";
                            } else {
                                llave.BAND_A_CHECK = "";
                            }
                            var key03 = buttonSeccion3.getSelectedKey();
                            if (key03 === "idMostrar") {
                                llave.LIB_CHECK = "x";
                            } else {
                                llave.LIB_CHECK = "";
                            }
                            var key04 = buttonSeccion4.getSelectedKey();
                            if (key04 === "idMostrar") {
                                llave.BAND_L_CHECK = "x";
                            } else {
                                llave.BAND_L_CHECK = "";
                            }
                            var key05 = buttonSeccion5.getSelectedKey();
                            if (key05 === "idMostrar") {
                                llave.ADM_DATOS = "x";
                            } else {
                                llave.ADM_DATOS = "";
                            }

                            var box03 = checkBox03.getSelected();
                            if (box03) {
                                llave.ESTADO_USER = "A";
                            } else {
                                llave.ESTADO_USER = "I";
                            }

                            llave.NOMBRE = sap.ui.getCore().byId("idNomUsu").getValue();
                            llave.E_MAIL = sap.ui.getCore().byId("idCorreo").getValue();
                            llave.ESTADO_PASS = "0";

                            var USR_LOGIN = sap.ui.getCore().byId("idLogin").getValue();
                            var USR_SAP = objeto.USR_SAP;
                            llave.MONTO_ENT = sap.ui.getCore().byId("idMontoEnt").getValue();
                            llave.AREA = sap.ui.getCore().byId("idArea").getSelectedItem().getKey();
                            var url = "/odataent/odata2.svc";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            console.log(llave);
                            console.log("/T_USUARIO_PRDs(USR_LOGIN='" + USR_LOGIN + "',USR_SAP='" + USR_SAP + "')");

                            /*oModel.update("/T_USUARIO_PRDs(USR_LOGIN='" + USR_LOGIN + "',USR_SAP='" + USR_SAP + "')", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);
                            var oHeaders = { 'X-CSRF-Token': this.token }
                            $.ajax(this.varTableURL + "/" + this.varTableT_USUARIO + "(USR_LOGIN='" + USR_LOGIN + "',USR_SAP='" + USR_SAP + "')", {
                                type: 'PATCH',
                                data: oVectorJSON,		
                                headers: oHeaders,						
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    dialog2.setBusy(false);
                                    this.obtenerUsuarios();
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se registró con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se actualizó correctamente el usuario " + USR_LOGIN + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    console.log(data);
                                    dialog2.setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se actualizó correctamente el usuario " + USR_LOGIN + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            });
                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere seleccionar/ingresar todos los campos."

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
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: 'Cancelar',
                    icon: "sap-icon://sys-cancel",
                    press: function () {
                        dialog2.close();
                    }.bind(this)
                }),
                afterOpen: function () {
                    var selects = [
                        sap.ui.getCore().byId("idArea")
                    ];
                    var firstItem;
                    jQuery.each(selects, function (i, select) {
                        select.getBinding("items").refresh(true);
                        firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);
                    });
                    sap.ui.getCore().byId("idArea").setSelectedKey(objeto.AREA);
                }.bind(this),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
        btnInicio: function () {
            this.getRouter().navTo("Vista_Menu_Principal");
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
        obtenerCentroCosto: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_CENTRO_COSTO_PRDs", {*/
            console.log(this.varTableURL + "/" + this.varTableT_CENTRO_COSTO + "?$format=json");
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_CENTRO_COSTO + "?$format=json",
                success: function (response) {
                    console.log(response.value);
                    var tamano = response.value.length;
                    var centroCosto = response.value;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamano; i++) {
                        llave = {};
                        llave.des = centroCosto[i].DES_CENTRO;
                        llave.id = centroCosto[i].ID_CENTRO;
                        vector.push(llave);
                    }
                    oModelMyParam.setProperty("/centroCostoSolicitud", vector);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/centroCostoSolicitud", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_CENTRO_COSTO_PRDs",
                        "No se pudo obtener los centros de costos de la tabla T_CENTRO_COSTO_PRDs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        obtenerArea: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_AREA_PRDs", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_AREA + "?$format=json",
                success: function (response) {
                    console.log(response.value);
                    var tamano = response.value.length;
                    var centroCosto = response.value;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamano; i++) {
                        llave = {};
                        llave.des = centroCosto[i].DES_AREA;
                        llave.id = centroCosto[i].ID_AREA;
                        vector.push(llave);
                    }
                    oModelMyParam.setProperty("/areaSolicitud", vector);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/areaSolicitud", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_AREA_PRDs",
                        "No se pudo obtener las áreas de la tabla T_AREA_PRDs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        obtenerCajaChica: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_CAJA_CHICA_PRDs", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_CAJA_CHICA + "?$format=json",
                success: function (response) {
                    console.log(response.value);
                    var tamano = response.value.length;
                    var centroCosto = response.value;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamano; i++) {
                        llave = {};
                        llave.des = centroCosto[i].DES_CAJA;
                        llave.id = centroCosto[i].ID_CAJA;
                        vector.push(llave);
                    }
                    oModelMyParam.setProperty("/cajaChica", vector);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/cajaChica", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_CAJA_CHICA_PRDs",
                        "No se pudo obtener las cajas chicas de la tabla T_CAJA_CHICA_PRDs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        obtenerComprobante: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_COMPROBANTE_PRDs", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_COMPROBANTE + "?$format=json",
                success: function (response) {
                    console.log(response.value);
                    var tamano = response.value.length;
                    var centroCosto = response.value;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamano; i++) {
                        llave = {};
                        llave.des = centroCosto[i].DES_COMPROBANTE;
                        llave.id = centroCosto[i].ID_COMPROBANTE;
                        vector.push(llave);
                    }
                    oModelMyParam.setProperty("/comprobante", vector);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/comprobante", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_COMPROBANTE_PRDs",
                        "No se pudo obtener los comprobantes de la tabla T_COMPROBANTE_PRDs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        obtenerConceptoPago: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_CONCEPTO_PAGO_PRDs", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_CONCEPTO_PAGO + "?$format=json",
                success: function (response) {
                    console.log(response.value);
                    var tamano = response.value.length;
                    var centroCosto = response.value;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamano; i++) {
                        llave = {};
                        llave.des = centroCosto[i].DES_CONCEPTO;
                        llave.id = centroCosto[i].ID_CONCEPTO;
                        vector.push(llave);
                    }
                    oModelMyParam.setProperty("/conceptoPago", vector);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/conceptoPago", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_CONCEPTO_PAGO_PRDs",
                        "No se pudo obtener los conceptos de pago de la tabla T_CONCEPTO_PAGO_PRDs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        txtVisibleForm: function (check) {
            if (check !== null && check !== undefined && check !== "") {
                if (check === "x") {
                    return true;
                } else {
                    return false;
                }
            } else {
                return false;
            }
        },
        obtenerUsuarios: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_USUARIO_PRDs", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_USUARIO + "?$format=json",
                success: function (response) {
                    console.log(response.value);
                    var usuariosV = response.value;
                    oModelMyParam.setProperty("/usuariosADM", usuariosV);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/usuariosADM", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_USUARIO_PRDs",
                        "No se pudo obtener los usuarios de la tabla T_USUARIO_PRDs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },

        obtenerUsuariosREND: function() {

            var e = "/odataent/odata2.svc/";

            var t = this.getView().getModel("myParam");

            var a = new sap.ui.model.odata.v2.ODataModel(e,true);

            $.ajax({

                type: "GET",

                url: this.varTableURL + "/" + this.varTableT_USUARIOREND + "?$format=json",

                success: function(e) {

                    console.log(e.value);

                    var a = e.value;

                    t.setProperty("/usuariosADMREND", a);

                    this.getView().setBusy(false)

                }

                .bind(this),

                error: function(e) {

                    t.setProperty("/usuariosADMREND", []);

                    this.obtenerErrorOdata(e, "Erro oData T_USUARIOREND_PRDs", "No se pudo obtener los usuarios de la tabla T_USUARIOREND_PRDs.");

                    this.getView().setBusy(false)

                }

                .bind(this)

            })

        },

        obtenerUsuariosRENDUNI: function(e) {

            var t = e.getSource();

            var a = t.getBindingContext("myParam");

            var s = a.getObject();

            var n = s.USR_LOGIN;

            var o = "/odataent/odata2.svc/";

            var i = this.getView().getModel("myParam");

            var r = new sap.ui.model.odata.v2.ODataModel(o,true);

            $.ajax({

                type: "GET",

                url: this.varTableURL + "/" + this.varTableT_USUARIORENDUNI + "?$format=json&$filter=USR_LOGIN eq '" + n + "'",

                success: function(e) {

                    console.log(e.value);

                    var t = e.value;

                    i.setProperty("/listTablaUseruni", t);

                    this.pressAgreUsuariorenduni(n)

                }

                .bind(this),

                error: function(e) {

                    i.setProperty("/listTablaUseruni", []);

                    this.obtenerErrorOdata(e, "Erro oData T_USUARIOREND_UNIs", "No se pudo obtener los usuarios de la tabla T_USUARIOREND_UNIs.")

                }

                .bind(this)

            })

        },

        obtenerUsuariosRENDUNI2: function(e) {

            var t = "/odataent/odata2.svc/";

            var a = this.getView().getModel("myParam");

            var s = new sap.ui.model.odata.v2.ODataModel(t,true);

            $.ajax({

                type: "GET",

                url: this.varTableURL + "/" + this.varTableT_USUARIORENDUNI + "?$format=json&$filter=USR_LOGIN eq '" + e + "'",

                success: function(e) {

                    console.log(e.value);

                    var t = e.value;

                    a.setProperty("/listTablaUseruni", t)

                }

                .bind(this),

                error: function(e) {

                    a.setProperty("/listTablaUseruni", [])

                }

                .bind(this)

            })

        }

    });

});