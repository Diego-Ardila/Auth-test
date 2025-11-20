import type { PageServerLoad } from './$types';
import type { Session } from '@auth/core/types';

export type Verification = {
	status: string;
	businessName: string;
	taxId: string;
	accountId: string;
	commentsLegalreview: string[] | null;
	createdAt: string;
	id: string;
	tag: string;
	flowId: string;
	onboardingUrl: string;
	documentsStatus: 'pending_upload' | 'partial_upload' | 'full_upload' | 'pending_external';
	createdByTag?: string;
	onboardingTermsAndConditions: Record<string, any>;
	labels?: {
		id: number;
		createdAt: Date;
		updatedAt: Date;
		deletedAt?: Date | null;
		accountId: string;
		entity: string;
		label: string;
		displayName: string;
		properties?: Record<string, string> | null;
	}[];
	options: {
		search_related_companies_siger: boolean;
	};
};

type GetVerificationResponse = {
	rows: Verification[];
	next_token: string;
};

type LocalSession = Session & {
	tokenInfo: {
		id_token: string;
	};
};

export const load: PageServerLoad = async ({ fetch, locals }) => {
	const session = (await locals.auth()) as LocalSession;
	console.log('session', session);

	const verificationsRequest = await fetch(
		'https://api.sandbox.gotrebol.com/frontend/verifications?isPaginated=true',
		{
			headers: {
				Authorization: `${session?.tokenInfo?.id_token}`,
				'Content-Type': 'application/json'
			}
		}
	);

	const verifications = (await verificationsRequest.json()) as GetVerificationResponse;

	return {
		verifications: verifications.rows
	};
};
