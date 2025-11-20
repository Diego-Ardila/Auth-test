<script lang="ts">
	import { signIn, signOut } from '@auth/sveltekit/client';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	function onSignOut() {
		signOut({ redirectTo: '/auth/federated-signout' });
	}
</script>

<div>
	<img src="/src/lib/assets/favicon.svg" alt="Company Logo" />
	{#if data.session}
		<p>Logged in</p>
		<p>{data.session.user?.name}</p>
		<p>{data.session.user?.email}</p>
		<img src={data.session.user?.image} alt="User Avatar" referrerpolicy="no-referrer" />
		<button onclick={() => onSignOut()} aria-label="Sign out">Sign out</button>
	{:else}
		<button onclick={() => signIn('auth0')} aria-label="Sign in with Auth0">Sign in</button>
	{/if}
</div>
