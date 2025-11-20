<script lang="ts">
	import type { PageData } from './$types';

	export let data: PageData;

	// Formateador simple para fechas
	const formatDate = (dateString: string) => {
		if (!dateString) return '-';
		return new Date(dateString).toLocaleDateString('es-ES', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	};
</script>

<div class="container">
	<h1>Verificaciones</h1>

	<div class="table-wrapper">
		<table>
			<thead>
				<tr>
					<th>Empresa</th>
					<th>Razón Social / Tax ID</th>
					<th>Estado</th>
					<th>Docs</th>
					<th>Fecha Creación</th>
					<th>ID Referencia</th>
				</tr>
			</thead>
			<tbody>
				{#if data.verifications && data.verifications.length > 0}
					{#each data.verifications as item}
						<tr>
							<td>
								<strong>{item.businessName || 'Sin nombre'}</strong>
								{#if item.tag}
									<br />
									<span class="badge tag">{item.tag}</span>
								{/if}
							</td>
							<td>{item.taxId || '-'}</td>
							<td>
								<span class="badge status-{item.status?.toLowerCase()}">
									{item.status}
								</span>
							</td>
							<td>
								<span class="badge docs-{item.documentsStatus}">
									{item.documentsStatus?.replace('_', ' ')}
								</span>
							</td>
							<td>{formatDate(item.createdAt)}</td>
							<td class="mono">{item.id}</td>
						</tr>
					{/each}
				{:else}
					<tr>
						<td colspan="6" class="empty-state"> No se encontraron verificaciones. </td>
					</tr>
				{/if}
			</tbody>
		</table>
	</div>
</div>

<style>
	.container {
		padding: 2rem;
		max-width: 1200px;
		margin: 0 auto;
	}

	h1 {
		margin-bottom: 1.5rem;
		font-size: 1.5rem;
	}

	.table-wrapper {
		overflow-x: auto;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
		border-radius: 8px;
		border: 1px solid #eee;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		text-align: left;
		font-size: 0.9rem;
	}

	th,
	td {
		padding: 12px 16px;
		border-bottom: 1px solid #eee;
	}

	th {
		background-color: #f9fafb;
		font-weight: 600;
		color: #374151;
	}

	tr:hover {
		background-color: #f3f4f6;
	}

	.mono {
		font-family: monospace;
		font-size: 0.85em;
		color: #6b7280;
	}

	.badge {
		display: inline-block;
		padding: 2px 8px;
		border-radius: 9999px;
		font-size: 0.75rem;
		font-weight: 500;
		text-transform: capitalize;
	}

	/* Estilos básicos para estados */
	.status-verified {
		background-color: #d1fae5;
		color: #065f46;
	}
	.status-rejected {
		background-color: #fee2e2;
		color: #991b1b;
	}
	.status-pending {
		background-color: #fef3c7;
		color: #92400e;
	}

	.tag {
		background-color: #e5e7eb;
		color: #374151;
		margin-top: 4px;
	}

	.empty-state {
		text-align: center;
		padding: 2rem;
		color: #6b7280;
	}
</style>
