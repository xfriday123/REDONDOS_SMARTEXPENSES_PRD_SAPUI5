sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("nsrdos.uientregasrend.controller.Vista_Inicio", {

        onInit: function () {
            this.getView().addStyleClass("sapUiSizeCompact");
            //this.getRouter().getRoute("Vista_Inicio").attachMatched(this._onRouteMatched, this);

        },

        onAfterRendering: function () {
            sap.m.URLHelper.redirect("https://entregasrendirprd-beaeaf19a.dispatcher.us1.hana.ondemand.com/index.html", false);
        },

        _onRouteMatched: function () {
            sap.m.URLHelper.redirect("https://entregasrendirprd-beaeaf19a.dispatcher.us1.hana.ondemand.com/index.html", false);
        }
    });
});