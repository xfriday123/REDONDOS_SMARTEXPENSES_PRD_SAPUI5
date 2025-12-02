sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/GroupHeaderListItem",
    "sap/ui/core/util/Export",
    "sap/ui/core/util/ExportTypeCSV",
    "sap/ui/export/Spreadsheet"
], function (Controller, GroupHeaderListItem, Export, ExportTypeCSV, Spreadsheet) {
    "use strict";

    return Controller.extend("nsrdos.uientregasrend.controller.Vista_Detalle_Solicitud", {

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
            this.getRouter().getRoute("Vista_Detalle_Solicitud").attachMatched(this._onRouteMatched, this);
        },
        validarEspacio: function (texto) {
            var oModelMyParam = this.getView().getModel("myParam");
            var usuariosTotales = oModelMyParam.getProperty("/usuariosTotales");
            if (texto !== null && texto !== undefined && texto !== "") {
                for (var i = 0; i < usuariosTotales.length; i++) {
                    if (usuariosTotales[i].USR_LOGIN === texto) {
                        return usuariosTotales[i].NOMBRE;
                    }
                }
                return "---";
            } else {
                return "---";
            }
        },
        onPressExcel: function () {
            var items = this.getView().byId("idAnticipoDet").getItems();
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
        onExport: function () {
            var aCols, aProducts, oSettings, oSheet;

            aCols = this.createColumnConfig();
            aProducts = this.getView().getModel("myParam").getProperty('/tablaExcel');

            oSettings = {
                workbook: {
                    columns: aCols
                },
                dataSource: aProducts,
                fileName: "Reporte de anticipos.xlsx"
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
                label: 'Número Doc. Sap',
                property: 'BELNR',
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
                label: 'Usuario creador',
                property: 'USR_SAR',
                type: 'string'
            });
            aCols.push({
                label: 'Vía de pago',
                property: 'VIA_PAGO',
                type: 'string'
            });
            aCols.push({
                label: 'Sociedad',
                property: 'BUKRS',
                type: 'string'
            });
            aCols.push({
                label: 'Ejercicio',
                property: 'GJAHR',
                type: 'string'
            });
            aCols.push({
                label: 'Área',
                property: 'WERKS',
                type: 'string'
            });

            return aCols;
        },
        validarEspacio2: function (texto) {
            var oModelMyParam = this.getView().getModel("myParam");
            var usuariosTotales = oModelMyParam.getProperty("/usuariosTotales");
            if (texto !== null && texto !== undefined && texto !== "") {
                for (var i = 0; i < usuariosTotales.length; i++) {
                    if (usuariosTotales[i].USR_SAP === texto) {
                        return usuariosTotales[i].NOMBRE;
                    }
                }
                return "---";
            } else {
                return "---";
            }
        },
        onAfterRendering: function (oEvent) {
			/*	this.getView().byId("idAnticipoDet").setSelectionBehavior("RowOnly");
				this.getView().byId("idAnticipoDet").setSelectionMode("Single");
					this.getView().byId("idLiquidacionDet").setSelectionBehavior("RowOnly");
				this.getView().byId("idLiquidacionDet").setSelectionMode("Single");*/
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
            this.varTableV_RG_LIQ = oModel.getProperty("/listTablasOData/clistTablasODataV_RG_LIQ");	

            this.token = oModel.getProperty("/varUsuarioPrincipalTokken");

            this.getView().addStyleClass("sapUiSizeCompact");
            this.onObtenerAnticipo();
            this.onObtenerLiquidacion();
            this.getView().byId("idLiquidacionDetDet").setVisible(false);
            this.getView().byId("idLayoutVertical").setVisible(false);
            this.getView().byId("idLiquidacionDet").setVisible(true);
        },
        _onRouteMatched: function () {
            /*	this.getView().byId("idAnticipoDet").setSelectionBehavior("RowOnly");
				this.getView().byId("idAnticipoDet").setSelectionMode("Single");
					this.getView().byId("idLiquidacionDet").setSelectionBehavior("RowOnly");
				this.getView().byId("idLiquidacionDet").setSelectionMode("Single");*/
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
            this.varTableV_RG_LIQ = oModel.getProperty("/listTablasOData/clistTablasODataV_RG_LIQ");

            this.token = oModel.getProperty("/varUsuarioPrincipalTokken");

            this.getView().addStyleClass("sapUiSizeCompact");
            this.onObtenerAnticipo();
            this.onObtenerLiquidacion();
            this.getView().byId("idLiquidacionDetDet").setVisible(false);
            this.getView().byId("idLayoutVertical").setVisible(false);
            this.getView().byId("idLiquidacionDet").setVisible(true);
        },
        pressBandAnti: function () {
            this.getRouter().navTo("Vista_Bandeja_Anticipo");
        },
        pressBandSoli: function () {
            this.getRouter().navTo("Vista_Bandeja_Solicitud");
        },
        pressBandLiq: function () {
            this.getRouter().navTo("Vista_Bandeja_Liquidacion");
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
        concpPagoFormato: function (pago) {
            var oModelMyParam = this.getView().getModel("myParam");
            var conceptoPago = oModelMyParam.getProperty("/conceptoPago");
            if (pago !== null && pago !== undefined && pago !== "") {
                for (var i = 0; i < conceptoPago.length; i++) {
                    if (conceptoPago[i].id === pago) {
                        return " - " + conceptoPago[i].des;
                    }
                }
                return "";
            } else {
                return "";
            }
        },
        getGroupHeader: function (oGroup) {
            return new GroupHeaderListItem({
                title: oGroup.key,
                upperCase: false
            });
        },
        tableMethod: function (oEvent) {
            var objeto = oEvent.getSource().getBindingContext("myParam").getObject();
            var oModelMyParam = this.getView().getModel("myParam");
            oModelMyParam.setProperty("/liquidacionDetDet", objeto.DET);
            var items = oModelMyParam.getProperty("/liquidacionDetDet");
            var tabla = oModelMyParam.getProperty("/conceptoPago");
            var itemsl; var tablal;
            for (var i = 0; i < items.length; i++) {
                for (var j = 0; j < tabla.length; j++) {
                    itemsl = oModelMyParam.getProperty("/liquidacionDetDet/" + i + "/CON_GTO");
                    tablal = oModelMyParam.getProperty("/conceptoPago/" + j + "/id");
                    if (itemsl == tablal) {
                        var des = oModelMyParam.getProperty("/conceptoPago/" + j + "/des");
                        oModelMyParam.setProperty("/liquidacionDetDet/" + i + "/TXT_GTO", des);
                    }
                }
            }
            oModelMyParam.setProperty("/objetoSeleccionada", objeto);
            this.getView().byId("idLiquidacionDetDet").setVisible(true);
            this.getView().byId("idLayoutVertical").setVisible(true);
            this.getView().byId("idLiquidacionDet").setVisible(false);
            this.getView().byId("idExcel2").setVisible(false);
            this.getView().byId("idTitlePanel").setText("Nro.Liq. " + objeto.NRO_LIQ);
            // var dialog = new  sap.m.Dialog({
            // 	title: 'Message',
            // 	type: 'Message',
            // 		content: new Text({
            // 			text: 'Success'
            // 		}),
            // 	beginButton: new sap.m.Button({
            // 		text: 'OK',
            // 		press: function () {
            // 			dialog.close();
            // 		}
            // 	}),
            // 	afterClose: function() {
            // 		dialog.destroy();
            // 	}
            // });

            // dialog.open();
        },
        tipoSolicitudEstadoAnt: function (estado) {
            if (estado !== null && estado !== undefined && estado !== "") {
                if (estado === "A") {
                    return "Success";
                } else if (estado === "R") {
                    return "Warning";
                } else if (estado === "D") {
                    return "Error";
                } else {
                    return "Information";
                }
            } else {
                return "None";
            }
        },
        tipoSolicitudEstadoAnt2: function (estado) {
            if (estado !== null && estado !== undefined && estado !== "") {
                if (estado === "A") {
                    return "Apertura";
                } else if (estado === "R") {
                    return "Reposición";
                } else if (estado === "D") {
                    return "Disminución";
                } else {
                    return "Incremento";
                }
            } else {
                return "Sin tipo";
            }
        },
        onPrint: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc/";
            var desIGV = '';
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            // oModelMyParam.setProperty("/liquidacionDet", []);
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
                                        text: "La solicitud " + objeto.NRO_SOL + " relacionanda a la liquidación " + objeto.NRO_LIQ +
                                            " no presenta ningún anticipo."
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
                            /*$.ajax({
                                type: "GET",
                                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json",
                                success: function (response2) {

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
                                        c += '<p style="text-align: center;"><strong>REPORTE ENTREGAS A RENDIR N&deg; ' + num_solicitud2.NRO_SOL +
                                            '</strong></p>';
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
                                        c +=
                                            '<td style="width: 100%; height: 13px; text-align: center; border: 1px solid black;" bgcolor="#ccd3da" colspan="9"><strong>Anticipos</strong></td>';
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

                                    c += '<p style="text-align: center;"><strong>TABLA DETALLE DE LA LIQUIDACIÓN N&deg; ' + objeto.NRO_LIQ +
                                        '</strong></p>';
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

                                    response2.value.sort(function compare(a, b) {
                                        if (parseInt(a.POS_LIQ.toString()) < parseInt(b.POS_LIQ.toString())) {
                                            return -1;
                                        }
                                        if (parseInt(a.POS_LIQ.toString()) > parseInt(b.POS_LIQ.toString())) {
                                            return 1;
                                        }
                                        return 0;
                                    });
                                    var monedaG = "";
                                    var totalDet = 0;
                                    for (var j = 0; j < response2.value.length; j++) {
                                        if (response2.value[j].LIQCAB_NRO_LIQ === objeto.NRO_LIQ && response2.value[j].EST_LIQD !== "R") {
                                            c += '<tr>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + response2.value[j].POS_LIQ + '</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + this.fecSolicitudFormato(response2.value[j].FEC_GTO) +
                                                '</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + response2.value[j].NIF_PROV + '</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + response2.value[j].RAZ_PROV + '</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + response2.value[j].TXT_GTO + '</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + response2.value[j].CON_GTO + '</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + this.tipComprFormato(response2.value[j].TIP_COMP) +
                                                '</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + response2.value[j].NRO_COMP + '</td>';

                                            for (var s = 0; s < indiceIGV.length; s++) {
                                                if (response2.value[j].IND_IGV_GTO === indiceIGV[s].id) {
                                                    desIGV = indiceIGV[s].des;
                                                }
                                            }

                                            //c += '<td style="width: 7.14%; border: 1px solid black;">' + response2.value[j].IND_IGV_GTO + '</td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + response2.value[j].IND_IGV_GTO + '</td>';
                                            c += '<td style="width: 14.28%; border: 1px solid black;">' + desIGV + '</td>';
                                            //c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + response2.value[j].IMP_GTO_MSAR + '</td>';
                                            //c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                            c += '<td style="width: 7.14%; border: 1px solid black;">' + response2.value[j].MON_GTO + '</td>';
                                            c += '</tr>';
                                            totalDet += parseFloat(response2.value[j].IMP_GTO_MSAR.toString());
                                            monedaG = response2.value[j].MON_GTO;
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
                                }.bind(this),
                                error: function (oError) {
                                    // oModelMyParam.setProperty("/liquidacionDet", []);
                                    this.getView().setBusy(false);
                                }.bind(this)
                            });*/
                            var oThis = this;
                            var oModel9 = oThis.getView().getModel("myParam");
                            this.oGlobalStop10 = "S";
                            this.oGlobalIteracion0 = "0";
                            oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
                            this.oEntrar = "N";
                            while (this.oGlobalStop10 === "S") {
                                $.ajax({
                                    type: "GET",
                                    async: false,
                                    url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$filter=LIQCAB_NRO_LIQ eq '" + objeto.NRO_LIQ + "'",
                                    success: function (response2) {

                                        var oDataHana = response2.value;

                                        console.log(oDataHana.length);
                                        if (oDataHana.length !== 0) {

                                            var oMatriz = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                                            var oVector = {};
                                            if (oDataHana.length !== 0) {
                                                for (var i = 0; i < oDataHana.length; i++) {
                                                    oVector = {};
                                                    oVector = oDataHana[i];
                                                    oMatriz.push(oVector);
                                                }
                                                oModel9.setProperty("/oListaVectorCabeceraDetalle", oMatriz);
                                            } else {
                                                oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
                                            }
                                            console.log(oModel9.getProperty("/oListaVectorCabeceraDetalle"));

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
                                            var oVectorCabeceraDetalle = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                                            oVectorCabeceraDetalle = oVectorCabeceraDetalle.filter((v,i,a) => i === a.findIndex(t => t.NRO_LIQ === v.NRO_LIQ && t.POS_LIQ === v.POS_LIQ));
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
                                                c += '<p style="text-align: center;"><strong>REPORTE ENTREGAS A RENDIR N&deg; ' + num_solicitud2.NRO_SOL +
                                                    '</strong></p>';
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
                                                c +=
                                                    '<td style="width: 100%; height: 13px; text-align: center; border: 1px solid black;" bgcolor="#ccd3da" colspan="9"><strong>Anticipos</strong></td>';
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

                                            c += '<p style="text-align: center;"><strong>TABLA DETALLE DE LA LIQUIDACIÓN N&deg; ' + objeto.NRO_LIQ +
                                                '</strong></p>';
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

                                            oVectorCabeceraDetalle.sort(function compare(a, b) {
                                                if (parseInt(a.POS_LIQ.toString()) < parseInt(b.POS_LIQ.toString())) {
                                                    return -1;
                                                }
                                                if (parseInt(a.POS_LIQ.toString()) > parseInt(b.POS_LIQ.toString())) {
                                                    return 1;
                                                }
                                                return 0;
                                            });
                                            var monedaG = "";
                                            var totalDet = 0;
                                            for (var j = 0; j < oVectorCabeceraDetalle.length; j++) {
                                                if (oVectorCabeceraDetalle[j].LIQCAB_NRO_LIQ === objeto.NRO_LIQ && oVectorCabeceraDetalle[j].EST_LIQD !== "R") {
                                                    c += '<tr>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorCabeceraDetalle[j].POS_LIQ + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + this.fecSolicitudFormato(oVectorCabeceraDetalle[j].FEC_GTO) +
                                                        '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorCabeceraDetalle[j].NIF_PROV + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorCabeceraDetalle[j].RAZ_PROV + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorCabeceraDetalle[j].TXT_GTO + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorCabeceraDetalle[j].CON_GTO + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + this.tipComprFormato(oVectorCabeceraDetalle[j].TIP_COMP) +
                                                        '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorCabeceraDetalle[j].NRO_COMP + '</td>';

                                                    for (var s = 0; s < indiceIGV.length; s++) {
                                                        if (oVectorCabeceraDetalle[j].IND_IGV_GTO === indiceIGV[s].id) {
                                                            desIGV = indiceIGV[s].des;
                                                        }
                                                    }

                                                    //c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorCabeceraDetalle[j].IND_IGV_GTO + '</td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorCabeceraDetalle[j].IND_IGV_GTO + '</td>';
                                                    c += '<td style="width: 14.28%; border: 1px solid black;">' + desIGV + '</td>';
                                                    //c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorCabeceraDetalle[j].IMP_GTO_MSAR + '</td>';
                                                    //c += '<td style="width: 7.14%; border: 1px solid black;"></td>';
                                                    c += '<td style="width: 7.14%; border: 1px solid black;">' + oVectorCabeceraDetalle[j].MON_GTO + '</td>';
                                                    c += '</tr>';
                                                    totalDet += parseFloat(oVectorCabeceraDetalle[j].IMP_GTO_MSAR.toString());
                                                    monedaG = oVectorCabeceraDetalle[j].MON_GTO;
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
                                        // oModelMyParam.setProperty("/liquidacionDet", []);
                                        this.getView().setBusy(false);
                                        this.oGlobalStop10 === "N"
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
        onPressVolver: function () {
            this.getView().byId("idLiquidacionDetDet").setVisible(false);
            this.getView().byId("idLayoutVertical").setVisible(false);
            this.getView().byId("idLiquidacionDet").setVisible(true);
            this.getView().byId("idExcel2").setVisible(true);
        },
        onObtenerLiquidacion: function () {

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
        onObtenerAnticipo: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            oModelMyParam.setProperty("/liquidacionDet", []);
            oModelMyParam.setProperty("/liquidacionCab", []);
            var num_solicitud = oModelMyParam.getProperty("/solicitudSeleccionada/NRO_SOL");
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
                    oModelMyParam.setProperty("/anticipoDet", response.value);
                    this.getView().byId("idAnticipoDet").getBinding("items").refresh(true);
                    this.getView().byId("idAnticipoDet").removeSelections(true);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs", "No se pudo obtener los anticipos de la tabla T_RG_SARs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
            /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                filters: filters,*/
            /*$.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=NRO_SOL eq '" + num_solicitud + "'",
                success: function (response) {
                    var valorCab = response.value;
                    oModelMyParam.setProperty("/liquidacionCab1", valorCab);
                    $.ajax({
                        type: "GET",
                        url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json",
                        success: function (response2) {

                            var llave = {};
                            var vector = [];
                            var vectorDet = [];
                            var monto = 0;
                            var moneda = "";
                            for (var k = 0; k < valorCab.length; k++) {
                                llave = {};
                                llave = valorCab[k];
                                vectorDet = [];
                                monto = 0;
                                moneda = "";
                                for (var j = 0; j < response2.value.length; j++) {
                                    if (response2.value[j].LIQCAB_NRO_LIQ === valorCab[k].NRO_LIQ) {
                                        if (response2.value[j].EST_LIQD.toString() !== "R") {
                                            monto += parseFloat(response2.value[j].IMP_GTO_MSAR.toString());
                                        }
                                        moneda = response2.value[j].MON_GTO_MSAR;
                                        response2.value[j].POS_LIQ2 = parseInt(response2.value[j].POS_LIQ.toString());
                                        vectorDet.push(response2.value[j]);
                                    }
                                }
                                llave.MONTO = monto.toFixed(2);
                                llave.MONTO_MON = moneda;
                                llave.DET = vectorDet;
                                vector.push(llave);
                            }
                            oModelMyParam.setProperty("/liquidacionDet", vector);

                            this.getView().setBusy(false);
                        }.bind(this),
                        error: function (oError) {
                            oModelMyParam.setProperty("/liquidacionDet", []);
                            this.getView().setBusy(false);
                        }.bind(this)
                    });

                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/liquidacionDet", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo obtener las liquidaciones de la tabla T_RG_LIQ_CABs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });*/
            var oThis = this;
            var oModel9 = oThis.getView().getModel("myParam");
            this.oGlobalStop10 = "S";
            this.oGlobalIteracion0 = "0";
            oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
            this.oEntrar = "N";
            while (this.oGlobalStop10 === "S") {
                $.ajax({
                    type: "GET",
                    async: false,
                    url: this.varTableURL + "/" + this.varTableV_RG_LIQ + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$filter=NRO_SOL eq '" + num_solicitud + "'",
                    success: function (response) {

                        var oDataHana = response.value;

                        console.log(oDataHana.length);
                        if (oDataHana.length !== 0) {

                            var oMatriz = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            var oVector = {};
                            if (oDataHana.length !== 0) {
                                for (var i = 0; i < oDataHana.length; i++) {
                                    oVector = {};
                                    oVector = oDataHana[i];
                                    oMatriz.push(oVector);
                                }
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", oMatriz);
                            } else {
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
                            }
                            console.log(oModel9.getProperty("/oListaVectorCabeceraDetalle"));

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
                            var oVectorCabeceraDetalle = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            oVectorCabeceraDetalle = oVectorCabeceraDetalle.filter((v,i,a) => i === a.findIndex(t => t.NRO_LIQ === v.NRO_LIQ && t.POS_LIQ === v.POS_LIQ));
                            var valorCab = this.eliminarDuplicadosJSON(oVectorCabeceraDetalle);
                            console.log(valorCab);
                            oModelMyParam.setProperty("/liquidacionCab1", valorCab);
                            var llave = {};
                            var vector = [];
                            var vectorDet = [];
                            var monto = 0;
                            var moneda = "";
                            for (var k = 0; k < valorCab.length; k++) {
                                llave = {};
                                llave = valorCab[k];
                                vectorDet = [];
                                monto = 0;
                                moneda = "";
                                for (var j = 0; j < oVectorCabeceraDetalle.length; j++) {
                                    if (oVectorCabeceraDetalle[j].NRO_LIQ === valorCab[k].NRO_LIQ) {
                                        if (oVectorCabeceraDetalle[j].EST_LIQD.toString() !== "R") {
                                            monto += parseFloat(oVectorCabeceraDetalle[j].IMP_GTO_MSAR.toString());
                                        }
                                        moneda = oVectorCabeceraDetalle[j].MON_GTO_MSAR;
                                        oVectorCabeceraDetalle[j].POS_LIQ2 = parseInt(oVectorCabeceraDetalle[j].POS_LIQ.toString());
                                        vectorDet.push(oVectorCabeceraDetalle[j]);
                                    }
                                }
                                llave.MONTO = monto.toFixed(2);
                                llave.MONTO_MON = moneda;
                                llave.DET = vectorDet;
                                vector.push(llave);
                            }
                            oModelMyParam.setProperty("/liquidacionDet", vector);

                            this.getView().setBusy(false);
                        }

                    }.bind(this),
                    error: function (oError) {
                        oModelMyParam.setProperty("/liquidacionDet", []);
                        this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo obtener las liquidaciones de la tabla T_RG_LIQ_CABs.");
                        this.getView().setBusy(false);
                        this.oGlobalStop10 === "N"
                    }.bind(this)
                });
            }
        },

        eliminarDuplicadosJSON: function (arr) { // MAURO 20211014
			return arr.reduce(function (p, c) {

				// create an identifying id from the object values
				var id = [c.NRO_LIQ].join('|');

				// if the id is not found in the temp array
				// add the object to the output array
				// and add the key to the temp array
				if (p.temp.indexOf(id) === -1) {
					p.out.push(c);
					p.temp.push(id);
				}
				return p;

				// return the deduped array
			}, {
				temp: [],
				out: []
			}).out;
		},

        onPressExcel3: function () {
            var items = this.getView().byId("idLiquidacionDetDet").getItems();
            var objeto;
            var vector = [];
            var llave = {};
            for (var i = 0; i < items.length; i++) {
                llave = {};
                objeto = items[i].getBindingContext("myParam").getObject();
                llave.POS_LIQ = objeto.POS_LIQ;
                llave.CON_GTO = objeto.CON_GTO;
                llave.TXT_GTO = objeto.TXT_GTO;
                llave.IMP_GTO_MSAR = objeto.IMP_GTO_MSAR;
                llave.MON_GTO_MSAR = objeto.MON_GTO_MSAR;
                llave.NIF_PROV = objeto.NIF_PROV;
                llave.RAZ_PROV = objeto.RAZ_PROV;
                llave.TIP_COMP = objeto.TIP_COMP + "" + this.tipComprFormato(objeto.TIP_COMP);
                llave.NRO_COMP = objeto.NRO_COMP;
                llave.FEC_GTO = this.fecSolicitudFormato(objeto.FEC_GTO);
                llave.IND_IGV_GTO = objeto.IND_IGV_GTO;
                llave.EST_LIQD = this.tipoSolicitudEstado2(objeto.EST_LIQD);
                vector.push(llave);
            }
            this.getView().getModel("myParam").setProperty('/tablaExcel', vector);
            this.onExport3();
            var nuevo = this.getView().getModel("myParam");
        },
        onExport3: function () {
            var aCols, aProducts, oSettings, oSheet;

            aCols = this.createColumnConfig3();
            aProducts = this.getView().getModel("myParam").getProperty('/tablaExcel');
            var titulo = this.getView().byId("idTitlePanel").getText();
            oSettings = {
                workbook: { columns: aCols },
                dataSource: aProducts,
                fileName: "Reporte detalle " + titulo + ".xlsx"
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
        createColumnConfig3: function () {
            var aCols = [];
            aCols.push({
                label: 'Posición',
                property: 'POS_LIQ',
                type: 'string'
            });
            aCols.push({
                label: 'Concepto pago',
                property: 'CON_GTO',
                type: 'string'
            });
            aCols.push({
                label: 'Nombre Concepto pago',
                property: 'TXT_GTO',
                type: 'string'
            });
            aCols.push({
                label: 'Imp.Mda.SAR',
                property: 'IMP_GTO_MSAR',
                type: 'string'
            });
            aCols.push({
                label: 'RUC/DNI',
                property: 'NIF_PROV',
                type: 'string'
            });
            aCols.push({
                label: 'Nombre',
                property: 'RAZ_PROV',
                type: 'string'
            });
            aCols.push({
                label: 'Tipo',
                property: 'TIP_COMP',
                type: 'string'
            });
            aCols.push({
                label: 'Comprobante',
                property: 'NRO_COMP',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha de Gasto',
                property: 'FEC_GTO',
                type: 'string'
            });
            aCols.push({
                label: 'Indice IGV',
                property: 'IND_IGV_GTO',
                type: 'string'
            });
            aCols.push({
                label: 'Estado',
                property: 'EST_LIQD',
                type: 'string'
            });

            return aCols;
        },
        onPressExcel2: function () {
            var items = this.getView().byId("idLiquidacionDet").getItems();
            var objeto;
            var vector = [];
            var llave = {};
            for (var i = 0; i < items.length; i++) {
                llave = {};
                objeto = items[i].getBindingContext("myParam").getObject();
                llave.COD_CCH = objeto.COD_CCH;
                llave.MOTIVO = objeto.MOTIVO;
                llave.MONTO = objeto.MONTO;
                llave.MONTO_MON = objeto.MONTO_MON;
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
            this.onExport2();

        },
        onExport2: function () {
            var aCols, aProducts, oSettings, oSheet;

            aCols = this.createColumnConfig2();
            aProducts = this.getView().getModel("myParam").getProperty('/tablaExcel');

            oSettings = {
                workbook: { columns: aCols },
                dataSource: aProducts,
                fileName: "Reporte de liquidación de gastos.xlsx"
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
                label: 'Texto Breve',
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
                label: 'Importe liquidado',
                property: 'MONTO',
                type: 'string'
            });
            aCols.push({
                label: 'Moneda SAR',
                property: 'MONTO_MON',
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
        pressVolver: function () {
            var oModelMyParam = this.getView().getModel("myParam");
            var direccionDetalle = oModelMyParam.getProperty("/direccionDetalle");
            if (direccionDetalle === "BANDEJA") {
                this.getRouter().navTo("Vista_Bandeja_Solicitud");
            } else if (direccionDetalle === "LIBERADOR") {
                this.getRouter().navTo("Vista_Liberador_Anticipo");
            } else if (direccionDetalle === "LIBERADORLIQ") {
                this.getRouter().navTo("Vista_Liberador_Liquidacion");
            } else if (direccionDetalle === "HISTORIAL") {
                this.getRouter().navTo("Vista_Historial_Aprobado");
            } else if (direccionDetalle === "LIQUIDACION") {
                this.getRouter().navTo("Vista_Bandeja_Liquidacion");
            } else {
                this.getRouter().navTo("Vista_Bandeja_Anticipo");
            }
        },
        getRouter: function () {
            return sap.ui.core.UIComponent.getRouterFor(this);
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