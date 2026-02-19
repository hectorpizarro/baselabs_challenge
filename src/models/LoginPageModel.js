import * as Z from "zod";

const LoginPageModel = Backbone.Model.extend({
	//Fields error messages
	defaults: {
		username: "",
		password: "",
		form: "",
	},
	resetForm: function () {
		this.set({
			username: "",
			password: "",
			form: "",
		});
	},
	submitForm: function (username, password) {
		const result = LoginSchema.safeParse({ username, password });
		if (result.success) {
			console.log("Safe parsed data:", result.data);
			return { sessionId: "MOCKSESSIONID" };
		}

		let errorUsername = "";
		let errorPassword = "";
		let errorForm = "";
		result.error.issues.forEach(({ message, path }) => {
			const id = path?.[0];
			switch (id) {
				case "username":
					errorUsername = message;
					break;
				case "password":
					errorPassword = message;
					break;
				default:
					errorForm = message;
					break;
			}
		});
		this.set({
			username: errorUsername,
			password: errorPassword,
			form: errorForm,
		});

		return null;
	},
});

const LoginSchema = Z.object({
	username: Z.string().min(3, "Username must be at least 3 characters"),
	password: Z.string().min(3, "Password must be at least 3 characters"),
});

export { LoginPageModel };
