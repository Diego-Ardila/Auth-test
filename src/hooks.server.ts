import { AUTH_AUTH0_ID, AUTH_AUTH0_ISSUER, AUTH_AUTH0_SECRET } from '$env/static/private';
import { SvelteKitAuth } from '@auth/sveltekit';
import Auth0 from '@auth/sveltekit/providers/auth0';
import { redirect, type Handle } from '@sveltejs/kit';
import { sequence } from '@sveltejs/kit/hooks';

const {
	handle: authHandle,
	signIn,
	signOut
} = SvelteKitAuth({
	providers: [
		Auth0({
			authorization: {
				params: {
					scope: 'openid profile email offline_access',
					audience: 'https://trebol-dev.us.auth0.com/api/v2/'
				}
			}
		})
	],
	session: {
		maxAge: 60 * 60,
		updateAge: 5 * 60
	},
	callbacks: {
		async jwt({ token, account, profile }) {
			if (account) {
				return {
					...token,
					access_token: account.access_token,
					expires_at: account.expires_at,
					id_token: account.id_token,
					id: profile?.sub,
					refresh_token: account.refresh_token
				};
			} else if (token.expires_at && Date.now() < Number(token.expires_at) * 1000) {
				return token;
			} else {
				// Subsequent logins, but the `access_token` has expired, try to refresh it
				if (!token.refresh_token) throw new TypeError('Missing refresh_token');

				try {
					const response = await fetch(`${AUTH_AUTH0_ISSUER}/oauth/token`, {
						method: 'POST',
						headers: { 'content-type': 'application/x-www-form-urlencoded' },
						body: new URLSearchParams({
							client_id: AUTH_AUTH0_ID!,
							client_secret: AUTH_AUTH0_SECRET!,
							grant_type: 'refresh_token',
							refresh_token: token.refresh_token as string
						})
					});

					const tokensOrError = await response.json();

					if (!response.ok) throw tokensOrError;
					console.log('tokensOrError', tokensOrError);
					const newTokens = tokensOrError as {
						access_token: string;
						expires_in: number;
						refresh_token?: string;
						id_token?: string;
					};

					return {
						...token,
						access_token: newTokens.access_token,
						expires_at: Math.floor(Date.now() / 1000 + newTokens.expires_in),
						// Some providers only issue refresh tokens once, so preserve if we did not get a new one
						refresh_token: newTokens.refresh_token ? newTokens.refresh_token : token.refresh_token,
						id_token: newTokens.id_token ? newTokens.id_token : token.id_token
					};
				} catch (error) {
					console.error('Error refreshing access_token', error);
					// If we fail to refresh the token, return an error so we can handle it on the page
					token.error = 'Refresh_tokenError';
					return token;
				}
			}
		},
		async session({ session, token }) {
			return {
				...session,
				tokenInfo: {
					access_token: token.access_token as string,
					id_token: token.id_token as string,
					refresh_token: token.refresh_token as string,
					id: token.id as string
				}
			};
		}
	}
});

export { signIn, signOut };

// Hook de protección
const authorizationHandle: Handle = async ({ event, resolve }) => {
	const publicPaths = ['/auth'];

	if (publicPaths.some((path) => event.url.pathname === path)) {
		return resolve(event);
	}

	const session = await event.locals.auth();
	console.log('session', session);
	if (!session) {
		throw redirect(303, '/auth');
	}

	return resolve(event);
};

export const handle = sequence(authHandle, authorizationHandle);
