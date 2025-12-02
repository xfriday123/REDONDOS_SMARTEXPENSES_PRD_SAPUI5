sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("nsrdos.uientregasrend.controller.Vista_Crear_Anticipo", {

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

        idAnticipo: 0,
        validarApertura: false,
        validarAperturaLibre: false,
        onInit: function () {

            this.getRouter().getRoute("Vista_Crear_Anticipo").attachMatched(this._onRouteMatched, this);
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
        pressGuardar: function () {
            this.getView().setBusy(true);
            var oModel = this.getView().getModel("myParam");
            var TIP_SOL = oModel.getProperty("/solicitudSeleccionada/TIP_SOL");
            var usuarioSelect = oModel.getProperty("/usuarioSelect");
            var NRO_SOL = oModel.getProperty("/solicitudSeleccionada/NRO_SOL");
            var WERKS = oModel.getProperty("/solicitudSeleccionada/WERKS");
            var num_solicitud = oModel.getProperty("/solicitudSeleccionada/num_solicitud");
            var url = "/odataent/odata2.svc/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);

            var canContinue = true;
            var inputs = [
                this.getView().byId("idImporte"),
                this.getView().byId("DTPATR1"),
                this.getView().byId("idCabecera"),
                this.getView().byId("idDetPago")
            ];
            var selects = [
                this.getView().byId("idImporteMoneda"),
                this.getView().byId("idComboTipSol")
            ];
            if (TIP_SOL === "CCH") {
                selects.push(this.getView().byId("idComboTipAnt"));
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
                if (TIP_SOL !== "CCH") {
                    var url = "/odataent/odata2.svc";
                    var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                    /*oModel.read("/T_RG_MAXIMO_PRDs", {*/
                    $.ajax({
                        type: "GET",
                        url: this.varTableURL + "/" + this.varTableT_RG_MAXIMO + "?$format=json",
                        success: function (response) {
                            //var maximo = parseInt(response.value[0].NRO_SAR_MAX);
                            if (response.value.length !== null && response.value.length !== 0 && response.value.length !== undefined) {
                                if (response.value[0].NRO_SAR_MAX === null || response.value[0].NRO_SAR_MAX === "") {
                                    var maximo = 0;
                                } else {
                                    var maximo = parseInt(response.value[0].NRO_SAR_MAX);
                                }
                            } else {
                                var maximo = 0;
                            }
                            maximo++;
                            this.idAnticipo = maximo;
                            this.getView().byId("idNroAnticipo").setText(this.idAnticipo.toString());
                            var llave = {};
                            llave.BELNR = "";
                            llave.BUKRS = "";
                            llave.COM_SAR = this.getView().byId("idCabecera").getValue();
                            llave.DET_PAGO = this.getView().byId("idDetPago").getValue();
                            if (TIP_SOL !== "REE") {
                                llave.EST_SAR = "C";
                            } else {
                                llave.EST_SAR = "L";
                            }
                            llave.FEC_SAR = this.getView().byId("DTPATR1").getValue();
                            llave.GJAHR = "";
                            llave.GRP_LIB = "";
                            var importe = parseFloat(this.getView().byId("idImporte").getValue().toString());
                            llave.IMP_SAR = importe.toFixed(2);
                            llave.MON_SAR = this.getView().byId("idImporteMoneda").getSelectedItem().getKey();
                            var anticipo = this.idAnticipo.toString();
                            llave.NRO_SAR = anticipo;
                            llave.NRO_SOL = NRO_SOL;
                            llave.TIP_SOL = TIP_SOL;
                            llave.WERKS = WERKS;
                            llave.USR_APR = "";
                            if (TIP_SOL === "CCH") {
                                var llaveAnt = this.getView().byId("idComboTipAnt").getSelectedItem().getKey();
                                llave.TIP_SAR = llaveAnt;
                                if (llaveAnt === "A") {
                                    llave.NRO_LIQ = "";
                                } else {
                                    llave.NRO_LIQ = this.getView().byId("idComboLiq").getSelectedItem().getKey();
                                }

                            } else {
                                llave.TIP_SAR = "";
                                llave.NRO_LIQ = "";
                            }
                            llave.FEC_LIB = "";
                            llave.USR_SAR = usuarioSelect;
                            llave.VIA_PAGO = this.getView().byId("idComboTipSol").getSelectedItem().getKey();
                            /*oModel.create("/T_RG_SAR_PRDs", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);	
                            var oHeaders = { 'X-CSRF-Token': this.token };
                            $.ajax(this.varTableURL + "/" + this.varTableT_RG_SAR, {
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    var llaveSol = {};
                                    llaveSol.EST_SOL = "A";
                                    this.onActualizarMaximo(anticipo);
                                    /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + NRO_SOL + "',TIP_SOL='" + TIP_SOL + "')", llaveSol, {*/
                                    var oVectorJSON = JSON.stringify(llaveSol);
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

                                    var dialog = new sap.m.Dialog({
                                        title: "Éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se ingresó correctamente el anticipo " + anticipo + " en la solicitud " + NRO_SOL + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "Aceptar",
                                            type: "Emphasized",
                                            press: function () {
                                                this.pressVolver();
                                                dialog.close();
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
                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs", "No se pudo registrar el anticipo " + anticipo +
                                        " en la tabla T_RG_SARs.");
                                    this.getView().setBusy(false);
                                }.bind(this)

                            });
                        }.bind(this),
                        error: function (oError) {
                            this.obtenerErrorOdata(oError, "Erro oData T_RG_MAXIMO",
                                "No se pudo obtener el código autogenerado de la tabla T_RG_MAXIMO.");
                            this.getView().setBusy(false);
                            this.idAnticipo = 0;
                            this.getView().byId("idNroAnticipo").setText(this.idAnticipo.toString());
                        }.bind(this)
                    });
                } else {

                    var erroCajaChica = false;
                    var mensajeError = "";
                    var llaveAnt = this.getView().byId("idComboTipAnt").getSelectedItem().getKey();
                    if (llaveAnt === "R" || llaveAnt === "D" || llaveAnt === "I") {
                        if (llaveAnt === "R") {
                            var itemLiq = this.getView().byId("idComboLiq").getSelectedItem();
                        } else {
                            var itemLiq = true;
                        }
                        if (!itemLiq) {
                            erroCajaChica = true;
                            mensajeError = "Se requiere seleccionar/ingresar todos los campos";
                        } else if (!this.validarAperturaLibre) {
                            erroCajaChica = true;
                            mensajeError = "La solicitud no tienen una apertura liberada.";
                        }
                    } else {
                        if (this.validarApertura) {
                            erroCajaChica = true;
                            mensajeError = "Ya existe una apertura realizada para esta solicitud.";
                        }
                    }
                    if (erroCajaChica) {
                        var dialog = new sap.m.Dialog({
                            title: "Error Anticipo",
                            type: "Message",
                            state: "Error",
                            content: new sap.m.Text({
                                text: mensajeError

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
                    } else {
                        var url = "/odataent/odata2.svc";
                        var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                        /*oModel.read("/T_RG_MAXIMO_PRDs", {*/
                        $.ajax({
                            type: "GET",
                            url: this.varTableURL + "/" + this.varTableT_RG_MAXIMO + "?$format=json",
                            success: function (response) {
                                var maximo = parseInt(response.value[0].NRO_SAR_MAX.toString());
                                maximo++;
                                this.idAnticipo = maximo;
                                this.getView().byId("idNroAnticipo").setText(this.idAnticipo.toString());
                                var llave = {};
                                llave.BELNR = "";
                                llave.BUKRS = "";
                                llave.COM_SAR = this.getView().byId("idCabecera").getValue();
                                llave.DET_PAGO = this.getView().byId("idDetPago").getValue();

                                llave.FEC_SAR = this.getView().byId("DTPATR1").getValue();
                                llave.GJAHR = "";
                                llave.GRP_LIB = "";
                                var importe = parseFloat(this.getView().byId("idImporte").getValue().toString());
                                llave.IMP_SAR = importe.toFixed(2);
                                llave.MON_SAR = this.getView().byId("idImporteMoneda").getSelectedItem().getKey();
                                var anticipo = this.idAnticipo.toString();
                                llave.NRO_SAR = anticipo;
                                llave.NRO_SOL = NRO_SOL;
                                llave.TIP_SOL = TIP_SOL;
                                llave.WERKS = WERKS;
                                llave.USR_APR = "";
                                if (TIP_SOL === "CCH") {
                                    var llaveAnt = this.getView().byId("idComboTipAnt").getSelectedItem().getKey();
                                    llave.TIP_SAR = llaveAnt;
                                    if (llaveAnt !== "R") {
                                        llave.EST_SAR = "C";
                                        llave.NRO_LIQ = "";
                                    } else {
                                        llave.EST_SAR = "P";
                                        llave.NRO_LIQ = this.getView().byId("idComboLiq").getSelectedItem().getKey();
                                    }

                                } else {
                                    llave.TIP_SAR = "";
                                    llave.NRO_LIQ = "";
                                }

                                llave.USR_SAR = usuarioSelect;
                                llave.FEC_LIB = "";
                                llave.VIA_PAGO = this.getView().byId("idComboTipSol").getSelectedItem().getKey();
                                /*oModel.create("/T_RG_SAR_PRDs", llave, {*/
                                var oVectorJSON = JSON.stringify(llave);	
                                var oHeaders = { 'X-CSRF-Token': this.token };
                                $.ajax(this.varTableURL + "/" + this.varTableT_RG_SAR, {
                                    headers: oHeaders,
                                    data: oVectorJSON,
                                    type: "POST",
                                    contentType: "application/json",
                                    dataType: "json",
                                    success: function (data) {
                                        var llaveSol = {};
                                        llaveSol.EST_SOL = "A";
                                        this.onActualizarMaximo(anticipo);
                                        /*oModel.update("/T_RG_SOL_PRDs(NRO_SOL='" + NRO_SOL + "',TIP_SOL='" + TIP_SOL + "')", llaveSol, {*/
                                        var oVectorJSON = JSON.stringify(llaveSol);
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

                                        var dialog = new sap.m.Dialog({
                                            title: "Éxito",
                                            type: "Message",
                                            state: "Success",
                                            content: new sap.m.Text({
                                                text: "Se ingresó correctamente el anticipo " + anticipo + " en la solicitud " + NRO_SOL + "."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "Aceptar",
                                                type: "Emphasized",
                                                press: function () {
                                                    this.pressVolver();
                                                    dialog.close();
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
                                        this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs", "No se pudo registrar el anticipo " + anticipo +
                                            " en la tabla T_RG_SARs.");
                                        this.getView().setBusy(false);
                                    }.bind(this)

                                });
                            }.bind(this),
                            error: function (oError) {
                                this.obtenerErrorOdata(oError, "Erro oData T_RG_MAXIMO",
                                    "No se pudo obtener el código autogenerado de la tabla T_RG_MAXIMO.");
                                this.getView().setBusy(false);
                                this.idAnticipo = 0;
                                this.getView().byId("idNroAnticipo").setText(this.idAnticipo.toString());
                            }.bind(this)
                        });
                    }

                }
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
                this.getView().setBusy(false);
            }
        },
        onObtenerBandejaSolicitud: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_RG_SAR_PRDs", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json",
                success: function (response) {
                    var badejaSolicitud = response.value;
                    this.onObtenerMaximo();
                }.bind(this),
                error: function (oError) {
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs", "No se pudo obtener los anticipos de la tabla T_RG_SARs.");
                    this.getView().setBusy(false);
                    this.idAnticipo = 0;
                    this.getView().byId("idNroAnticipo").setText(this.idAnticipo.toString());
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
                    var maximo = parseInt(response.value[0].NRO_SAR_MAX.toString());
                    maximo++;
                    this.idAnticipo = maximo;
                    this.getView().byId("idNroAnticipo").setText(this.idAnticipo.toString());
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_MAXIMO",
                        "No se pudo obtener el código autogenerado de la tabla T_RG_MAXIMO.");
                    this.getView().setBusy(false);
                    this.idAnticipo = 0;
                    this.getView().byId("idNroAnticipo").setText(this.idAnticipo.toString());
                }.bind(this)
            });
        },
        onActualizarMaximo: function (valor) {
            var url = "/odataent/odata2.svc";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var llave = {};
            llave.NRO_SAR_MAX = valor.toString();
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
                    this.idAnticipo = 0;
                }.bind(this)
            });
        },
        onObtenerValidarApertura: function () {
            this.getView().setBusy(true);
            var oModelMyParam = this.getView().getModel("myParam");
            var NRO_SOL = oModelMyParam.getProperty("/solicitudSeleccionada/NRO_SOL");
            var url = "/odataent/odata2.svc/";
            var filters = [];
            var filter;
            this.validarApertura = false;
            this.validarAperturaLibre = false;
            filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, NRO_SOL);
            filters.push(filter);
            filter = new sap.ui.model.Filter("TIP_SAR", sap.ui.model.FilterOperator.EQ, "A");
            filters.push(filter);
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_RG_SAR_PRDs", {
                filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$filter=NRO_SOL eq '" + NRO_SOL + "' and TIP_SAR eq '" + "A" + "'",
                success: function (response) {
                    if (response.value.length !== 0) {
                        this.validarApertura = true;
                        if (response.value[0].EST_SAR === "L" || response.value[0].EST_SAR === "G" || response.value[0].EST_SAR === "X") {
                            this.validarAperturaLibre = true;
                        } else {
                            this.validarAperturaLibre = false;
                        }

                    } else {
                        this.validarApertura = false;
                    }
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    this.getView().byId("idButtonGuardar").setEnabled(false);
                    this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs",
                        "No se pudo obtener el detalle de las liquidaciones de la tabla T_RG_SARs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        onObtenerBandejaLiquidación: function () {
            this.getView().setBusy(true);
            this.getView().byId("idComboLiq").setBusy(true);
            var oModelMyParam = this.getView().getModel("myParam");
            var NRO_SOL = oModelMyParam.getProperty("/solicitudSeleccionada/NRO_SOL");
            var TIP_SOL = oModelMyParam.getProperty("/solicitudSeleccionada/TIP_SOL");
            var url = "/odataent/odata2.svc/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oThis = this;
            var oModel9 = oThis.getView().getModel("myParam");
            this.oGlobalStop10 = "S";
            this.oGlobalIteracion0 = "0";
            oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
            this.oEntrar = "N";
            while (this.oGlobalStop10 === "S") {
                /*oModel.read("/T_RG_LIQ_DET_PRDs", {*/
                $.ajax({
                    type: "GET",
                    async: false,
                    url: this.varTableURL + "/" + this.varTableV_RG_LIQ + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$filter=NRO_SOL eq '" + NRO_SOL + "'",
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
                            //var badejaLiqDet = response.value;
                            var oVectorCabeceraDetalle = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            oVectorCabeceraDetalle = oVectorCabeceraDetalle.filter((v,i,a) => i === a.findIndex(t => t.NRO_LIQ === v.NRO_LIQ && t.POS_LIQ === v.POS_LIQ));
                            var badejaLiqDet = oVectorCabeceraDetalle;
                            var vectorDet = [];
                            for (var j = 0; j < badejaLiqDet.length; j++) {
                                if (badejaLiqDet[j].EST_LIQD === "C" || badejaLiqDet[j].EST_LIQD === "V") {
                                    vectorDet.push(badejaLiqDet[j]);
                                }
                            }
                            badejaLiqDet = vectorDet;
                            var filters = [];
                            var filter;
                            // COMMENT : CAMBIAR POR ELE (L)
                            filter = new sap.ui.model.Filter("EST_LIQ", sap.ui.model.FilterOperator.EQ, "P");
                            filters.push(filter);
                            filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, NRO_SOL);
                            filters.push(filter);
                            /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                                filters: filters,*/
                            $.ajax({
                                type: "GET",
                                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=EST_LIQ eq '" + "P" + "' and NRO_SOL eq '" + NRO_SOL + "'",
                                success: function (response) {
                                    var llave = {};
                                    var vector = [];
                                    var valorT = 0;
                                    var moneda = "";
                                    var realizar = false;
                                    for (var i = 0; i < response.value.length; i++) {
                                        llave = response.value[i];
                                        valorT = 0;
                                        moneda = "";
                                        realizar = false;
                                        for (var j = 0; j < badejaLiqDet.length; j++) {
                                            if (response.value[i].NRO_LIQ === badejaLiqDet[j].NRO_LIQ) {
                                                realizar = true;
                                                valorT += parseFloat(badejaLiqDet[j].IMP_GTO.toString());
                                                moneda = badejaLiqDet[j].MON_GTO.toString();
                                            }
                                        }
                                        if (realizar) {
                                            llave.MON = moneda;
                                            llave.IMP = valorT.toFixed(2);
                                            vector.push(llave);
                                        }
                                    }
                                    if (TIP_SOL === "CCH") {
                                        var filtersCCH = [];
                                        filter = new sap.ui.model.Filter("NRO_SOL", sap.ui.model.FilterOperator.EQ, NRO_SOL);
                                        filtersCCH.push(filter);
                                        filter = new sap.ui.model.Filter("TIP_SAR", sap.ui.model.FilterOperator.EQ, "R");
                                        filtersCCH.push(filter);
                                        /*oModel.read("/T_RG_SAR_PRDs", {
                                            filters: filtersCCH,*/
                                        $.ajax({
                                            type: "GET",
                                            url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$filter=NRO_SOL eq '" + NRO_SOL + "' and TIP_SAR eq '" + "R" + "'",
                                            success: function (responseC) {
                                                var realizar = true;
                                                var vectorFinal = [];
                                                var llaveFinal = {};
                                                for (var l = 0; l < vector.length; l++) {
                                                    realizar = true;
                                                    for (var k = 0; k < responseC.value.length; k++) {
                                                        if (vector[l].NRO_LIQ === responseC.value[k].NRO_LIQ) {
                                                            realizar = false;
                                                        }
                                                    }
                                                    if (realizar) {
                                                        llaveFinal = {};
                                                        llaveFinal = vector[l];
                                                        vectorFinal.push(llaveFinal);
                                                    }
                                                }
                                                oModelMyParam.setProperty("/listaAnticipoCCH", vectorFinal);
                                                if (vectorFinal.length !== 0) {
                                                    var select = this.getView().byId("idComboLiq");
                                                    select.getBinding("items").refresh(true);
                                                    var firstItem = select.getItems()[0];
                                                    select.setSelectedItem(firstItem, true);
                                                    this.getView().setBusy(false);
                                                    this.evtTipAnt2();
                                                    this.getView().byId("idComboLiq").setBusy(false);
                                                } else {
                                                    this.getView().byId("idComboLiq").setValue("");
                                                    this.getView().setBusy(false);
                                                    this.getView().byId("idComboLiq").setBusy(false);
                                                }
                                            }.bind(this),
                                            error: function (oError) {
                                                oModelMyParam.setProperty("/listaAnticipoCCH", []);
                                                this.getView().byId("idComboLiq").setValue("");
                                                this.obtenerErrorOdata(oError, "Erro oData T_RG_SARs",
                                                    "No se pudo obtener los anticipos de la tabla T_RG_SARs.");
                                                this.getView().setBusy(false);
                                                this.getView().byId("idComboLiq").setBusy(false);
                                            }.bind(this)
                                        });

                                    } else {
                                        oModelMyParam.setProperty("/listaAnticipoCCH", vector);
                                        if (vector.length !== 0) {
                                            var select = this.getView().byId("idComboLiq");
                                            select.getBinding("items").refresh(true);
                                            var firstItem = select.getItems()[0];

                                            select.setSelectedItem(firstItem, true);
                                            this.evtTipAnt2();
                                        } else {
                                            this.getView().byId("idComboLiq").setValue("");
                                        }
                                        this.getView().setBusy(false);
                                        this.getView().byId("idComboLiq").setBusy(false);
                                    }

                                }.bind(this),
                                error: function (oError) {
                                    oModelMyParam.setProperty("/listaAnticipoCCH", []);
                                    this.getView().byId("idComboLiq").setValue("");
                                    this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_CABs",
                                        "No se pudo obtener las liquidaciones de la tabla T_RG_LIQ_CABs.");
                                    this.getView().setBusy(false);
                                    this.getView().byId("idComboLiq").setBusy(false);
                                }.bind(this)
                            });
                        }

                    }.bind(this),
                    error: function (oError) {
                        oModelMyParam.setProperty("/listaAnticipoCCH", []);
                        this.getView().byId("idComboLiq").setValue("");
                        this.getView().byId("idComboLiq").setBusy(false);
                        this.obtenerErrorOdata(oError, "Erro oData T_RG_LIQ_DETs",
                            "No se pudo obtener el detalle de las liquidaciones de la tabla T_RG_LIQ_DETs.");
                        this.getView().setBusy(false);
                    }.bind(this)
                });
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
        onAfterRendering: function (oEvent) {
            //this.getView().byId("DTPATR1").setDateValue(new Date());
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

            this.getView().byId("DTPATR1").setDateValue(new Date());
            var oModelMyParam = this.getView().getModel("myParam");
            this.getView().byId("idImporte").setValue("");
            this.getView().byId("idImporte").setEditable(true);
            this.getView().byId("idImporteMoneda").setEditable(true);
            oModelMyParam.setProperty("/listaAnticipoCCH", []);
            var TIP_SOL = oModelMyParam.getProperty("/solicitudSeleccionada/TIP_SOL");
            var list = this.byId("idImporteMoneda");
            var binding = list.getBinding("items");
            if (TIP_SOL === "CCH") {
                this.getView().byId("idTit02").setText("Importe");
                var filter = new sap.ui.model.Filter("id", sap.ui.model.FilterOperator.EQ, "PEN");
                binding.filter(filter);
            } else if (TIP_SOL === "REE") {
                this.getView().byId("idTit02").setText("Importe referencial");
                binding.filter([]);
            } else {
                this.getView().byId("idTit02").setText("Importe");
                binding.filter([]);
            }
            var selects = [
                this.getView().byId("idImporteMoneda"),
                this.getView().byId("idComboTipSol"), this.getView().byId("idComboTipAnt")
            ];
            var firstItem;
            jQuery.each(selects, function (i, select) {
                select.getBinding("items").refresh(true);
                firstItem = select.getItems()[0];
                select.setSelectedItem(firstItem, true);
            });
            this.getView().byId("idCabecera").setValue("");

            this.getView().byId("idImporte").setValue("");
            this.getView().byId("idDetPago").setValue("");
            this.onObtenerBandejaSolicitud();

            this.validarApertura = false;
            this.getView().byId("idButtonGuardar").setEnabled(true);

            if (TIP_SOL === "CCH") {
                try {
                    this.getView().byId("idBloque01").setVisible(false);
                    this.getView().byId("idBloque02").setVisible(false);
                    this.getView().byId("idTit01").setVisible(true);
                    this.getView().byId("idComboTipAnt").setVisible(true);
                    this.onObtenerBandejaLiquidación();
                    this.onObtenerValidarApertura();
                    this.getView().byId("idTit03").setVisible(false);
                    this.getView().byId("idComboLiq").setVisible(false);
                } catch (err) {
                }

            } else {
                this.getView().byId("idBloque01").setVisible(true);
                this.getView().byId("idBloque02").setVisible(true);
                this.getView().byId("idTit01").setVisible(false);
                this.getView().byId("idComboTipAnt").setVisible(false);

                // this.getView().byId("idTit02").setVisible(true);
                // this.getView().byId("idImporte").setVisible(true);
                // this.getView().byId("idImporteMoneda").setVisible(true);

                this.getView().byId("idTit03").setVisible(false);
                this.getView().byId("idComboLiq").setVisible(false);
            }
        },

        _onRouteMatched: function (oEvent) {
            //this.getView().byId("DTPATR1").setDateValue(new Date());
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

            this.getView().byId("DTPATR1").setDateValue(new Date());
            var oModelMyParam = this.getView().getModel("myParam");
            this.getView().byId("idImporte").setValue("");
            this.getView().byId("idImporte").setEditable(true);
            this.getView().byId("idImporteMoneda").setEditable(true);
            oModelMyParam.setProperty("/listaAnticipoCCH", []);
            var TIP_SOL = oModelMyParam.getProperty("/solicitudSeleccionada/TIP_SOL");
            var list = this.byId("idImporteMoneda");
            var binding = list.getBinding("items");
            if (TIP_SOL === "CCH") {
                this.getView().byId("idTit02").setText("Importe");
                var filter = new sap.ui.model.Filter("id", sap.ui.model.FilterOperator.EQ, "PEN");
                binding.filter(filter);
            } else if (TIP_SOL === "REE") {
                this.getView().byId("idTit02").setText("Importe referencial");
                binding.filter([]);
            } else {
                this.getView().byId("idTit02").setText("Importe");
                binding.filter([]);
            }
            var selects = [
                this.getView().byId("idImporteMoneda"),
                this.getView().byId("idComboTipSol"), this.getView().byId("idComboTipAnt")
            ];
            var firstItem;
            jQuery.each(selects, function (i, select) {
                select.getBinding("items").refresh(true);
                firstItem = select.getItems()[0];
                select.setSelectedItem(firstItem, true);
            });
            this.getView().byId("idCabecera").setValue("");

            this.getView().byId("idImporte").setValue("");
            this.getView().byId("idDetPago").setValue("");
            this.onObtenerBandejaSolicitud();

            this.validarApertura = false;
            this.getView().byId("idButtonGuardar").setEnabled(true);

            if (TIP_SOL === "CCH") {
                try {
                    this.getView().byId("idBloque01").setVisible(false);
                    this.getView().byId("idBloque02").setVisible(false);
                    this.getView().byId("idTit01").setVisible(true);
                    this.getView().byId("idComboTipAnt").setVisible(true);
                    this.onObtenerBandejaLiquidación();
                    this.onObtenerValidarApertura();
                    this.getView().byId("idTit03").setVisible(false);
                    this.getView().byId("idComboLiq").setVisible(false);
                } catch (err) {
                }

            } else {
                this.getView().byId("idBloque01").setVisible(true);
                this.getView().byId("idBloque02").setVisible(true);
                this.getView().byId("idTit01").setVisible(false);
                this.getView().byId("idComboTipAnt").setVisible(false);

                // this.getView().byId("idTit02").setVisible(true);
                // this.getView().byId("idImporte").setVisible(true);
                // this.getView().byId("idImporteMoneda").setVisible(true);

                this.getView().byId("idTit03").setVisible(false);
                this.getView().byId("idComboLiq").setVisible(false);
            }
        },
        evtLiq: function (evt) {
            var item = evt.getSource().getSelectedItem();
            if (item !== null && item !== undefined && item !== "") {
                var objeto = item.getBindingContext("myParam").getObject();
                this.getView().byId("idImporte").setValue(objeto.IMP);
                this.getView().byId("idImporteMoneda").setSelectedKey(objeto.MON);
            } else {
                sap.m.MessageToast.show("Se requiere seleccionar una liquidación válida.");
            }
        },
        evtTipAnt: function (evt) {
            var oModelMyParam = this.getView().getModel("myParam");
            var listaAnticipoCCH = oModelMyParam.getProperty("/listaAnticipoCCH");
            var item = evt.getSource().getSelectedItem();
            if (item !== null && item !== undefined && item !== "") {
                var llave = item.getKey();
                if (llave === "R") {
                    this.getView().byId("idImporte").setEditable(false);
                    this.getView().byId("idImporteMoneda").setEditable(false);
                    this.getView().byId("idTit03").setVisible(true);
                    this.getView().byId("idComboLiq").setVisible(true);

                    if (listaAnticipoCCH.length !== 0) {

                        var select = this.getView().byId("idComboLiq");
                        select.getBinding("items").refresh(true);
                        var firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);

                        var objeto = firstItem.getBindingContext("myParam").getObject();
                        this.getView().byId("idImporte").setValue(objeto.IMP);
                        this.getView().byId("idImporteMoneda").setSelectedKey(objeto.MON);
                    } else {
                        this.getView().byId("idImporte").setValue("");
                        this.getView().byId("idImporteMoneda").setSelectedKey("PEN");
                        sap.m.MessageToast.show("No existen liquidaciones válidas.");
                    }

                } else {

                    this.getView().byId("idImporte").setEditable(true);
                    this.getView().byId("idImporteMoneda").setEditable(true);
                    this.getView().byId("idTit03").setVisible(false);
                    this.getView().byId("idComboLiq").setVisible(false);

                }
            } else {
                sap.m.MessageToast.show("Se requiere seleccionar un tipo de anticipo válido.");
            }
        },
        evtTipAnt2: function () {
            var oModelMyParam = this.getView().getModel("myParam");
            var listaAnticipoCCH = oModelMyParam.getProperty("/listaAnticipoCCH");
            var item = this.getView().byId("idComboTipAnt").getSelectedItem();
            if (item !== null && item !== undefined && item !== "") {
                var llave = item.getKey();
                if (llave === "R") {
                    this.getView().byId("idImporte").setEditable(false);
                    this.getView().byId("idImporteMoneda").setEditable(false);
                    this.getView().byId("idTit03").setVisible(true);
                    this.getView().byId("idComboLiq").setVisible(true);

                    if (listaAnticipoCCH.length !== 0) {

                        var select = this.getView().byId("idComboLiq");
                        select.getBinding("items").refresh(true);
                        var firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);

                        var objeto = firstItem.getBindingContext("myParam").getObject();
                        this.getView().byId("idImporte").setValue(objeto.IMP);
                        this.getView().byId("idImporteMoneda").setSelectedKey(objeto.MON);
                    } else {
                        this.getView().byId("idImporte").setValue("");
                        this.getView().byId("idImporteMoneda").setSelectedKey("PEN");
                        sap.m.MessageToast.show("No existen liquidaciones válidas.");
                    }

                } else {

                    this.getView().byId("idImporte").setEditable(true);
                    this.getView().byId("idImporteMoneda").setEditable(true);
                    this.getView().byId("idTit03").setVisible(false);
                    this.getView().byId("idComboLiq").setVisible(false);

                }
            } else {
                sap.m.MessageToast.show("Se requiere seleccionar un tipo de anticipo válido.");
            }
        },
        pressVolver: function () {
            this.getRouter().navTo("Vista_Bandeja_Solicitud");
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