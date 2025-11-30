/*global QUnit*/

sap.ui.define([
	"commentary/controller/Commentary.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Commentary Controller");

	QUnit.test("I should test the Commentary controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
