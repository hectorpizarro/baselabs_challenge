export const initCounter = () => {
	// Define the Counter Model
	const CounterModel = Backbone.Model.extend({
		// Default attributes
		defaults: {
			count: 0,
		},

		// Custom methods
		increment: function () {
			const currentCount = this.get("count");
			this.set("count", currentCount + 1);
		},

		decrement: function () {
			const currentCount = this.get("count");
			this.set("count", currentCount - 1);
		},

		reset: function () {
			this.set("count", 0);
		},
	});

	// Define the Counter View
	const CounterView = Backbone.View.extend({
		// Element to bind the view to
		el: "#counter-app",

		// Initialize the view
		initialize: function (model) {
			this.model = model;
			// Listen to model changes
			this.model.on("change", this.render, this);
			// Render initial state
			this.render();
		},

		// Event handlers
		events: {
			"click #increment-btn": "handleIncrement",
			"click #decrement-btn": "handleDecrement",
			"click #reset-btn": "handleReset",
		},

		// Handle increment button click
		handleIncrement: function () {
			this.model.increment();
		},

		// Handle decrement button click
		handleDecrement: function () {
			this.model.decrement();
		},

		// Handle reset button click
		handleReset: function () {
			this.model.reset();
		},

		// Render method
		render: function () {
			const count = this.model.get("count");
			$("#count-display").text(count);
			return this;
		},
	});

	// Create the model
	const counterModel = new CounterModel();

	// Create the view
	new CounterView(counterModel);
};

// const onBackboneReady = () => {
// 	console.log("Backbone is ready");

// 	// Define the Counter Model
// 	const CounterModel = Backbone.Model.extend({
// 		// Default attributes
// 		defaults: {
// 			count: 0,
// 		},

// 		// Custom methods
// 		increment: function () {
// 			const currentCount = this.get("count");
// 			this.set("count", currentCount + 1);
// 		},

// 		decrement: function () {
// 			const currentCount = this.get("count");
// 			this.set("count", currentCount - 1);
// 		},

// 		reset: function () {
// 			this.set("count", 0);
// 		},
// 	});

// 	// Define the Counter View
// 	const CounterView = Backbone.View.extend({
// 		// Element to bind the view to
// 		el: "#counter-app",

// 		// Initialize the view
// 		initialize: function (model) {
// 			this.model = model;
// 			// Listen to model changes
// 			this.model.on("change", this.render, this);
// 			// Render initial state
// 			this.render();
// 		},

// 		// Event handlers
// 		events: {
// 			"click #increment-btn": "handleIncrement",
// 			"click #decrement-btn": "handleDecrement",
// 			"click #reset-btn": "handleReset",
// 		},

// 		// Handle increment button click
// 		handleIncrement: function () {
// 			this.model.increment();
// 		},

// 		// Handle decrement button click
// 		handleDecrement: function () {
// 			this.model.decrement();
// 		},

// 		// Handle reset button click
// 		handleReset: function () {
// 			this.model.reset();
// 		},

// 		// Render method
// 		render: function () {
// 			const count = this.model.get("count");
// 			$("#count-display").text(count);
// 			return this;
// 		},
// 	});

// 	// Create the model
// 	const counterModel = new CounterModel();

// 	// Create the view
// 	const counterView = new CounterView(counterModel);
// };

// export default onBackboneReady;
