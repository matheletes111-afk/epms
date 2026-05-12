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
    title: 'Agency NIA Scores',
    href: '/agency-nia-scores',
  },
];

interface Score {
  id: number;
  fiscal_year?: { fiscal_year: string };
  agency_name: string;
  nia_score: number;
  level: string;
}

interface AgencyNiaScoreIndexProps {
  scores: Score[];
}

export default function AgencyNiaScoreIndex({ scores }: AgencyNiaScoreIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this agency NIA score?")) {
      router.delete(route('agency-nia-scores.destroy', id));
    }
  };

  console.log(scores);
  

  return (
    <AppLayout>
      <Head title="Agency NIA Scores" />

      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Agency NIA Scores</h1>
          <Link href={route('agency-nia-scores.create')}>
            <Button size="icon" variant="outline" aria-label="Create New">
              <Plus className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="border-sidebar-border/70 dark:border-sidebar-border relative min-h-[100vh] flex-2 overflow-hidden rounded-xl border md:min-h-min">
          <Table>
            <TableCaption>A list of agency NIA scores.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Financial Year</TableHead>
                <TableHead>Agency Name</TableHead>
                <TableHead>NIA Score</TableHead>
                <TableHead>Level</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scores.map((score: Score) => (
                <TableRow key={score.id}>
                  <TableCell>{score.fiscal_year?.fiscal_year || '-'}</TableCell>
                  <TableCell>{score.agency_name}</TableCell>
                  <TableCell>{score.nia_score}</TableCell>
                  <TableCell>
                    {score.level === 'good' ? 'Good' : 'Very Good'}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Link href={route('agency-nia-scores.edit', score.id)}>
                      <Button size="icon" variant="outline" aria-label="Edit">
                        <Pencil className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button size="icon" variant="destructive" aria-label="Delete" onClick={() => handleDelete(score.id)}>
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