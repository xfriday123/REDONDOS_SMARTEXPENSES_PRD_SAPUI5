sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/util/Export",
    "sap/ui/core/util/ExportTypeCSV",
    "sap/ui/export/Spreadsheet"
], function (Controller, Export, ExportTypeCSV, Spreadsheet) {
    "use strict";

    return Controller.extend("nsrdos.uientregasrend.controller.Vista_Historial_Aprobado", {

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
            this.getRouter().getRoute("Vista_Historial_Aprobado").attachMatched(this._onRouteMatched, this);
            this.getView().addStyleClass("sapUiSizeCompact");
        },
        getRouter: function () {
            return sap.ui.core.UIComponent.getRouterFor(this);
        },
        pressVolver: function () {
            this.getRouter().navTo("Vista_Menu_Principal");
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

            this.onObtenerLiquidacion();
            this.onObtenerAnticipo();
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

            this.onObtenerLiquidacion();
            this.onObtenerAnticipo();
        },
        onPressExcel2: function () {
            var items = this.getView().byId("idTablaAnticipo").getItems();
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
            this.onExport2();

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
        onExport2: function () {
            var aCols, aProducts, oSettings, oSheet;

            aCols = this.createColumnConfig2();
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
        createColumnConfig2: function () {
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
        onPressExcel: function () {
            var items = this.getView().byId("idTablaLiquidacion").getItems();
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
        onSearchAnti: function (oEvt) {
            var aFilters = [];
            var sQuery = oEvt.getSource().getValue();
            var list = this.byId("idTablaAnticipo");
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
                binding.filter(new sap.ui.model.Filter(aFilters, false));
            } else {
                binding.filter([]);
            }
        },
        onSearchLiq: function (oEvt) {
            var aFilters = [];
            var sQuery = oEvt.getSource().getValue();
            var list = this.byId("idTablaLiquidacion");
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
                binding.filter(new sap.ui.model.Filter(aFilters, false));
            } else {
                binding.filter([]);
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
        selectChange: function () {
            var llave = this.getView().byId("sgbCambio").getSelectedKey();
            if (llave === "liq") {
                this.getView().byId("idTablaLiquidacion").setVisible(true);
                this.getView().byId("idTablaAnticipo").setVisible(false);
                sap.m.MessageToast.show("Tabla de liquidaciones aprobadas habilitada.");
            } else {
                this.getView().byId("idTablaLiquidacion").setVisible(false);
                this.getView().byId("idTablaAnticipo").setVisible(true);
                sap.m.MessageToast.show("Tabla de anticipos aprobados habilitada.");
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
        onObtenerAnticipo: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            var WERKS = oModelMyParam.getProperty("/areaSelect");
            var filters = [];
            var filter;
            filter = new sap.ui.model.Filter("EST_SAR", sap.ui.model.FilterOperator.EQ, "P");
            filters.push(filter);
            filter = new sap.ui.model.Filter("WERKS", sap.ui.model.FilterOperator.EQ, WERKS);
            filters.push(filter);
            /*oModel.read("/T_RG_SAR_PRDs", {
                filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$filter=EST_SAR eq '" + "P" + "' and WERKS eq '" + WERKS + "'",
                success: function (response) {
                    oModelMyParam.setProperty("/bandejaAnticipoApro", response.value);
                    this.getView().byId("idTablaAnticipo").getBinding("items").refresh(true);
                    this.getView().byId("idTablaAnticipo").removeSelections(true);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/bandejaAnticipoApro", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs", "No se pudo obtener los anticipos de la tabla T_RG_SARs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        onPressSolicitud: function () {
            this.getView().setBusy(true);
            var oModel1 = this.getView().getModel("myParam");
            var nombre = oModel1.getProperty("/loginSelect");
            var items = this.getView().byId("idTablaLiquidacion").getSelectedItems();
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
                        oModelMyParam.setProperty("/solicitudSeleccionada", response.value);
                        oModelMyParam.setProperty("/direccionDetalle", "HISTORIAL");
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
        onPressSolicitud2: function () {
            this.getView().setBusy(true);
            var oModel1 = this.getView().getModel("myParam");
            var nombre = oModel1.getProperty("/loginSelect");
            var items = this.getView().byId("idTablaAnticipo").getSelectedItems();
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
                        oModelMyParam.setProperty("/solicitudSeleccionada", response.value);
                        oModelMyParam.setProperty("/direccionDetalle", "HISTORIAL");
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
        onObtenerLiquidacion: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            var WERKS = oModelMyParam.getProperty("/areaSelect");
            var filters = [];
            var filter;
            filter = new sap.ui.model.Filter("EST_LIQ", sap.ui.model.FilterOperator.EQ, "P");
            filters.push(filter);
            filter = new sap.ui.model.Filter("WERKS", sap.ui.model.FilterOperator.EQ, WERKS);
            filters.push(filter);
            /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=EST_LIQ eq '" + "P" + "' and WERKS eq '" + WERKS + "'",
                success: function (response) {
                    oModelMyParam.setProperty("/bandejaLiquidacionApro", response.value);
                    this.getView().byId("idTablaLiquidacion").getBinding("items").refresh(true);
                    this.getView().byId("idTablaLiquidacion").removeSelections(true);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/bandejaLiquidacionApro", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo obtener las liquidaciones de la tabla T_RG_LIQ_CABs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        }

    });

});