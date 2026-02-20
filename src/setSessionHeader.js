import { headerEvent } from "./events/headerEvent.js";

/**
 * Sets session id in a Authentication header in JQeury Ajax setup.
 * @param {string} sessionId - session id
 */
const setSessionHeader = (sessionId) => {
	$.ajaxSetup({
		beforeSend: (xhr) => {
			if (sessionId) {
				xhr.setRequestHeader("Authorization", `Bearer ${sessionId}`);
			}
		},
	});

	headerEvent.trigger("login");
};

export { setSessionHeader };
