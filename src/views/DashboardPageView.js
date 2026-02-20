import _ from "underscore";
import { BaseView } from "../BaseView.js";
import templateHtml from "../templates/dashboard.html";

const compiled = _.template(templateHtml);

const DashboardPageView = BaseView.extend({
	initialize: function (model) {
		this.model = model;
		this.listenTo(this.model, "change", this.render);
	},

	render: function () {
		const html = compiled({
			fullname: this.model.get("fullname") || "User",
			totalCorns: this.model.get("totalCorns"),
		});

		this.$el.html(html);

		return this;
	},
});

export { DashboardPageView };
