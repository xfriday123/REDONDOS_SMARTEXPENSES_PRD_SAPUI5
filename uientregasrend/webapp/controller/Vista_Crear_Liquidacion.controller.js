sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("nsrdos.uientregasrend.controller.Vista_Crear_Liquidacion", {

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
        saldoGlobal: 0,
        monedaGlobal: 0,
        onInit: function () {
            this.getRouter().getRoute("Vista_Crear_Liquidacion").attachMatched(this._onRouteMatched, this);
        },
        pressBandAnti: function () {
            this.getRouter().navTo("Vista_Bandeja_Anticipo");
        },
        pressBandSoli: function () {
            this.getRouter().navTo("Vista_Bandeja_Solicitud");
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
        pressBandLiq: function () {
            this.getRouter().navTo("Vista_Bandeja_Liquidacion");
        },
        validarBotonReembolso: function () {
            var liquidacionDet = this.getView().getModel("myParam").getProperty("/liquidacionDet");
            if (liquidacionDet.length !== 0) {
                this.getView().byId("idBtnGuardarLiq").setEnabled(true);
                this.getView().byId("idMessageGuardado").setText("Gastos agregados. El guardado para liquidar ha sido habilitado.");
                this.getView().byId("idMessageGuardado").setType("Success");
            } else {
                this.getView().byId("idBtnGuardarLiq").setEnabled(false);
                this.getView().byId("idMessageGuardado").setText("Sin gastos agregados. El guardado para liquidar ha sido des-habilitado.");
                this.getView().byId("idMessageGuardado").setType("Warning");
            }
        },
        validarBotonLiquidacion: function () {
            var liquidacionDet = this.getView().getModel("myParam").getProperty("/liquidacionDet");
            if (liquidacionDet.length !== 0) {
                var valor = this.getView().byId("idSaldo").getText().split(" ");
                valor = parseFloat(valor[1].toString());
                if (valor >= 0) {
                    this.getView().byId("idBtnGuardarLiq").setEnabled(true);
                    this.getView().byId("idMessageGuardado").setText("Gastos agregados. El guardado para liquidar ha sido habilitado.");
                    this.getView().byId("idMessageGuardado").setType("Success");
                } else {
                    this.getView().byId("idBtnGuardarLiq").setEnabled(false);
                    this.getView().byId("idMessageGuardado").setText("Gasto superior al saldo. El guardado para liquidar ha sido des-habilitado.");
                    this.getView().byId("idMessageGuardado").setType("Error");
                }
            } else {
                this.getView().byId("idBtnGuardarLiq").setEnabled(false);
                this.getView().byId("idMessageGuardado").setText("Sin gastos agregados. El guardado para liquidar ha sido des-habilitado.");
                this.getView().byId("idMessageGuardado").setType("Warning");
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
            this.varTableV_RG_LIQ = oModel.getProperty("/listTablasOData/clistTablasODataV_RG_LIQ");

            this.token = oModel.getProperty("/varUsuarioPrincipalTokken");

            this.getView().byId("idToolbarCabecera").addStyleClass("miToolbar");
            this.getView().byId("idPanel01").addStyleClass("miPanel");
            this.getView().byId("idNroSolicitud").setValue("");
            var date = new Date();
            this.getView().byId("DTPATR1").setDateValue(date);
            this.getView().byId("idComentario").setValue("");

            this.getView().byId("idTipDoc").setText("Tipo sol.: ---");
            this.getView().byId("idTxtCab").setText("Txt. Cab.: ---");
            this.getView().byId("idImporte").setText("---");
            this.getView().byId("idNivAprob").setText("Estado: ---");
            this.getView().byId("idSolicitante").setText("Solicitante: ---");
            this.getView().byId("idTotalLiq").setText("Tot.Liq: ---");
            this.getView().byId("idArea").setText("Área: ---");
            this.getView().byId("idFecSol").setText("Fec.Sol.: ---");
            this.getView().byId("idSaldo").setText("Saldo: ---");
            this.getView().getModel("myParam").setProperty("/NUMERO_SOL_SELECT", "");
            this.getView().getModel("myParam").setProperty("/ANTICIPO_SELECT", "");
            this.getView().getModel("myParam").setProperty("/liquidacionDet", []);

            this.getView().byId("idButtonNroLiq").setEnabled(true);
            this.getView().byId("idBtnGuardarLiq").setEnabled(false);
            this.getView().byId("idMessageGuardado").setText("Sin liquidación asignada a una solicitud.");
            this.getView().byId("idMessageGuardado").setType("Information");
            this.getView().byId("idButtonRecuperar").setEnabled(true);
            this.getView().byId("idNroSolicitud").setEditable(true);
            this.getView().byId("idComentario").setEditable(true);
            this.getView().byId("DTPATR1").setEditable(true);

            this.getView().byId("idNroLiquidacion").setValue("");
            this.getView().byId("idButtonAgregar").setEnabled(false);
            this.getView().byId("idButtonEditar").setEnabled(false);
            this.getView().byId("idButtonEliminar").setEnabled(false);
            //		this.getView().byId("idToolbarBoton").addStyleClass("miToolbar");
            /*	this.getView().byId("idVerticalToolbar").addStyleClass("miToolbar");
                    this.getView().byId("idToolbar01").addStyleClass("miToolbar");
                    this.getView().byId("idToolbar02").addStyleClass("miToolbar");
                    this.getView().byId("idToolbar03").addStyleClass("miToolbar");
                    this.getView().byId("idToolbar04").addStyleClass("miToolbar");
                    this.getView().byId("idToolbar05").addStyleClass("miToolbar");*/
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
            this.varTableV_RG_LIQ = oModel.getProperty("/listTablasOData/clistTablasODataV_RG_LIQ");

            this.token = oModel.getProperty("/varUsuarioPrincipalTokken");

            this.getView().byId("idToolbarCabecera").addStyleClass("miToolbar");
            this.getView().byId("idPanel01").addStyleClass("miPanel");
            this.getView().byId("idNroSolicitud").setValue("");
            var date = new Date();
            this.getView().byId("DTPATR1").setDateValue(date);
            this.getView().byId("idComentario").setValue("");

            this.getView().byId("idTipDoc").setText("Tipo sol.: ---");
            this.getView().byId("idTxtCab").setText("Txt. Cab.: ---");
            this.getView().byId("idImporte").setText("---");
            this.getView().byId("idNivAprob").setText("Estado: ---");
            this.getView().byId("idSolicitante").setText("Solicitante: ---");
            this.getView().byId("idTotalLiq").setText("Tot.Liq: ---");
            this.getView().byId("idArea").setText("Área: ---");
            this.getView().byId("idFecSol").setText("Fec.Sol.: ---");
            this.getView().byId("idSaldo").setText("Saldo: ---");
            this.getView().getModel("myParam").setProperty("/NUMERO_SOL_SELECT", "");
            this.getView().getModel("myParam").setProperty("/ANTICIPO_SELECT", "");
            this.getView().getModel("myParam").setProperty("/liquidacionDet", []);

            this.getView().byId("idButtonNroLiq").setEnabled(true);
            this.getView().byId("idBtnGuardarLiq").setEnabled(false);
            this.getView().byId("idMessageGuardado").setText("Sin liquidación asignada a una solicitud.");
            this.getView().byId("idMessageGuardado").setType("Information");
            this.getView().byId("idButtonRecuperar").setEnabled(true);
            this.getView().byId("idNroSolicitud").setEditable(true);
            this.getView().byId("idComentario").setEditable(true);
            this.getView().byId("DTPATR1").setEditable(true);

            this.getView().byId("idNroLiquidacion").setValue("");
            this.getView().byId("idButtonAgregar").setEnabled(false);
            this.getView().byId("idButtonEditar").setEnabled(false);
            this.getView().byId("idButtonEliminar").setEnabled(false);
            //		this.getView().byId("idToolbarBoton").addStyleClass("miToolbar");
            /*	this.getView().byId("idVerticalToolbar").addStyleClass("miToolbar");
                    this.getView().byId("idToolbar01").addStyleClass("miToolbar");
                    this.getView().byId("idToolbar02").addStyleClass("miToolbar");
                    this.getView().byId("idToolbar03").addStyleClass("miToolbar");
                    this.getView().byId("idToolbar04").addStyleClass("miToolbar");
                    this.getView().byId("idToolbar05").addStyleClass("miToolbar");*/
        },
        pressGuardarLiqFinal: function () {
            this.getView().setBusy(true);
            var nrLiq = this.getView().byId("idNroLiquidacion").getValue();
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var llave = {};
            llave.EST_LIQ = "V";
            /*oModel.update("/T_RG_LIQ_CAB_PRDs('" + nrLiq + "')", llave, {*/
            var oVectorJSON = JSON.stringify(llave);
            var oHeaders = { 'X-CSRF-Token': this.token }
            $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "(NRO_LIQ='" + nrLiq + "')", {
                type: 'PATCH',
                data: oVectorJSON,
                headers: oHeaders,
                contentType: "application/json",
                dataType: "json",
                success: function (data) {
                    var dialog = new sap.m.Dialog({
                        title: nrLiq + " | Pre-Liberado",
                        type: "Message",
                        state: "Success",
                        content: new sap.m.Text({
                            text: "Se realizó el guardado para la verificación de la liquidación " + nrLiq + " con éxito."

                        }),
                        beginButton: new sap.m.Button({
                            text: "Aceptar",
                            type: "Emphasized",
                            press: function () {
                                dialog.close();
                                this.getRouter().navTo("Vista_Bandeja_Liquidacion");
                            }.bind(this)
                        }),
                        afterClose: function () {
                            dialog.destroy();
                        }
                    });
                    dialog.open();
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs",
                        "No se pudo realizar el guardado para la verificación de la liquidación " + nrLiq +
                        " con éxito.");
                    this.getView().setBusy(false);
                }.bind(this)

            });
        },
        evtCheckOI: function (evt) {
            //var objeto = evt.getSource().getBindingContext("myParam").getObject();
            var box03 = checkBox03.getSelected();
            if (box03) {
                llave.ESTADO_USER = "A";
            } else {
                llave.ESTADO_USER = "I";
            }
        },
        pressCrearCabeceraLiq: function () {
            var ANTICIPO_SELECT = this.getView().getModel("myParam").getProperty("/ANTICIPO_SELECT");
            var NUMERO_SOL_SELECT = this.getView().getModel("myParam").getProperty("/NUMERO_SOL_SELECT");
            var usuarioSelect = this.getView().getModel("myParam").getProperty("/usuarioSelect");
            var fecha = this.getView().byId("DTPATR1").getValue();
            var error = false;
            var mensaje = "";
            if (NUMERO_SOL_SELECT === "") {
                error = true;
                mensaje = "No ha sido recuperado ninguna solicitud.";
            } else if (ANTICIPO_SELECT === "") {
                error = true;
                mensaje = "No ha sido asignado ningun anticipo.";
            } else if (fecha === "" || fecha === undefined || fecha === null) {
                error = true;
                mensaje = "No ha sido ingresado el campo 'Fecha Liq.'.";
            }
            if (error) {
                sap.m.MessageToast.show(mensaje);
            } else {
                if (usuarioSelect !== null && usuarioSelect !== undefined && usuarioSelect !== "") {
                    this.getView().setBusy(true);
                    var url = "/odataent/odata2.svc";
                    var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                    /*oModel.read("/T_RG_MAXIMO_PRDs", {*/
                    $.ajax({
                        type: "GET",
                        url: this.varTableURL + "/" + this.varTableT_RG_MAXIMO + "?$format=json",
                        success: function (response) {
                            var badejaSolicitud = response.value;
                            if (response.value.length !== null && response.value.length !== 0 && response.value.length !== undefined) {
                                if (response.value[0].NRO_LIQ_MAX === null || response.value[0].NRO_LIQ_MAX === "") {
                                    var valorMax = 0;
                                } else {
                                    var valorMax = parseInt(response.value[0].NRO_LIQ_MAX);
                                }
                            } else {
                                var valorMax = 0;
                            }
                            
                            valorMax++;
                            var llave = {};
                            llave.COD_CCH = "";
                            llave.EST_LIQ = "C";
                            llave.FEC_LIQ = this.getView().byId("DTPATR1").getValue();
                            llave.NRO_LIQ = valorMax.toString();
                            var num_sol = NUMERO_SOL_SELECT.NRO_SOL;
                            llave.NRO_SOL = num_sol;
                            llave.TIP_SOL = NUMERO_SOL_SELECT.TIP_SOL;
                            llave.WERKS = NUMERO_SOL_SELECT.WERKS;
                            llave.TXT_EST = this.getView().byId("idComentario").getValue();
                            llave.USR_APR = "";
                            llave.FEC_LIB = "";
                            llave.USR_LIQ = usuarioSelect;
                            /*oModel.create("/T_RG_LIQ_CAB_PRDs", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);
                            var oHeaders = { 'X-CSRF-Token': this.token };
                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB, {
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    // if(NUMERO_SOL_SELECT.TIP_SOL !== "CCH"){
                                    this.evtActualizarAnticipo(ANTICIPO_SELECT.NRO_SAR);
                                    this.evtActualizarSolicitud(NUMERO_SOL_SELECT.NRO_SOL, NUMERO_SOL_SELECT.TIP_SOL);
                                    // }
                                    this.onActualizarMaximo(valorMax);
                                    this.onObtenerBandejaLiquidacion();
                                    this.getView().byId("idNroLiquidacion").setValue(valorMax.toString());
                                    this.getView().byId("idNroSolicitud").setEditable(false);

                                    this.getView().byId("DTPATR1").setEditable(false);
                                    this.getView().byId("idComentario").setEditable(false);

                                    this.getView().byId("idButtonNroLiq").setEnabled(false);
                                    this.getView().byId("idButtonRecuperar").setEnabled(false);
                                    this.getView().byId("idNroSolicitud").setValue(num_sol.toString());
                                    this.getView().byId("idButtonAgregar").setEnabled(true);
                                    this.getView().byId("idButtonEditar").setEnabled(true);
                                    this.getView().byId("idButtonEliminar").setEnabled(true);
                                    sap.m.MessageToast.show("Se ingresó correctamente la liquidación " + valorMax + " .");
                                    this.getView().setBusy(false);
                                }.bind(this),
                                error: function (oError) {
                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs", "No se pudo registrar la liquidación " + valorMax +
                                        " en la tabla T_RG_LIQ_CABs.");
                                    this.getView().setBusy(false);
                                }.bind(this)

                            });

                        }.bind(this),
                        error: function (oError) {
                            this.obtenerErrorOdata(oError, "Erro oData T_RG_MAXIMOs",
                                "No se pudo obtener lel código autogenerado  de la tabla T_RG_MAXIMOs.");
                            this.getView().setBusy(false);
                        }.bind(this)
                    });
                } else {
                    var dialog = new sap.m.Dialog({
                        title: "Sin usuario asignado",
                        type: "Message",
                        state: "Error",
                        icon: "sap-icon://fob-watch",
                        content: new sap.m.Text({
                            text: "Se requiere reiniciar el aplicativo debido a que no se encontró el usuario ingresado."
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
        },
        onActualizarMaximo: function (valor) {
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var llave = {};
            llave.NRO_LIQ_MAX = valor.toString();
            /*oModel.update("/T_RG_MAXIMO_PRDs('1')", llave, {*/
            var oVectorJSON = JSON.stringify(llave);
            var oHeaders = { 'X-CSRF-Token': this.token }
            $.ajax(this.varTableURL + "/" + this.varTableT_RG_MAXIMO + "(ID_UNICO='" + "1" + "')", {
                type: 'PATCH',
                data: oVectorJSON,
                headers: oHeaders,
                contentType: "application/json",
                dataType: "json",
                success: function (response) { }.bind(this),
                error: function (oError) {
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_MAXIMO",
                        "No se pudo obtener el código autogenerado de la tabla T_RG_MAXIMO.");
                }.bind(this)
            });
        },
        evtActualizarAnticipo: function (NRO_SAR) {
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var llave = {};
            llave.EST_SAR = "G";
            /*oModel.update("/T_RG_SAR_PRDs('" + NRO_SAR + "')", llave, {*/
            var oVectorJSON = JSON.stringify(llave);
            var oHeaders = { 'X-CSRF-Token': this.token }
            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SAR + "(NRO_SAR='" + NRO_SAR + "')", {
                type: 'PATCH',
                data: oVectorJSON,
                headers: oHeaders,
                contentType: "application/json",
                dataType: "json",
                success: function (data) { }.bind(this),
                error: function (oError) { }.bind(this)

            });
        },
        evtActualizarSolicitud: function (NRO_SOL, TIP_SOL) {
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var llave = {};
            llave.EST_SOL = "G";
            /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + NRO_SOL + "',TIP_SOL='" + TIP_SOL + "')", llave, {*/
            var oVectorJSON = JSON.stringify(llave);
            var oHeaders = { 'X-CSRF-Token': this.token }
            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SOL + "(NRO_SOL='" + NRO_SOL + "',TIP_SOL='" + TIP_SOL + "')", {
                type: 'PATCH',
                data: oVectorJSON,
                headers: oHeaders,
                contentType: "application/json",
                dataType: "json",
                success: function (data) { }.bind(this),
                error: function (oError) { }.bind(this)

            });
        },
        pressVolver: function () {
            this.getRouter().navTo("Vista_Bandeja_Liquidacion");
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
        indIGVFormato: function (igv) {
            var oModelMyParam = this.getView().getModel("myParam");
            var indiceIGV = oModelMyParam.getProperty("/indiceIGV");
            if (igv !== null && igv !== undefined && igv !== "") {
                for (var i = 0; i < indiceIGV.length; i++) {
                    if (indiceIGV[i].id === igv) {
                        return " - " + indiceIGV[i].des;
                    }
                }
                return "";
            } else {
                return "";
            }
        },
        tipComprFormato: function (tip) {
            var oModelMyParam = this.getView().getModel("myParam");
            var comprobante = oModelMyParam.getProperty("/comprobante");
            if (tip !== null && tip !== undefined && tip !== "") {
                for (var i = 0; i < comprobante.length; i++) {
                    if (comprobante[i].id === tip) {
                        return " - " + comprobante[i].des;
                    }
                }
                return "";
            } else {
                return "";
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

        funObtenerMenor: function (oData) {

            var oModel = this.getView().getModel("myParam");

            var min = parseInt(oData[0].NRO_LIQ, 10);
            for (var i = 0; i < oData.length; i++) {
                if (parseInt(oData[i].NRO_LIQ, 10) < min) {
                    console.log('Anterior minimo: ' + min + ', nuevo minimo: ' + parseInt(oData[i].NRO_LIQ, 10));
                    min = parseInt(oData[i].NRO_LIQ, 10);
                }
            }

            return min;
        },

        funObtenerMayor: function (oData) {

            var oModel = this.getView().getModel("myParam");

            var max = parseInt(oData[0].NRO_LIQ, 10);
            for (var i = 0; i < oData.length; i++) {
                if (parseInt(oData[i].NRO_LIQ, 10) > max) {
                    console.log('Anterior máximo: ' + max + ', nuevo máximo: ' + parseInt(oData[i].NRO_LIQ, 10));
                    max = parseInt(oData[i].NRO_LIQ, 10);
                }
            }

            return max;
        },

        pressRecuperar: function () {

            var oSolicitud = this.getView().byId("idNroSolicitud").getValue();

            if (oSolicitud.trim() !== "") {
                $.ajax({
                    type: "GET",
                    url: this.varTableURL + "/" + this.varTableT_RG_SOL + "?$format=json&$filter=NRO_SOL eq '" + oSolicitud + "'",
                    success: function (response4) {

                        if (response4.value.length !== 0) {
                            var resultSolUserRen = response4.value[0].USR_SOL;

                            $.ajax({
                                url: "/rfcprov/sap/bc/zws_btp_tools/EntregaRend/VP/" + resultSolUserRen + "?sap-client=230",
                                type: "GET",
                                beforeSend: function (xhr) {
                                    xhr.setRequestHeader("X-CSRF-Token", "Fetch");
                                },
                                complete: function (xhr) { },
                                success: function (response3) {
                                    var resultado = response3.ITAB;
                                    console.log(response3);

                                    if (resultado[0].HABILITADO === "X") {
                                        this.getView().setBusy(true);
                                        this.getView().byId("idBtnGuardarLiq").setEnabled(false);
                                        this.getView().byId("idMessageGuardado").setText("Se requiere ingresar gastos a la liquidación.");
                                        this.getView().byId("idMessageGuardado").setType("Information");
                                        var num_solicitud = this.getView().byId("idNroSolicitud").getValue();
                                        if (num_solicitud !== null && num_solicitud !== undefined && num_solicitud !== "") {
                                            var url = "/odataent/odata2.svc/";
                                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                                            var filters = [];
                                            var filter;
                                            filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, num_solicitud);
                                            filters.push(filter);
                                            // filter = new sap.ui.model.Filter("EST_SOL", sap.ui.model.FilterOperator.EQ, "A");
                                            // filters.push(filter);
                                            /*oModel.read("/T_RG_SOL_PRDs", {
                                                filters: filters,*/
                                            var oThis = this;
                                            var oModel99 = oThis.getView().getModel("myParam");
                                            this.oGlobalStop1099 = "S";
                                            this.oGlobalIteracion099 = "0";
                                            oModel99.setProperty("/oListaVectorCabeceraDetalle", []);
                                            this.oEntrar99 = "N";
                                            while (this.oGlobalStop1099 === "S") {
                                                $.ajax({
                                                    type: "GET",
                                                    async: false,
                                                    url: this.varTableURL + "/" + this.varTableT_RG_SOL + "?$format=json&$skiptoken=" + this.oGlobalIteracion099 + "&$filter=NRO_SOL eq '" + num_solicitud + "'",
                                                    success: function (response) {

                                                        var oDataHana = response.value;

                                                        console.log(oDataHana.length);
                                                        if (oDataHana.length !== 0) {

                                                            var oMatriz = oModel99.getProperty("/oListaVectorCabeceraDetalle");
                                                            var oVector = {};
                                                            if (oDataHana.length !== 0) {
                                                                for (var i = 0; i < oDataHana.length; i++) {
                                                                    oVector = {};
                                                                    oVector = oDataHana[i];
                                                                    oMatriz.push(oVector);
                                                                }
                                                                oModel99.setProperty("/oListaVectorCabeceraDetalle", oMatriz);
                                                            } else {
                                                                oModel99.setProperty("/oListaVectorCabeceraDetalle", []);
                                                            }
                                                            console.log(oModel99.getProperty("/oListaVectorCabeceraDetalle"));

                                                            var oParametro10 = parseInt(this.oGlobalIteracion099, 10);
                                                            oParametro10 = oParametro10 + 1000;
                                                            this.oGlobalIteracion099 = oParametro10.toString();
                                                            console.log(this.oGlobalIteracion099);
                                                            this.oGlobalStop1099 = "S";
                                                        } else {
                                                            this.oGlobalStop1099 = "N";
                                                            this.oEntrar99 = "S";
                                                        }

                                                        if (this.oEntrar99 === "S") {
                                                            var oVectorCabeceraDetalle = oModel99.getProperty("/oListaVectorCabeceraDetalle");

                                                            var tam = oVectorCabeceraDetalle.length;
                                                            if (tam !== 0) {
                                                                var resultSol = oVectorCabeceraDetalle[0];
                                                                var errorSol = false;
                                                                var mensaje = "";
                                                                if (resultSol.TIP_SOL !== "CCH") {
                                                                    if (resultSol.EST_SOL !== "A") {
                                                                        errorSol = true;
                                                                        mensaje = "La solicitud ingresada (" + num_solicitud + ") tiene un estado inválido.";
                                                                    }
                                                                } else {
                                                                    if (resultSol.EST_SOL !== "A") {
                                                                        if (resultSol.EST_SOL !== "G") {
                                                                            errorSol = true;
                                                                            mensaje = "La solicitud ingresada (" + num_solicitud + ") tiene un estado inválido.";
                                                                        }
                                                                    }
                                                                }

                                                                if (!errorSol) {
                                                                    filters = [];
                                                                    filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, oVectorCabeceraDetalle[0].NRO_SOL);
                                                                    filters.push(filter);
                                                                    this.getView().getModel("myParam").setProperty("/NUMERO_SOL_SELECT", oVectorCabeceraDetalle[0]);
                                                                    /*oModel.read("/T_RG_SAR_PRDs", {
                                                                        filters: filters,*/
                                                                    var oThis = this;
                                                                    var oModel999 = oThis.getView().getModel("myParam");
                                                                    this.oGlobalStop10999 = "S";
                                                                    this.oGlobalIteracion0999 = "0";
                                                                    oModel999.setProperty("/oListaVectorCabeceraDetalle", []);
                                                                    this.oEntrar999 = "N";
                                                                    while (this.oGlobalStop10999 === "S") {
                                                                        $.ajax({
                                                                            type: "GET",
                                                                            async: false,
                                                                            url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$skiptoken=" + this.oGlobalIteracion0999 + "&$filter=NRO_SOL eq '" + oVectorCabeceraDetalle[0].NRO_SOL + "'",
                                                                            success: function (response) {

                                                                                var oDataHana = response.value;

                                                                                console.log(oDataHana.length);
                                                                                if (oDataHana.length !== 0) {

                                                                                    var oMatriz = oModel999.getProperty("/oListaVectorCabeceraDetalle");
                                                                                    var oVector = {};
                                                                                    if (oDataHana.length !== 0) {
                                                                                        for (var i = 0; i < oDataHana.length; i++) {
                                                                                            oVector = {};
                                                                                            oVector = oDataHana[i];
                                                                                            oMatriz.push(oVector);
                                                                                        }
                                                                                        oModel999.setProperty("/oListaVectorCabeceraDetalle", oMatriz);
                                                                                    } else {
                                                                                        oModel999.setProperty("/oListaVectorCabeceraDetalle", []);
                                                                                    }
                                                                                    console.log(oModel999.getProperty("/oListaVectorCabeceraDetalle"));

                                                                                    var oParametro10 = parseInt(this.oGlobalIteracion0999, 10);
                                                                                    oParametro10 = oParametro10 + 1000;
                                                                                    this.oGlobalIteracion0999 = oParametro10.toString();
                                                                                    console.log(this.oGlobalIteracion0999);
                                                                                    this.oGlobalStop10999 = "S";
                                                                                } else {
                                                                                    this.oGlobalStop10999 = "N";
                                                                                    this.oEntrar999 = "S";
                                                                                }

                                                                                if (this.oEntrar999 === "S") {
                                                                                    var oVectorCabeceraDetalle = oModel999.getProperty("/oListaVectorCabeceraDetalle");
                                                                                    tam = oVectorCabeceraDetalle.length;
                                                                                    try {
                                                                                        if (tam !== 0) {
                                                                                            if (resultSol.TIP_SOL !== "CCH") {
                                                                                                if (oVectorCabeceraDetalle[0].EST_SAR === "L") {
                                                                                                    this.getView().getModel("myParam").setProperty("/ANTICIPO_SELECT", oVectorCabeceraDetalle[0]);
                                                                                                    this.getView().byId("idTipDoc").setText("Tipo sol.: " + this.tipoSolicitudFormato2(resultSol.TIP_SOL));
                                                                                                    this.getView().byId("idTxtCab").setText("Txt. Cab.: " + resultSol.MOT_SOL);
                                                                                                    this.getView().byId("idImporte").setText(oVectorCabeceraDetalle[0].IMP_SAR + " " + oVectorCabeceraDetalle[0].MON_SAR);
                                                                                                    this.getView().byId("idNivAprob").setText("Estado: " + this.tipoSolicitudEstado2(resultSol.EST_SOL));
                                                                                                    this.getView().byId("idSolicitante").setText("Solicitante: " + resultSol.USR_SOL);
                                                                                                    this.getView().byId("idTotalLiq").setText("Tot.Liq: 0.00");
                                                                                                    this.getView().byId("idArea").setText("Área :" + this.areaFormato(resultSol.WERKS));
                                                                                                    this.getView().byId("idFecSol").setText("Fec.Sol.: " + this.fecSolicitudFormato(resultSol.FEC_SOL));
                                                                                                    this.getView().byId("idSaldo").setText("Saldo: " + oVectorCabeceraDetalle[0].IMP_SAR + " " + oVectorCabeceraDetalle[0].MON_SAR);
                                                                                                    this.saldoGlobal = oVectorCabeceraDetalle[0].IMP_SAR;
                                                                                                    this.monedaGlobal = oVectorCabeceraDetalle[0].MON_SAR;
                                                                                                    this.getView().setBusy(false);
                                                                                                } else {
                                                                                                    sap.m.MessageToast.show("El anticipo (" + oVectorCabeceraDetalle[0].NRO_SAR + ") no ha sido liberado.");
                                                                                                    this.limpiarTodo();
                                                                                                    this.getView().setBusy(false);
                                                                                                }
                                                                                            } else {
                                                                                                var aperturaEncontro = false;
                                                                                                var moneda = "";
                                                                                                var importe = 0;
                                                                                                for (var i = 0; i < oVectorCabeceraDetalle.length; i++) {
                                                                                                    if (oVectorCabeceraDetalle[i].EST_SAR === "L" || oVectorCabeceraDetalle[i].EST_SAR === "G" || oVectorCabeceraDetalle[i].EST_SAR === "X") {
                                                                                                        if (oVectorCabeceraDetalle[i].TIP_SAR === "A") {
                                                                                                            aperturaEncontro = true;
                                                                                                            importe += parseFloat(oVectorCabeceraDetalle[i].IMP_SAR.toString());
                                                                                                            this.getView().getModel("myParam").setProperty("/ANTICIPO_SELECT", oVectorCabeceraDetalle[i]);
                                                                                                            moneda = oVectorCabeceraDetalle[i].MON_SAR.toString();
                                                                                                        } else if (oVectorCabeceraDetalle[i].TIP_SAR === "D") {
                                                                                                            importe -= parseFloat(oVectorCabeceraDetalle[i].IMP_SAR.toString());
                                                                                                        } else if (oVectorCabeceraDetalle[i].TIP_SAR === "I") {
                                                                                                            importe += parseFloat(oVectorCabeceraDetalle[i].IMP_SAR.toString());
                                                                                                        } else if (oVectorCabeceraDetalle[i].TIP_SAR === "R") {
                                                                                                            importe += parseFloat(oVectorCabeceraDetalle[i].IMP_SAR.toString());
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                                if (aperturaEncontro) {
                                                                                                    var filters = [];
                                                                                                    filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, oVectorCabeceraDetalle[0].NRO_SOL);
                                                                                                    filters.push(filter);
                                                                                                    // filter = new sap.ui.model.Filter("EST_LIQ", sap.ui.model.FilterOperator.EQ, "L");
                                                                                                    // filters.push(filter);
                                                                                                    /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                                                                                                        filters: filters,*/
                                                                                                    /*$.ajax({
                                                                                                        type: "GET",
                                                                                                        url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=NRO_SOL eq '" + response.value[0].NRO_SOL + "'",
                                                                                                        success: function (response2) {
                                                                                                            try {
                                                                                                                var vectorLiq = [];
                                                                                                                var vectorLiq2 = [];
                                                                                                                for (var j = 0; j < response2.value.length; j++) {
                                                                                                                    //	if(response2.value[j].EST_LIQ === "P" || response2.value[j].EST_LIQ === "C" || response2.value[j].EST_LIQ === "V"){
                                                                                                                    if (response2.value[j].EST_LIQ === "C") {
                                                                                                                        vectorLiq.push(response2.value[j]);
                                                                                                                    }
                                                                                                                    if (response2.value[j].EST_LIQ === "X") {
                                                                                                                        vectorLiq2.push(response2.value[j]);
                                                                                                                    }
                                                                                                                    if (response2.value[j].EST_LIQ === "P") {
                                                                                                                        vectorLiq2.push(response2.value[j]);
                                                                                                                    }
                                                                                                                }
                                                                                                                var cantLiq = vectorLiq.length;
                                                                                                                var cantLiq2 = vectorLiq2.length;
                                                                                                                var errorLiq = false;
                                                                                                                var mensaje = "";
                                                                                                                if (cantLiq !== 0) {
                                                                                                                    if (cantLiq >= 1) {
                                                                                                                        errorLiq = true;
                                                                                                                        mensaje = "La solicitud ingresada (" + num_solicitud + ") ya ha superado las liquidaciones límites.";
                                                                                                                    }
                                                                                                                }
                                                                                                            } catch (err) { }
                                                                                                            if (!errorLiq) {
                                                                                                                filters = [];
                                                                                                                if (cantLiq2 !== 0) {
                                                                                                                    var oLineaFiltro = "";
                                                                                                                    for (var i = 0; i < vectorLiq2.length; i++) {
                                                                                                                        filter = new sap.ui.model.Filter("NRO_LIQ", sap.ui.model.FilterOperator.EQ, vectorLiq2[i].NRO_LIQ);
                                                                                                                        filters.push(filter);
                                                                                                                        if (i !== vectorLiq2.length - 1) {
                                                                                                                            oLineaFiltro = oLineaFiltro + "LIQCAB_NRO_LIQ eq '" + vectorLiq2[i].NRO_LIQ + "' or ";
                                                                                                                        } else {
                                                                                                                            oLineaFiltro = oLineaFiltro + "LIQCAB_NRO_LIQ eq '" + vectorLiq2[i].NRO_LIQ + "'";
                                                                                                                        }
                                                                                                                    }
                                                                                                                    var filterG = new sap.ui.model.Filter(filters, false);
                                            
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
                                                                                                                            //url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json&$filter=NRO_LIQ ge '" + oMenorValor + "' and NRO_LIQ le '" + oMayorValor + "'",
                                                                                                                            url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$filter=(" + oLineaFiltro + ")",
                                                                                                                            // filters: filterG,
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
                                                                                                                                    var oVectorDetalle = oModel9.getProperty("/oListaVectorDetalle");
                                                                                                                                    var vectorNew = [];
                                                                                                                                    var realizarNew = false;
                                                                                                                                    console.log(oVectorDetalle);
                                                                                                                                    for (var i = 0; i < oVectorDetalle.length; i++) {
                                                                                                                                        if (oVectorDetalle[i].EST_LIQD !== "R") {
                                                                                                                                            realizarNew = false;
                                                                                                                                            for (var j = 0; j < vectorLiq2.length; j++) {
                                                                                                                                                if (vectorLiq2[j].NRO_LIQ === oVectorDetalle[i].LIQCAB_NRO_LIQ) {
                                                                                                                                                    realizarNew = true;
                                                                                                                                                }
                                                                                                                                            }
                                                                                                                                            if (realizarNew) {
                                                                                                                                                vectorNew.push(oVectorDetalle[i]);
                                                                                                                                            }
                                                                                                                                        }
                                                                                                                                    }
                                                                                                                                    for (var k = 0; k < vectorNew.length; k++) {
                                                                                                                                        importe -= parseFloat(vectorNew[k].IMP_GTO.toString());
                                                                                                                                    }
                                                                                                                                    importe = importe.toFixed(2);
                                                                                                                                    this.getView().byId("idTipDoc").setText("Tipo sol.: " + this.tipoSolicitudFormato2(resultSol.TIP_SOL));
                                                                                                                                    this.getView().byId("idTxtCab").setText("Txt. Cab.: " + resultSol.MOT_SOL);
                                                                                                                                    this.getView().byId("idImporte").setText(importe + " " + moneda);
                                                                                                                                    this.getView().byId("idNivAprob").setText("Estado: " + this.tipoSolicitudEstado2(resultSol.EST_SOL));
                                                                                                                                    this.getView().byId("idSolicitante").setText("Solicitante: " + resultSol.USR_SOL);
                                                                                                                                    this.getView().byId("idTotalLiq").setText("Tot.Liq: 0.00");
                                                                                                                                    this.getView().byId("idArea").setText("Área :" + this.areaFormato(resultSol.WERKS));
                                                                                                                                    this.getView().byId("idFecSol").setText("Fec.Sol.: " + this.fecSolicitudFormato(resultSol.FEC_SOL));
                                                                                                                                    this.getView().byId("idSaldo").setText("Saldo: " + importe + " " + moneda);
                                                                                                                                    this.getView().setBusy(false);
                                                                                                                                    this.saldoGlobal = importe;
                                                                                                                                    this.monedaGlobal = moneda;
                                                                                                                                }
                                                                                                                            }.bind(this),
                                                                                                                            error: function (oError) {
                                                                                                                                this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs",
                                                                                                                                    "No se pudo validar las liquidaciones de la tabla T_RG_LIQ_DETs.");
                                                                                                                                this.getView().setBusy(false);
                                                                                                                                this.limpiarTodo();
                                                                                                                            }.bind(this)
                                                                                                                        });
                                                                                                                    }
                                            
                                            
                                                                                                                } else {
                                                                                                                    importe = importe.toFixed(2);
                                                                                                                    this.getView().byId("idTipDoc").setText("Tipo sol.: " + this.tipoSolicitudFormato2(resultSol.TIP_SOL));
                                                                                                                    this.getView().byId("idTxtCab").setText("Txt. Cab.: " + resultSol.MOT_SOL);
                                                                                                                    this.getView().byId("idImporte").setText(importe + " " + moneda);
                                                                                                                    this.getView().byId("idNivAprob").setText("Estado: " + this.tipoSolicitudEstado2(resultSol.EST_SOL));
                                                                                                                    this.getView().byId("idSolicitante").setText("Solicitante: " + resultSol.USR_SOL);
                                                                                                                    this.getView().byId("idTotalLiq").setText("Tot.Liq: 0.00");
                                                                                                                    this.getView().byId("idArea").setText("Área :" + this.areaFormato(resultSol.WERKS));
                                                                                                                    this.getView().byId("idFecSol").setText("Fec.Sol.: " + this.fecSolicitudFormato(resultSol.FEC_SOL));
                                                                                                                    this.getView().byId("idSaldo").setText("Saldo: " + importe + " " + moneda);
                                                                                                                    this.getView().setBusy(false);
                                                                                                                    this.saldoGlobal = importe;
                                                                                                                    this.monedaGlobal = moneda;
                                                                                                                }
                                            
                                                                                                            } else {
                                                                                                                sap.m.MessageToast.show(mensaje);
                                                                                                                this.getView().setBusy(false);
                                                                                                                this.limpiarTodo();
                                                                                                            }
                                                                                                        }.bind(this),
                                                                                                        error: function (oError) {
                                                                                                            this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs",
                                                                                                                "No se pudo validar las liquidaciones de la tabla T_RG_LIQ_CABs.");
                                                                                                            this.getView().setBusy(false);
                                                                                                            this.limpiarTodo();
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
                                                                                                            url: this.varTableURL + "/" + this.varTableV_RG_LIQ + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$orderby=NRO_LIQ asc&$filter=NRO_SOL eq '" + oVectorCabeceraDetalle[0].NRO_SOL + "'",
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
                                                                                                                    try {
                                                                                                                        var vectorLiq = [];
                                                                                                                        var vectorLiq2 = [];
                                                                                                                        for (var j = 0; j < oVectorCabeceraDetalle.length; j++) {
                                                                                                                            //	if(oVectorCabeceraDetalle[j].EST_LIQ === "P" || oVectorCabeceraDetalle[j].EST_LIQ === "C" || oVectorCabeceraDetalle[j].EST_LIQ === "V"){
                                                                                                                            if (oVectorCabeceraDetalle[j].EST_LIQ === "C") {
                                                                                                                                vectorLiq.push(oVectorCabeceraDetalle[j]);
                                                                                                                            }
                                                                                                                            if (oVectorCabeceraDetalle[j].EST_LIQ === "X") {
                                                                                                                                vectorLiq2.push(oVectorCabeceraDetalle[j]);
                                                                                                                            }
                                                                                                                            if (oVectorCabeceraDetalle[j].EST_LIQ === "P") {
                                                                                                                                vectorLiq2.push(oVectorCabeceraDetalle[j]);
                                                                                                                            }
                                                                                                                        }
                                                                                                                        var cantLiq = vectorLiq.length;
                                                                                                                        var cantLiq2 = vectorLiq2.length;
                                                                                                                        var errorLiq = false;
                                                                                                                        var mensaje = "";
                                                                                                                        if (cantLiq !== 0) {
                                                                                                                            if (cantLiq >= 1) {
                                                                                                                                errorLiq = true;
                                                                                                                                mensaje = "La solicitud ingresada (" + oVectorCabeceraDetalle[0].NRO_SOL + ") ya ha superado las liquidaciones límites.";
                                                                                                                            }
                                                                                                                        }
                                                                                                                    } catch (err) { }
                                                                                                                    if (!errorLiq) {
                                                                                                                        if (cantLiq2 !== 0) {

                                                                                                                            oModel9.setProperty("/oListaVectorDetalle", vectorLiq2);
                                                                                                                            var oVectorDetalle = oModel9.getProperty("/oListaVectorDetalle");
                                                                                                                            var vectorNew = [];
                                                                                                                            var realizarNew = false;
                                                                                                                            console.log(oVectorDetalle);
                                                                                                                            for (var i = 0; i < oVectorDetalle.length; i++) {
                                                                                                                                if (oVectorDetalle[i].EST_LIQD !== "R") {
                                                                                                                                    /*realizarNew = false;
                                                                                                                                    for (var j = 0; j < vectorLiq2.length; j++) {
                                                                                                                                        if (vectorLiq2[j].NRO_LIQ === oVectorDetalle[i].LIQCAB_NRO_LIQ) {
                                                                                                                                            realizarNew = true;
                                                                                                                                        }
                                                                                                                                    }
                                                                                                                                    if (realizarNew) {*/
                                                                                                                                    vectorNew.push(oVectorDetalle[i]);
                                                                                                                                    //}
                                                                                                                                }
                                                                                                                            }
                                                                                                                            for (var k = 0; k < vectorNew.length; k++) {
                                                                                                                                importe -= parseFloat(vectorNew[k].IMP_GTO.toString());
                                                                                                                            }
                                                                                                                            importe = importe.toFixed(2);
                                                                                                                            this.getView().byId("idTipDoc").setText("Tipo sol.: " + this.tipoSolicitudFormato2(resultSol.TIP_SOL));
                                                                                                                            this.getView().byId("idTxtCab").setText("Txt. Cab.: " + resultSol.MOT_SOL);
                                                                                                                            this.getView().byId("idImporte").setText(importe + " " + moneda);
                                                                                                                            this.getView().byId("idNivAprob").setText("Estado: " + this.tipoSolicitudEstado2(resultSol.EST_SOL));
                                                                                                                            this.getView().byId("idSolicitante").setText("Solicitante: " + resultSol.USR_SOL);
                                                                                                                            this.getView().byId("idTotalLiq").setText("Tot.Liq: 0.00");
                                                                                                                            this.getView().byId("idArea").setText("Área :" + this.areaFormato(resultSol.WERKS));
                                                                                                                            this.getView().byId("idFecSol").setText("Fec.Sol.: " + this.fecSolicitudFormato(resultSol.FEC_SOL));
                                                                                                                            this.getView().byId("idSaldo").setText("Saldo: " + importe + " " + moneda);
                                                                                                                            this.getView().setBusy(false);
                                                                                                                            this.saldoGlobal = importe;
                                                                                                                            this.monedaGlobal = moneda;

                                                                                                                        } else {
                                                                                                                            importe = importe.toFixed(2);
                                                                                                                            this.getView().byId("idTipDoc").setText("Tipo sol.: " + this.tipoSolicitudFormato2(resultSol.TIP_SOL));
                                                                                                                            this.getView().byId("idTxtCab").setText("Txt. Cab.: " + resultSol.MOT_SOL);
                                                                                                                            this.getView().byId("idImporte").setText(importe + " " + moneda);
                                                                                                                            this.getView().byId("idNivAprob").setText("Estado: " + this.tipoSolicitudEstado2(resultSol.EST_SOL));
                                                                                                                            this.getView().byId("idSolicitante").setText("Solicitante: " + resultSol.USR_SOL);
                                                                                                                            this.getView().byId("idTotalLiq").setText("Tot.Liq: 0.00");
                                                                                                                            this.getView().byId("idArea").setText("Área :" + this.areaFormato(resultSol.WERKS));
                                                                                                                            this.getView().byId("idFecSol").setText("Fec.Sol.: " + this.fecSolicitudFormato(resultSol.FEC_SOL));
                                                                                                                            this.getView().byId("idSaldo").setText("Saldo: " + importe + " " + moneda);
                                                                                                                            this.getView().setBusy(false);
                                                                                                                            this.saldoGlobal = importe;
                                                                                                                            this.monedaGlobal = moneda;
                                                                                                                        }

                                                                                                                    } else {
                                                                                                                        sap.m.MessageToast.show(mensaje);
                                                                                                                        this.getView().setBusy(false);
                                                                                                                        this.limpiarTodo();
                                                                                                                    }
                                                                                                                }
                                                                                                            }.bind(this),
                                                                                                            error: function (oError) {
                                                                                                                this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs",
                                                                                                                    "No se pudo validar las liquidaciones de la tabla T_RG_LIQ_CABs.");
                                                                                                                this.getView().setBusy(false);
                                                                                                                this.limpiarTodo();
                                                                                                                this.oGlobalStop10 === "N"
                                                                                                            }.bind(this)
                                                                                                        });
                                                                                                    }

                                                                                                } else {
                                                                                                    sap.m.MessageToast.show("La solicitud ingresada (" + num_solicitud + ") no tiene ninguna apertura.");
                                                                                                    this.getView().setBusy(false);
                                                                                                    this.limpiarTodo();
                                                                                                }

                                                                                            }
                                                                                        } else {
                                                                                            sap.m.MessageToast.show("La solicitud ingresada (" + num_solicitud + ") no tiene ningún anticipo.");
                                                                                            this.getView().setBusy(false);
                                                                                            this.limpiarTodo();
                                                                                        }
                                                                                    } catch (err) { }
                                                                                }
                                                                            }.bind(this),
                                                                            error: function (oError) {
                                                                                this.oGlobalStop10999 = "N";
                                                                                this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs", "No se pudo obtener el anticipo de la tabla T_RG_SARs.");
                                                                                this.getView().setBusy(false);
                                                                                this.limpiarTodo();
                                                                            }.bind(this)
                                                                        });
                                                                    }
                                                                } else {
                                                                    var dialog = new sap.m.Dialog({
                                                                        title: "Alerta",
                                                                        type: "Message",
                                                                        state: "Warning",
                                                                        content: new sap.m.Text({
                                                                            text: mensaje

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
                                                                    this.getView().setBusy(false);
                                                                    this.limpiarTodo();
                                                                }

                                                            } else {
                                                                sap.m.MessageToast.show("La solicitud ingresada (" + num_solicitud + ") aun no ha sido registrada.");
                                                                this.getView().setBusy(false);
                                                                this.limpiarTodo();
                                                            }
                                                        }

                                                    }.bind(this),
                                                    error: function (oError) {
                                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_SOLs", "No se pudo obtener la solicitud de la tabla T_RG_SOLs.");
                                                        this.getView().setBusy(false);
                                                        this.limpiarTodo();
                                                        this.oGlobalStop1099 = "N";
                                                    }.bind(this)
                                                });
                                            }
                                        } else {
                                            sap.m.MessageToast.show("Se requiere ingresar una solicitud.");
                                        }
                                    } else {
                                        var dialog = new sap.m.Dialog({
                                            title: "Advertencia",
                                            type: "Message",
                                            state: "Warning",
                                            content: new sap.m.Text({
                                                text: "No se puede recuperar ya que el usuario rendidor " + resultSolUserRen + ", vinculado a la solicitud " + oSolicitud + ",está bloqueado."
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
                                error: function (response3) {
                                    console.log(response3);
                                }.bind(this)
                            });
                        } else {
                            this.obtenerErrorOdata(oError, "Erro oData T_RG_SOLs", "No se pudo obtener la solicitud de la tabla T_RG_SOLs.");
                            this.getView().setBusy(false);
                            this.limpiarTodo();
                        }

                    }.bind(this),
                    error: function (oError) {
                        this.obtenerErrorOdata(oError, "Erro oData T_RG_SOLs", "No se pudo obtener la solicitud de la tabla T_RG_SOLs.");
                        this.getView().setBusy(false);
                        this.limpiarTodo();
                    }.bind(this)
                });
            } else {
                var dialog = new sap.m.Dialog({
                    title: "Error",
                    type: "Message",
                    state: "Error",
                    content: new sap.m.Text({
                        text: "Debe ingresar un número de solicitud."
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
        onAgregarDetLiquidacion: function (evt) {
            this.onObtenerBandejaLiquidacion();
            var model = this.getView().getModel("myParam");
            var habilitarRUC = model.getProperty("/habilitarRUC");
            var NUMERO_SOL_SELECT = model.getProperty("/NUMERO_SOL_SELECT");
            var conceptoPago = model.getProperty("/conceptoPago");
            var pathMoneda = "";
            var pathConceptoPago = "";
            if (NUMERO_SOL_SELECT.TIP_SOL === "CCH") {
                pathMoneda = "/monedaCCH";
                var vectorCP = [];
                for (var c = 0; c < conceptoPago.length; c++) {
                    if (conceptoPago[c].id !== "D001" && conceptoPago[c].id !== "R001") {
                        vectorCP.push(conceptoPago[c]);
                    }
                }
                model.setProperty("/conceptoPagoCCH", vectorCP);
                pathConceptoPago = "/conceptoPagoCCH";
            } else {
                pathMoneda = "/moneda";
                pathConceptoPago = "/conceptoPago";
            }

            var liquidacion = this.getView().byId("idNroLiquidacion").getValue();
            sap.ui.getCore().setModel(model);
            var dialogBandeja = new sap.m.Dialog({
                draggable: true,
                resizable: true,
                icon: "sap-icon://create-form",
                title: "Agregar detalle de liquidación de gastos",
                contentWidth: "700px",
                content: [
                    new sap.ui.layout.VerticalLayout({
                        width: "100%",
                        content: [
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Nro. Liquidación :",
                                        width: "40%"
                                    }),
                                    new sap.m.Label({
                                        id: "idnroLiquidacion",
                                        text: liquidacion,
                                        width: "60%",
                                        design: "Bold"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Posicion :",
                                        width: "40%"
                                    }),
                                    new sap.m.Label({
                                        id: "idnroPosicion",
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
                                        text: "Concepto de Pago :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idConPago",
                                        valueStateText: "Se requiere seleccionar un concepto de pago.",
                                        placeholder: "Seleccione concepto de pago ...", // string
                                        items: {
                                            path: pathConceptoPago,

                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {des}"
                                            }),
                                            sorter: {
                                                path: 'des',
                                                descending: false

                                            }

                                        },
                                        selectionChange: function () {
                                            var item = sap.ui.getCore().byId("idConPago").getSelectedItem();
                                            if (item !== null && item !== undefined && item !== "") {
                                                item = item.getKey().charAt(0);
                                                if (item === "D") {
                                                    sap.ui.getCore().byId("idToolbarComprobante").setVisible(true);
                                                    sap.ui.getCore().byId("idConComprobante").setVisible(false);
                                                    sap.ui.getCore().byId("idComprobante").setVisible(true);
                                                } else if (item === "R") {
                                                    sap.ui.getCore().byId("idToolbarComprobante").setVisible(false);
                                                    sap.ui.getCore().byId("idConComprobante").setVisible(false);
                                                    sap.ui.getCore().byId("idComprobante").setVisible(false);
                                                } else {
                                                    sap.ui.getCore().byId("idToolbarComprobante").setVisible(true);
                                                    sap.ui.getCore().byId("idConComprobante").setVisible(true);
                                                    sap.ui.getCore().byId("idComprobante").setVisible(true);
                                                }
                                                sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                            } else {
                                                sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                sap.m.MessageToast.show("Se requiere seleccionar un concepto de pago.");
                                            }
                                        }.bind(this),
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idToolbarComprobante",
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Comprobante :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idConComprobante",
                                        valueStateText: "Se requiere seleccionar un tipo de comprobante.",
                                        placeholder: "Seleccione tipo de comprobante ...", // string
                                        items: {
                                            path: "/comprobante",

                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {des}"
                                            })

                                        },
                                        width: "20%"
                                    }), new sap.m.Input({
                                        maxLength: 13,
                                        id: "idComprobante",
                                        valueStateText: "La estructura del N° de comprobante es inválida.",
                                        placeholder: "SSSSS-NNNNNNN",
                                        change: function () {
                                            var item = sap.ui.getCore().byId("idConPago").getSelectedItem();
                                            if (item !== null && item !== undefined && item !== "") {
                                                item = item.getKey().charAt(0);
                                                if (item === "D") {
                                                    sap.ui.getCore().byId("idComprobante").setValueState("None");
                                                    sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                } else if (item === "R") {
                                                    sap.ui.getCore().byId("idComprobante").setValueState("None");
                                                    sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                } else {
                                                    var valor = sap.ui.getCore().byId("idComprobante").getValue();
                                                    var valorSplit = valor.split("-");
                                                    if (valorSplit.length === 2) {
                                                        var isnum = /^\d+$/.test(valorSplit[1]);
                                                        var priLen = valorSplit[0].length;
                                                        var secLen = valorSplit[1].length;
                                                        if (!isnum) {
                                                            sap.m.MessageToast.show("Estructura numérica incorrecta.");
                                                            sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                            sap.ui.getCore().byId("idComprobante").setValueState("Error");
                                                        } else if (priLen !== 5) {
                                                            sap.m.MessageToast.show("Tamaño de la estructura alfanumérica incorrecta.");
                                                            sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                            sap.ui.getCore().byId("idComprobante").setValueState("Error");
                                                        } else if (secLen !== 7) {
                                                            sap.m.MessageToast.show("Tamaño de la estructura numérica incorrecta.");
                                                            sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                            sap.ui.getCore().byId("idComprobante").setValueState("Error");
                                                        } else {
                                                            //	this.onValidarBoletaFactura(valor, dialogBandeja);
                                                            sap.ui.getCore().byId("idComprobante").setValueStateText("La estructura del N° de comprobante es inválida.");
                                                            sap.ui.getCore().byId("idComprobante").setValueState("None");
                                                            sap.m.MessageToast.show("Estructura correcta.");
                                                            sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                        }
                                                    } else {
                                                        sap.ui.getCore().byId("idComprobante").setValueState("Error");
                                                        sap.m.MessageToast.show("La estructura del N° de comprobante es incorrecta.");
                                                        sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                    }
                                                }

                                            } else {
                                                sap.ui.getCore().byId("idComprobante").setValueState("None");
                                                sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                sap.m.MessageToast.show("Se requiere seleccionar un concepto de pago.");
                                            }
                                        }.bind(this),
                                        width: "40%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Importe :",
                                        width: "40%"
                                    }),
                                    new sap.m.Input({
                                        maxLength: 25,
                                        type: "Number",
                                        id: "idImporte",
                                        valueStateText: "El campo númerico importe no debe estar vacío.",
                                        placeholder: "Ingrese importe (25)...",
                                        width: "40%"
                                    }), new sap.m.ComboBox({
                                        id: "idMoneda",
                                        valueStateText: "Se requiere seleccionar una moneda.",
                                        placeholder: "Seleccione moneda ...", // string
                                        items: {
                                            path: pathMoneda,
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        selectionChange: function (evt) {
                                            var item = evt.getSource().getSelectedItem();
                                            if (item !== null && item !== undefined && item !== "") {
                                                item = item.getKey();
                                                if (item === this.monedaGlobal) {
                                                    sap.ui.getCore().byId("idToolbarMSAR").setVisible(false);
                                                } else {
                                                    sap.ui.getCore().byId("idToolbarMSAR").setVisible(true);
                                                }
                                            } else {
                                                sap.ui.getCore().byId("idToolbarMSAR").setVisible(false);
                                                sap.m.MessageToast.show("Se requiere seleccionar una moneda válida.");
                                            }
                                        }.bind(this),
                                        width: "20%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idToolbarMSAR",
                                visible: false,
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Importe MSAR:",
                                        width: "40%"
                                    }),
                                    new sap.m.Input({
                                        maxLength: 25,
                                        type: "Number",
                                        id: "idImporteMSAR",
                                        valueStateText: "El campo númerico importe MSAR no debe estar vacío.",
                                        placeholder: "Ingrese importe (25)...",
                                        width: "40%"
                                    }), new sap.m.ComboBox({
                                        id: "idMonedaMSAR",
                                        editable: false,
                                        valueStateText: "Se requiere seleccionar una moneda.",
                                        placeholder: "Seleccione moneda ...", // string
                                        items: {
                                            path: pathMoneda,
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {descripcion}"
                                            })
                                        },
                                        width: "20%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({ //MM-20250609-0034
                                id: "idToolbarCkbExoAfe",
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "",
                                        width: "40%"
                                    }),
                                    new sap.m.CheckBox("idCkbImpNoGbd", {
                                        text: "Importe no grabado",
                                        selected: false,
                                        select: function (oEvent) {
                                            var bSelected = oEvent.getParameter("selected");
                                            
                                            if (bSelected) {
                                                sap.ui.getCore().byId("idToolbarExonerado").setVisible(true);
                                                sap.ui.getCore().byId("idToolbarNoAfecto").setVisible(true);
                                            } else {
                                                sap.ui.getCore().byId("idToolbarExonerado").setVisible(false);
                                                sap.ui.getCore().byId("idToolbarNoAfecto").setVisible(false);
                                            }

                                            sap.ui.getCore().byId("idTextExonerado").setValue("");
                                            sap.ui.getCore().byId("idTextNoAfecto").setValue("");
                                        }
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({ //MM-20250609-0034
                                id: "idToolbarExonerado",
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Exonerado :",
                                        width: "40%"
                                    }),
                                    new sap.m.Input({
                                        maxLength: 25,
                                        type: "Number",
                                        id: "idTextExonerado",
                                        valueStateText: "El campo no debe estar vacío.",
                                        placeholder: "Ingrese texto breve (25)...",
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({ //MM-20250609-0034
                                id: "idToolbarNoAfecto",
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "No Afecto :",
                                        width: "40%"
                                    }),
                                    new sap.m.Input({
                                        maxLength: 25,
                                        type: "Number",
                                        id: "idTextNoAfecto",
                                        valueStateText: "El campo no debe estar vacío.",
                                        placeholder: "Ingrese texto breve (25)...",
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idToolbarCentroCosto",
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
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Fecha de gasto :",
                                        width: "40%"
                                    }),
                                    new sap.m.DatePicker("idFecGasto", {
                                        valueStateText: "El campo fecha de gasto no debe estar vacío.",
                                        valueFormat: "yyyyMMdd",
                                        displayFormat: "dd/MM/yyyy",
                                        dateValue: new Date(),
                                        required: true,
                                        width: "60%"
                                    })
                                ]
                            }),
                            new sap.m.Toolbar({
                                id: "idToolbarIndIGV",
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Ind. IGV :",
                                        width: "40%"
                                    }),
                                    new sap.m.ComboBox({
                                        id: "idIndIGV",
                                        valueStateText: "Se requiere seleccionar un índice IGV.",
                                        placeholder: "Seleccione índice de IGV ...", // string
                                        items: {
                                            path: "/indiceIGV",
                                            template: new sap.ui.core.Item({
                                                key: "{id}",
                                                text: "{id} - {des}"
                                            })
                                        },
                                        width: "60%"
                                    })
                                ]
                            }), new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Texto breve :",
                                        width: "40%"
                                    }),
                                    new sap.m.Input({
                                        maxLength: 30,
                                        id: "idTextBreve",
                                        valueStateText: "El campo texto breve no debe estar vacío.",
                                        placeholder: "Ingrese texto breve (30)...",
                                        width: "60%"
                                    })
                                ]
                            }), new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Ruc/DNI :",
                                        width: "40%"
                                    }),
                                    new sap.m.Input("idRucDNI", { //20220602
                                        maxLength: 11,
                                        //id: "idRucDNI", //20220602
                                        valueStateText: "El campo Ruc/DNI no debe estar vacío.",
                                        placeholder: "Ingrese Ruc/DNI (11)...",
                                        width: "60%",
                                        change: function (evt) {
                                            var valorRucDNI = sap.ui.getCore().byId("idRucDNI").getValue();
                                            if (valorRucDNI.length === 11) {

                                                // sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                if (habilitarRUC === "") {
                                                    //this.onValidarRucProveedor(valorRucDNI, dialogBandeja);
                                                    sap.ui.getCore().byId("idRucDNI").setValueState("None");
                                                    sap.ui.getCore().byId("idRucDNI").setValueStateText("El campo Ruc/DNI no debe estar vacío.");
                                                    sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                } else {
                                                    sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                    dialogBandeja.setBusy(true);
                                                    $.ajax({
                                                        url: "/webService?ruc=" + valorRucDNI,
                                                        type: "GET",
                                                        success: function (data) {
                                                            var Ddp_nombre = data.getElementsByTagName('ruc')[0].childNodes[26].textContent;
                                                            var Desc_estado = data.getElementsByTagName('ruc')[0].childNodes[8].textContent;
                                                            var error = false;
                                                            if (Ddp_nombre === null || Ddp_nombre === undefined || Ddp_nombre === "") {
                                                                sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                                                sap.ui.getCore().byId("idRucDNI").setValueStateText("El RUC del proveedor no existe.");
                                                                sap.m.MessageToast.show("El RUC del proveedor no existe.");
                                                                error = true;
                                                            } else if (Desc_estado === null || Desc_estado === undefined || Desc_estado === "") {
                                                                sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                                                sap.ui.getCore().byId("idRucDNI").setValueStateText("El RUC del proveedor no existe.");
                                                                sap.m.MessageToast.show("El RUC del proveedor no existe.");
                                                                error = true;
                                                            } else if (Desc_estado.trim() !== "ACTIVO") {
                                                                sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                                                sap.ui.getCore().byId("idRucDNI").setValueStateText("El RUC del proveedor no esta activo.");
                                                                sap.m.MessageToast.show("El RUC del proveedor no esta activo.");
                                                                error = true;
                                                            }

                                                            if (error) {
                                                                sap.ui.getCore().byId("idRazNom").setValue("");
                                                                sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                            } else {
                                                                sap.ui.getCore().byId("idRazNom").setValue(Ddp_nombre);
                                                                sap.ui.getCore().byId("idRucDNI").setValueState("None");
                                                                sap.ui.getCore().byId("idRucDNI").setValueStateText("El campo Ruc/DNI no debe estar vacío.");
                                                                sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                            }
                                                            dialogBandeja.setBusy(false);
                                                        }.bind(this),
                                                        error: function (response) {
                                                            sap.ui.getCore().byId("idRazNom").setValue("");
                                                            sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                                            sap.ui.getCore().byId("idRucDNI").setValueStateText("No se pudo validar el RUC del proveedor.");
                                                            sap.m.MessageToast.show("No se pudo validar el RUC del proveedor.");
                                                            sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                            dialogBandeja.setBusy(false);
                                                        }.bind(this)
                                                    });
                                                }

                                            } else {
                                                sap.ui.getCore().byId("idRucDNI").setValueState("None");
                                                sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                sap.ui.getCore().byId("idRucDNI").setValueStateText("El campo Ruc/DNI no debe estar vacío.");
                                            }
                                        }.bind(this)
                                    })
                                ]
                            }), new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Label({
                                        text: "Razón Social/Nombre :",
                                        width: "40%"
                                    }),
                                    new sap.m.Input({
                                        maxLength: 50,
                                        id: "idRazNom",
                                        valueStateText: "El campo azón Social/Nombre no debe estar vacío.",
                                        placeholder: "Ingrese Razón Social/Nombre (50)...",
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
                    id: "idBeginButton",
                    text: "Agregar",
                    type: "Emphasized",
                    icon: "sap-icon://add",
                    enabled: false,
                    press: function () {
                        dialogBandeja.setBusy(true);
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idImporte"),
                            sap.ui.getCore().byId("idRazNom"),
                            sap.ui.getCore().byId("idRucDNI"),
                            sap.ui.getCore().byId("idTextBreve")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idConPago"),
                            sap.ui.getCore().byId("idMoneda"),
                            sap.ui.getCore().byId("idIndIGV"),
                            sap.ui.getCore().byId("idCentroCosto")
                        ];
                        var msar = sap.ui.getCore().byId("idToolbarMSAR").getVisible();
                        if (msar) {
                            inputs.push(sap.ui.getCore().byId("idImporteMSAR"));
                        }
                        var compr = sap.ui.getCore().byId("idToolbarComprobante").getVisible();
                        if (compr) {
                            selects.push(sap.ui.getCore().byId("idConComprobante"));
                            inputs.push(sap.ui.getCore().byId("idComprobante"));
                        }
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                if (input.getVisible()) {
                                    input.setValueState("Error");
                                    canContinue = false;
                                }
                            } else {
                                input.setValueState("None");
                            }
                        });
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                if (select.getVisible()) {
                                    select.setValueState("Error");
                                    canContinue = false;
                                }
                            } else {
                                select.setValueState("None");
                            }
                        });

                        if (canContinue) {
                            var url = "/odataent/odata2.svc";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            var ruc = sap.ui.getCore().byId("idRucDNI").getValue();
                            if (NUMERO_SOL_SELECT.TIP_SOL !== "CCH" && ruc.length !== 8) {
                                /*oModel.read("/T_PROV_PRDs('" + ruc + "')", {*/
                                $.ajax({
                                    type: "GET",
                                    url: this.varTableURL + "/" + this.varTableT_PROV + "?$format=json&$filter=NRO_ID eq '" + ruc + "'",
                                    success: function (objeto) {

                                        if (objeto.value.length !== 0) { // 20220602
                                            var llave = {};
                                            llave.BELNR = "";
                                            llave.BUKRS = "1000";
                                            llave.CECO_GTO = sap.ui.getCore().byId("idCentroCosto").getSelectedItem().getKey().toString();
                                            llave.CON_GTO = sap.ui.getCore().byId("idConPago").getSelectedItem().getKey().toString();
                                            llave.EST_LIQD = "C";
                                            llave.FEC_GTO = sap.ui.getCore().byId("idFecGasto").getValue();
                                            llave.GJAHR = "";
                                            var importe = parseFloat(sap.ui.getCore().byId("idImporte").getValue().toString());
                                            llave.MON_GTO = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                            llave.IMP_GTO = importe.toFixed(2);
                                            if (NUMERO_SOL_SELECT.TIP_SOL === "CCH") {
                                                llave.IMP_GTO_MSAR = importe.toFixed(2);
                                                llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                            } else {
                                                if (msar) {
                                                    var importe2 = parseFloat(sap.ui.getCore().byId("idImporteMSAR").getValue().toString());
                                                    llave.IMP_GTO_MSAR = importe2.toFixed(2);
                                                    llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMonedaMSAR").getSelectedItem().getKey().toString();
                                                } else {
                                                    llave.IMP_GTO_MSAR = importe.toFixed(2);
                                                    llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                                }
                                            }
                                            llave.IMP_GTO_S = "";
                                            llave.IND_IGV_GTO = sap.ui.getCore().byId("idIndIGV").getSelectedItem().getKey().toString();

                                            llave.NIF_PROV = sap.ui.getCore().byId("idRucDNI").getValue();
                                            llave.NIF_PROV_S = "";

                                            llave.LIQCAB_NRO_LIQ = sap.ui.getCore().byId("idnroLiquidacion").getText();
                                            llave.POS_LIQ = sap.ui.getCore().byId("idnroPosicion").getText();
                                            llave.POS_LIQ = sap.ui.getCore().byId("idnroPosicion").getText();
                                            //llave.POS_LIQ2 = parseInt(sap.ui.getCore().byId("idRazNom").getValue().toString());
                                            llave.RAZ_PROV = sap.ui.getCore().byId("idRazNom").getValue();
                                            llave.RAZ_PROV_S = "";
                                            var item = sap.ui.getCore().byId("idConPago").getSelectedItem();
                                            item = item.getKey().charAt(0);
                                            if (item === "D") {
                                                llave.NRO_COMP = sap.ui.getCore().byId("idComprobante").getValue();
                                                llave.TIP_COMP = "";
                                            } else if (item === "R") {
                                                llave.NRO_COMP = "";
                                                llave.TIP_COMP = "";
                                            } else {
                                                llave.NRO_COMP = sap.ui.getCore().byId("idComprobante").getValue();
                                                llave.TIP_COMP = sap.ui.getCore().byId("idConComprobante").getSelectedItem().getKey().toString();
                                            }

                                            llave.TXT_GTO = sap.ui.getCore().byId("idTextBreve").getValue();
                                            llave.XBLNR = "";

                                            var bSelected = sap.ui.getCore().byId("idCkbImpNoGbd").getSelected(); //MM-20250609-0034
                                            if (bSelected) { //MM-20250609-0034
                                                llave.CHK_IMPNG = "X";
                                                llave.EXONERADO = sap.ui.getCore().byId("idTextExonerado").getValue();
                                                llave.NO_AFECTO = sap.ui.getCore().byId("idTextNoAfecto").getValue();
                                            } else {
                                                llave.CHK_IMPNG = "";
                                                llave.EXONERADO = "";
                                                llave.NO_AFECTO = "";
                                            }

                                            var filters = [];
                                            var filter;
                                            filter = new sap.ui.model.Filter("TIP_COMP", sap.ui.model.FilterOperator.EQ, llave.TIP_COMP);
                                            filters.push(filter);
                                            filter = new sap.ui.model.Filter("NRO_COMP", sap.ui.model.FilterOperator.EQ, llave.NRO_COMP);
                                            filters.push(filter);
                                            filter = new sap.ui.model.Filter("NIF_PROV", sap.ui.model.FilterOperator.EQ, llave.NIF_PROV);
                                            filters.push(filter);
                                            /*oModel.read("/T_RG_LIQ_DET_PRDs", {
                                                filters: filters,*/
                                            $.ajax({
                                                type: "GET",
                                                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json&$filter=TIP_COMP eq '" + llave.TIP_COMP + "' and NRO_COMP eq '" + llave.NRO_COMP + "' and NIF_PROV eq '" + llave.NIF_PROV + "'",
                                                success: function (response) {
                                                    // if (response.value.length === 0) { //D@OH-23/11/2021-Ticket-504
                                                    if (response.value.length === 0 || item !== "C") { //I@OH-23/11/2021-Ticket-504
                                                        /*oModel.create("/T_RG_LIQ_DET_PRDs", llave, {*/
                                                        var oVectorJSON = JSON.stringify(llave);
                                                        var oHeaders = { 'X-CSRF-Token': this.token };
                                                        $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_DET, {
                                                            headers: oHeaders,
                                                            data: oVectorJSON,
                                                            type: "POST",
                                                            contentType: "application/json",
                                                            dataType: "json",
                                                            success: function (data) {
                                                                sap.m.MessageToast.show("Se ingresó correctamente la posición " + this.idSolicitud +
                                                                    " en la liquidación " +
                                                                    liquidacion + " .");
                                                                dialogBandeja.close();
                                                                dialogBandeja.setBusy(false);
                                                                this.onObtenerBandejaLiquidacion();
                                                            }.bind(this),
                                                            error: function (oError) {
                                                                this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs", "No se pudo registrar la posición " + this.idSolicitud +
                                                                    " en la liquidación " + liquidacion + " .");
                                                                dialogBandeja.setBusy(false);
                                                            }.bind(this)
                                                        });
                                                    } else {
                                                        // if (item !== "D" && item !== "R") { //D@OH-23/11/2021-Ticket-504
                                                        // 	llave.TIP_COMP = item + "-"; //D@OH-23/11/2021-Ticket-504
                                                        // } //D@OH-23/11/2021-Ticket-504
                                                        // this.encontroRegistro = false; //D@OH-23/11/2021-Ticket-504
                                                        this.encontroRegistro = true; //I@OH-23/11/2021-Ticket-504
                                                        for (var j = 0; j < response.value.length; j++) {
                                                            //Begin D@OH-23/11/2021-Ticket-504
                                                            // filters = [];
                                                            // filter = new sap.ui.model.Filter("NRO_LIQ", sap.ui.model.FilterOperator.EQ, response.value[j].NRO_LIQ);
                                                            // filters.push(filter);
                                                            // filter = new sap.ui.model.Filter("EST_LIQ", sap.ui.model.FilterOperator.NE, "C");
                                                            // filters.push(filter);
                                                            // oModel.read("/T_RG_LIQ_CAB_QASs", {
                                                            // 	filters: filters,
                                                            // 	success: function (response) {
                                                            // 		if (response.value.length !== 0) {
                                                            // 			this.encontroRegistro = true;
                                                            // 		}
                                                            // 	}.bind(this),
                                                            // 	error: function (oError) {
                                                            // 		console.log(oError);
                                                            // 		dialogBandeja.setBusy(false);
                                                            // 	}.bind(this)
                                                            // });
                                                            //End D@OH-23/11/2021-Ticket-504
                                                            //Begin I@OH-23/11/2021-Ticket-504
                                                            if (response.value[j].EST_LIQD !== "R") {
                                                                this.encontroRegistro = false;
                                                                break;
                                                            }
                                                            //End I@OH-23/11/2021-Ticket-504
                                                        }
                                                        if (!this.encontroRegistro) {
                                                            var dialogD = new sap.m.Dialog({
                                                                title: "Error",
                                                                type: "Message",
                                                                state: "Information",
                                                                content: new sap.m.Text({
                                                                    text: "El número de documento " + llave.TIP_COMP + "-" + llave.NRO_COMP + " con el ruc " + llave.NIF_PROV +
                                                                        " ya ha sido registrado."
                                                                }),
                                                                endButton: new sap.m.Button({
                                                                    text: "Cerrar",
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
                                                            /*oModel.create("/T_RG_LIQ_DET_PRDs", llave, {*/
                                                            var oVectorJSON = JSON.stringify(llave);
                                                            var oHeaders = { 'X-CSRF-Token': this.token };
                                                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_DET, {
                                                                headers: oHeaders,
                                                                data: oVectorJSON,
                                                                type: "POST",
                                                                contentType: "application/json",
                                                                dataType: "json",
                                                                success: function (data) {
                                                                    sap.m.MessageToast.show("Se ingresó correctamente la posición " + this.idSolicitud +
                                                                        " en la liquidación " +
                                                                        liquidacion + " .");
                                                                    dialogBandeja.close();
                                                                    dialogBandeja.setBusy(false);
                                                                    this.onObtenerBandejaLiquidacion();
                                                                }.bind(this),
                                                                error: function (oError) {
                                                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs", "No se pudo registrar la posición " + this.idSolicitud +
                                                                        " en la liquidación " + liquidacion + " .");
                                                                    dialogBandeja.setBusy(false);
                                                                }.bind(this)
                                                            });
                                                        }
                                                    }
                                                    dialogBandeja.setBusy(false);
                                                }.bind(this),
                                                error: function (oError) {
                                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs", "No se pudo registrar la posición " + this.idSolicitud +
                                                        " en la liquidación " + liquidacion + " .");
                                                    dialogBandeja.setBusy(false);
                                                }.bind(this)
                                            });
                                        } else {
                                            sap.ui.getCore().byId("idRazNom").setValue("");
                                            //sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                            sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                            sap.ui.getCore().byId("idRucDNI").setValueStateText("El RUC del proveedor no existe.");
                                            var dialogD = new sap.m.Dialog({
                                                title: "Error",
                                                type: "Message",
                                                state: "Information",
                                                content: new sap.m.Text({
                                                    text: "No se encontró el ruc del proveedor " + ruc + " ."
                                                }),
                                                endButton: new sap.m.Button({
                                                    text: "Cerrar",
                                                    press: function () {
                                                        dialogD.close();
                                                    }
                                                }),
                                                afterClose: function (response) {
                                                    dialogD.destroy();
                                                }.bind(this)
                                            });
                                            dialogD.open();
                                            dialogBandeja.setBusy(false);
                                        }

                                    }.bind(this),
                                    error: function (oError) {
                                        sap.ui.getCore().byId("idRazNom").setValue("");
                                        //sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                        sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                        sap.ui.getCore().byId("idRucDNI").setValueStateText("El RUC del proveedor no existe.");
                                        var dialogD = new sap.m.Dialog({
                                            title: "Error",
                                            type: "Message",
                                            state: "Information",
                                            content: new sap.m.Text({
                                                text: "No se encontró el ruc del proveedor " + ruc + " ."
                                            }),
                                            endButton: new sap.m.Button({
                                                text: "Cerrar",
                                                press: function () {
                                                    dialogD.close();
                                                }
                                            }),
                                            afterClose: function (response) {
                                                dialogD.destroy();
                                            }.bind(this)
                                        });
                                        dialogD.open();
                                        dialogBandeja.setBusy(false);
                                    }.bind(this)
                                });
                            } else {

                                var llave = {};
                                llave.BELNR = "";
                                llave.BUKRS = "1000";
                                llave.CECO_GTO = sap.ui.getCore().byId("idCentroCosto").getSelectedItem().getKey().toString();
                                llave.CON_GTO = sap.ui.getCore().byId("idConPago").getSelectedItem().getKey().toString();
                                llave.EST_LIQD = "C";
                                llave.FEC_GTO = sap.ui.getCore().byId("idFecGasto").getValue();
                                llave.GJAHR = "";
                                var importe = parseFloat(sap.ui.getCore().byId("idImporte").getValue().toString());
                                llave.MON_GTO = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                llave.IMP_GTO = importe.toFixed(2);
                                if (NUMERO_SOL_SELECT.TIP_SOL === "CCH") {
                                    llave.IMP_GTO_MSAR = importe.toFixed(2);
                                    llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                } else {
                                    if (msar) {
                                        var importe2 = parseFloat(sap.ui.getCore().byId("idImporteMSAR").getValue().toString());
                                        llave.IMP_GTO_MSAR = importe2.toFixed(2);
                                        llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMonedaMSAR").getSelectedItem().getKey().toString();
                                    } else {
                                        llave.IMP_GTO_MSAR = importe.toFixed(2);
                                        llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                    }
                                }
                                llave.IMP_GTO_S = "";
                                llave.IND_IGV_GTO = sap.ui.getCore().byId("idIndIGV").getSelectedItem().getKey().toString();

                                llave.NIF_PROV = sap.ui.getCore().byId("idRucDNI").getValue();
                                llave.NIF_PROV_S = "";

                                llave.LIQCAB_NRO_LIQ = sap.ui.getCore().byId("idnroLiquidacion").getText();
                                llave.POS_LIQ = sap.ui.getCore().byId("idnroPosicion").getText();
                                llave.POS_LIQ = sap.ui.getCore().byId("idnroPosicion").getText();
                                //llave.POS_LIQ2 = parseInt(sap.ui.getCore().byId("idRazNom").getValue().toString());
                                llave.RAZ_PROV = sap.ui.getCore().byId("idRazNom").getValue();
                                llave.RAZ_PROV_S = "";
                                var item = sap.ui.getCore().byId("idConPago").getSelectedItem();
                                item = item.getKey().charAt(0);
                                if (item === "D") {
                                    llave.NRO_COMP = sap.ui.getCore().byId("idComprobante").getValue();
                                    llave.TIP_COMP = "";
                                } else if (item === "R") {
                                    llave.NRO_COMP = "";
                                    llave.TIP_COMP = "";
                                } else {
                                    llave.NRO_COMP = sap.ui.getCore().byId("idComprobante").getValue();
                                    llave.TIP_COMP = sap.ui.getCore().byId("idConComprobante").getSelectedItem().getKey().toString();
                                }

                                llave.TXT_GTO = sap.ui.getCore().byId("idTextBreve").getValue();
                                llave.XBLNR = "";

                                var bSelected = sap.ui.getCore().byId("idCkbImpNoGbd").getSelected(); //MM-20250609-0034
                                if (bSelected) { //MM-20250609-0034
                                    llave.CHK_IMPNG = "X";
                                    llave.EXONERADO = sap.ui.getCore().byId("idTextExonerado").getValue();
                                    llave.NO_AFECTO = sap.ui.getCore().byId("idTextNoAfecto").getValue();
                                } else {
                                    llave.CHK_IMPNG = "";
                                    llave.EXONERADO = "";
                                    llave.NO_AFECTO = "";
                                }

                                var filters = [];
                                var filter;
                                filter = new sap.ui.model.Filter("TIP_COMP", sap.ui.model.FilterOperator.EQ, llave.TIP_COMP);
                                filters.push(filter);
                                filter = new sap.ui.model.Filter("NRO_COMP", sap.ui.model.FilterOperator.EQ, llave.NRO_COMP);
                                filters.push(filter);
                                filter = new sap.ui.model.Filter("NIF_PROV", sap.ui.model.FilterOperator.EQ, llave.NIF_PROV);
                                filters.push(filter);
                                /*oModel.read("/T_RG_LIQ_DET_PRDs", {
                                    filters: filters,*/
                                $.ajax({
                                    type: "GET",
                                    url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json&$filter=TIP_COMP eq '" + llave.TIP_COMP + "' and NRO_COMP eq '" + llave.NRO_COMP + "' and NIF_PROV eq '" + llave.NIF_PROV + "'",
                                    success: function (response) {
                                        // if (response.value.length === 0) { //D@OH-23/11/2021-Ticket-504
                                        if (response.value.length === 0 || item !== "C") { //I@OH-23/11/2021-Ticket-504
                                            /*oModel.create("/T_RG_LIQ_DET_PRDs", llave, {*/
                                            var oVectorJSON = JSON.stringify(llave);
                                            var oHeaders = { 'X-CSRF-Token': this.token };
                                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_DET, {
                                                headers: oHeaders,
                                                data: oVectorJSON,
                                                type: "POST",
                                                contentType: "application/json",
                                                dataType: "json",
                                                success: function (data) {
                                                    sap.m.MessageToast.show("Se ingresó correctamente la posición " + this.idSolicitud + " en la liquidación " +
                                                        liquidacion + " .");
                                                    dialogBandeja.close();
                                                    dialogBandeja.setBusy(false);
                                                    this.onObtenerBandejaLiquidacion();
                                                }.bind(this),
                                                error: function (oError) {
                                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs", "No se pudo registrar la posición " + this.idSolicitud +
                                                        " en la liquidación " + liquidacion + " .");
                                                    dialogBandeja.setBusy(false);
                                                }.bind(this)
                                            });
                                        } else {
                                            // if (item !== "D" && item !== "R") { //D@OH-23/11/2021-Ticket-504
                                            // 	llave.TIP_COMP = item + "-"; //D@OH-23/11/2021-Ticket-504
                                            // } //D@OH-23/11/2021-Ticket-504
                                            // this.encontroRegistro = false; //D@OH-23/11/2021-Ticket-504
                                            this.encontroRegistro = true; //I@OH-23/11/2021-Ticket-504
                                            for (var j = 0; j < response.value.length; j++) {
                                                //Begin D@OH-23/11/2021-Ticket-504
                                                // filters = [];
                                                // filter = new sap.ui.model.Filter("NRO_LIQ", sap.ui.model.FilterOperator.EQ, response.value[j].NRO_LIQ);
                                                // filters.push(filter);
                                                // filter = new sap.ui.model.Filter("EST_LIQ", sap.ui.model.FilterOperator.NE, "C");
                                                // filters.push(filter);
                                                // oModel.read("/T_RG_LIQ_CAB_QASs", {
                                                // 	filters: filters,
                                                // 	success: function (response) {
                                                // 		if (response.value.length !== 0) {
                                                // 			this.encontroRegistro = true;
                                                // 		}
                                                // 	}.bind(this),
                                                // 	error: function (oError) {
                                                // 		console.log(oError);
                                                // 		dialogBandeja.setBusy(false);
                                                // 	}.bind(this)
                                                // });
                                                //End D@OH-23/11/2021-Ticket-504
                                                //Begin I@OH-23/11/2021-Ticket-504
                                                if (response.value[j].EST_LIQD !== "R") {
                                                    this.encontroRegistro = false;
                                                    break;
                                                }
                                                //End I@OH-23/11/2021-Ticket-504
                                            }
                                            if (!this.encontroRegistro) {
                                                var dialogD = new sap.m.Dialog({
                                                    title: "Error",
                                                    type: "Message",
                                                    state: "Information",
                                                    content: new sap.m.Text({
                                                        text: "El número de documento " + llave.TIP_COMP + "-" + llave.NRO_COMP + " con el ruc " + llave.NIF_PROV +
                                                            " ya ha sido registrado."
                                                    }),
                                                    endButton: new sap.m.Button({
                                                        text: "Cerrar",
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
                                                /*oModel.create("/T_RG_LIQ_DET_PRDs", llave, {*/
                                                var oVectorJSON = JSON.stringify(llave);
                                                var oHeaders = { 'X-CSRF-Token': this.token };
                                                $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_DET, {
                                                    headers: oHeaders,
                                                    data: oVectorJSON,
                                                    type: "POST",
                                                    contentType: "application/json",
                                                    dataType: "json",
                                                    success: function (data) {
                                                        sap.m.MessageToast.show("Se ingresó correctamente la posición " + this.idSolicitud +
                                                            " en la liquidación " +
                                                            liquidacion + " .");
                                                        dialogBandeja.close();
                                                        dialogBandeja.setBusy(false);
                                                        this.onObtenerBandejaLiquidacion();
                                                    }.bind(this),
                                                    error: function (oError) {
                                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs", "No se pudo registrar la posición " + this.idSolicitud +
                                                            " en la liquidación " + liquidacion + " .");
                                                        dialogBandeja.setBusy(false);
                                                    }.bind(this)
                                                });
                                            }
                                        }
                                        dialogBandeja.setBusy(false);
                                    }.bind(this),
                                    error: function (oError) {
                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs", "No se pudo registrar la posición " + this.idSolicitud +
                                            " en la liquidación " + liquidacion + " .");
                                        dialogBandeja.setBusy(false);
                                    }.bind(this)
                                });

                            }
                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere igresar/seleccionar todos los campos."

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
                        // sap.ui.getCore().byId("idConPago"),
                        sap.ui.getCore().byId("idConComprobante"),
                        sap.ui.getCore().byId("idMoneda"),
                        sap.ui.getCore().byId("idIndIGV"),
                        sap.ui.getCore().byId("idCentroCosto")
                    ];
                    var firstItem;
                    jQuery.each(selects, function (i, select) {
                        select.getBinding("items").refresh(true);
                        firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);
                    });
                    // 	var selectsMon = [
                    // 	sap.ui.getCore().byId("idMoneda"),
                    // 	sap.ui.getCore().byId("idMonedaMSAR")
                    // ];
                    // jQuery.each(selectsMon, function (i, select) {
                    // 	select.getBinding("items").refresh(true);
                    // 	select.setSelectedItemId(this.monedaGlobal);
                    // });
                    sap.ui.getCore().byId("idMoneda").setSelectedKey(this.monedaGlobal);
                    sap.ui.getCore().byId("idMonedaMSAR").setSelectedKey(this.monedaGlobal);

                    sap.ui.getCore().byId("idToolbarExonerado").setVisible(false); //MM-20250609-0034
                    sap.ui.getCore().byId("idToolbarNoAfecto").setVisible(false); //MM-20250609-0034
                }.bind(this),
                verticalScrolling: true
            }).addStyleClass("sapUiSizeCompact");
            dialogBandeja.open();
        },
        onEditarDetLiquidacion: function (evt) {

            var model = this.getView().getModel("myParam");

            var objetoSeleccionado = null;
            var orden = model.getProperty("/liquidacionDet");

            var NUMERO_SOL_SELECT = model.getProperty("/NUMERO_SOL_SELECT");
            var conceptoPago = model.getProperty("/conceptoPago");
            var habilitarRUC = model.getProperty("/habilitarRUC");
            var pathMoneda = "";
            var pathConceptoPago = "";
            if (NUMERO_SOL_SELECT.TIP_SOL === "CCH") {
                pathMoneda = "/monedaCCH";
                var vectorCP = [];
                for (var c = 0; c < conceptoPago.length; c++) {
                    if (conceptoPago[c].id !== "D001" && conceptoPago[c].id !== "R001") {
                        vectorCP.push(conceptoPago[c]);
                    }
                }
                model.setProperty("/conceptoPagoCCH", vectorCP);
                pathConceptoPago = "/conceptoPagoCCH";
            } else {
                pathMoneda = "/moneda";
                pathConceptoPago = "/conceptoPago";
            }
            for (var i = 0; i < orden.length; i++) {
                if (orden[i].seleccionado) {
                    objetoSeleccionado = orden[i];
                    i = orden.length;
                }
            }
            sap.ui.getCore().setModel(model);
            if (objetoSeleccionado !== null) {
                var dialogBandeja = new sap.m.Dialog({
                    draggable: true,
                    resizable: true,
                    icon: "sap-icon://write-new-document",
                    title: "Editar detalle de liquidación de gastos (" + objetoSeleccionado.POS_LIQ + "-" + objetoSeleccionado.LIQCAB_NRO_LIQ + ")",
                    contentWidth: "700px",
                    content: [
                        new sap.ui.layout.VerticalLayout({
                            width: "100%",
                            content: [
                                new sap.m.Toolbar({
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Nro. Liquidación :",
                                            width: "40%"
                                        }),
                                        new sap.m.Label({
                                            id: "idnroLiquidacion",
                                            text: objetoSeleccionado.LIQCAB_NRO_LIQ,
                                            width: "60%",
                                            design: "Bold"
                                        })
                                    ]
                                }),
                                new sap.m.Toolbar({
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Posicion :",
                                            width: "40%"
                                        }),
                                        new sap.m.Label({
                                            id: "idnroPosicion",
                                            text: objetoSeleccionado.POS_LIQ,
                                            width: "60%",
                                            design: "Bold"
                                        })
                                    ]
                                }),
                                new sap.m.Toolbar({
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Concepto de Pago :",
                                            width: "40%"
                                        }),
                                        new sap.m.ComboBox({
                                            id: "idConPago",
                                            valueStateText: "Se requiere seleccionar un concepto de pago.",
                                            placeholder: "Seleccione concepto de pago ...", // string
                                            items: {
                                                path: pathConceptoPago,

                                                template: new sap.ui.core.Item({
                                                    key: "{id}",
                                                    text: "{id} - {des}"
                                                })

                                            },
                                            selectionChange: function () {
                                                var item = sap.ui.getCore().byId("idConPago").getSelectedItem();
                                                if (item !== null && item !== undefined && item !== "") {
                                                    item = item.getKey().charAt(0);
                                                    if (item === "D") {
                                                        sap.ui.getCore().byId("idToolbarComprobante").setVisible(true);
                                                        sap.ui.getCore().byId("idConComprobante").setVisible(false);
                                                        sap.ui.getCore().byId("idComprobante").setVisible(true);
                                                    } else if (item === "R") {
                                                        sap.ui.getCore().byId("idToolbarComprobante").setVisible(false);
                                                        sap.ui.getCore().byId("idConComprobante").setVisible(false);
                                                        sap.ui.getCore().byId("idComprobante").setVisible(false);
                                                    } else {
                                                        sap.ui.getCore().byId("idToolbarComprobante").setVisible(true);
                                                        sap.ui.getCore().byId("idConComprobante").setVisible(true);
                                                        sap.ui.getCore().byId("idComprobante").setVisible(true);
                                                    }
                                                    sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                } else {
                                                    sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                    sap.m.MessageToast.show("Se requiere seleccionar un concepto de pago.");
                                                }
                                            }.bind(this),
                                            width: "60%"
                                        })
                                    ]
                                }),
                                new sap.m.Toolbar({
                                    id: "idToolbarComprobante",
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Comprobante :",
                                            width: "40%"
                                        }),
                                        new sap.m.ComboBox({
                                            id: "idConComprobante",
                                            valueStateText: "Se requiere seleccionar un tipo de comprobante.",
                                            placeholder: "Seleccione tipo de comprobante ...", // string
                                            items: {
                                                path: "/comprobante",
                                                template: new sap.ui.core.Item({
                                                    key: "{id}",
                                                    text: "{id} - {des}"
                                                })
                                            },
                                            width: "20%"
                                        }), new sap.m.Input({
                                            maxLength: 13,
                                            id: "idComprobante",
                                            value: objetoSeleccionado.NRO_COMP,
                                            valueStateText: "La estructura del N° de comprobante es inválida.",
                                            placeholder: "SSSSS-NNNNNNN",
                                            change: function () {
                                                var item = sap.ui.getCore().byId("idConPago").getSelectedItem();
                                                if (item !== null && item !== undefined && item !== "") {
                                                    item = item.getKey().charAt(0);
                                                    if (item === "D") {
                                                        sap.ui.getCore().byId("idComprobante").setValueState("None");
                                                        sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                    } else if (item === "R") {
                                                        sap.ui.getCore().byId("idComprobante").setValueState("None");
                                                        sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                    } else {
                                                        var valor = sap.ui.getCore().byId("idComprobante").getValue();
                                                        var valorSplit = valor.split("-");
                                                        if (valorSplit.length === 2) {
                                                            var isnum = /^\d+$/.test(valorSplit[1]);
                                                            var priLen = valorSplit[0].length;
                                                            var secLen = valorSplit[1].length;
                                                            if (!isnum) {
                                                                sap.m.MessageToast.show("Estructura numérica incorrecta.");
                                                                sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                                sap.ui.getCore().byId("idComprobante").setValueState("Error");
                                                            } else if (priLen !== 5) {
                                                                sap.m.MessageToast.show("Tamaño de la estructura alfanumérica incorrecta.");
                                                                sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                                sap.ui.getCore().byId("idComprobante").setValueState("Error");
                                                            } else if (secLen !== 7) {
                                                                sap.m.MessageToast.show("Tamaño de la estructura numérica incorrecta.");
                                                                sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                                sap.ui.getCore().byId("idComprobante").setValueState("Error");
                                                            } else {
                                                                //this.onValidarBoletaFactura(valor, dialogBandeja);
                                                                sap.ui.getCore().byId("idComprobante").setValueStateText("La estructura del N° de comprobante es inválida.");
                                                                sap.ui.getCore().byId("idComprobante").setValueState("None");
                                                                sap.m.MessageToast.show("Estructura correcta.");
                                                                sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                            }
                                                        } else {
                                                            sap.ui.getCore().byId("idComprobante").setValueState("Error");
                                                            sap.m.MessageToast.show("La estructura del N° de comprobante es incorrecta.");
                                                            sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                        }
                                                    }

                                                } else {
                                                    sap.ui.getCore().byId("idComprobante").setValueState("None");
                                                    sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                    sap.m.MessageToast.show("Se requiere seleccionar un concepto de pago.");
                                                }
                                            }.bind(this),
                                            width: "40%"
                                        })
                                    ]
                                }),
                                new sap.m.Toolbar({
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Importe :",
                                            width: "40%"
                                        }),
                                        new sap.m.Input({
                                            maxLength: 25,
                                            type: "Number",
                                            id: "idImporte",
                                            value: objetoSeleccionado.IMP_GTO,
                                            valueStateText: "El campo númerico importe no debe estar vacío.",
                                            placeholder: "Ingrese importe (25)...",
                                            width: "40%"
                                        }), new sap.m.ComboBox({
                                            id: "idMoneda",
                                            valueStateText: "Se requiere seleccionar una moneda.",
                                            placeholder: "Seleccione moneda ...", // string
                                            selectionChange: function (evt) {
                                                var item = evt.getSource().getSelectedItem();
                                                if (item !== null && item !== undefined && item !== "") {
                                                    item = item.getKey();
                                                    if (item === this.monedaGlobal) {
                                                        sap.ui.getCore().byId("idToolbarMSAR").setVisible(false);
                                                    } else {
                                                        sap.ui.getCore().byId("idToolbarMSAR").setVisible(true);
                                                    }
                                                } else {
                                                    sap.ui.getCore().byId("idToolbarMSAR").setVisible(false);
                                                    sap.m.MessageToast.show("Se requiere seleccionar una moneda válida.");
                                                }
                                            }.bind(this),
                                            items: {
                                                path: pathMoneda,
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
                                    id: "idToolbarMSAR",
                                    visible: false,
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Importe MSAR:",
                                            width: "40%"
                                        }),
                                        new sap.m.Input({
                                            maxLength: 25,
                                            type: "Number",
                                            id: "idImporteMSAR",
                                            value: objetoSeleccionado.IMP_GTO_MSAR,
                                            valueStateText: "El campo númerico importe MSAR no debe estar vacío.",
                                            placeholder: "Ingrese importe (25)...",
                                            width: "40%"
                                        }), new sap.m.ComboBox({
                                            id: "idMonedaMSAR",
                                            editable: false,
                                            valueStateText: "Se requiere seleccionar una moneda.",
                                            placeholder: "Seleccione moneda ...", // string
                                            items: {
                                                path: pathMoneda,
                                                template: new sap.ui.core.Item({
                                                    key: "{id}",
                                                    text: "{id} - {descripcion}"
                                                })
                                            },
                                            width: "20%"
                                        })
                                    ]
                                }),
                                new sap.m.Toolbar({ //MM-20250609-0034
                                    id: "idToolbarCkbExoAfe",
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "",
                                            width: "40%"
                                        }),
                                        new sap.m.CheckBox("idCkbImpNoGbd", {
                                            text: "Importe no grabado",
                                            selected: false,
                                            select: function (oEvent) {
                                                var bSelected = oEvent.getParameter("selected");
                                                
                                                if (bSelected) {
                                                    sap.ui.getCore().byId("idToolbarExonerado").setVisible(true);
                                                    sap.ui.getCore().byId("idToolbarNoAfecto").setVisible(true);
                                                } else {
                                                    sap.ui.getCore().byId("idToolbarExonerado").setVisible(false);
                                                    sap.ui.getCore().byId("idToolbarNoAfecto").setVisible(false);
                                                }
    
                                                sap.ui.getCore().byId("idTextExonerado").setValue(objetoSeleccionado.EXONERADO);
                                                sap.ui.getCore().byId("idTextNoAfecto").setValue(objetoSeleccionado.NO_AFECTO);
                                            }
                                        })
                                    ]
                                }),
                                new sap.m.Toolbar({ //MM-20250609-0034
                                    id: "idToolbarExonerado",
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Exonerado :",
                                            width: "40%"
                                        }),
                                        new sap.m.Input({
                                            maxLength: 25,
                                            value: objetoSeleccionado.EXONERADO,
                                            type: "Number",
                                            id: "idTextExonerado",
                                            valueStateText: "El campo no debe estar vacío.",
                                            placeholder: "Ingrese texto breve (25)...",
                                            width: "60%"
                                        })
                                    ]
                                }),
                                new sap.m.Toolbar({ //MM-20250609-0034
                                    id: "idToolbarNoAfecto",
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "No Afecto :",
                                            width: "40%"
                                        }),
                                        new sap.m.Input({
                                            maxLength: 25,
                                            type: "Number",
                                            value: objetoSeleccionado.NO_AFECTO,
                                            id: "idTextNoAfecto",
                                            valueStateText: "El campo no debe estar vacío.",
                                            placeholder: "Ingrese texto breve (25)...",
                                            width: "60%"
                                        })
                                    ]
                                }),
                                new sap.m.Toolbar({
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
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Fecha de gasto :",
                                            width: "40%"
                                        }),
                                        new sap.m.DatePicker("idFecGasto", {
                                            valueStateText: "El campo fecha de gasto no debe estar vacío.",
                                            valueFormat: "yyyyMMdd",
                                            displayFormat: "dd/MM/yyyy",
                                            dateValue: this.onFormatoFechaDialog(objetoSeleccionado.FEC_GTO),
                                            required: true,
                                            width: "60%"
                                        })
                                    ]
                                }),
                                new sap.m.Toolbar({
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Ind. IGV :",
                                            width: "40%"
                                        }),
                                        new sap.m.ComboBox({
                                            id: "idIndIGV",
                                            valueStateText: "Se requiere seleccionar un índice IGV.",
                                            placeholder: "Seleccione índice de IGV ...", // string
                                            items: {
                                                path: "/indiceIGV",
                                                template: new sap.ui.core.Item({
                                                    key: "{id}",
                                                    text: "{id} - {des}"
                                                })
                                            },
                                            width: "60%"
                                        })
                                    ]
                                }), new sap.m.Toolbar({
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Texto breve :",
                                            width: "40%"
                                        }),
                                        new sap.m.Input({
                                            maxLength: 30,
                                            id: "idTextBreve",
                                            value: objetoSeleccionado.TXT_GTO,
                                            valueStateText: "El campo texto breve no debe estar vacío.",
                                            placeholder: "Ingrese texto breve (30)...",
                                            width: "60%"
                                        })
                                    ]
                                }), new sap.m.Toolbar({
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Ruc/DNI :",
                                            width: "40%"
                                        }),
                                        new sap.m.Input({
                                            maxLength: 11,
                                            id: "idRucDNI",
                                            value: objetoSeleccionado.NIF_PROV,
                                            valueStateText: "El campo Ruc/DNI no debe estar vacío.",
                                            placeholder: "Ingrese Ruc/DNI (11)...",
                                            width: "60%",
                                            change: function (evt) {
                                                var valorRucDNI = sap.ui.getCore().byId("idRucDNI").getValue();
                                                if (valorRucDNI.length === 11) {
                                                    if (habilitarRUC === "") {
                                                        //this.onValidarRucProveedor(valorRucDNI, dialogBandeja);
                                                        sap.ui.getCore().byId("idRucDNI").setValueState("None");
                                                        sap.ui.getCore().byId("idRucDNI").setValueStateText("El campo Ruc/DNI no debe estar vacío.");
                                                        sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                    } else {
                                                        sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                        dialogBandeja.setBusy(true);
                                                        $.ajax({
                                                            url: "/webService/wstest/getRuc.jsp?ruc=" + valorRucDNI,
                                                            type: "GET",
                                                            success: function (data) {
                                                                var Ddp_nombre = data.getElementsByTagName('ruc')[0].childNodes[26].textContent;
                                                                var Desc_estado = data.getElementsByTagName('ruc')[0].childNodes[8].textContent;
                                                                var error = false;
                                                                if (Ddp_nombre === null || Ddp_nombre === undefined || Ddp_nombre === "") {
                                                                    sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                                                    sap.ui.getCore().byId("idRucDNI").setValueStateText("El RUC del proveedor no existe.");
                                                                    sap.m.MessageToast.show("El RUC del proveedor no existe.");
                                                                    error = true;
                                                                } else if (Desc_estado === null || Desc_estado === undefined || Desc_estado === "") {
                                                                    sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                                                    sap.ui.getCore().byId("idRucDNI").setValueStateText("El RUC del proveedor no existe.");
                                                                    sap.m.MessageToast.show("El RUC del proveedor no existe.");
                                                                    error = true;
                                                                } else if (Desc_estado.trim() !== "ACTIVO") {
                                                                    sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                                                    sap.ui.getCore().byId("idRucDNI").setValueStateText("El RUC del proveedor no esta activo.");
                                                                    sap.m.MessageToast.show("El RUC del proveedor no esta activo.");
                                                                    error = true;
                                                                }

                                                                if (error) {
                                                                    sap.ui.getCore().byId("idRazNom").setValue("");
                                                                    sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                                } else {
                                                                    sap.ui.getCore().byId("idRazNom").setValue(Ddp_nombre);
                                                                    sap.ui.getCore().byId("idRucDNI").setValueState("None");
                                                                    sap.ui.getCore().byId("idRucDNI").setValueStateText("El campo Ruc/DNI no debe estar vacío.");
                                                                    sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                                }
                                                                dialogBandeja.setBusy(false);
                                                            }.bind(this),
                                                            error: function (response) {
                                                                sap.ui.getCore().byId("idRazNom").setValue("");
                                                                sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                                                sap.ui.getCore().byId("idRucDNI").setValueStateText("No se pudo validar el RUC del proveedor.");
                                                                sap.m.MessageToast.show("No se pudo validar el RUC del proveedor.");
                                                                sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                                                dialogBandeja.setBusy(false);
                                                            }.bind(this)
                                                        });
                                                    }
                                                } else {
                                                    sap.ui.getCore().byId("idRucDNI").setValueState("None");
                                                    sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                                                    sap.ui.getCore().byId("idRucDNI").setValueStateText("El campo Ruc/DNI no debe estar vacío.");
                                                }
                                            }.bind(this)
                                        })
                                    ]
                                }), new sap.m.Toolbar({
                                    width: "100%",
                                    content: [
                                        new sap.m.Label({
                                            text: "Razón Social/Nombre :",
                                            width: "40%"
                                        }),
                                        new sap.m.Input({
                                            maxLength: 50,
                                            id: "idRazNom",
                                            value: objetoSeleccionado.RAZ_PROV,
                                            valueStateText: "El campo azón Social/Nombre no debe estar vacío.",
                                            placeholder: "Ingrese Razón Social/Nombre (50)...",
                                            width: "60%"
                                        })
                                    ]
                                })
                            ]
                        })
                    ],
                    type: "Message",
                    state: "Warning",
                    beginButton: new sap.m.Button({
                        id: "idBeginButton",
                        text: "Actualizar",
                        type: "Emphasized",
                        enabled: false,
                        icon: "sap-icon://edit-outside",
                        press: function () {
                            dialogBandeja.setBusy(true);
                            var canContinue = true;
                            var inputs = [
                                sap.ui.getCore().byId("idComprobante"),
                                sap.ui.getCore().byId("idImporte"),
                                sap.ui.getCore().byId("idRazNom"),
                                sap.ui.getCore().byId("idRucDNI"),
                                sap.ui.getCore().byId("idTextBreve")
                            ];
                            var selects = [
                                sap.ui.getCore().byId("idConPago"),
                                sap.ui.getCore().byId("idConComprobante"),
                                sap.ui.getCore().byId("idMoneda"),
                                sap.ui.getCore().byId("idIndIGV"),
                                sap.ui.getCore().byId("idCentroCosto")
                            ];
                            var msar = sap.ui.getCore().byId("idToolbarMSAR").getVisible();
                            if (msar) {
                                inputs.push(sap.ui.getCore().byId("idImporteMSAR"));
                            }
                            jQuery.each(inputs, function (i, input) {
                                if (!input.getValue()) {
                                    if (input.getVisible()) {
                                        input.setValueState("Error");
                                        canContinue = false;
                                    }
                                } else {
                                    input.setValueState("None");
                                }
                            });
                            jQuery.each(selects, function (i, select) {
                                if (!select.getSelectedItem()) {
                                    if (select.getVisible()) {
                                        select.setValueState("Error");
                                        canContinue = false;
                                    }
                                } else {
                                    select.setValueState("None");
                                }
                            });

                            if (canContinue) {
                                var url = "/odataent/odata2.svc";
                                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                                var ruc = sap.ui.getCore().byId("idRucDNI").getValue();
                                if (NUMERO_SOL_SELECT.TIP_SOL !== "CCH" && ruc.length !== 8) {
                                    /*oModel.read("/T_PROV_PRDs('" + ruc + "')", {*/
                                    $.ajax({
                                        type: "GET",
                                        url: this.varTableURL + "/" + this.varTableT_PROV + "?$format=json&$filter=NRO_ID eq '" + ruc + "'",
                                        success: function (objeto) {
                                            var llave = {};
                                            llave.CECO_GTO = sap.ui.getCore().byId("idCentroCosto").getSelectedItem().getKey().toString();
                                            llave.CON_GTO = sap.ui.getCore().byId("idConPago").getSelectedItem().getKey().toString();
                                            llave.FEC_GTO = sap.ui.getCore().byId("idFecGasto").getValue();
                                            var importe = parseFloat(sap.ui.getCore().byId("idImporte").getValue().toString());
                                            llave.MON_GTO = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                            llave.IMP_GTO = importe.toFixed(2);
                                            if (NUMERO_SOL_SELECT.TIP_SOL === "CCH") {
                                                llave.IMP_GTO_MSAR = importe.toFixed(2);
                                                llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                            } else {
                                                if (msar) {
                                                    var importe2 = parseFloat(sap.ui.getCore().byId("idImporteMSAR").getValue().toString());
                                                    llave.IMP_GTO_MSAR = importe2.toFixed(2);
                                                    llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMonedaMSAR").getSelectedItem().getKey().toString();
                                                } else {
                                                    llave.IMP_GTO_MSAR = importe.toFixed(2);
                                                    llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                                }
                                            }

                                            llave.IMP_GTO_MSAR = importe.toFixed(2);
                                            llave.IND_IGV_GTO = sap.ui.getCore().byId("idIndIGV").getSelectedItem().getKey().toString();

                                            llave.NIF_PROV = sap.ui.getCore().byId("idRucDNI").getValue();

                                            llave.RAZ_PROV = sap.ui.getCore().byId("idRazNom").getValue();
                                            var item = sap.ui.getCore().byId("idConPago").getSelectedItem();
                                            item = item.getKey().charAt(0);
                                            if (item === "D") {
                                                llave.NRO_COMP = sap.ui.getCore().byId("idComprobante").getValue();
                                                llave.TIP_COMP = "";
                                            } else if (item === "R") {
                                                llave.NRO_COMP = "";
                                                llave.TIP_COMP = "";
                                            } else {
                                                llave.NRO_COMP = sap.ui.getCore().byId("idComprobante").getValue();
                                                llave.TIP_COMP = sap.ui.getCore().byId("idConComprobante").getSelectedItem().getKey().toString();
                                            }
                                            llave.TXT_GTO = sap.ui.getCore().byId("idTextBreve").getValue();

                                            var bSelected = sap.ui.getCore().byId("idCkbImpNoGbd").getSelected(); //MM-20250609-0034
                                            if (bSelected) { //MM-20250609-0034
                                                llave.CHK_IMPNG = "X";
                                                llave.EXONERADO = sap.ui.getCore().byId("idTextExonerado").getValue();
                                                llave.NO_AFECTO = sap.ui.getCore().byId("idTextNoAfecto").getValue();
                                            } else {
                                                llave.CHK_IMPNG = "";
                                                llave.EXONERADO = objetoSeleccionado.EXONERADO;
                                                llave.NO_AFECTO = objetoSeleccionado.NO_AFECTO;
                                            }

                                            var filters = [];
                                            var filter;
                                            filter = new sap.ui.model.Filter("TIP_COMP", sap.ui.model.FilterOperator.EQ, llave.TIP_COMP);
                                            filters.push(filter);
                                            filter = new sap.ui.model.Filter("NRO_COMP", sap.ui.model.FilterOperator.EQ, llave.NRO_COMP);
                                            filters.push(filter);
                                            filter = new sap.ui.model.Filter("NIF_PROV", sap.ui.model.FilterOperator.EQ, llave.NIF_PROV);
                                            filters.push(filter);

                                            /*oModel.update("/T_RG_LIQ_DET_PRDs(NRO_LIQ='" + objetoSeleccionado.NRO_LIQ + "',POS_LIQ='" + objetoSeleccionado.POS_LIQ + "')", llave, {*/
                                            var oVectorJSON = JSON.stringify(llave);
                                            var oHeaders = { 'X-CSRF-Token': this.token }
                                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "(LIQCAB_NRO_LIQ='" + objetoSeleccionado.LIQCAB_NRO_LIQ + "',POS_LIQ='" + objetoSeleccionado.POS_LIQ + "')", {
                                                type: 'PATCH',
                                                data: oVectorJSON,
                                                headers: oHeaders,
                                                contentType: "application/json",
                                                dataType: "json",
                                                success: function (data) {
                                                    sap.m.MessageToast.show("Se actualizó correctamente la posición " + objetoSeleccionado.POS_LIQ +
                                                        " en la liquidación " +
                                                        objetoSeleccionado.LIQCAB_NRO_LIQ + " .");
                                                    dialogBandeja.close();
                                                    dialogBandeja.setBusy(false);
                                                    this.onObtenerBandejaLiquidacion();
                                                }.bind(this),
                                                error: function (oError) {
                                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs", "No se pudo actualizar la posición " +
                                                        objetoSeleccionado
                                                            .POS_LIQ +
                                                        " en la liquidación " + objetoSeleccionado.LIQCAB_NRO_LIQ + " .");
                                                    dialogBandeja.setBusy(false);
                                                }.bind(this)

                                            });

                                        }.bind(this),
                                        error: function (oError) {
                                            sap.ui.getCore().byId("idRazNom").setValue("");
                                            //sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                                            sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                                            sap.ui.getCore().byId("idRucDNI").setValueStateText("El RUC del proveedor no existe.");
                                            var dialogD = new sap.m.Dialog({
                                                title: "Error",
                                                type: "Message",
                                                state: "Information",
                                                content: new sap.m.Text({
                                                    text: "No se encontró el ruc del proveedor " + ruc + " ."
                                                }),
                                                endButton: new sap.m.Button({
                                                    text: "Cerrar",
                                                    press: function () {
                                                        dialogD.close();
                                                    }
                                                }),
                                                afterClose: function (response) {
                                                    dialogD.destroy();
                                                }.bind(this)
                                            });
                                            dialogD.open();
                                            dialogBandeja.setBusy(false);
                                        }.bind(this)
                                    });
                                } else {

                                    var llave = {};
                                    llave.CECO_GTO = sap.ui.getCore().byId("idCentroCosto").getSelectedItem().getKey().toString();
                                    llave.CON_GTO = sap.ui.getCore().byId("idConPago").getSelectedItem().getKey().toString();
                                    llave.FEC_GTO = sap.ui.getCore().byId("idFecGasto").getValue();
                                    var importe = parseFloat(sap.ui.getCore().byId("idImporte").getValue().toString());
                                    llave.MON_GTO = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                    llave.IMP_GTO = importe.toFixed(2);
                                    if (NUMERO_SOL_SELECT.TIP_SOL === "CCH") {
                                        llave.IMP_GTO_MSAR = importe.toFixed(2);
                                        llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                    } else {
                                        if (msar) {
                                            var importe2 = parseFloat(sap.ui.getCore().byId("idImporteMSAR").getValue().toString());
                                            llave.IMP_GTO_MSAR = importe2.toFixed(2);
                                            llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMonedaMSAR").getSelectedItem().getKey().toString();
                                        } else {
                                            llave.IMP_GTO_MSAR = importe.toFixed(2);
                                            llave.MON_GTO_MSAR = sap.ui.getCore().byId("idMoneda").getSelectedItem().getKey().toString();
                                        }
                                    }

                                    llave.IMP_GTO_MSAR = importe.toFixed(2);
                                    llave.IND_IGV_GTO = sap.ui.getCore().byId("idIndIGV").getSelectedItem().getKey().toString();

                                    llave.NIF_PROV = sap.ui.getCore().byId("idRucDNI").getValue();

                                    llave.RAZ_PROV = sap.ui.getCore().byId("idRazNom").getValue();
                                    var item = sap.ui.getCore().byId("idConPago").getSelectedItem();
                                    item = item.getKey().charAt(0);
                                    if (item === "D") {
                                        llave.NRO_COMP = sap.ui.getCore().byId("idComprobante").getValue();
                                        llave.TIP_COMP = "";
                                    } else if (item === "R") {
                                        llave.NRO_COMP = "";
                                        llave.TIP_COMP = "";
                                    } else {
                                        llave.NRO_COMP = sap.ui.getCore().byId("idComprobante").getValue();
                                        llave.TIP_COMP = sap.ui.getCore().byId("idConComprobante").getSelectedItem().getKey().toString();
                                    }
                                    llave.TXT_GTO = sap.ui.getCore().byId("idTextBreve").getValue();

                                    var bSelected = sap.ui.getCore().byId("idCkbImpNoGbd").getSelected(); //MM-20250609-0034
                                    if (bSelected) { //MM-20250609-0034
                                        llave.CHK_IMPNG = "X";
                                        llave.EXONERADO = sap.ui.getCore().byId("idTextExonerado").getValue();
                                        llave.NO_AFECTO = sap.ui.getCore().byId("idTextNoAfecto").getValue();
                                    } else {
                                        llave.CHK_IMPNG = "";
                                        llave.EXONERADO = objetoSeleccionado.EXONERADO;
                                        llave.NO_AFECTO = objetoSeleccionado.NO_AFECTO;
                                    }

                                    var filters = [];
                                    var filter;
                                    filter = new sap.ui.model.Filter("TIP_COMP", sap.ui.model.FilterOperator.EQ, llave.TIP_COMP);
                                    filters.push(filter);
                                    filter = new sap.ui.model.Filter("NRO_COMP", sap.ui.model.FilterOperator.EQ, llave.NRO_COMP);
                                    filters.push(filter);
                                    filter = new sap.ui.model.Filter("NIF_PROV", sap.ui.model.FilterOperator.EQ, llave.NIF_PROV);
                                    filters.push(filter);

                                    /*oModel.update("/T_RG_LIQ_DET_PRDs(NRO_LIQ='" + objetoSeleccionado.NRO_LIQ + "',POS_LIQ='" + objetoSeleccionado.POS_LIQ + "')", llave, {*/
                                    var oVectorJSON = JSON.stringify(llave);
                                    var oHeaders = { 'X-CSRF-Token': this.token }
                                    $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "(LIQCAB_NRO_LIQ='" + objetoSeleccionado.LIQCAB_NRO_LIQ + "',POS_LIQ='" + objetoSeleccionado.POS_LIQ + "')", {
                                        type: 'PATCH',
                                        data: oVectorJSON,
                                        headers: oHeaders,
                                        contentType: "application/json",
                                        dataType: "json",
                                        success: function (data) {
                                            sap.m.MessageToast.show("Se actualizó correctamente la posición " + objetoSeleccionado.POS_LIQ +
                                                " en la liquidación " +
                                                objetoSeleccionado.LIQCAB_NRO_LIQ + " .");
                                            dialogBandeja.close();
                                            dialogBandeja.setBusy(false);
                                            this.onObtenerBandejaLiquidacion();
                                        }.bind(this),
                                        error: function (oError) {
                                            this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs", "No se pudo actualizar la posición " +
                                                objetoSeleccionado
                                                    .POS_LIQ +
                                                " en la liquidación " + objetoSeleccionado.LIQCAB_NRO_LIQ + " .");
                                            dialogBandeja.setBusy(false);
                                        }.bind(this)

                                    });

                                }

                            } else {
                                var dialog = new sap.m.Dialog({
                                    title: "Alerta",
                                    type: "Message",
                                    state: "Warning",
                                    content: new sap.m.Text({
                                        text: "Se requiere igresar/seleccionar todos los campos."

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
                            sap.ui.getCore().byId("idConPago"),
                            sap.ui.getCore().byId("idConComprobante"),
                            sap.ui.getCore().byId("idMoneda"),
                            sap.ui.getCore().byId("idMonedaMSAR"),
                            sap.ui.getCore().byId("idIndIGV"),
                            sap.ui.getCore().byId("idCentroCosto")
                        ];
                        var firstItem;
                        jQuery.each(selects, function (i, select) {
                            select.getBinding("items").refresh(true);
                            firstItem = select.getItems()[0];
                            select.setSelectedItem(firstItem, true);
                        });
                        if (objetoSeleccionado.CON_GTO !== "" && objetoSeleccionado.CON_GTO !== null && objetoSeleccionado.CON_GTO !== undefined) {
                            sap.ui.getCore().byId("idConPago").setSelectedKey(objetoSeleccionado.CON_GTO);
                            var item = sap.ui.getCore().byId("idConPago").getSelectedItem();
                            if (item !== null && item !== undefined && item !== "") {
                                item = item.getKey().charAt(0);
                                if (item === "D") {
                                    sap.ui.getCore().byId("idToolbarComprobante").setVisible(true);
                                    sap.ui.getCore().byId("idConComprobante").setVisible(false);
                                    sap.ui.getCore().byId("idComprobante").setVisible(true);
                                } else if (item === "R") {
                                    sap.ui.getCore().byId("idToolbarComprobante").setVisible(false);
                                    sap.ui.getCore().byId("idConComprobante").setVisible(false);
                                    sap.ui.getCore().byId("idComprobante").setVisible(false);
                                } else {
                                    sap.ui.getCore().byId("idToolbarComprobante").setVisible(true);
                                    sap.ui.getCore().byId("idConComprobante").setVisible(true);
                                    sap.ui.getCore().byId("idComprobante").setVisible(true);
                                }
                            } else {
                                sap.m.MessageToast.show("Se requiere seleccionar un concepto de pago.");
                            }

                        }
                        if (objetoSeleccionado.TIP_COMP !== "" && objetoSeleccionado.TIP_COMP !== null && objetoSeleccionado.TIP_COMP !== undefined) {
                            sap.ui.getCore().byId("idConComprobante").setSelectedKey(objetoSeleccionado.TIP_COMP);
                        }
                        if (objetoSeleccionado.MON_GTO !== "" && objetoSeleccionado.MON_GTO !== null && objetoSeleccionado.MON_GTO !== undefined) {
                            sap.ui.getCore().byId("idMoneda").setSelectedKey(objetoSeleccionado.MON_GTO);
                        }
                        if (objetoSeleccionado.IND_IGV_GTO !== "" && objetoSeleccionado.IND_IGV_GTO !== null && objetoSeleccionado.IND_IGV_GTO !==
                            undefined) {
                            sap.ui.getCore().byId("idIndIGV").setSelectedKey(objetoSeleccionado.IND_IGV_GTO);
                        }
                        if (objetoSeleccionado.CECO_GTO !== "" && objetoSeleccionado.CECO_GTO !== null && objetoSeleccionado.CECO_GTO !== undefined) {
                            sap.ui.getCore().byId("idCentroCosto").setSelectedKey(objetoSeleccionado.CECO_GTO);
                        }
                        sap.ui.getCore().byId("idMonedaMSAR").setSelectedKey(this.monedaGlobal);
                        if (this.monedaGlobal !== objetoSeleccionado.MON_GTO) {
                            sap.ui.getCore().byId("idToolbarMSAR").setVisible(true);
                        }

                        sap.ui.getCore().byId("idCkbImpNoGbd").setSelected(false); //MM-20250609-0034
                        sap.ui.getCore().byId("idToolbarExonerado").setVisible(false); //MM-20250609-0034
                            sap.ui.getCore().byId("idToolbarNoAfecto").setVisible(false); //MM-20250609-0034
                        if (objetoSeleccionado.CHK_IMPNG === "X") { //MM-20250609-0034
                            sap.ui.getCore().byId("idCkbImpNoGbd").setSelected(true);
                            sap.ui.getCore().byId("idToolbarExonerado").setVisible(true);
                            sap.ui.getCore().byId("idToolbarNoAfecto").setVisible(true);
                        }
                    }.bind(this),
                    verticalScrolling: true
                }).addStyleClass("sapUiSizeCompact");
                dialogBandeja.open();
            } else {
                sap.m.MessageToast.show("Se requiere seleccionar una posición de la liquidación.");
            }
        },
        onValidarBoletaFactura: function (factura, dialog) {
            if (factura !== "") {
                dialog.setBusy(true);
                var url = "/odataent/odata2.svc";
                var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                var filters = [];
                var filter;
                filter = new sap.ui.model.Filter("NRO_COMP", sap.ui.model.FilterOperator.EQ, factura);
                filters.push(filter);
                /*oModel.read("/T_RG_LIQ_DET_PRDs", {
                    filters: filters,*/
                $.ajax({
                    type: "GET",
                    url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json&$filter=NRO_COMP eq '" + factura + "'",
                    success: function (response) {
                        if (response.value.length !== 0) {
                            sap.ui.getCore().byId("idComprobante").setValueStateText("El N° de comprobante ya ha sido registrado.");
                            sap.ui.getCore().byId("idComprobante").setValueState("Error");
                            sap.m.MessageToast.show("Estructura ya registrada.");
                            sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                        } else {
                            sap.ui.getCore().byId("idComprobante").setValueStateText("La estructura del N° de comprobante es inválida.");
                            sap.ui.getCore().byId("idComprobante").setValueState("None");
                            sap.m.MessageToast.show("Estructura correcta.");
                            sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                        }
                        dialog.setBusy(false);
                    }.bind(this),
                    error: function (oError) {
                        sap.ui.getCore().byId("idComprobante").setValueStateText("La estructura del N° de comprobante no se pudo validar.");
                        sap.ui.getCore().byId("idComprobante").setValueState("Error");
                        sap.m.MessageToast.show("No se pudo validar el N° de comprobante.");
                        sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                        dialog.setBusy(false);
                    }.bind(this)
                });
            }
        },
        onValidarRucProveedor: function (ruc, dialog) {
            dialog.setBusy(true);
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_PROV_PRDs('" + ruc + "')", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_PROV + "?$format=json&$filter=NRO_ID eq '" + ruc + "'",
                success: function (objeto) {
                    dialog.setBusy(false);
                    sap.ui.getCore().byId("idRazNom").setValue(objeto.value[0].NOMBRE);
                    sap.ui.getCore().byId("idRucDNI").setValueState("None");
                    sap.ui.getCore().byId("idRucDNI").setValueStateText("El campo Ruc/DNI no debe estar vacío.");
                    sap.ui.getCore().byId("idBeginButton").setEnabled(true);
                }.bind(this),
                error: function (oError) {
                    sap.ui.getCore().byId("idRazNom").setValue("");
                    sap.ui.getCore().byId("idBeginButton").setEnabled(false);
                    sap.ui.getCore().byId("idRucDNI").setValueState("Error");
                    sap.ui.getCore().byId("idRucDNI").setValueStateText("El RUC del proveedor no existe.");
                    var dialogD = new sap.m.Dialog({
                        title: "Error",
                        type: "Message",
                        state: "Information",
                        content: new sap.m.Text({
                            text: "No se encontró el ruc del proveedor " + ruc + " ."
                        }),
                        endButton: new sap.m.Button({
                            text: "Cerrar",
                            press: function () {
                                dialogD.close();
                            }
                        }),
                        afterClose: function (response) {
                            dialogD.destroy();
                        }.bind(this)
                    });
                    dialogD.open();
                    dialog.setBusy(false);
                }.bind(this)
            });
        },
        onEliminarDetLiquidacion: function (evt) {
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);
            var objetoSeleccionado = null;
            var orden = model.getProperty("/liquidacionDet");
            for (var i = 0; i < orden.length; i++) {
                if (orden[i].seleccionado) {
                    objetoSeleccionado = orden[i];
                    i = orden.length;
                }
            }
            if (objetoSeleccionado !== null) {
                var dialogMensaje = new sap.m.Dialog({
                    draggable: true,
                    resizable: true,
                    contentWidth: "400px",
                    icon: "sap-icon://delete",
                    title: "Eliminar posición de la liquidación " + objetoSeleccionado.LIQCAB_NRO_LIQ + "-" + objetoSeleccionado.POS_LIQ,
                    content: [
                        new sap.m.Label({
                            text: "¿Seguro que desea realizar la eliminación de la posición de liquidación?",
                            wrapping: true,
                            width: "100%"
                        }),
                    ],
                    state: "Error",
                    type: "Message",
                    beginButton: new sap.m.Button({
                        press: function () {
                            this.getView().setBusy(true);
                            var url = "/odataent/odata2.svc";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            var NRO_LIQ = objetoSeleccionado.LIQCAB_NRO_LIQ.toString();
                            var POS_LIQ = objetoSeleccionado.POS_LIQ.toString();
                            /*oModel.remove("/T_RG_LIQ_DET_PRDs(NRO_LIQ='" + NRO_LIQ + "',POS_LIQ='" + POS_LIQ + "')", {*/
                            var oHeaders = { 'X-CSRF-Token': this.token }
                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "(LIQCAB_NRO_LIQ='" + NRO_LIQ + "',POS_LIQ='" + POS_LIQ + "')", {
                                type: 'DELETE',
                                headers: oHeaders,
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    sap.m.MessageToast.show("Se eliminó correctamente la posición " + POS_LIQ + " de la liquidación " + NRO_LIQ + " .");
                                    this.onObtenerBandejaLiquidacion();
                                    this.getView().setBusy(false);
                                }.bind(this),
                                error: function (oError) {
                                    this.getView().setBusy(false);
                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs", "No se pudo eliminar la posición " + POS_LIQ +
                                        " de la liquidación " + NRO_LIQ + " .");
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
                sap.m.MessageToast.show("Se requiere seleccionar una posición de la liquidación.");
            }
        },
        onObtenerBandejaLiquidacion: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            var NRO_LIQ = this.getView().byId("idNroLiquidacion").getValue();
            var filters = [];
            var filter;
            filter = new sap.ui.model.Filter("NRO_LIQ", sap.ui.model.FilterOperator.EQ, NRO_LIQ);
            filters.push(filter);
            var NUMERO_SOL_SELECT = this.getView().getModel("myParam").getProperty("/NUMERO_SOL_SELECT");
            var ANTICIPO_SELECT = this.getView().getModel("myParam").getProperty("/ANTICIPO_SELECT");

            /*oModel.read("/T_RG_LIQ_DET_PRDs", {
                filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_DET + "?$format=json&$filter=LIQCAB_NRO_LIQ eq '" + NRO_LIQ + "'",
                success: function (response) {
                    this.getView().byId("idLiquidacionDet").getBinding("items").refresh(true);
                    this.getView().byId("idLiquidacionDet").removeSelections(true);
                    var badejaSolicitud = response.value;
                    var valorMax = 0;
                    var llave = {};
                    var vector = [];
                    var valorTotal = 0;
                    for (var i = 0; i < badejaSolicitud.length; i++) {
                        if (badejaSolicitud[i].EST_LIQD.toString() !== "R") {
                            if (badejaSolicitud[i].CON_GTO !== "R001") {
                                valorTotal += parseFloat(badejaSolicitud[i].IMP_GTO_MSAR.toString());
                            } else {
                                valorTotal -= parseFloat(badejaSolicitud[i].IMP_GTO_MSAR.toString());
                            }
                        }

                        llave = {};
                        llave = badejaSolicitud[i];
                        llave.POS_LIQ2 = parseInt(badejaSolicitud[i].POS_LIQ.toString());
                        llave.seleccionado = false;
                        vector.push(llave);
                        if (parseInt(badejaSolicitud[i].POS_LIQ) > valorMax) {
                            valorMax = parseInt(badejaSolicitud[i].POS_LIQ);
                        }
                    }
                    var saldo = parseFloat(this.saldoGlobal) - valorTotal;
                    this.getView().byId("idSaldo").setText("Saldo: " + saldo.toFixed(2) + " " + this.monedaGlobal);
                    this.getView().byId("idTotalLiq").setText("Tot.Liq: " + valorTotal.toFixed(2) + " " + this.monedaGlobal);
                    saldo = saldo.toFixed(2);
                    saldo = parseFloat(saldo);
                    if (saldo === 0) {
                        this.getView().byId("idMessageGuardado").setText("Saldo completado. El guardado para liquidar ha sido habilitado.");
                        this.getView().byId("idMessageGuardado").setType("Success");
                        this.getView().byId("idBtnGuardarLiq").setEnabled(true);
                    } else {
                        this.getView().byId("idMessageGuardado").setText("Saldo inválido. El guardado para liquidar ha sido des-habilitado.");
                        this.getView().byId("idMessageGuardado").setType("Error");
                        this.getView().byId("idBtnGuardarLiq").setEnabled(false);
                    }
                    valorMax++;
                    oModelMyParam.setProperty("/liquidacionDet", vector);
                    if (NUMERO_SOL_SELECT.TIP_SOL === "CCH") {
                        this.validarBotonLiquidacion();
                    } else if (NUMERO_SOL_SELECT.TIP_SOL === "REE") {
                        this.validarBotonReembolso();
                    }
                    this.idSolicitud = valorMax;
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/liquidacionDet", []);
                    if (NUMERO_SOL_SELECT.TIP_SOL === "CCH") {
                        this.validarBotonLiquidacion();
                    } else if (NUMERO_SOL_SELECT.TIP_SOL === "REE") {
                        this.validarBotonReembolso();
                    }
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DET",
                        "No se pudo obtener el detalle de la liquidación de la tabla T_RG_LIQ_DET.");
                    this.getView().setBusy(false);
                    this.idSolicitud = 0;
                }.bind(this)
            });
        },
        limpiarTodo: function () {
            this.getView().getModel("myParam").setProperty("/NUMERO_SOL_SELECT", "");
            this.getView().getModel("myParam").setProperty("/ANTICIPO_SELECT", "");
            this.getView().byId("idTipDoc").setText("Tipo sol.: ---");
            this.getView().byId("idTxtCab").setText("Txt. Cab.: ---");
            this.getView().byId("idImporte").setText("---");
            // 			this.getView().byId("idMessageGuardado").setText("Sin liquidación asignada a una solicitud.");
            // this.getView().byId("idMessageGuardado").setType("Information");
            this.getView().byId("idBtnGuardarLiq").setEnabled(false);
            this.getView().byId("idNivAprob").setText("Estado: ---");
            this.getView().byId("idSolicitante").setText("Solicitante: ---");
            this.getView().byId("idTotalLiq").setText("Tot.Liq: ---");
            this.getView().byId("idArea").setText("Área: ---");
            this.getView().byId("idFecSol").setText("Fec.Sol.: ---");
            this.getView().byId("idSaldo").setText("Saldo: ---");
            this.getView().byId("idButtonAgregar").setEnabled(false);
            this.getView().byId("idButtonEditar").setEnabled(false);
            this.getView().byId("idButtonEliminar").setEnabled(false);
            this.getView().getModel("myParam").setProperty("/liquidacionDet", []);
        },
        getRouter: function () {
            return sap.ui.core.UIComponent.getRouterFor(this);
        }

    });

});