import * as Z from "zod";

const LoginPageModel = Backbone.Model.extend({
	defaults: {
		errorUsername: "",
		errorPassword: "",
		sessionId: "",
	},
	resetForm: function () {
		this.set({
			errorUsername: "",
			errorPassword: "",
			sessionId: "",
		});
	},
	submitForm: (username, password) => {
		const result = LoginSchema.safeParse({ username, password });
		if (result.success) {
			console.log("Safe parsed data:", result.data);
		} else {
			console.error("Validation error:", result.error);
		}
	},
});

const LoginSchema = Z.object({
	username: Z.string().min(3, "Username must be at least 3 characters"),
	password: Z.string().min(3, "Password must be at least 3 characters"),
});

export { LoginPageModel };
