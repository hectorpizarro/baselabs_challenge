import _ from "underscore";
import { BaseView } from "../BaseView.js";
import templateHtml from "../templates/dashboard.html";

const compiled = _.template(templateHtml);

const DashboardPageView = BaseView.extend({
	initialize: function (model) {
		this.model = model;
		this.listenTo(this.model, "change", this.render);
		this.model.fetch({
			error: () => {
				console.log("ERROR");
			},
		});
	},

	events: {
		"click [data-button='purchaseButton']": "handlePurchase",
	},

	handlePurchase: function () {
		this.model.save(
			{},
			{
				context: this,
				success: function (model, _) {
					console.log("SUCCESS", model);
				},
				error: function (_, xhr) {
					const errorData = xhr.responseJSON;
					this.setGlobalError(errorData.message);
				},
			},
		);
	},

	render: function () {
		const html = compiled({
			fullname: this.model.get("fullname") || "User",
			totalCorns: this.model.get("totalCorns"),
			lastTimestamp: this.model.get("lastTimestamp"),
		});

		this.$el.html(html);

		return this;
	},
});

export { DashboardPageView };
