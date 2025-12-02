sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/util/Export",
    "sap/ui/core/util/ExportTypeCSV",
    "sap/ui/export/Spreadsheet",
    'sap/ui/model/Sorter',
], function (Controller, Export, ExportTypeCSV, Spreadsheet, Sorter) {
    "use strict";

    return Controller.extend("nsrdos.uientregasrend.controller.Vista_Bandeja_Liquidacion", {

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

        listaEliminar: [],
        conteoEliminar: 0,
        onInit: function () {
            this.getRouter().getRoute("Vista_Bandeja_Liquidacion").attachMatched(this._onRouteMatched, this);
            this.getView().addStyleClass("sapUiSizeCompact");
        },
        pressVolver: function () {
            this.getRouter().navTo("Vista_Menu_Principal");
        },
        pressNuevo: function () {
            this.getRouter().navTo("Vista_Crear_Liquidacion");
        },
        evtActualizarAnticipo: function (NRO_SAR) {
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var llave = {};
            llave.EST_SAR = "L";
            /*oModel.update("/T_RG_SAR_PRDs('" + NRO_SAR + "')", llave, {*/
            var oVectorJSON = JSON.stringify(llave);
            var oHeaders = { 'X-CSRF-Token': this.token }
            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SAR + "(NRO_SAR='" + NRO_SAR + "')", {
                type: 'PATCH',
                data: oVectorJSON,
                headers: oHeaders,
                contentType: "application/json",
                dataType: "json",
                success: function (data) {
                }.bind(this),
                error: function (oError) {
                }.bind(this)

            });
        },
        onPressExcel: function () {
            var items = this.getView().byId("idTablaSolicitud").getItems();
            var objeto;
            var vector = [];
            var llave = {};
            for (var i = 0; i < items.length; i++) {
                llave = {};
                objeto = items[i].getBindingContext("myParam").getObject();

                llave.COD_CCH = objeto.COD_CCH;
                llave.MOTIVO = objeto.MOTIVO;
                llave.NRO_LIQ = objeto.NRO_LIQ;
                llave.NRO_SOL = objeto.NRO_SOL;
                llave.TXT_EST = objeto.TXT_EST;
                llave.USR_APR = objeto.USR_APR;
                llave.USR_LIQ = objeto.USR_LIQ;
                llave.FEC_LIB = this.fecSolicitudFormato(objeto.FEC_LIB);
                llave.FEC_LIQ = this.fecSolicitudFormato(objeto.FEC_LIQ);
                llave.EST_LIQ = this.tipoSolicitudEstado2(objeto.EST_LIQ);
                llave.TIP_SOL = this.tipoSolicitudFormato2(objeto.TIP_SOL);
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
                fileName: "ReporteBandejaLiquidación.xlsx"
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
                label: 'Número de liquidación',
                property: 'NRO_LIQ',
                type: 'string'
            });
            aCols.push({
                label: 'Número de solicitud',
                property: 'NRO_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Cabecera de la liquidación',
                property: 'TXT_EST',
                type: 'string'
            });
            aCols.push({
                label: 'Estado de la liquidación',
                property: 'EST_LIQ',
                type: 'string'
            });
            aCols.push({
                label: 'Tipo de solicitud',
                property: 'TIP_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha de liberación',
                property: 'FEC_LIB',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha de liquidación',
                property: 'FEC_LIQ',
                type: 'string'
            });
            aCols.push({
                label: 'Texto cabecera',
                property: 'TXT_EST',
                type: 'string'
            });
            aCols.push({
                label: 'Usuario aprobador',
                property: 'USR_APR',
                type: 'string'
            });
            aCols.push({
                label: 'Usuario liquidación',
                property: 'USR_LIQ',
                type: 'string'
            });

            aCols.push({
                label: 'Área',
                property: 'WERKS',
                type: 'string'
            });

            return aCols;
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
        evtActualizarSolicitud: function (NRO_SOL, TIP_SOL) {
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var llave = {};
            llave.EST_SOL = "A";
            /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + NRO_SOL + "',TIP_SOL='" + TIP_SOL + "')", llave, {*/
            var oVectorJSON = JSON.stringify(llave);
            var oHeaders = { 'X-CSRF-Token': this.token }
            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL + "(NRO_SOL='" + NRO_SOL + "',TIP_SOL='" + TIP_SOL + "')", {
                type: 'PATCH',
                data: oVectorJSON,
                headers: oHeaders,
                contentType: "application/json",
                dataType: "json",
                success: function (data) {
                }.bind(this),
                error: function (oError) {
                }.bind(this)

            });
        },

        metHabilitacionUsuRen: function () {

            var oModel = this.getView().getModel("myParam");
            var oUsuario = oModel.getProperty("/oGlobalUsuRen");
            var oPermiso = oModel.getProperty("/oGlobalPermisoUsuRen");

            if (oPermiso === "X") {
                console.log("OK1");
                this.getView().byId("idVerSolicitud").setEnabled(true);
                this.getView().byId("idEditar").setEnabled(true);
                this.getView().byId("idEliminar").setEnabled(true);
                this.getView().byId("idNuevo").setEnabled(true);
                this.getView().byId("idImprimir").setEnabled(true);
                this.getView().byId("idExcel").setEnabled(true);
            } else {
                console.log("OK2");
                this.getView().byId("idVerSolicitud").setEnabled(false);
                this.getView().byId("idEditar").setEnabled(false);
                this.getView().byId("idEliminar").setEnabled(false);
                this.getView().byId("idNuevo").setEnabled(false);
                this.getView().byId("idImprimir").setEnabled(false);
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
            this.onObtenerBandejaLiquidacion();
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
            this.onObtenerBandejaLiquidacion();
        },
        onSearchLiq: function (oEvt) {
            var aFilters = [];
            var aFiltersG = [];
            var realizarFiltro = true;
            var item = this.getView().byId("idTipoDoc").getSelectedItem();
            var sQuery = oEvt.getSource().getValue();
            var list = this.byId("idTablaSolicitud");
            var binding = list.getBinding("items");
            if (sQuery && sQuery.length > 0) {
                var filter = new sap.ui.model.Filter("NRO_LIQ", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("USR_LIQ", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("TXT_EST", sap.ui.model.FilterOperator.Contains, sQuery);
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
                    var filter = new sap.ui.model.Filter("EST_LIQ", sap.ui.model.FilterOperator.EQ, item);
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
        onSelectEstado: function (oEvt) {
            var aFilters = [];
            var aFiltersG = [];
            var realizarFiltro = true;
            var item = oEvt.getSource().getSelectedItem();
            var sQuery = this.getView().byId("idFiltroBusq").getValue();
            if (sQuery && sQuery.length > 0) {
                aFilters = [];
                var filter = new sap.ui.model.Filter("NRO_LIQ", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("USR_LIQ", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("TXT_EST", sap.ui.model.FilterOperator.Contains, sQuery);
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
                    var filter = new sap.ui.model.Filter("EST_LIQ", sap.ui.model.FilterOperator.EQ, item);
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
        onVerificarAccion: function (accion) {
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();

            if (items.length !== 0) {

                if (accion === "eliminar") {
                    if (items.length === 1) {
                        var estado = items[0].getBindingContext("myParam").getObject().EST_LIQ;
                        if (estado === "C") {
                            this.getView().setBusy(true);
                            var url = "/odataent/odata2.svc";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            var filters = [];
                            var filter;
                            var NRO_LIQ = items[0].getBindingContext("myParam").getObject().NRO_LIQ;
                            filter = new sap.ui.model.Filter("NRO_LIQ", sap.ui.model.FilterOperator.EQ, NRO_LIQ);
                            filters.push(filter);
                            /*oModel.read("/T_RG_LIQ_DET_PRDs", {
                                filters: filters,*/
                            $.ajax({
                                type: "GET",
                                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json&$filter=LIQCAB_NRO_LIQ eq '" + NRO_LIQ + "'",
                                success: function (response) {
                                    console.log(response.value);
                                    this.listaEliminar = response.value;
                                    this.eliminarSolicitud();
                                    this.getView().setBusy(false);
                                }.bind(this),
                                error: function (oError) {
                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs",
                                        "No se pudo obtener el detalle de la liquidación en la tabla T_RG_LIQ_DETs.");
                                    this.getView().setBusy(false);
                                }.bind(this)
                            });

                        } else {
                            sap.m.MessageToast.show("La liquidación ha sido pre-liberado. No se puede eliminar.");
                        }
                    } else {
                        sap.m.MessageToast.show("Se requiere seleccionar solo una solicitud.");
                    }
                } else if (accion === "editar") {
                    if (items.length === 1) {
                        var estado = items[0].getBindingContext("myParam").getObject().EST_LIQ;
                        if (estado === "C") {
                            this.onEditarSolicitud();
                        } else {
                            sap.m.MessageToast.show("La liquidación ha sido pre-liberado. No se puede editar.");
                        }
                    } else {
                        sap.m.MessageToast.show("Se requiere seleccionar solo una liquidación.");
                    }
                } else if (accion === "detalle") {
                    if (items.length === 1) {
                        var oModelMyParam = this.getView().getModel("myParam");
                        var objeto = items[0].getBindingContext("myParam").getObject();
                        oModelMyParam.setProperty("/objetoSeleccionada", objeto);
                        this.pressSolicitudDetalle(accion);
                    } else {
                        sap.m.MessageToast.show("Se requiere seleccionar solo una liquidación.");
                    }
                } else if (accion === "imprimir") {
                    if (items.length === 1) {

                        var estado = items[0].getBindingContext("myParam").getObject().EST_LIQ;

                        this.onPressImprimir();
                    } else {
                        sap.m.MessageToast.show("Se requiere seleccionar solo una liquidación.");
                    }
                }
            } else {
                sap.m.MessageToast.show("Se requiere seleccionar una liquidación.");
            }
        },
        onPressImprimir: function () {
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
                        if (response.value.length !== 0) {
                            oModelMyParam.setProperty("/solicitudSeleccionada", response.value[0]);
                            oModelMyParam.setProperty("/objetoSeleccionada", objeto);
                        } else {
                            oModelMyParam.setProperty("/solicitudSeleccionada", []);
                            oModelMyParam.setProperty("/objetoSeleccionada", objeto);
                        }
                        this.onObtenerAnticipo();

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
                sap.m.MessageToast.show("Se requiere seleccionar una liquidación.");
            }

        },
        onObtenerAnticipo: function () {
            this.getView().setBusy(true);
            var desIGV = '';
            var url = "/odataent/odata2.svc/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            oModelMyParam.setProperty("/liquidacionDet", []);
            oModelMyParam.setProperty("/liquidacionCab", []);
            var Amodel = this.getView().getModel("myParam");
            var indiceIGV = Amodel.getProperty("/indiceIGV");
            var num_solicitud = oModelMyParam.getProperty("/solicitudSeleccionada/NRO_SOL");
            var num_solicitud2 = oModelMyParam.getProperty("/solicitudSeleccionada");
            var objeto = oModelMyParam.getProperty("/objetoSeleccionada");
            if (objeto.TIP_SOL === "ERE" || objeto.TIP_SOL === "CCH" || objeto.TIP_SOL === "REE") {
                if (objeto.EST_LIQ === "P" || objeto.EST_LIQ === "X" || objeto.EST_LIQ === "L") {
                    var filters = [];
                    var filter;
                    filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, num_solicitud);
                    filters.push(filter);
                    /*oModel.read("/T_RG_SAR_PRDs", {
                        filters: filters,*/
                    $.ajax({
                        type: "GET",
                        url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$filter=NRO_SOL eq '" + num_solicitud + "'",
                        success: function (response) {
                            console.log(response.value);
                            // oModelMyParam.setProperty("/anticipoDet", response.value);
                            if (response.value.length !== 0) {
                                var anticipo = response.value[0];
                                var resultadoAnt = response.value;
                            } else {
                                var dialog = new sap.m.Dialog({
                                    title: "Error en el anticipo",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "La solicitud " + objeto.NRO_SOL + " relacionanda a la liquidación " + objeto.NRO_LIQ + " no presenta ningún anticipo."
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



                            /*oModel.read("/T_RG_LIQ_DET_PRDs", {*/
                            var oThis = this;
                            var oModel9 = oThis.getView().getModel("myParam");
                            this.oGlobalStop10 = "S";
                            this.oGlobalIteracion0 = "0";
                            oModel9.setProperty("/oListaVectorDetalle", []);
                            this.oEntrar = "N";
                            while (this.oGlobalStop10 === "S") {
                                $.ajax({
                                    type: "GET",
                                    async: false,
                                    url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$filter=LIQCAB_NRO_LIQ eq '" + objeto.NRO_LIQ + "'",
                                    success: function (response2) {

                                        var oDataHana = response2.value;
                                        console.log(oDataHana);

                                        console.log(oDataHana.length);
                                        if (oDataHana.length !== 0) {

                                            var oMatriz = oModel9.getProperty("/oListaVectorDetalle");
                                            var oVector = {};
                                            if (oDataHana.length !== 0) {
                                                for (var i = 0; i < oDataHana.length; i++) {
                                                    oVector = {};
                                                    oVector = oDataHana[i];
                                                    oMatriz.push(oVector);
                                                }
                                                oModel9.setProperty("/oListaVectorDetalle", oMatriz);
                                            } else {
                                                oModel9.setProperty("/oListaVectorDetalle", []);
                                            }
                                            console.log(oModel9.getProperty("/oListaVectorDetalle"));

                                            var oParametro10 = parseInt(this.oGlobalIteracion0, 10);
                                            oParametro10 = oParametro10 + 1000;
                                            this.oGlobalIteracion0 = oParametro10.toString();
                                            console.log(this.oGlobalIteracion0);
                                            this.oGlobalStop10 = "S";
                                        } else {
                                            this.oGlobalStop10 = "N";
                                            this.oEntrar = "S";
                                        }

                                        if (this.oEntrar === "S") {
                                            var oVectorDetalleLiq = oModel9.getProperty("/oListaVectorDetalle");
                                            console.log(oVectorDetalleLiq);
                                            var o = $.sap.getModulePath("Entregas_Rendir_vs6.Entregas_Rendir_vs6", "/css/");
                                            var d = o + "style2.css";
                                            var c = '<html>';
                                            c += "<head>";
                                            c += '<link rel="stylesheet" href="' + d + '" type="text/css" />';
                                            c += "</head>";
                                            c += "<body>";
                                            if (objeto.TIP_SOL === "REE") {
                                                c += '<p style="text-align: center;"><strong>REPORTE REEMBOLSO N&deg; ' + num_solicitud2.NRO_SOL + '</strong></p>';
                                            } else if (objeto.TIP_SOL === "ERE") {
                                                c += '<p style="text-align: center;"><strong>REPORTE ENTREGAS A RENDIR N&deg; ' + num_solicitud2.NRO_SOL + '</strong></p>';
                                            } else if (objeto.TIP_SOL === "CCH") {
                                                c += '<p style="text-align: center;"><strong>REPORTE CAJA CHICA N&deg; ' + num_solicitud2.NRO_SOL + '</strong></p>';
                                            }
                                            c += '<table style="width: 99.8081%;  border-collapse: collapse;">';
                                            c += '<tbody>';
                                            c += '<tr>';
                                            c += '<td style="width: 7.69231%;border: 1px solid black;border: 1px solid black;" bgcolor="#ccd3da">';
                                            c += '<p><strong>Solicitante:</strong></p>';
                                            c += '</td>';
                                            c += '<td style="width: 7.69231%;border: 1px solid black;">';
                                            c += '<p>' + num_solicitud2.USR_SOL + '</p>';
                                            c += '</td>';
                                            c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
                                            c += '<p><strong>Área:</strong></p>';
                                            c += '</td>';
                                            c += '<td style="width: 7.69231%;border: 1px solid black;">';
                                            c += '<p>' + num_solicitud2.WERKS + '</p>';
                                            c += '</td>';
                                            if (objeto.TIP_SOL === "REE" || objeto.TIP_SOL === "ERE") {
                                                c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
                                                c += '<p><strong>N° Solicitud:</strong></p>';
                                                c += '</td>';
                                                c += '<td style="width: 7.69231%;border: 1px solid black;">';
                                                c += '<p>' + num_solicitud2.NRO_SOL + '</p>';
                                                c += '</td>';
                                                c += '<td style="width: 7.78846%;border: 1px solid black;" bgcolor="#ccd3da">';
                                                c += '<p><strong>N° Anticipo:</strong></p>';
                                                c += '</td>';
                                                c += '<td style="width: 7.78846%;border: 1px solid black;">';
                                                c += '<p>' + anticipo.NRO_SAR + '</p>';
                                                c += '</td>';
                                            } else {
                                                c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
                                                c += '<p><strong>N° Solicitud:</strong></p>';
                                                c += '</td>';
                                                c += '<td style="width: 23.0769%;border: 1px solid black;" colspan="3">';
                                                c += '<p>' + num_solicitud2.NRO_SOL + '</p>';
                                                c += '</td>';
                                            }
                                            c += '<td style="width: 7.78846%;border: 1px solid black;" bgcolor="#ccd3da">';
                                            c += '<p><strong>N° Liquidación:</strong></p>';
                                            c += '</td>';
                                            c += '<td style="width: 7.78846%;border: 1px solid black;">';
                                            c += '<p>' + objeto.NRO_LIQ + '</p>';
                                            c += '</td>';
                                            c += '<td style="width: 7.78846%;border: 1px solid black;" bgcolor="#ccd3da">';
                                            c += '<p><strong>Estado</strong></p>';
                                            c += '</td>';
                                            c += '<td style="width: 7.78846%;border: 1px solid black;">';
                                            c += '<p>' + this.tipoSolicitudEstado2(objeto.EST_LIQ) + '</p>';
                                            c += '</td>';
                                            c += '</tr>';
                                            c += '<tr>';

                                            if (objeto.TIP_SOL === "REE" || objeto.TIP_SOL === "ERE") {
                                                c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
                                                c += '<p><strong>Comentario:</strong></p>';
                                                c += '</td>';
                                                c += '<td style="width: 23.0769%;border: 1px solid black;" colspan="3">';
                                                c += '<p>' + objeto.TXT_EST + '</p>';
                                                c += '</td>';
                                            } else {
                                                c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
                                                c += '<p><strong>Caja Chica:</strong></p>';
                                                c += '</td>';
                                                c += '<td style="width: 7.69231%;border: 1px solid black;">';
                                                c += '<p>' + objeto.TXT_EST + '</p>';
                                                c += '</td>';
                                                c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
                                                c += '<p><strong>Comentario:</strong></p>';
                                                c += '</td>';
                                                c += '<td style="width: 7.69231%;border: 1px solid black;">';
                                                c += '<p>' + objeto.TXT_EST + '</p>';
                                                c += '</td>';
                                            }
                                            if (objeto.TIP_SOL === "REE" || objeto.TIP_SOL === "ERE") {
                                                c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
                                                c += '<p><strong>Fecha Solicitud:</strong></p>';
                                                c += '</td>';
                                                c += '<td style="width: 7.69231%;border: 1px solid black;">';
                                                c += '<p>' + this.fecSolicitudFormato(num_solicitud2.FEC_SOL) + '</p>';
                                                c += '</td>';
                                                c += '<td style="width: 7.78846%;border: 1px solid black;" bgcolor="#ccd3da">';
                                                c += '<p><strong>Fecha Anticipo:</strong></p>';
                                                c += '</td>';
                                                c += '<td style="width: 7.78846%;border: 1px solid black;">';
                                                c += '<p>' + this.fecSolicitudFormato(anticipo.FEC_SAR) + '</p>';
                                                c += '</td>';
                                            } else {
                                                c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
                                                c += '<p><strong>Fecha Solicitud:</strong></p>';
                                                c += '</td>';
                                                c += '<td style="width: 23.0769%;border: 1px solid black;" colspan="3">';
                                                c += '<p>' + this.fecSolicitudFormato(num_solicitud2.FEC_SOL) + '</p>';
                                                c += '</td>';
                                            }
                                            c += '<td style="width: 7.78846%;border: 1px solid black;" bgcolor="#ccd3da">';
                                            c += '<p><strong>Fecha Liquidación:</strong></p>';
                                            c += '</td>';
                                            c += '<td style="width: 23.3654%;border: 1px solid black;" colspan="3">';
                                            c += '<p>' + this.fecSolicitudFormato(objeto.FEC_LIQ) + '</p>';
                                            c += '</td>';
                                            c += '</tr>';
                                            c += '</tbody>';
                                            c += '</table>';
                                            c += '<p></p>';
                                            if (objeto.TIP_SOL === "CCH") {
                                                c += '<table style="width: 100%; border-collapse: collapse;">'
                                                c += '<tbody>';
                                                c += '<tr>';
                                                c += '<td style="width: 100%; height: 13px; text-align: center; border: 1px solid black;" bgcolor="#ccd3da" colspan="9"><strong>Anticipos</strong></td>';
                                                c += '</tr>';
                                                c += '<tr>';
                                                c += '<td style="border: 1px solid black;">Nro.Ant.</td>';
                                                c += '<td style="border: 1px solid black;">Descripción</td>';
                                                c += '<td style="border: 1px solid black;">Importe</td>';
                                                c += '<td style="border: 1px solid black;">Moneda</td>';
                                                c += '<td style="border: 1px solid black;">N° Doc. Sap</td>';
                                                c += '<td style="border: 1px solid black;">Fecha Anticipo</td>';
                                                c += '<td style="border: 1px solid black;">Sociedad</td>';
                                                c += '<td style="border: 1px solid black;">Ejercicio</td>';
                                                c += '<td style="border: 1px solid black;">Estado</td>';
                                                c += '</tr>';
                                                resultadoAnt.sort(function compare(a, b) {
                                                    if (a.FEC_SAR < b.FEC_SAR) {
                                                        return -1;
                                                    }
                                                    if (a.FEC_SAR > b.FEC_SAR) {
                                                        return 1;
                                                    }
                                                    return 0;
                                                });
                                                for (var t = 0; t < resultadoAnt.length; t++) {
                                                    c += '<tr>';
                                                    c += '<td style="border: 1px solid black;">' + resultadoAnt[t].NRO_SAR + '</td>';
                                                    c += '<td style="border: 1px solid black;">' + resultadoAnt[t].COM_SAR + '</td>';
                                                    c += '<td style="border: 1px solid black;">' + resultadoAnt[t].IMP_SAR + '</td>';
                                                    c += '<td style="border: 1px solid black;">' + resultadoAnt[t].MON_SAR + '</td>';
                                                    c += '<td style="border: 1px solid black;">' + resultadoAnt[t].BELNR + '</td>';
                                                    c += '<td style="border: 1px solid black;">' + this.fecSolicitudFormato(resultadoAnt[t].FEC_SAR) + '</td>';
                                                    c += '<td style="border: 1px solid black;">' + resultadoAnt[t].BUKRS + '</td>';
                                                    c += '<td style="border: 1px solid black;">' + resultadoAnt[t].GJAHR + '</td>';
                                                    c += '<td style="border: 1px solid black;">' + this.tipoSolicitudEstado2(resultadoAnt[t].EST_SAR) + '</td>';
                                                    c += '</tr>';
                                                }
                                                c += '</tbody>';
                                                c += '</table>';
                                            }

                                            c += '<p style="text-align: center;"><strong>TABLA DETALLE DE LA LIQUIDACIÓN N&deg; ' + objeto.NRO_LIQ + '</strong></p>';
                                            c += '<table style="width: 100%; border-collapse: collapse;">';
                                            c += '<tbody>';
                                            c += '<tr style="height: 13px;">';
                                            c +=
                                                '<td style="width: 100%; height: 13px; text-align: center; border: 1px solid black;" bgcolor="#ccd3da"><strong>Liquidaci&oacute;n de Gastos</strong></td>';
                                            c += '</tr>';
                                            c += '</tbody>';
                                            c += '</table>';
                                            c += '<table style="width: 100%; border-collapse: collapse;">';
                                            c += '<tbody>';
                                            c += '<tr>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">N&deg;</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Fecha Gasto</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">RUC</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Raz&oacute;n Social</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">Descripci&oacute;n</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Concepto de pago</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">Tipo de comprobante</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;# Comprobante</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">Ind. Impuesto</td>';
                                            c += '<td style="width: 14.28%; border: 1px solid black;">&nbsp;Impuesto</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Importe</td>';
                                            //c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Devoluci&oacute;n</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Moneda</td>';
                                            c += '</tr>';
                                            
                                            oVectorDetalleLiq.sort(function compare(a, b) {
                                                if (parseInt(a.POS_LIQ.toString()) < parseInt(b.POS_LIQ.toString())) {
                                                    return -1;
                                                }
                                                if (parseInt(a.POS_LIQ.toString()) > parseInt(b.POS_LIQ.toString())) {
                                                    return 1;
                                                }
                                                return 0;
                                            }); var monedaG = "";
                                            var totalDet = 0;
                                            for (var j = 0; j < oVectorDetalleLiq.length; j++) {
                                                if (oVectorDetalleLiq[j].LIQCAB_NRO_LIQ === objeto.NRO_LIQ && oVectorDetalleLiq[j].EST_LIQD !== "R") {
                                                    c += '<tr>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorDetalleLiq[j].POS_LIQ + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + this.fecSolicitudFormato(oVectorDetalleLiq[j].FEC_GTO) +
                                                        '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorDetalleLiq[j].NIF_PROV + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorDetalleLiq[j].RAZ_PROV + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorDetalleLiq[j].TXT_GTO + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorDetalleLiq[j].CON_GTO + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + this.tipComprFormato(oVectorDetalleLiq[j].TIP_COMP) +
                                                        '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorDetalleLiq[j].NRO_COMP + '</td>';

                                                    for (var s = 0; s < indiceIGV.length; s++) {
                                                        if (oVectorDetalleLiq[j].IND_IGV_GTO === indiceIGV[s].id) {
                                                            desIGV = indiceIGV[s].des;
                                                        }
                                                    }

                                                    //c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorDetalleLiq[j].IND_IGV_GTO + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorDetalleLiq[j].IND_IGV_GTO + '</td>';
                                                    c += '<td style="width: 14.28%; border: 1px solid black;">' + desIGV + '</td>';
                                                    //c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorDetalleLiq[j].IMP_GTO_MSAR + '</td>';
                                                    //c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorDetalleLiq[j].MON_GTO + '</td>';
                                                    c += '</tr>';
                                                    totalDet += parseFloat(oVectorDetalleLiq[j].IMP_GTO_MSAR.toString());
                                                    monedaG = oVectorDetalleLiq[j].MON_GTO;
                                                }
                                            }
                                            c += '<tr>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 14.28%; border: 1px solid black;">TOTAL</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + totalDet.toFixed(2) + '</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + monedaG + '</td>';
                                            c += '</tr>';


                                            c += '</tbody>';
                                            c += '</table>';
                                            c += "</body>";
                                            c += "</html>";
                                            var params = 'width=' + screen.width;
                                            params += ', height=' + screen.height;
                                            params += ', top=0, left=0';
                                            params += ', fullscreen=yes';
                                            var u = window.open("", "", params);
                                            u.document.open();
                                            u.document.write(c);
                                            u.document.close();
                                            u.focus();
                                            u.print();
                                            // u.close();
                                            this.getView().setBusy(false);
                                        }
                                    }.bind(this),
                                    error: function (oError) {
                                        oModelMyParam.setProperty("/liquidacionDet", []);
                                        this.getView().setBusy(false);
                                    }.bind(this)
                                });
                            }


                            this.getView().setBusy(false);
                        }.bind(this),
                        error: function (oError) {
                            this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs", "No se pudo obtener los anticipos de la tabla T_RG_SARs.");
                            this.getView().setBusy(false);
                        }.bind(this)
                    });
                } else {
                    var dialog = new sap.m.Dialog({
                        title: "Error en la impresión",
                        type: "Message",
                        state: "Warning",
                        content: new sap.m.Text({
                            text: "La liquidación " + objeto.NRO_LIQ + " requiere ser liberada o liquidada para poder ser impresa."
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
                    this.getView().setBusy(false);
                }
            } else {
                var dialog = new sap.m.Dialog({
                    title: "Error en la liquidación",
                    type: "Message",
                    state: "Warning",
                    content: new sap.m.Text({
                        text: "La impresión solo está habilitada para Entregas a Rendir, Reembolso y Caja Chica."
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
                this.getView().setBusy(false);
            }

        },
        tipComprFormato: function (tip) {
            var oModelMyParam = this.getView().getModel("myParam");
            var comprobante = oModelMyParam.getProperty("/comprobante");
            if (tip !== null && tip !== undefined && tip !== "") {
                for (var i = 0; i < comprobante.length; i++) {
                    if (comprobante[i].id === tip) {
                        return comprobante[i].id + " - " + comprobante[i].des;
                    }
                }
                return "";
            } else {
                return "";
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
                        oModelMyParam.setProperty("/objetoSeleccionada", objeto);
                        oModelMyParam.setProperty("/solicitudSeleccionada", response.value[0]);
                        oModelMyParam.setProperty("/direccionDetalle", "LIQUIDACION");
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
                sap.m.MessageToast.show("Se requiere seleccionar una liquidación.");
            }

        },

        onEditarSolicitud: function (evt) {
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();
            var objeto = items[0].getBindingContext("myParam").getObject();
            var model = this.getView().getModel("myParam");
            model.setProperty("/liquidacionSeleccionada", objeto);
            this.getRouter().navTo("Vista_Editar_Liquidacion");
        },
        // eliminarSolicitud: function (evt) {
        // 	var items = this.getView().byId("idTablaSolicitud").getSelectedItems();
        // 	var objeto = items[0].getBindingContext("myParam").getObject();
        // 	var dialogMensaje = new sap.m.Dialog({
        // 		draggable: true,
        // 		resizable: true,
        // 		contentWidth: "400px",
        // 		icon: "sap-icon://delete",
        // 		title: "Eliminar liquidación " + objeto.NRO_LIQ,
        // 		content: [
        // 			new sap.m.Label({
        // 				text: "¿Seguro que desea realizar la eliminación de la liquidación?",
        // 				wrapping: true,
        // 				width: "100%"
        // 			}),
        // 		],
        // 		state: "Warning",
        // 		type: "Message",
        // 		beginButton: new sap.m.Button({
        // 			press: function () {
        // 				this.getView().setBusy(true);
        // 				var url = "/odataent/odata2.svc";
        // 				var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
        // 				oModel.remove("/T_RG_LIQ_CABs('" + objeto.NRO_LIQ + "')", {
        // 					success: function (data) {
        // 						sap.m.MessageToast.show("Se eliminó correctamente la liquidación " + objeto.NRO_LIQ + " de la solicitud " + objeto.NRO_SOL +
        // 							" .");
        // 						this.onObtenerBandejaLiquidacion();
        // 						this.getView().setBusy(false);
        // 					}.bind(this),
        // 					error: function (oError) {
        // 						this.getView().setBusy(false);
        // 						this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo eliminar la liquidación " + objeto.NRO_LIQ +
        // 							" en la tabla T_RG_LIQ_CABs.");
        // 					}.bind(this)

        // 				});

        // 				dialogMensaje.close();

        // 			}.bind(this),
        // 			type: "Emphasized",
        // 			text: "Sí"
        // 		}),
        // 		endButton: new sap.m.Button({
        // 			press: function () {
        // 				dialogMensaje.close();
        // 			}.bind(this),
        // 			type: "Emphasized",
        // 			text: "No"
        // 		}),
        // 		afterClose: function () {
        // 			dialogMensaje.destroy();
        // 		},

        // 		verticalScrolling: false
        // 	});
        // 	dialogMensaje.open();

        // },
        eliminarSolicitud: function (evt) {
            var items = this.getView().byId("idTablaSolicitud").getSelectedItems();
            var objeto = items[0].getBindingContext("myParam").getObject();
            var dialogMensaje = new sap.m.Dialog({
                draggable: true,
                resizable: true,
                contentWidth: "400px",
                icon: "sap-icon://delete",
                title: "Eliminar liquidación " + objeto.NRO_LIQ,
                content: [
                    new sap.m.Label({
                        text: "¿Seguro que desea realizar la eliminación de la liquidación?",
                        wrapping: true,
                        width: "100%"
                    })
                ],
                state: "Warning",
                type: "Message",
                beginButton: new sap.m.Button({
                    press: function () {
                        this.getView().setBusy(true);
                        dialogMensaje.close();
                        var url = "/odataent/odata2.svc";
                        var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                        if (this.listaEliminar.length === 0) {

                            var filters = [];
                            var filter;
                            filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, objeto.NRO_SOL);
                            filters.push(filter);
                            if (objeto.TIP_SOL === "CCH") {
                                filter = new sap.ui.model.Filter("TIP_SAR", sap.ui.model.FilterOperator.EQ, "A");
                                filters.push(filter);
                            }

                            /*oModel.read("/T_RG_SAR_PRDs", {
                                filters: filters,*/
                            if (objeto.TIP_SOL === "CCH") {
                                $.ajax({
                                    type: "GET",
                                    url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$filter=NRO_SOL eq '" + objeto.NRO_SOL + "' and TIP_SAR eq '" + "A" + "'",
                                    success: function (response) {
                                        if (objeto.TIP_SOL !== "CCH") {
                                            /*oModel.remove("/T_RG_LIQ_CAB_PRDs('" + objeto.NRO_LIQ + "')", {*/
                                            var oHeaders = { 'X-CSRF-Token': this.token }
                                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "(NRO_LIQ='" + objeto.NRO_LIQ + "')", {
                                                type: 'DELETE',
                                                headers: oHeaders,
                                                contentType: "application/json",
                                                dataType: "json",
                                                success: function (data) {
                                                    sap.m.MessageToast.show("Se eliminó correctamente la liquidación " + objeto.NRO_LIQ + " de la solicitud " +
                                                        objeto.NRO_SOL +
                                                        " .");
                                                    if (objeto.TIP_SOL !== "CCH") {
                                                        this.evtActualizarAnticipo(response.value[0].NRO_SAR);
                                                        this.evtActualizarSolicitud(objeto.NRO_SOL, objeto.TIP_SOL);
                                                    }
                                                    this.onObtenerBandejaLiquidacion();
                                                    this.getView().setBusy(false);
                                                }.bind(this),
                                                error: function (oError) {
                                                    this.getView().setBusy(false);
                                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo eliminar la liquidación " + objeto.NRO_LIQ +
                                                        " en la tabla T_RG_LIQ_CABs.");
                                                }.bind(this)

                                            });
                                        } else {
                                            filters = [];
                                            filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, objeto.NRO_SOL);
                                            filters.push(filter);
                                            /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                                                filters: filters,*/
                                            $.ajax({
                                                type: "GET",
                                                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=NRO_SOL eq '" + objeto.NRO_SOL + "'",
                                                success: function (responseL) {
                                                    var realizarActualizar = false;
                                                    if (responseL.value.length < 2) {
                                                        realizarActualizar = true;
                                                    }
                                                    /*oModel.remove("/T_RG_LIQ_CAB_PRDs('" + objeto.NRO_LIQ + "')", {*/
                                                    var oHeaders = { 'X-CSRF-Token': this.token }
                                                    $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "(NRO_LIQ='" + objeto.NRO_LIQ + "')", {
                                                        type: 'DELETE',
                                                        headers: oHeaders,
                                                        contentType: "application/json",
                                                        dataType: "json",
                                                        success: function (data) {
                                                            sap.m.MessageToast.show("Se eliminó correctamente la liquidación " + objeto.NRO_LIQ + " de la solicitud " +
                                                                objeto.NRO_SOL +
                                                                " .");
                                                            if (realizarActualizar) {
                                                                this.evtActualizarAnticipo(response.value[0].NRO_SAR);
                                                                this.evtActualizarSolicitud(objeto.NRO_SOL, objeto.TIP_SOL);
                                                            }
                                                            this.onObtenerBandejaLiquidacion();
                                                            this.getView().setBusy(false);
                                                        }.bind(this),
                                                        error: function (oError) {
                                                            this.getView().setBusy(false);
                                                            this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo eliminar la liquidación " + objeto.NRO_LIQ +
                                                                " en la tabla T_RG_LIQ_CABs.");
                                                        }.bind(this)

                                                    });
                                                }.bind(this),
                                                error: function (oError) {
                                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs",
                                                        "No se pudo obtener la liquidación de la tabla T_RG_LIQ_CABs.");
                                                    this.getView().setBusy(false);
                                                }.bind(this)
                                            });
                                        }

                                    }.bind(this),
                                    error: function (oError) {
                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs", "No se pudo obtener el anticipo de la tabla T_RG_SARs.");
                                        this.getView().setBusy(false);
                                    }.bind(this)
                                });
                            } else {
                                $.ajax({
                                    type: "GET",
                                    url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$filter=NRO_SOL eq '" + objeto.NRO_SOL + "'",
                                    success: function (response) {
                                        if (objeto.TIP_SOL !== "CCH") {
                                            /*oModel.remove("/T_RG_LIQ_CAB_PRDs('" + objeto.NRO_LIQ + "')", {*/
                                            var oHeaders = { 'X-CSRF-Token': this.token }
                                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "(NRO_LIQ='" + objeto.NRO_LIQ + "')", {
                                                type: 'DELETE',
                                                headers: oHeaders,
                                                contentType: "application/json",
                                                dataType: "json",
                                                success: function (data) {
                                                    sap.m.MessageToast.show("Se eliminó correctamente la liquidación " + objeto.NRO_LIQ + " de la solicitud " +
                                                        objeto.NRO_SOL +
                                                        " .");
                                                    if (objeto.TIP_SOL !== "CCH") {
                                                        this.evtActualizarAnticipo(response.value[0].NRO_SAR);
                                                        this.evtActualizarSolicitud(objeto.NRO_SOL, objeto.TIP_SOL);
                                                    }
                                                    this.onObtenerBandejaLiquidacion();
                                                    this.getView().setBusy(false);
                                                }.bind(this),
                                                error: function (oError) {
                                                    this.getView().setBusy(false);
                                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo eliminar la liquidación " + objeto.NRO_LIQ +
                                                        " en la tabla T_RG_LIQ_CABs.");
                                                }.bind(this)

                                            });
                                        } else {
                                            filters = [];
                                            filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, objeto.NRO_SOL);
                                            filters.push(filter);
                                            /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                                                filters: filters,*/
                                            $.ajax({
                                                type: "GET",
                                                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=NRO_SOL eq '" + objeto.NRO_SOL + "'",
                                                success: function (responseL) {
                                                    var realizarActualizar = false;
                                                    if (responseL.value.length < 2) {
                                                        realizarActualizar = true;
                                                    }
                                                    /*oModel.remove("/T_RG_LIQ_CAB_PRDs('" + objeto.NRO_LIQ + "')", {*/
                                                    var oHeaders = { 'X-CSRF-Token': this.token }
                                                    $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "(NRO_LIQ='" + objeto.NRO_LIQ + "')", {
                                                        type: 'DELETE',
                                                        headers: oHeaders,
                                                        contentType: "application/json",
                                                        dataType: "json",
                                                        success: function (data) {
                                                            sap.m.MessageToast.show("Se eliminó correctamente la liquidación " + objeto.NRO_LIQ + " de la solicitud " +
                                                                objeto.NRO_SOL +
                                                                " .");
                                                            if (realizarActualizar) {
                                                                this.evtActualizarAnticipo(response.value[0].NRO_SAR);
                                                                this.evtActualizarSolicitud(objeto.NRO_SOL, objeto.TIP_SOL);
                                                            }
                                                            this.onObtenerBandejaLiquidacion();
                                                            this.getView().setBusy(false);
                                                        }.bind(this),
                                                        error: function (oError) {
                                                            this.getView().setBusy(false);
                                                            this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo eliminar la liquidación " + objeto.NRO_LIQ +
                                                                " en la tabla T_RG_LIQ_CABs.");
                                                        }.bind(this)

                                                    });
                                                }.bind(this),
                                                error: function (oError) {
                                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs",
                                                        "No se pudo obtener la liquidación de la tabla T_RG_LIQ_CABs.");
                                                    this.getView().setBusy(false);
                                                }.bind(this)
                                            });
                                        }

                                    }.bind(this),
                                    error: function (oError) {
                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs", "No se pudo obtener el anticipo de la tabla T_RG_SARs.");
                                        this.getView().setBusy(false);
                                    }.bind(this)
                                });
                            }

                        } else {
                            this.conteoEliminar = 0;
                            var errorDetalle = false;
                            for (var i = 0; i < this.listaEliminar.length; i++) {
                                /*oModel.remove("/T_RG_LIQ_DET_PRDs(NRO_LIQ='" + this.listaEliminar[i].NRO_LIQ + "',POS_LIQ='" + this.listaEliminar[i].POS_LIQ + "')", {*/
                                var oHeaders = { 'X-CSRF-Token': this.token }
                                $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "(LIQCAB_NRO_LIQ='" + this.listaEliminar[i].LIQCAB_NRO_LIQ + "',POS_LIQ='" + this.listaEliminar[i].POS_LIQ + "')", { //20220617
                                    type: 'DELETE',
                                    headers: oHeaders,
                                    contentType: "application/json",
                                    dataType: "json",
                                    success: function (data) {
                                        this.conteoEliminar++;
                                        if (this.conteoEliminar === this.listaEliminar.length) {
                                            if (errorDetalle) {
                                                var dialog = new sap.m.Dialog({
                                                    title: "Error en el detalle",
                                                    type: "Message",
                                                    state: "Error",
                                                    icon: "sap-icon://message-error",
                                                    content: new sap.m.Text({
                                                        text: "No se pudo realizar la eliminación del detalle de la liquidación " + objeto.NRO_LIQ + "."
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
                                                var url = "/odataent/odata2.svc";
                                                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);

                                                var filters = [];
                                                var filter;
                                                filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, objeto.NRO_SOL);
                                                filters.push(filter);
                                                if (objeto.TIP_SOL === "CCH") {
                                                    filter = new sap.ui.model.Filter("TIP_SAR", sap.ui.model.FilterOperator.EQ, "A");
                                                    filters.push(filter);
                                                }

                                                /*oModel.read("/T_RG_SAR_PRDs", {
                                                    filters: filters,*/
                                                if (objeto.TIP_SOL === "CCH") {
                                                    $.ajax({
                                                        type: "GET",
                                                        url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$filter=NRO_SOL eq '" + objeto.NRO_SOL + "' and TIP_SAR eq '" + "A" + "'",
                                                        success: function (response) {
                                                            if (objeto.TIP_SOL !== "CCH") {
                                                                /*oModel.remove("/T_RG_LIQ_CAB_PRDs('" + objeto.NRO_LIQ + "')", {*/
                                                                var oHeaders = { 'X-CSRF-Token': this.token }
                                                                $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "(NRO_LIQ='" + objeto.NRO_LIQ + "')", {
                                                                    type: 'DELETE',
                                                                    headers: oHeaders,
                                                                    contentType: "application/json",
                                                                    dataType: "json",
                                                                    success: function (data) {
                                                                        sap.m.MessageToast.show("Se eliminó correctamente la liquidación " + objeto.NRO_LIQ +
                                                                            " de la solicitud " +
                                                                            objeto.NRO_SOL +
                                                                            " .");
                                                                        if (objeto.TIP_SOL !== "CCH") {
                                                                            this.evtActualizarAnticipo(response.value[0].NRO_SAR);
                                                                            this.evtActualizarSolicitud(objeto.NRO_SOL, objeto.TIP_SOL);
                                                                        }
                                                                        this.onObtenerBandejaLiquidacion();
                                                                        this.getView().setBusy(false);
                                                                    }.bind(this),
                                                                    error: function (oError) {
                                                                        this.getView().setBusy(false);
                                                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo eliminar la liquidación " +
                                                                            objeto.NRO_LIQ +
                                                                            " en la tabla T_RG_LIQ_CABs.");
                                                                    }.bind(this)

                                                                });
                                                            } else {
                                                                filters = [];
                                                                filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, objeto.NRO_SOL);
                                                                filters.push(filter);
                                                                /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                                                                    filters: filters,*/
                                                                $.ajax({
                                                                    type: "GET",
                                                                    url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=NRO_SOL eq '" + objeto.NRO_SOL + "'",
                                                                    success: function (responseL) {
                                                                        var realizarActualizar = false;
                                                                        if (responseL.value.length < 2) {
                                                                            realizarActualizar = true;
                                                                        }
                                                                        /*oModel.remove("/T_RG_LIQ_CAB_PRDs('" + objeto.NRO_LIQ + "')", {*/
                                                                        var oHeaders = { 'X-CSRF-Token': this.token }
                                                                        $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "(NRO_LIQ='" + objeto.NRO_LIQ + "')", {
                                                                            type: 'DELETE',
                                                                            headers: oHeaders,
                                                                            contentType: "application/json",
                                                                            dataType: "json",
                                                                            success: function (data) {
                                                                                sap.m.MessageToast.show("Se eliminó correctamente la liquidación " + objeto.NRO_LIQ +
                                                                                    " de la solicitud " +
                                                                                    objeto.NRO_SOL +
                                                                                    " .");
                                                                                if (realizarActualizar) {
                                                                                    this.evtActualizarAnticipo(response.value[0].NRO_SAR);
                                                                                    this.evtActualizarSolicitud(objeto.NRO_SOL, objeto.TIP_SOL);
                                                                                }
                                                                                this.onObtenerBandejaLiquidacion();
                                                                                this.getView().setBusy(false);
                                                                            }.bind(this),
                                                                            error: function (oError) {
                                                                                this.getView().setBusy(false);
                                                                                this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo eliminar la liquidación " +
                                                                                    objeto.NRO_LIQ +
                                                                                    " en la tabla T_RG_LIQ_CABs.");
                                                                            }.bind(this)

                                                                        });
                                                                    }.bind(this),
                                                                    error: function (oError) {
                                                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs",
                                                                            "No se pudo obtener la liquidación de la tabla T_RG_LIQ_CABs.");
                                                                        this.getView().setBusy(false);
                                                                    }.bind(this)
                                                                });
                                                            }

                                                        }.bind(this),
                                                        error: function (oError) {
                                                            this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs",
                                                                "No se pudo obtener el anticipo de la tabla T_RG_SARs.");
                                                            this.getView().setBusy(false);
                                                        }.bind(this)
                                                    });
                                                } else {
                                                    $.ajax({
                                                        type: "GET",
                                                        url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$filter=NRO_SOL eq '" + objeto.NRO_SOL + "'",
                                                        success: function (response) {
                                                            if (objeto.TIP_SOL !== "CCH") {
                                                                /*oModel.remove("/T_RG_LIQ_CAB_PRDs('" + objeto.NRO_LIQ + "')", {*/
                                                                var oHeaders = { 'X-CSRF-Token': this.token }
                                                                $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "(NRO_LIQ='" + objeto.NRO_LIQ + "')", {
                                                                    type: 'DELETE',
                                                                    headers: oHeaders,
                                                                    contentType: "application/json",
                                                                    dataType: "json",
                                                                    success: function (data) {
                                                                        sap.m.MessageToast.show("Se eliminó correctamente la liquidación " + objeto.NRO_LIQ +
                                                                            " de la solicitud " +
                                                                            objeto.NRO_SOL +
                                                                            " .");
                                                                        if (objeto.TIP_SOL !== "CCH") {
                                                                            this.evtActualizarAnticipo(response.value[0].NRO_SAR);
                                                                            this.evtActualizarSolicitud(objeto.NRO_SOL, objeto.TIP_SOL);
                                                                        }
                                                                        this.onObtenerBandejaLiquidacion();
                                                                        this.getView().setBusy(false);
                                                                    }.bind(this),
                                                                    error: function (oError) {
                                                                        this.getView().setBusy(false);
                                                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo eliminar la liquidación " +
                                                                            objeto.NRO_LIQ +
                                                                            " en la tabla T_RG_LIQ_CABs.");
                                                                    }.bind(this)

                                                                });
                                                            } else {
                                                                filters = [];
                                                                filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, objeto.NRO_SOL);
                                                                filters.push(filter);
                                                                /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                                                                    filters: filters,*/
                                                                $.ajax({
                                                                    type: "GET",
                                                                    url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=NRO_SOL eq '" + objeto.NRO_SOL + "'",
                                                                    success: function (responseL) {
                                                                        var realizarActualizar = false;
                                                                        if (responseL.value.length < 2) {
                                                                            realizarActualizar = true;
                                                                        }
                                                                        /*oModel.remove("/T_RG_LIQ_CAB_PRDs('" + objeto.NRO_LIQ + "')", {*/
                                                                        var oHeaders = { 'X-CSRF-Token': this.token }
                                                                        $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "(NRO_LIQ='" + objeto.NRO_LIQ + "')", {
                                                                            type: 'DELETE',
                                                                            headers: oHeaders,
                                                                            contentType: "application/json",
                                                                            dataType: "json",
                                                                            success: function (data) {
                                                                                sap.m.MessageToast.show("Se eliminó correctamente la liquidación " + objeto.NRO_LIQ +
                                                                                    " de la solicitud " +
                                                                                    objeto.NRO_SOL +
                                                                                    " .");
                                                                                if (realizarActualizar) {
                                                                                    this.evtActualizarAnticipo(response.value[0].NRO_SAR);
                                                                                    this.evtActualizarSolicitud(objeto.NRO_SOL, objeto.TIP_SOL);
                                                                                }
                                                                                this.onObtenerBandejaLiquidacion();
                                                                                this.getView().setBusy(false);
                                                                            }.bind(this),
                                                                            error: function (oError) {
                                                                                this.getView().setBusy(false);
                                                                                this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo eliminar la liquidación " +
                                                                                    objeto.NRO_LIQ +
                                                                                    " en la tabla T_RG_LIQ_CABs.");
                                                                            }.bind(this)

                                                                        });
                                                                    }.bind(this),
                                                                    error: function (oError) {
                                                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs",
                                                                            "No se pudo obtener la liquidación de la tabla T_RG_LIQ_CABs.");
                                                                        this.getView().setBusy(false);
                                                                    }.bind(this)
                                                                });
                                                            }

                                                        }.bind(this),
                                                        error: function (oError) {
                                                            this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs",
                                                                "No se pudo obtener el anticipo de la tabla T_RG_SARs.");
                                                            this.getView().setBusy(false);
                                                        }.bind(this)
                                                    });
                                                }
                                            }
                                        }
                                    }.bind(this),
                                    error: function (oError) {
                                        this.conteoEliminar++;
                                        errorDetalle = true;
                                        if (this.conteoEliminar === this.listaEliminar.length) {
                                            this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs",
                                                "No se pudo eliminar el detalle de la liquidación en la tabla T_RG_LIQ_DETs.");
                                            this.getView().setBusy(false);
                                        }
                                    }.bind(this)

                                });
                            }
                        }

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
        onObtenerBandejaLiquidacion: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            var usuarioSelect = oModelMyParam.getProperty("/usuarioSelect");
            var filters = [];
            var filter;
            filter = new sap.ui.model.Filter("USR_LIQ", sap.ui.model.FilterOperator.EQ, usuarioSelect);
            filters.push(filter);

            /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=USR_LIQ eq '" + usuarioSelect + "'",
                success: function (response) {
                    oModelMyParam.setProperty("/bandejaLiquidacion", response.value);
                    this.getView().byId("idTablaSolicitud").getBinding("items").refresh(true);
                    this.getView().byId("idTablaSolicitud").removeSelections(true);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/bandejaLiquidacion", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs",
                        "No se pudo obtener las liquidaciones de la tabla T_RG_LIQ_CABs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        getRouter: function () {
            return sap.ui.core.UIComponent.getRouterFor(this);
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
        /**
         * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
         * (NOT before the first rendering! onInit() is used for that one!).
         * @memberOf Entregas_Rendir.Entregas_Rendir_vs1.view.Vista_Bandeja_Liquidacion
         */
        //	onBeforeRendering: function() {
        //
        //	},

		/**
		 * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
		 * This hook is the same one that SAPUI5 controls get after being rendered.
		 * @memberOf Entregas_Rendir.Entregas_Rendir_vs1.view.Vista_Bandeja_Liquidacion
		 */
        //	onAfterRendering: function() {
        //
        //	},

		/**
		 * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
		 * @memberOf Entregas_Rendir.Entregas_Rendir_vs1.view.Vista_Bandeja_Liquidacion
		 */
        //	onExit: function() {
        //
        //	}

    });

});