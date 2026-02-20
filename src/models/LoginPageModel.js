import * as Z from "zod";

/**
 * Login page model, handle form actions and stores values and errors
 */
const LoginPageModel = Backbone.Model.extend({
	/**
	 * Model attributes, stores values and error messages
	 */
	defaults: {
		username: "",
		password: "",
		error_username: "",
		error_password: "",
		error_form: "",
	},

	/**
	 * Clears all errors
	 */
	resetForm: function () {
		this.set({
			username: "",
			password: "",
			error_username: "",
			error_password: "",
			error_form: "",
		});
	},

	/**
	 * Validates form, returns true if validation is successful
	 * @param {string} username
	 * @param {string} password
	 * @returns boolean
	 */
	validateForm: function (username, password) {
		const result = LoginSchema.safeParse({ username, password });
		if (result.success) {
			return true;
		}

		const updatedModel = {
			username,
			password,
			error_username: "",
			error_password: "",
			error_form: "",
		};

		result.error.issues.forEach(({ message, path }) => {
			const id = path?.[0];
			switch (id) {
				case "username":
					updatedModel.error_username = message;
					break;
				case "password":
					updatedModel.error_password = message;
					break;
				default:
					updatedModel.error_form = message;
					break;
			}
		});

		// Update model attributes to trigger a new render to show messages
		this.set(updatedModel);

		return false;
	},
});

/**
 * Zod schema, used for form validation
 */
const LoginSchema = Z.object({
	username: Z.string().min(3, "Username must be at least 3 characters"),
	password: Z.string().min(3, "Password must be at least 3 characters"),
});

export { LoginPageModel };
