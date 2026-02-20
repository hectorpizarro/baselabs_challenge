import _ from "underscore";
import { headerEvent } from "../events/headerEvent.js";
import templateHtml from "../templates/dashboard.html";
import { BaseView } from "./BaseView.js";

const compiled = _.template(templateHtml);

const DashboardPageView = BaseView.extend({
	initialize: function (model) {
		this.model = model;
		this.listenTo(this.model, "change", this.render);
		this.model.fetch({
			error: () => {
				headerEvent.trigger("error", {
					message: "Error loading data, please reload",
				});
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
					headerEvent.trigger("error", { message: errorData.message });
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
