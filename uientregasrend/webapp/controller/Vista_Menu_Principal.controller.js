sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("nsrdos.uientregasrend.controller.Vista_Menu_Principal", {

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

        pressPrintPrueba: function () {
            var o = $.sap.getModulePath("nsrdos.uientregasrend_qas", "/css/");
            var d = o + "style2.css";
            var c = '<html>';
            c += "<head>";
            c += '<link rel="stylesheet" href="' + d + '" type="text/css" />';
            c += "</head>";
            c += "<body>";
            c += '<p style="text-align: center;"><strong>REPORTE REEMBOLSO N&deg;</strong></p>';
            c += '<table style="width: 99.8081%;  border-collapse: collapse;">';
            c += '<tbody>';
            c += '<tr>';
            c += '<td style="width: 7.69231%;border: 1px solid black;border: 1px solid black;" bgcolor="#ccd3da">';
            c += '<p><strong>Solicitante:</strong></p>';
            c += '</td>';
            c += '<td style="width: 7.69231%;border: 1px solid black;">';
            c += '<p>&nbsp;</p>';
            c += '</td>';
            c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
            c += '<p><strong>Área:</strong></p>';
            c += '</td>';
            c += '<td style="width: 7.69231%;border: 1px solid black;">';
            c += '<p>&nbsp;</p>';
            c += '</td>';
            c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
            c += '<p><strong>N° Solicitud:</strong></p>';
            c += '</td>';
            c += '<td style="width: 7.69231%;border: 1px solid black;">';
            c += '<p>&nbsp;</p>';
            c += '</td>';
            c += '<td style="width: 7.78846%;border: 1px solid black;" bgcolor="#ccd3da">';
            c += '<p><strong>N° Anticipo:</strong></p>';
            c += '</td>';
            c += '<td style="width: 7.78846%;border: 1px solid black;">';
            c += '<p>&nbsp;</p>';
            c += '</td>';
            c += '<td style="width: 7.78846%;border: 1px solid black;" bgcolor="#ccd3da">';
            c += '<p><strong>N° Liquidación:</strong></p>';
            c += '</td>';
            c += '<td style="width: 7.78846%;border: 1px solid black;">';
            c += '<p>&nbsp;</p>';
            c += '</td>';
            c += '<td style="width: 7.78846%;border: 1px solid black;" bgcolor="#ccd3da">';
            c += '<p><strong>Estado</strong></p>';
            c += '</td>';
            c += '<td style="width: 7.78846%;border: 1px solid black;">';
            c += '<p>&nbsp;</p>';
            c += '</td>';
            c += '</tr>';
            c += '<tr>';
            c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
            c += '<p><strong>Comentario:</strong></p>';
            c += '</td>';
            c += '<td style="width: 23.0769%;border: 1px solid black;" colspan="3">';
            c += '<p>&nbsp;</p>';
            c += '</td>';
            c += '<td style="width: 7.69231%;border: 1px solid black;" bgcolor="#ccd3da">';
            c += '<p><strong>Fecha Solicitud:</strong></p>';
            c += '</td>';
            c += '<td style="width: 7.69231%;border: 1px solid black;">';
            c += '<p>&nbsp;</p>';
            c += '</td>';
            c += '<td style="width: 7.78846%;border: 1px solid black;" bgcolor="#ccd3da">';
            c += '<p><strong>Fecha Anticipo:</strong></p>';
            c += '</td>';
            c += '<td style="width: 7.78846%;border: 1px solid black;">';
            c += '<p>&nbsp;</p>';
            c += '</td>';
            c += '<td style="width: 7.78846%;border: 1px solid black;" bgcolor="#ccd3da">';
            c += '<p><strong>Fecha Liquidación:</strong></p>';
            c += '</td>';
            c += '<td style="width: 23.3654%;border: 1px solid black;" colspan="3">';
            c += '<p>&nbsp;</p>';
            c += '</td>';
            c += '</tr>';
            c += '</tbody>';
            c += '</table>';
            c += '<p>&nbsp;</p>';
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
            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Impuesto</td>';
            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Importe</td>';
            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Devoluci&oacute;n</td>';
            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Moneda</td>';
            c += '<td style="width: 7.14%; border: 1px solid black;">&nbsp;Cuenta de gasto</td>';
            c += '</tr>';
            c += '</tbody>';
            c += '</table>';
            c += "</body>";
            c += "</html>";
            var u = window.open("", "", "width=100%,height=100%");
            u.document.open();
            u.document.write(c);
            u.document.close();
            u.focus();
            u.print();
            // u.close();
        },
        onInit: function () {
            this.getView().addStyleClass("sapUiSizeCompact");
            //this.getRouter().getRoute("Vista_Menu_Principal").attachMatched(this._onRouteMatched, this);

        },

        onAfterRendering: function () {

            var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);
            this.getView().setBusy(true);
            console.log("OK1");

			/*var oModel = this.getView().getModel("myParam");
			var realizarAfter = oModel.getProperty("/realizarAfter");
			if (realizarAfter) {
				var today = new Date();
				var dd = today.getDate();
				var MM = today.getMonth() + 1;
				var yyyy = today.getFullYear();

				this.byId("idFecha1").setFooter(yyyy + "/" + MM + "/" + dd);
				this.byId("idFecha2").setFooter(yyyy + "/" + MM + "/" + dd);
				this.obtenerUsuario();
				this.obtenerCentroCosto();
				oModel.setProperty("/realizarAfter", false);
			} else {
				this.obtenerUsuario2();
			}*/

            $.ajax({
                type: "GET",
                // async: false,
                url: "cpbl/browse/obtUser",
                headers: {
                    ContentType: 'application/json',
                    Accept: 'application/json',
                    cache: false,
                    'X-CSRF-Token': 'Fetch'
                },
                success: function (data, textStatus, request) {
                    var oView = this.getView();
                    var oModel = oView.getModel("myParam");
                    oView.setModel(oModel);

                    console.log(data.value);
                    oModel.setProperty("/listTblOdataUsuarioPrincipal", data.value);

                    console.log(oModel.getProperty("/listTblOdataUsuarioPrincipal"));
                    var oListTblOdataUsuarioPrincipal = oModel.getProperty("/listTblOdataUsuarioPrincipal/0/Resp/id");
                    console.log(oListTblOdataUsuarioPrincipal);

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

                    if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                        oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                        oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                        this.metObtenerUsuarioPrincipal();
                        oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                    }

                    //var realizarAdmin = oModel.getProperty("/redireccion");
                    //var realizarAdmin = oModel.getProperty("/realizarAdmin");
                    var realizarAdmin2 = oModel.getProperty("/realizarAdmin2");
                    //if (realizarAdmin) {
                    this.obtenerUsuario2();
                    this.obtenerCentroCosto();
                    if (realizarAdmin2) {
                        oModel.setProperty("/realizarAdmin2", false);
                    } else {
                        oModel.setProperty("/realizarAdmin", false);
                    }
                    //}
                    // this.onObtenerAnticipo();

                    var realizarAfter = oModel.getProperty("/realizarAfter");
                    if (realizarAfter) {
                        var today = new Date();
                        var dd = today.getDate();
                        var MM = today.getMonth() + 1;
                        var yyyy = today.getFullYear();

                        this.byId("idFecha1").setFooter(yyyy + "/" + MM + "/" + dd);
                        this.byId("idFecha2").setFooter(yyyy + "/" + MM + "/" + dd);
                        this.obtenerUsuario();
                        this.obtenerCentroCosto();
                        oModel.setProperty("/realizarAfter", false);
                    } else {
                        this.obtenerUsuario2();
                    }
                    this.onObtenerAnticipo();
                    this.habilitarServicioRUC();
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    console.log("Status: " + textStatus);
                    console.log("Error: " + errorThrown);
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },

        /*_onRouteMatched: function () {
            var oModel = this.getView().getModel("myParam");
            var realizarAdmin = oModel.getProperty("/redireccion");
            if (!realizarAdmin) {
                var realizarAdmin = oModel.getProperty("/realizarAdmin");
                var realizarAdmin2 = oModel.getProperty("/realizarAdmin2");
                if (realizarAdmin) {
                    this.obtenerUsuario2();
                    this.obtenerCentroCosto();
                    if (realizarAdmin2) {
                        oModel.setProperty("/realizarAdmin2", false);
                    } else {
                        oModel.setProperty("/realizarAdmin", false);
                    }
                }
                // this.onObtenerAnticipo();

                var realizarAfter = oModel.getProperty("/realizarAfter");
                if (realizarAfter) {
                    var today = new Date();
                    var dd = today.getDate();
                    var MM = today.getMonth() + 1;
                    var yyyy = today.getFullYear();

                    this.byId("idFecha1").setFooter(yyyy + "/" + MM + "/" + dd);
                    this.byId("idFecha2").setFooter(yyyy + "/" + MM + "/" + dd);
                    this.obtenerUsuario();
                    this.obtenerCentroCosto();
                    oModel.setProperty("/realizarAfter", false);
                } else {
                    this.obtenerUsuario2();
                }
            } else {
                //window.location.href = "https://entregasrendirprd-beaeaf19a.dispatcher.us1.hana.ondemand.com/?hc_reset";
            }
            this.onObtenerAnticipo();
            this.habilitarServicioRUC();
        },*/

        habilitarServicioRUC: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_SERVICIO_RUCs('1')", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_SERVICIO_RUC + "?$format=json&$filter=ID eq '" + "1" + "'",
                success: function (response) {
                    console.log(response);
                    this.getView().setBusy(false);
                    var habilitarRuc = response.value[0].HABILITARPRD;
                    console.log(habilitarRuc);
                    oModelMyParam.setProperty("/habilitarRUC", habilitarRuc);
                }.bind(this),
                error: function (oError) {
                    this.getView().setBusy(false);
                    oModelMyParam.setProperty("/habilitarRUC", "");
                }.bind(this)
            });
        },
        LogOffPress: function () {
            //sap.m.URLHelper.redirect("logout.html", false);
            //this.getRouter().navTo("Vista_Login");
            window.location.replace('./logout');
        },
        obtenerUsuariosRENDUNI2: function(e) {

            var t = "/odataent/odata2.svc/";

            var s = this.getView().getModel("myParam");

            var a = new sap.ui.model.odata.v2.ODataModel(t,true);

            $.ajax({

                type: "GET",

                url: this.varTableURL + "/" + this.varTableT_USUARIORENDUNI + "?$format=json&$filter=USR_LOGIN eq '" + e + "'",

                success: function(e) {

                    console.log(e.value);

                    var t = e.value;

                    s.setProperty("/listTablaUseruniP", t);

                    var a = this.getView().byId("idUserRendidor");

                    a.getBinding("items").refresh(true);

                    a.setSelectedKey(t[0].USR_SAP);

                    s.setProperty("/usuarioSelect", t[0].USR_SAP)

                }

                .bind(this),

                error: function(e) {

                    s.setProperty("/listTablaUseruniP", []);

                    s.setProperty("/usuarioSelect", [])

                }

                .bind(this)

            })

        },
        obtenerUsuario: function () {
            var oModel = this.getView().getModel("myParam");
            var userModel = new sap.ui.model.json.JSONModel("/services/userapi/currentUser");
            this.getView().setModel(userModel, "userapi");
            userModel.attachRequestCompleted(function () {
                //var nombre = this.getView().getModel("userapi").getProperty("/name");
                var nombre = oModel.getProperty("/usuarioLogin");
                var filters = [];
                var filter = new sap.ui.model.Filter("USR_LOGIN", sap.ui.model.FilterOperator.EQ, nombre);
                filters.push(filter);
                var url = "/odataent/odata2.svc/";
                var oModelOdata = new sap.ui.model.odata.v2.ODataModel(url, true);
                /*oModelOdata.read("/T_USUARIO_PRDs", {
                    filters: filters,*/
                $.ajax({
                    type: "GET",
                    url: this.varTableURL + "/" + this.varTableT_USUARIO + "?$format=json&$filter=USR_LOGIN eq '" + nombre + "'",
                    success: function (response) {
                        console.log(response);
                        console.log(response.value);
                        var tamano = response.value.length;
                        if (tamano !== 0) {
                            var i = response.value[0].USR_LOGIN;
                            var des = response.value[0].USR_SAP;
                            this.obtenerUsuariosRENDUNI2(i);
                            var AREA = response.value[0].AREA;
                            var BAND_S_CHECK = response.value[0].BAND_S_CHECK;
                            var MONTO_ENT = response.value[0].MONTO_ENT;
                            if (BAND_S_CHECK === "x") {
                                this.getView().byId("idTil01").setVisible(true);
                            } else {
                                this.getView().byId("idTil01").setVisible(false);
                            }
                            var BAND_A_CHECK = response.value[0].BAND_A_CHECK;
                            if (BAND_A_CHECK === "x") {
                                this.getView().byId("idTil02").setVisible(true);
                            } else {
                                this.getView().byId("idTil02").setVisible(false);
                            }
                            var LIB_CHECK = response.value[0].LIB_CHECK;
                            if (LIB_CHECK === "x") {
                                this.getView().byId("idTil03").setVisible(true);
                                this.getView().byId("idTil05").setVisible(true);
                                this.getView().byId("idTil07").setVisible(true);
                            } else {
                                this.getView().byId("idTil03").setVisible(false);
                                this.getView().byId("idTil05").setVisible(false);
                                this.getView().byId("idTil07").setVisible(false);
                            }
                            var BAND_L_CHECK = response.value[0].BAND_L_CHECK;
                            if (BAND_L_CHECK === "x") {
                                this.getView().byId("idTil04").setVisible(true);
                            } else {
                                this.getView().byId("idTil04").setVisible(false);
                            }
                            var ADM_DATOS = response.value[0].ADM_DATOS;
                            if (ADM_DATOS === "x") {
                                this.getView().byId("idTil06").setVisible(true);
                            } else {
                                this.getView().byId("idTil06").setVisible(false);
                            }
                            
                            oModel.setProperty("/loginSelect", nombre);
                            oModel.setProperty("/areaSelect", AREA);
                            oModel.setProperty("/limiteSelect", MONTO_ENT);
                            this.onObtenerAnticipo();
                            this.getView().byId("idTilulo").setText(nombre)
                        } else {
                            this.getView().byId("idTil01").setVisible(false);
                            this.getView().byId("idTil02").setVisible(false);
                            this.getView().byId("idTil03").setVisible(false);
                            this.getView().byId("idTil04").setVisible(false);
                            this.getView().byId("idTil05").setVisible(false);
                            this.getView().byId("idTil07").setVisible(false);
                            this.getView().byId("idTil06").setVisible(false);
                            oModel.setProperty("/usuarioSelect", "");
                            oModel.setProperty("/loginSelect", nombre);
                            oModel.setProperty("/areaSelect", "");
                            oModel.setProperty("/limiteSelect", "");
                            this.getView().byId("idTilulo").setText("Sin asignar - " + nombre);
                            //this.onObtenerAnticipo();
                            var dialog = new sap.m.Dialog({
                                title: "Error usuario",
                                type: "Message",
                                state: "Error",
                                content: new sap.m.Label({
                                    wrapping: true,
                                    text: "El usuario " + nombre + " no ha sido asignado a la base de datos."

                                }),
                                beginButton: new sap.m.Button({
                                    text: "Aceptar",
                                    type: "Emphasized",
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
                        this.getView().setBusy(false);
                    }.bind(this),
                    error: function (oError) {
                        this.getView().byId("idTil01").setVisible(false);
                        this.getView().byId("idTil02").setVisible(false);
                        this.getView().byId("idTil03").setVisible(false);
                        this.getView().byId("idTil04").setVisible(false);
                        this.getView().byId("idTil05").setVisible(false);
                        this.getView().byId("idTil07").setVisible(false);
                        this.getView().byId("idTil06").setVisible(false);
                        oModel.setProperty("/usuarioSelect", "");
                        oModel.setProperty("/loginSelect", nombre);
                        oModel.setProperty("/areaSelect", "");
                        oModel.setProperty("/limiteSelect", "");
                        // this.onObtenerAnticipo();
                        this.getView().byId("idTilulo").setText("Sin asignar - " + nombre);
                        this.obtenerErrorOdata(oError, "Erro oData T_USUARIO_PRDs",
                            "No se pudo obtener el usuario de la tabla T_USUARIO_PRDs.");
                        this.getView().setBusy(false);
                    }.bind(this)
                });
            }.bind(this));
        },

        metObtenerPermisoUsuarioRen: function (oUsuRen) {

            var oModel = this.getView().getModel("myParam");
            oModel.setProperty("/oGlobalUsuRen", oUsuRen);

            $.ajax({
                url: "/rfcprov/sap/bc/zws_btp_tools/EntregaRend/VP/" + oUsuRen + "?sap-client=230",
                type: "GET",
                beforeSend: function (xhr) {
                    xhr.setRequestHeader("X-CSRF-Token", "Fetch");
                },
                complete: function (xhr) {},
                success: function (response2) {
                    var resultado = response2.ITAB;
                    console.log(resultado);
                    console.log(resultado[0].HABILITADO);

                    oModel.setProperty("/oGlobalPermisoUsuRen", resultado[0].HABILITADO);
                    console.log(oModel.getProperty("/oGlobalPermisoUsuRen"));

                }.bind(this),
                error: function (response) {
                    console.log(response);
                    oModel.setProperty("/bandejaLiquidacion", []);
                    this.getView().byId("idTablaSolicitud").getBinding("items").refresh(true);
                    this.getView().byId("idTablaSolicitud").removeSelections(true);
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        onSelectUseruniP: function(e) {

            var t = [];

            var s = [];

            var a = true;

            var i = e.getSource().getSelectedItem().getKey();

            var r = this.getView().byId("idUserRendidor").getValue();

            var o = this.getView().getModel("myParam");

            o.setProperty("/usuarioSelect", i);

            this.metObtenerPermisoUsuarioRen(i)

        },

        obtenerUsuariosRENDUNI3: function(e) {

            var t = "/odataent/odata2.svc/";

            var s = this.getView().getModel("myParam");

            var a = new sap.ui.model.odata.v2.ODataModel(t,true);

            $.ajax({

                type: "GET",

                url: this.varTableURL + "/" + this.varTableT_USUARIORENDUNI + "?$format=json&$filter=USR_LOGIN eq '" + e + "'",

                success: function(e) {

                    console.log(e.value);

                    var t = e.value;

                    s.setProperty("/listTablaUseruniP", t);

                    s.setProperty("/usuarioSelect", t[0]);

                    this.metObtenerPermisoUsuarioRen(t[0].USR_SAP)

                }

                .bind(this),

                error: function(e) {

                    s.setProperty("/listTablaUseruniP", []);

                    s.setProperty("/usuarioSelect", [])

                }

                .bind(this)

            })

        },
        obtenerUsuario2: function () {
            var oModel = this.getView().getModel("myParam");
            //var nombre = oModel.getProperty("/loginSelect");
            var nombre = oModel.getProperty("/usuarioLogin");
            var filters = [];
            var filter = new sap.ui.model.Filter("USR_LOGIN", sap.ui.model.FilterOperator.EQ, nombre);
            filters.push(filter);
            var url = "/odataent/odata2.svc/";
            var oModelOdata = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModelOdata.read("/T_USUARIO_PRDs", {
                filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_USUARIO + "?$format=json&$filter=USR_LOGIN eq '" + nombre + "'",
                success: function (response) {
                    console.log(response);
                    console.log(response.value);
                    var tamano = response.value.length;
                    if (tamano !== 0) {
                        try {
                            var des = response.value[0].USR_SAP;
                            var r = response.value[0].USR_LOGIN;
                            console.log(des); // valor principal
                            this.obtenerUsuariosRENDUNI3(r);
                            var AREA = response.value[0].AREA;
                            var MONTO_ENT = response.value[0].MONTO_ENT;
                            var BAND_S_CHECK = response.value[0].BAND_S_CHECK;
                            if (BAND_S_CHECK === "x") {
                                this.getView().byId("idTil01").setVisible(true);
                            } else {
                                this.getView().byId("idTil01").setVisible(false);
                            }
                            var BAND_A_CHECK = response.value[0].BAND_A_CHECK;
                            if (BAND_A_CHECK === "x") {
                                this.getView().byId("idTil02").setVisible(true);
                            } else {
                                this.getView().byId("idTil02").setVisible(false);
                            }
                            var LIB_CHECK = response.value[0].LIB_CHECK;
                            if (LIB_CHECK === "x") {
                                this.getView().byId("idTil03").setVisible(true);
                                this.getView().byId("idTil05").setVisible(true);
                                this.getView().byId("idTil07").setVisible(true);
                            } else {
                                this.getView().byId("idTil03").setVisible(false);
                                this.getView().byId("idTil05").setVisible(false);
                                this.getView().byId("idTil07").setVisible(false);
                            }
                            var BAND_L_CHECK = response.value[0].BAND_L_CHECK;
                            if (BAND_L_CHECK === "x") {
                                this.getView().byId("idTil04").setVisible(true);
                            } else {
                                this.getView().byId("idTil04").setVisible(false);
                            }
                            var ADM_DATOS = response.value[0].ADM_DATOS;
                            if (ADM_DATOS === "x") {
                                this.getView().byId("idTil06").setVisible(true);
                            } else {
                                this.getView().byId("idTil06").setVisible(false);
                            }
                            
                            oModel.setProperty("/areaSelect", AREA);
                            oModel.setProperty("/limiteSelect", MONTO_ENT);
                            this.onObtenerAnticipo();
                            oModel.setProperty("/loginSelect", nombre);
                            this.getView().byId("idTilulo").setText(nombre);
                        } catch (err) {
                        }
                    } else {
                        this.getView().byId("idTil01").setVisible(false);
                        this.getView().byId("idTil02").setVisible(false);
                        this.getView().byId("idTil03").setVisible(false);
                        this.getView().byId("idTil04").setVisible(false);
                        this.getView().byId("idTil05").setVisible(false);
                        this.getView().byId("idTil07").setVisible(false);
                        this.getView().byId("idTil06").setVisible(false);
                        oModel.setProperty("/usuarioSelect", "");
                        oModel.setProperty("/loginSelect", nombre);
                        oModel.setProperty("/areaSelect", "");
                        oModel.setProperty("/limiteSelect", "");
                        this.getView().byId("idTilulo").setText("Sin asignar - " + nombre);
                        // this.onObtenerAnticipo();
                        var dialog = new sap.m.Dialog({
                            title: "Error usuario",
                            type: "Message",
                            state: "Error",
                            content: new sap.m.Label({
                                wrapping: true,
                                text: "El usuario " + nombre + " no ha sido asignado a la base de datos."

                            }),
                            beginButton: new sap.m.Button({
                                text: "Aceptar",
                                type: "Emphasized",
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
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    this.getView().byId("idTil01").setVisible(false);
                    this.getView().byId("idTil02").setVisible(false);
                    this.getView().byId("idTil03").setVisible(false);
                    this.getView().byId("idTil04").setVisible(false);
                    this.getView().byId("idTil05").setVisible(false);
                    this.getView().byId("idTil07").setVisible(false);
                    this.getView().byId("idTil06").setVisible(false);
                    oModel.setProperty("/usuarioSelect", "");
                    oModel.setProperty("/areaSelect", "");
                    oModel.setProperty("/limiteSelect", "");
                    oModel.setProperty("/loginSelect", nombre);
                    this.getView().byId("idTilulo").setText("Sin asignar - " + nombre);
                    this.obtenerErrorOdata(oError, "Erro oData T_USUARIO_PRDs",
                        "No se pudo obtener el usuario de la tabla T_USUARIO_PRDs.");
                    this.onObtenerAnticipo();
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },

        metObtenerUsuarioPrincipal: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");

            var token = {
                "csrfToken": ""
            };

            var oToken = new sap.ui.model.json.JSONModel(token);
            sap.ui.getCore().setModel(oToken, 'oToken');
            var tokenModel = sap.ui.getCore().getModel("oToken").getData();

            console.log("Token2", tokenModel);

            console.log(this.varTableURL);
            console.log(this.varTableT_USUARIO);
            $.ajax({
                type: "GET",
                async: false,
                //url: "cpbl/browse/obtUser",
                url: this.varTableURL + "/" + this.varTableT_USUARIO + "?$format=json",
                headers: {
                    ContentType: 'application/json',
                    Accept: 'application/json',
                    cache: false,
                    'X-CSRF-Token': 'Fetch'
                },
                success: function (data, textStatus, request) {
                    console.log(data);
                    console.log(textStatus);
                    console.log(request);
                    oModel.setProperty("/listTblOdataUsuarioPrincipal", data.value);

                    console.log(oModel.getProperty("/listTblOdataUsuarioPrincipal"));
                    var oListTblOdataUsuarioPrincipal = oModel.getProperty("/listTblOdataUsuarioPrincipal/0/Resp/id");
                    console.log(oListTblOdataUsuarioPrincipal);
                    this.oGlobalCodUsusarioPrincipal = oListTblOdataUsuarioPrincipal;
                    oModel.setProperty("/varUsuarioPrincipalPalicativo", this.oGlobalCodUsusarioPrincipal);   
                    tokenModel["csrfToken"] = request.getResponseHeader('X-CSRF-Token');
                    this.token = tokenModel["csrfToken"];

                    oModel.setProperty("/varUsuarioPrincipalTokken", tokenModel["csrfToken"]);
                    //oModel.setProperty("/usuarioLogin", tokenModel["csrfToken"]);
                    console.log(oModel.getProperty("/varUsuarioPrincipalTokken"));
                    console.log(this.token);
                }.bind(this),
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    console.log("Status: " + textStatus);
                    console.log("Error: " + errorThrown);
                    console.log("LLENA USUARIO GLOBAL");
                }.bind(this)
            });
        },

        
        pressBandejaAnticipo: function () {
            this.getRouter().navTo("Vista_Bandeja_Anticipo");
        },
        pressBandejaSolicitud: function () {
            this.getRouter().navTo("Vista_Bandeja_Solicitud");
        },
        pressBandejaLiquidacion: function () {
            this.getRouter().navTo("Vista_Bandeja_Liquidacion");
            //		this.getRouter().navTo("Vista_Detalle_Liquidacion");
        },
        pressLiberadorAnticipo: function () {
            this.getRouter().navTo("Vista_Liberador_Anticipo");
        },
        pressLiberadorLiquidacion: function () {
            this.getRouter().navTo("Vista_Liberador_Liquidacion");
        },
        pressAdministrador: function () {
            var oModel = this.getView().getModel("myParam");
            oModel.setProperty("/realizarAdmin", true);
            oModel.setProperty("/realizarAdmin2", true);
            this.getRouter().navTo("Vista_Administrador");
        },
        pressHistorial: function () {
            this.getRouter().navTo("Vista_Historial_Aprobado");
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
        obtenerCentroCosto: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModel.read("/T_CENTRO_COSTO_PRDs", {*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_CENTRO_COSTO + "?$format=json",
                success: function (response) {
                    console.log(response);
                    console.log(response.value);
                    var tamano = response.value.length;
                    var centroCosto = response.value;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamano; i++) {
                        llave = {};
                        llave.descripcion = centroCosto[i].DES_CENTRO;
                        llave.id = centroCosto[i].ID_CENTRO;
                        vector.push(llave);
                    }
                    oModelMyParam.setSizeLimit(vector.length); 
                    oModelMyParam.setProperty("/centroCostoSolicitud", vector);
                    this.obtenerArea();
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
                    console.log(response);
                    console.log(response.value);
                    var tamano = response.value.length;
                    var centroCosto = response.value;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamano; i++) {
                        llave = {};
                        llave.descripcion = centroCosto[i].DES_AREA;
                        llave.id = centroCosto[i].ID_AREA;
                        vector.push(llave);
                    }
                    oModelMyParam.setProperty("/areaSolicitud", vector);
                    this.obtenerCajaChica();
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
                    console.log(response);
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
                    this.obtenerComprobante();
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
                    console.log(response);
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
                    this.obtenerConceptoPago();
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
                    console.log(response);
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
                    this.obtenerUsuarios();
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/conceptoPago", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_COMPROBANTE_PRDs",
                        "No se pudo obtener los conceptos de pago de la tabla T_COMPROBANTE_PRDs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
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
                    console.log(response);
                    console.log(response.value);
                    var tamano = response.value.length;
                    var centroCosto = response.value;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamano; i++) {
                        llave = {};
                        llave.NOMBRE = centroCosto[i].NOMBRE;
                        llave.USR_LOGIN = centroCosto[i].USR_LOGIN;
                        llave.USR_SAP = centroCosto[i].USR_SAP;
                        vector.push(llave);
                    }
                    oModelMyParam.setProperty("/usuariosTotales", vector);
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModelMyParam.setProperty("/usuariosTotales", []);
                    this.obtenerErrorOdata(oError, "Erro oData T_USUARIO_PRDs",
                        "No se pudo obtener los usuarios de la tabla T_USUARIO_PRDs.");
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },
        onObtenerAnticipo: function () {
            this.getView().setBusy(true);
            var url = "/odataent/odata2.svc/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oModelMyParam = this.getView().getModel("myParam");
            var WERKS = oModelMyParam.getProperty("/areaSelect");
            var filters = [];
            var filter;
            filter = new sap.ui.model.Filter("EST_SAR", sap.ui.model.FilterOperator.EQ, "C");
            filters.push(filter);
            filter = new sap.ui.model.Filter("WERKS", sap.ui.model.FilterOperator.EQ, WERKS);
            filters.push(filter);
            /*oModel.read("/T_RG_SAR_PRDs", {
                filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_SAR + "?$format=json&$filter=EST_SAR eq '" + "C" + "' and WERKS eq '" + WERKS + "'",
                success: function (response) {
                    console.log(response);
                    console.log(response.value);
                    this.getView().byId("idNumericContent01").setValue(response.value.length + "");
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    this.getView().byId("idNumericContent01").setValue("0");
                    this.getView().setBusy(false);
                }.bind(this)
            });

            this.getView().setBusy(true);
            filters = [];
            filter = new sap.ui.model.Filter("EST_LIQ", sap.ui.model.FilterOperator.EQ, "V");
            filters.push(filter);
            filter = new sap.ui.model.Filter("WERKS", sap.ui.model.FilterOperator.EQ, WERKS);
            filters.push(filter);
            /*oModel.read("/T_RG_LIQ_CAB_PRDs", {
                filters: filters,*/
            $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_RG_LIQ_CAB + "?$format=json&$filter=EST_LIQ eq '" + "V" + "' and WERKS eq '" + WERKS + "'",
                success: function (response) {
                    console.log(response);
                    console.log(response.value);
                    this.getView().byId("idNumericContent02").setValue(response.value.length + "");
                    this.getView().setBusy(false);
                }.bind(this),
                error: function (oError) {
                    this.getView().byId("idNumericContent02").setValue("0");
                    this.getView().setBusy(false);
                }.bind(this)
            });

        }
    });
});