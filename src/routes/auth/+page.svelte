<script lang="ts">
	import { signIn, signOut } from '@auth/sveltekit/client';
	import type { PageData } from './$types';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	onMount(() => {
		if (data.session) {
			goto('/verifications');
		} else {
			signIn('auth0');
		}
	});
</script>
