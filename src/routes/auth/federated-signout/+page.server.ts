import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { AUTH_AUTH0_ID, AUTH_AUTH0_ISSUER } from '$env/static/private';

export const load: PageServerLoad = async ({ request }) => {
	const url = new URL(request.url);
	const returnTo = encodeURIComponent(`${url.origin}`);
	const federatedLogoutUrl = `${AUTH_AUTH0_ISSUER}/v2/logout?client_id=${AUTH_AUTH0_ID}&returnTo=${returnTo}`;
	redirect(303, federatedLogoutUrl);
};
