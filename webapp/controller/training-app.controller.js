sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"

], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("com.training.app.trainingapp.controller.training-app", {
        onInit() {            
            const oModel = new JSONModel({
                items: []
            });

            this.getView().setModel(oModel);
        },
        onAdd: function () {

            console.log("Button pressed ✅");

            const oInput = this.byId("inputName");
            const sValue = oInput.getValue();

            if (!sValue) return;

            const oModel = this.getView().getModel();
            const aItems = oModel.getProperty("/items");

            console.log("Items before:", aItems);


            aItems.push({ name: sValue });
            console.log("Items after:", aItems);


            oModel.setProperty("/items", aItems);
            oInput.setValue("");
        },
        
        onDelete: function (oEvent) {           

            const oContext = oEvent.getSource().getBindingContext();
            const oModel = this.getView().getModel();

            const aItems = oModel.getProperty("/items");

            const oItemToDelete = oContext.getObject();

            const iIndex = aItems.indexOf(oItemToDelete);

            aItems.splice(iIndex, 1);

            oModel.setProperty("/items", aItems);

        },
        
        onEdit: function (oEvent) {
            const oContext = oEvent.getSource().getBindingContext();
            const oObject = oContext.getObject();

            const sNewValue = prompt("Edit name:", oObject.name);

            if (sNewValue !== null) {
                oObject.name = sNewValue;

                this.getView().getModel().refresh();
            }
        },

        onFetch: async function (oEvent) {
            sap.ui.core.BusyIndicator.show(0);
            const url = "./facts/random";
            try {
            const response = await fetch(url);
            const data = await response.json();
                sap.ui.core.BusyIndicator.hide();
                alert(data.text);
            } catch (error) {
                console.error("Error:", error);
            }

        }

    });
});