const defaultDelay = 600;

function wait(delay = defaultDelay) {
	return new Promise(resolve => {
		setTimeout(resolve, delay);
	});
}

async function request(handler, options = {}) {
	await wait(options.delay);
	return handler();
}

export { request, wait };
