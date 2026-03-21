import { Metadata } from 'next';
import { Suspense } from 'react';
import CustomersTable from '@/app/ui/customers/table';
import CustomersTableSkeleton from '@/app/ui/customers/skeleton';
import { fetchFilteredCustomers } from '@/app/lib/data';

export const metadata: Metadata = {
  title: 'Customers',
};

async function CustomersTableWrapper({ query }: { query: string }) {
  const customers = await fetchFilteredCustomers(query);
  return <CustomersTable customers={customers} />;
}

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';

  return (
    <Suspense key={query} fallback={<CustomersTableSkeleton />}>
      <CustomersTableWrapper query={query} />
    </Suspense>
  );
}