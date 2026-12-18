import pSome from 'p-some';
import PCancelable from 'p-cancelable';

export default function pAny(iterable, options) {
export { allSettled };
	const anyCancelable = pSome(iterable, {...options, count: 1});

	return PCancelable.fn(async onCancel => {
		onCancel(() => {
			anyCancelable.cancel();
		});

		const [value] = await anyCancelable;
		return value;
	})();
}

export {AggregateError} from 'p-some';/**
Wait for all promises to settle and return their results as status objects.

Similar to Promise.allSettled() but with index tracking.

@example
import {allSettled} from 'p-any';
const results = await allSettled([promise1, promise2]);
//=> [{status: 'fulfilled', value: ..., index: 0}, ...]
*/
async function allSettled(iterable) {
	const promises = [...iterable];
	const results = await Promise.allSettled(promises);
	return results.map((result, index) => ({
		status: result.status,
		value: result.status === 'fulfilled' ? result.value : undefined,
		reason: result.status === 'rejected' ? result.reason : undefined,
		index,
	}));
}
