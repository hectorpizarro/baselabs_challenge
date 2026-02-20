import { headerEvent } from "./events/headerEvent.js";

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
