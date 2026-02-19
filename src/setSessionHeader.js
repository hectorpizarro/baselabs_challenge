const setSessionHeader = (sessionId) => {
	$.ajaxSetup({
		beforeSend: (xhr) => {
			if (sessionId) {
				xhr.setRequestHeader("Authorization", `Bearer ${sessionId}`);
			}
		},
	});
};

export { setSessionHeader };
