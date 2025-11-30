/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["commentary/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
