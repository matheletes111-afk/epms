import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pencil, Trash, Plus } from 'lucide-react';

const breadcrumbs = [
  {
    title: 'Corruption Index Data Sources',
    href: '/corruption-index-data-sources',
  },
];

interface DataSource {
  id: number;
  data_sources: string;
  score: number;
  remarks?: string;
}

interface CorruptionIndexDataSourcesIndexProps {
  dataSources: DataSource[];
}

export default function CorruptionIndexDataSourcesIndex({ dataSources }: CorruptionIndexDataSourcesIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this data source?")) {
      router.delete(route('corruption-index-data-sources.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Corruption Index Data Sources" />

      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Corruption Index Data Sources</h1>
          <Link href={route('corruption-index-data-sources.create')}>
            <Button size="icon" variant="outline" aria-label="Create New">
              <Plus className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="border-sidebar-border/70 dark:border-sidebar-border relative min-h-[100vh] flex-2 overflow-hidden rounded-xl border md:min-h-min">
          <Table>
            <TableCaption>A list of corruption index data sources.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Data Source</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Remarks</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dataSources.map((source: DataSource) => (
                <TableRow key={source.id}>
                  <TableCell>{source.data_sources}</TableCell>
                  <TableCell>{source.score}</TableCell>
                  <TableCell>{source.remarks || '-'}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Link href={route('corruption-index-data-sources.edit', source.id)}>
                      <Button size="icon" variant="outline" aria-label="Edit">
                        <Pencil className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button size="icon" variant="destructive" aria-label="Delete" onClick={() => handleDelete(source.id)}>
                      <Trash className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppLayout>
  );
}