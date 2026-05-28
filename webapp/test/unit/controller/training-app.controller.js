/*global QUnit*/

sap.ui.define([
	"com/training/app/trainingapp/controller/training-app.controller"
], function (Controller) {
	"use strict";

	QUnit.module("training-app Controller");

	QUnit.test("I should test the training-app controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
